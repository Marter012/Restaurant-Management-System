from fastapi import APIRouter, Depends, Request
from pydantic import BaseModel, Field
from app.database.connection import database
from app.api.dependencies.auth import require_admin, get_current_user
from app.schema.product_schema import ProductResponse, ProductCreate, ProductUpdate
from app.services.product_service import ProductService
from app.services.audit_service import AuditService
from app.websocket.events import broadcast_change
router = APIRouter(prefix='/product', tags=['Product'])
service = ProductService()

async def _with_effective_discount(product, settings=None):
    if not product:
        return product
    if settings is None:
        settings = await database['app_settings'].find_one({'_id': 'commercial'}) or {}
    individual = max(0.0, float(product.get('discount_percentage') or 0))
    general = (
        max(0.0, float(settings.get('general_discount_percentage', 0) or 0))
        if settings.get('general_discount_enabled')
        else 0.0
    )
    percentage = min(100.0, individual + general)
    if individual > 0 and general > 0:
        discount_source = 'combined'
    elif individual > 0:
        discount_source = 'individual'
    elif general > 0:
        discount_source = 'general'
    else:
        discount_source = None
    price = float(product.get('price', 0) or 0)
    amount = round(price * percentage / 100, 2)
    enriched = dict(product)
    enriched['effective_discount_percentage'] = percentage
    enriched['discount_amount'] = amount
    enriched['final_price'] = round(price - amount, 2)
    enriched['discount_source'] = discount_source
    return enriched

class BulkProductValue(BaseModel):
    product_id: str
    quantity: int | None = Field(default=None, ge=0)
    price: float | None = Field(default=None, ge=0)

class BulkProductUpdate(BaseModel):
    products: list[BulkProductValue]

class IngredientAvailabilityUpdate(BaseModel):
    ingredient: str = Field(min_length=1, max_length=120)
    unavailable: bool = True

@router.get('/', response_model=list[ProductResponse])
async def get_products(current_user=Depends(get_current_user)):
    """Devuelve el catálogo completo para gestión, con precios efectivos calculados a partir de descuentos. Incluye productos activos e inactivos."""
    products = await service.get_all()
    commercial_settings = await database['app_settings'].find_one({'_id': 'commercial'}) or {}
    return [await _with_effective_discount(product, commercial_settings) for product in products]

@router.get('/unavailable-ingredients')
async def get_unavailable_ingredients(current_user=Depends(get_current_user)):
    """Devuelve los ingredientes marcados como no disponibles para su uso al crear comandas."""
    cursor = database['unavailable_ingredients'].find({'active': True})
    return [{'ingredient': row.get('ingredient'), 'active': True} async for row in cursor]

@router.put('/unavailable-ingredients')
async def set_ingredient_availability(data: IngredientAvailabilityUpdate, request: Request, current_user=Depends(require_admin)):
    """Activa o desactiva la indisponibilidad de un ingrediente. La clave se normaliza sin distinguir mayúsculas y minúsculas. Requiere permisos de administrador, registra auditoría y notifica por WebSocket."""
    ingredient = data.ingredient.strip()
    if not ingredient:
        from app.utils.exceptions import NotFoundException
        raise NotFoundException('Debe indicar un ingrediente')
    collection = database['unavailable_ingredients']
    if data.unavailable:
        await collection.update_one({'ingredient_key': ingredient.casefold()}, {'$set': {'ingredient': ingredient, 'ingredient_key': ingredient.casefold(), 'active': True, 'updated_by_user_id': str(current_user['sub'])}}, upsert=True)
    else:
        await collection.update_one({'ingredient_key': ingredient.casefold()}, {'$set': {'active': False, 'updated_by_user_id': str(current_user['sub'])}}, upsert=False)
    result = {'ingredient': ingredient, 'unavailable': data.unavailable}
    await AuditService.record(current_user, 'updated', 'ingredient_availability', ingredient, 'Disponibilidad de ingrediente modificada')
    await broadcast_change(resource='product', action='ingredient_availability_updated', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result

@router.put('/bulk/update')
async def bulk_update_products(data: BulkProductUpdate, request: Request, current_user=Depends(require_admin)):
    """Actualiza varios productos. Las cantidades de stock se procesan mediante movimientos de inventario para conservar trazabilidad; los precios se actualizan mediante el servicio de productos. Devuelve movimientos y precios modificados, y emite auditoría y notificación WebSocket."""
    from app.services.stock_movement_service import StockMovementService
    from app.api.routes.stock_movements import BulkStockEntry
    stock_entries = [BulkStockEntry(product_id=item.product_id, quantity=item.quantity) for item in data.products if item.quantity is not None]
    movements = await StockMovementService().set_quantities(stock_entries, current_user['sub']) if stock_entries else []
    price_updates = []
    for item in data.products:
        if item.price is None:
            continue
        updated_product = await service.update(item.product_id, ProductUpdate(price=item.price))
        price_updates.append({'product_id': item.product_id, 'price': updated_product.get('price')})
    response = {'stock_movements': movements, 'price_updates': price_updates}
    await AuditService.record(current_user, 'bulk_updated', 'products', 'all', f'Productos: {len(data.products)}')
    await broadcast_change(resource='product', action='bulk_updated', data=response, source_client_id=request.headers.get('X-Client-ID'))
    return response

@router.post('/', response_model=ProductResponse)
async def create_product(product: ProductCreate, request: Request, current_user=Depends(require_admin)):
    """Crea un producto. Valida que el nombre no esté duplicado y que el stock inicial no sea negativo. Devuelve el producto con su precio efectivo y registra auditoría y notificación WebSocket."""
    result = await service.create(product)
    result = await _with_effective_discount(result)
    await AuditService.record(current_user, 'created', 'product', result.get('id'), result.get('name'))
    await broadcast_change(resource='product', action='created', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result

@router.get('/{product_id}', response_model=ProductResponse)
async def get_product(product_id: str, current_user=Depends(get_current_user)):
    """Obtiene un producto por identificador y devuelve sus datos junto con el precio efectivo calculado."""
    return await _with_effective_discount(await service.get_by_id(product_id))

@router.put('/{product_id}', response_model=ProductResponse)
async def update_product(product_id: str, product: ProductUpdate, request: Request, current_user=Depends(require_admin)):
    """Actualiza los campos permitidos de un producto. No permite modificar el stock directamente: las variaciones deben registrarse mediante movimientos de stock. También valida que el nombre no se duplique. Registra auditoría y notifica por WebSocket."""
    result = await service.update(product_id, product)
    result = await _with_effective_discount(result)
    await AuditService.record(current_user, 'updated', 'product', product_id, result.get('name'))
    await broadcast_change(resource='product', action='updated', data=result, source_client_id=request.headers.get('X-Client-ID'))
    return result

@router.delete('/{product_id}')
async def delete_product(product_id: str, request: Request, current_user=Depends(require_admin)):
    """Elimina un producto solo si no tiene stock ni referencias históricas, como comandas, promociones o movimientos. Requiere permisos de administrador y registra auditoría y notificación WebSocket."""
    deleted_product = await service.delete(product_id)
    await AuditService.record(current_user, 'deleted', 'product', product_id, deleted_product.get('name'))
    await broadcast_change(resource='product', action='deleted', data={'id': product_id}, source_client_id=request.headers.get('X-Client-ID'))
    return {'success': True, 'message': 'Producto eliminado correctamente.', 'id': product_id}