import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

LOCAL_ALLOWED_ORIGINS = (
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
)
PRODUCTION_ALLOWED_ORIGINS = (
    'https://restaurant-management-system-phi-umber.vercel.app',
    'https://store-online-eight.vercel.app',
)

def configure_cors(app: FastAPI) -> None:
    environment = os.getenv('APP_ENV', 'development').strip().lower()
    origins = list(PRODUCTION_ALLOWED_ORIGINS)
    if environment != 'production':
        origins.extend(LOCAL_ALLOWED_ORIGINS)
    for variable in ('FRONTEND_URL', 'STORE_FRONTEND_URL'):
        origins.extend(
            origin.strip().rstrip('/')
            for origin in os.getenv(variable, '').split(',')
            if origin.strip()
        )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=sorted(set(origins)),
        allow_credentials=True,
        allow_methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allow_headers=['Authorization', 'Content-Type', 'X-Client-ID'],
        max_age=600,
    )
