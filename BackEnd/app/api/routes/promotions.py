from fastapi import APIRouter, Depends, Request
from app.schema.promotion_schema import PromotionCreate, PromotionResponse, PromotionUpdate
from app.services.promotion_service import PromotionService
from app.websocket.events import broadcast_change
from app.api.dependencies.auth import get_current_user, require_admin
from app.services.audit_service import AuditService
router = APIRouter(prefix='/promotion', tags=['Promotion'])
service = PromotionService()

@router.get('/', response_model=list[PromotionResponse])
async def get_promotions(current_user=Depends(get_current_user)):
    """Devuelve todas las promociones registradas, activas e inactivas, con precio y composición por grupos. Requiere autenticación."""
    return await service.get_all()

@router.get('/{promotion_id}', response_model=PromotionResponse)
async def get_promotion(promotion_id: str, current_user=Depends(get_current_user)):
    """Obtiene una promoción por identificador y devuelve sus grupos de composición y productos permitidos."""
    return await service.get_by_id(promotion_id)

@router.post('/', response_model=PromotionResponse)
async def create_promotion(data: PromotionCreate, request: Request, current_user=Depends(require_admin)):
    """Crea una promoción con nombre único, precio y al menos un grupo de composición. Cada grupo debe definir una cantidad mayor que cero y productos existentes y activos. Registra auditoría y notifica por WebSocket."""
    result = await service.create(data)
    await AuditService.record(current_user, 'created', 'promotion', result.get('id'), result.get('name'))
    await broadcast_change(resource='promotion', action='created', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result

@router.put('/{promotion_id}', response_model=PromotionResponse)
async def update_promotion(promotion_id: str, data: PromotionUpdate, request: Request, current_user=Depends(require_admin)):
    """Actualiza los campos enviados de una promoción. Si cambia la composición, valida nuevamente los grupos y los productos permitidos. Conserva las selecciones históricas guardadas en comandas anteriores. Registra auditoría y notifica por WebSocket."""
    result = await service.update(promotion_id, data)
    await AuditService.record(current_user, 'updated', 'promotion', promotion_id, result.get('name'))
    await broadcast_change(resource='promotion', action='updated', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result

@router.delete('/{promotion_id}')
async def delete_promotion(promotion_id: str, request: Request, current_user=Depends(require_admin)):
    """Elimina una promoción únicamente cuando no tiene referencias históricas protegidas. Requiere permisos de administrador y registra auditoría y notificación WebSocket."""
    deleted_promotion = await service.delete(promotion_id)
    await AuditService.record(current_user, 'deleted', 'promotion', promotion_id, deleted_promotion.get('name'))
    await broadcast_change(resource='promotion', action='deleted', data={'id': promotion_id}, source_client_id=request.headers.get('X-Client-ID'))
    return {'success': True, 'message': 'Promoción eliminada correctamente.', 'id': promotion_id}