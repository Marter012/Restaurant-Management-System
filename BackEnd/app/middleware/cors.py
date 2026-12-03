from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config.settings import settings

LOCAL_ALLOWED_ORIGINS = (
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
)
def configure_cors(app: FastAPI) -> None:
    environment = settings.APP_ENV.strip().lower()
    origins = []
    if environment != 'production':
        origins.extend(LOCAL_ALLOWED_ORIGINS)
    for configured in (settings.FRONTEND_URL, settings.STORE_FRONTEND_URL):
        origins.extend(origin.strip().rstrip('/') for origin in configured.split(',') if origin.strip())
    if environment == 'production' and not origins:
        raise RuntimeError('Configurá FRONTEND_URL y/o STORE_FRONTEND_URL antes de iniciar en producción.')
    app.add_middleware(
        CORSMiddleware,
        allow_origins=sorted(set(origins)),
        allow_credentials=True,
        allow_methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allow_headers=['Authorization', 'Content-Type', 'X-Client-ID'],
        max_age=600,
    )
