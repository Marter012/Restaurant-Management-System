from datetime import datetime, timezone
from typing import Any
from fastapi.encoders import jsonable_encoder
from app.websocket.manager import manager

async def broadcast_change(resource: str, action: str, data: Any=None, source_client_id: str | None=None):
    message = {'type': 'DATA_CHANGED', 'resource': resource, 'action': action, 'data': jsonable_encoder(data), 'source_client_id': source_client_id, 'timestamp': datetime.now(timezone.utc).isoformat()}
    await manager.broadcast(message)
    if resource == 'order' and action == 'created' and isinstance(data, dict):
        from app.api.routes.notifications import notify_management_order_created
        await notify_management_order_created(jsonable_encoder(data))
