from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import field_validator, model_validator
from urllib.parse import parse_qs, urlparse

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', case_sensitive=False, extra='ignore')
    APP_ENV: str = 'development'
    MONGO_URL: str
    MONGO_DB_NAME: str
    SECRET_KEY: str
    MAILERSEND_API_KEY: str = ''
    MAILERSEND_FROM_EMAIL: str = ''
    INITIAL_ADMIN_USERNAME: str
    INITIAL_ADMIN_EMAIL: str
    INITIAL_ADMIN_PASSWORD: str
    MERCADOPAGO_ACCESS_TOKEN: str = ''
    MERCADOPAGO_WEBHOOK_SECRET: str = ''
    CLOUDINARY_CLOUD_NAME: str = ''
    CLOUDINARY_API_KEY: str = ''
    CLOUDINARY_API_SECRET: str = ''
    STORE_FRONTEND_URL: str = ''
    FRONTEND_URL: str = ''
    PUBLIC_API_URL: str = ''
    OTP_PROVIDER: str = 'disabled'
    VAPID_PUBLIC_KEY: str = ''
    VAPID_PRIVATE_KEY: str = ''
    VAPID_SUBJECT: str = 'mailto:admin@example.com'

    @field_validator('SECRET_KEY')
    @classmethod
    def validate_secret_key(cls, value: str) -> str:
        if len(value.encode('utf-8')) < 32:
            raise ValueError('SECRET_KEY debe contener al menos 32 bytes aleatorios. Generala con python -c "import secrets; print(secrets.token_hex(32))".')
        if value.strip().lower() in {'change-me', 'changeme', 'secret', 'your-secret-key', 'tu_clave_secreta_aleatoria_larga'} or value.strip().lower().startswith('pegar_salida_'):
            raise ValueError('SECRET_KEY no puede ser un valor de ejemplo.')
        return value

    @model_validator(mode='after')
    def require_payment_webhook_signature_secret(self):
        if self.APP_ENV.strip().lower() == 'production' and self.MERCADOPAGO_ACCESS_TOKEN and not self.MERCADOPAGO_WEBHOOK_SECRET:
            raise ValueError('Configurá MERCADOPAGO_WEBHOOK_SECRET en producción para validar las notificaciones de pago.')
        if self.APP_ENV.strip().lower() == 'production' and self.MONGO_URL.startswith('mongodb://'):
            options = parse_qs(urlparse(self.MONGO_URL).query)
            tls_enabled = str((options.get('tls') or options.get('ssl') or [''])[0]).lower() in {'true', '1'}
            if not tls_enabled:
                raise ValueError('La conexión MongoDB de producción debe usar mongodb+srv:// o tls=true.')
        return self
settings = Settings()
