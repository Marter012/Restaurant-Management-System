from contextlib import asynccontextmanager
import asyncio
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from app.api.routes import products, orders, cash_registers, stock_movements, cash_movements, promotions, users, auth, settings, audit, public_store, store, invoicing, media, notifications, garnishes
from app.utils.handlers import validation_exception_handler
from app.middleware.cors import configure_cors
from app.websocket.router import router as websocket_router
from app.api.routes.print_agents import router as print_agents_router
from app.database.indexes import create_indexes
from app.database.seed import create_initial_admin, initialize_app_settings
from app.services.settings_service import SettingsService
from app.services.store_service import cleanup_expired_online_orders
from app.config.settings import settings as app_settings

async def _online_order_retention_worker():
    while True:
        try:
            await cleanup_expired_online_orders()
        except Exception as exc:
            pass
        await asyncio.sleep(5 * 60)

async def _audit_retention_worker():
    while True:
        try:
            await SettingsService.cleanup_expired_audit_logs()
        except Exception as exc:
            pass
        await asyncio.sleep(60 * 60)

@asynccontextmanager
async def lifespan(app: FastAPI):
    await create_indexes()
    await create_initial_admin()
    await initialize_app_settings()
    # Migra las opciones heredadas al catálogo global y elimina el campo obsoleto
    # de cada producto. El indicador has_garnish se conserva para definir si
    # el producto requiere seleccionar una opción al cargar una comanda.
    from app.database.connection import database
    async for product in database['products'].find({'garnish_options': {'$exists': True}}):
        options = product.get('garnish_options') or []
        if isinstance(options, str):
            options = options.split(',')
        normalized_options = set()
        for option in options if isinstance(options, list) else []:
            name = ' '.join(str(option).split())
            if name:
                normalized_options.add(name)
        for name in normalized_options:
            key = name.casefold()
            await database['garnishes'].update_one(
                {'name_key': key},
                {'$setOnInsert': {'name': name, 'name_key': key, 'status': True, 'migrated_from_products': True}},
                upsert=True,
            )
        update = {'$unset': {'garnish_options': ''}}
        if normalized_options and not product.get('has_garnish', False):
            update['$set'] = {'has_garnish': True}
        await database['products'].update_one({'_id': product['_id']}, update)
    cleanup_task = asyncio.create_task(_audit_retention_worker())
    online_cleanup_task = asyncio.create_task(_online_order_retention_worker())
    pass
    yield
    cleanup_task.cancel()
    online_cleanup_task.cancel()
    for task in (cleanup_task, online_cleanup_task):
        try:
            await task
        except asyncio.CancelledError:
            pass
production_mode = app_settings.APP_ENV.strip().lower() == 'production'
app = FastAPI(title='Boutique de Sabores', description='API gestion', version='1.0.0', lifespan=lifespan, docs_url=None if production_mode else '/docs', redoc_url=None if production_mode else '/redoc', openapi_url=None if production_mode else '/openapi.json')

@app.middleware('http')
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['X-Frame-Options'] = 'DENY'
    response.headers['Referrer-Policy'] = 'strict-origin-when-cross-origin'
    response.headers['Permissions-Policy'] = 'camera=(), microphone=(), geolocation=()'
    response.headers['Cross-Origin-Resource-Policy'] = 'same-site'
    if request.url.path.startswith('/auth') or request.url.path.startswith('/public/customers'):
        response.headers['Cache-Control'] = 'no-store'
    if request.url.scheme == 'https':
        response.headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains'
    return response

configure_cors(app)
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.include_router(products.router)
app.include_router(garnishes.router)
app.include_router(orders.router)
app.include_router(stock_movements.router)
app.include_router(cash_registers.router)
app.include_router(cash_movements.router)
app.include_router(promotions.router)
app.include_router(users.router)
app.include_router(auth.router)
app.include_router(settings.router)
app.include_router(audit.router)
app.include_router(public_store.router)
app.include_router(store.router)
app.include_router(invoicing.router)
app.include_router(media.router)
app.include_router(notifications.router)
app.include_router(websocket_router)
app.include_router(print_agents_router)

@app.get('/')
def root():
    return {'message': 'API Gestion BDS funcionando'}
