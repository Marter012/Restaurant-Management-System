from fastapi import APIRouter, Depends, Request
from bson import ObjectId
from app.api.dependencies.auth import get_current_user, require_admin
from app.database.connection import database
from app.schema.garnish_schema import GarnishCreate, GarnishUpdate, GarnishResponse
from app.services.garnish_service import GarnishService
from app.services.audit_service import AuditService
from app.websocket.events import broadcast_change
from app.utils.exceptions import ConflictException

router = APIRouter(prefix='/garnish', tags=['Garnishes'])
service = GarnishService()

@router.get('/', response_model=list[GarnishResponse])
async def get_garnishes(current_user=Depends(get_current_user)):
    return sorted(await service.get_all(), key=lambda item: item.get('name', '').casefold())

@router.get('/active', response_model=list[GarnishResponse])
async def get_active_garnishes(current_user=Depends(get_current_user)):
    return sorted([item for item in await service.get_all() if item.get('status', True)], key=lambda item: item.get('name', '').casefold())

@router.post('/', response_model=GarnishResponse)
async def create_garnish(data: GarnishCreate, request: Request, current_user=Depends(require_admin)):
    result = await service.create(data)
    await AuditService.record(current_user, 'created', 'garnish', result.get('id'), result.get('name'))
    await broadcast_change(resource='garnish', action='created', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result

@router.put('/{garnish_id}', response_model=GarnishResponse)
async def update_garnish(garnish_id: str, data: GarnishUpdate, request: Request, current_user=Depends(require_admin)):
    result = await service.update(garnish_id, data)
    await AuditService.record(current_user, 'updated', 'garnish', garnish_id, result.get('name'))
    await broadcast_change(resource='garnish', action='updated', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result

@router.delete('/{garnish_id}')
async def delete_garnish(garnish_id: str, request: Request, current_user=Depends(require_admin)):
    garnish = await service.get_by_id(garnish_id)
    # Order lines keep a text snapshot, so deleting a catalog entry never rewrites historical orders.
    result = await service.repository.collection.delete_one({'_id': ObjectId(garnish_id)})
    if result.deleted_count != 1:
        raise ConflictException('La guarnición cambió durante la operación. Actualizá la lista e intentá nuevamente.')
    await AuditService.record(current_user, 'deleted', 'garnish', garnish_id, garnish.get('name'))
    await broadcast_change(resource='garnish', action='deleted', data={'id': garnish_id}, source_client_id=request.headers.get('X-Client-ID'))
    return {'success': True, 'id': garnish_id}
