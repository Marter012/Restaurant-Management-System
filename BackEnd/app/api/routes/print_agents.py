"""Pairing and per-device lifecycle for MAG Print Agent."""
from datetime import datetime, timedelta, timezone
import hashlib
import secrets
from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, Field
from pymongo import ReturnDocument
from app.api.dependencies.auth import require_admin
from app.database.connection import database
from app.config.settings import settings
from app.websocket.manager import manager

router = APIRouter(prefix="/print-agents", tags=["Print agents"])
agents = database["print_agents"]
pairings = database["print_agent_pairings"]
enrollment_attempts = database["print_agent_enrollment_attempts"]

def digest(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()

def tenant_id() -> str:
    return settings.MONGO_DB_NAME

class PairingRequest(BaseModel):
    name: str = Field(default="Print Agent", min_length=1, max_length=80)

class EnrollRequest(BaseModel):
    code: str = Field(min_length=10, max_length=10, pattern=r"^\d{10}$")
    name: str = Field(default="Print Agent", min_length=1, max_length=80)

@router.post("/pairing-codes")
async def create_pairing_code(data: PairingRequest, user=Depends(require_admin)):
    name = data.name.strip()
    if not name:
        raise HTTPException(status_code=422, detail="El nombre del dispositivo es obligatorio.")
    code = f"{secrets.randbelow(10_000_000_000):010d}"
    now = datetime.now(timezone.utc)
    await pairings.insert_one({"code_hash": digest(code), "owner_id": user["sub"], "name": name[:80], "created_at": now, "expires_at": now + timedelta(minutes=5)})
    return {"code": code, "expires_in": 300}

@router.post("/enroll")
async def enroll_agent(data: EnrollRequest, request: Request):
    source = request.client.host if request.client else "unknown"
    window = int(datetime.now(timezone.utc).timestamp() // 300)
    rate_key = digest(f"{source}:{window}")
    attempt = await enrollment_attempts.find_one_and_update({"_id": rate_key}, {"$inc": {"attempts": 1}, "$setOnInsert": {"expires_at": datetime.now(timezone.utc) + timedelta(minutes=10)}}, upsert=True, return_document=ReturnDocument.AFTER)
    if attempt and attempt.get("attempts", 0) > 20:
        raise HTTPException(status_code=429, detail="Demasiados intentos. Esperá unos minutos.")
    now = datetime.now(timezone.utc)
    pairing = await pairings.find_one_and_delete({"code_hash": digest(data.code.strip()), "expires_at": {"$gt": now}})
    if not pairing:
        raise HTTPException(status_code=400, detail="El código de vinculación es inválido o venció.")
    device_id = secrets.token_urlsafe(18)
    device_token = secrets.token_urlsafe(48)
    device_name = data.name.strip() or pairing["name"].strip() or "Print Agent"
    await agents.insert_one({"device_id": device_id, "tenant_id": tenant_id(), "name": device_name[:80], "token_hash": digest(device_token), "status": "active", "created_at": now, "last_seen": None})
    return {"device_id": device_id, "device_token": device_token, "websocket_path": "/ws"}

@router.get("")
async def list_agents(user=Depends(require_admin)):
    rows = await agents.find({"tenant_id": tenant_id()}).sort("created_at", -1).to_list(length=200)
    return [{"device_id": row["device_id"], "name": row["name"], "status": row["status"], "connected": manager.agent_is_connected(row["device_id"]), "created_at": row["created_at"].isoformat(), "last_seen": row["last_seen"].isoformat() if row.get("last_seen") else None} for row in rows]

async def _owned(device_id: str, user: dict):
    row = await agents.find_one({"device_id": device_id, "tenant_id": tenant_id()})
    if not row:
        raise HTTPException(status_code=404, detail="Dispositivo no encontrado.")
    return row

@router.post("/{device_id}/disconnect")
async def disconnect_agent(device_id: str, user=Depends(require_admin)):
    await _owned(device_id, user)
    await agents.update_one({"device_id": device_id}, {"$set": {"status": "disconnected"}})
    await manager.close_agent(device_id, "Desconectado desde Gestión")
    return {"success": True}

@router.post("/{device_id}/connect")
async def connect_agent(device_id: str, user=Depends(require_admin)):
    await _owned(device_id, user)
    await agents.update_one({"device_id": device_id}, {"$set": {"status": "active"}})
    return {"success": True}

@router.post("/{device_id}/revoke")
async def revoke_agent(device_id: str, user=Depends(require_admin)):
    await _owned(device_id, user)
    await agents.update_one({"device_id": device_id}, {"$set": {"status": "revoked", "revoked_at": datetime.now(timezone.utc)}})
    await manager.close_agent(device_id, "Dispositivo revocado")
    return {"success": True}

@router.delete("/{device_id}")
async def delete_agent(device_id: str, user=Depends(require_admin)):
    await _owned(device_id, user)
    await manager.close_agent(device_id, "Dispositivo eliminado")
    await agents.delete_one({"device_id": device_id})
    return {"success": True}
