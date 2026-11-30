from fastapi import APIRouter, Depends, Request
from app.services.order_service import OrderService
from app.schema.order_schema import OrderCreate, OrderResponse, OrderUpdate
from app.websocket.events import broadcast_change
from app.api.dependencies.auth import get_current_user
from app.services.audit_service import AuditService
router = APIRouter(prefix='/order', tags=['Order'])
service = OrderService()

@router.get('/', response_model=list[OrderResponse])
async def get_orders(current_user=Depends(get_current_user)):
    """Devuelve el listado completo de comandas registradas para el panel de gestión. Requiere una sesión autenticada. La respuesta incluye productos, promociones, extras, importes, medios de pago y estado operativo."""
    return await service.get_all()

@router.get('/{order_id}', response_model=OrderResponse)
async def get_order(order_id: str, current_user=Depends(get_current_user)):
    """Obtiene una comanda por su identificador. Devuelve el detalle persistido, incluidos extras que no pertenecen al catálogo, selecciones de promociones e historial de pagos."""
    return await service.get_by_id(order_id)

@router.post('/', response_model=OrderResponse)
async def create_order(data: OrderCreate, request: Request, current_user=Depends(get_current_user)):
    """Registra una nueva comanda. Valida productos, stock, composición y cantidad de promociones, extras de texto libre, caja y pagos. Permite vender múltiplos de una composición promocional; el precio se calcula por unidad de promoción y el inventario se descuenta según las unidades incluidas. Persiste los extras en extra_items y en el detalle de items. Registra auditoría y notifica por WebSocket."""
    result = await service.create(data, current_user['sub'])
    await AuditService.record(current_user, 'created', 'order', result.get('id'), f"Comanda #{result.get('order_number')}")
    await broadcast_change(resource='order', action='created', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result

@router.put('/{order_id}', response_model=OrderResponse)
async def update_order(order_id: str, data: OrderUpdate, request: Request, current_user=Depends(get_current_user)):
    """Actualiza los datos editables de una comanda, incluidos cliente, entrega, extras y estado de pago. Si no se envía una nueva lista de extras, conserva los extras persistidos. Valida pagos parciales y completos y protege el contenido comercial de comandas pagadas o canceladas. Registra auditoría y notifica por WebSocket."""
    result = await service.update(order_id, data, current_user['sub'])
    await AuditService.record(current_user, 'updated', 'order', order_id, f"Comanda #{result.get('order_number')}")
    await broadcast_change(resource='order', action='updated', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result