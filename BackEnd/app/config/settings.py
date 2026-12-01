from pydantic_settings import BaseSettings, SettingsConfigDict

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
settings = Settings()
