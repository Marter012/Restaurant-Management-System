"""Small Mongo-backed rate limiter for unauthenticated credential endpoints."""
from datetime import datetime, timedelta, timezone
import hashlib
import math
import time

from fastapi import HTTPException, Request
from pymongo import ReturnDocument

from app.database.connection import database


def _digest(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


async def enforce_request_limit(
    request: Request,
    scope: str,
    identity: str,
    *,
    ip_limit: int = 20,
    identity_limit: int = 8,
    window_seconds: int = 900,
) -> None:
    """Count attempts by source IP and by normalized account identifier."""
    now_epoch = int(time.time())
    window = now_epoch // window_seconds
    now = datetime.now(timezone.utc)
    client_ip = request.client.host if request.client else "unknown"
    normalized_identity = identity.strip().lower() or "unknown"
    buckets = (
        ("ip", client_ip, ip_limit),
        ("identity", normalized_identity, identity_limit),
    )
    collection = database["security_rate_limits"]
    for bucket_type, subject, limit in buckets:
        bucket_id = _digest(f"{scope}:{bucket_type}:{subject}:{window}")
        record = await collection.find_one_and_update(
            {"_id": bucket_id},
            {
                "$inc": {"attempts": 1},
                "$setOnInsert": {"expires_at": now + timedelta(seconds=window_seconds * 2)},
            },
            upsert=True,
            return_document=ReturnDocument.AFTER,
        )
        if record and record.get("attempts", 0) > limit:
            retry_after = window_seconds - (now_epoch % window_seconds)
            raise HTTPException(
                status_code=429,
                detail="Demasiados intentos. Esperá unos minutos antes de volver a probar.",
                headers={"Retry-After": str(max(1, math.ceil(retry_after)))},
            )
