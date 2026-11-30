import base64
import hashlib
import os
from datetime import datetime, timezone
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes, serialization
from cryptography import x509
from app.config.settings import settings

class ArcaSecurityError(ValueError):
    pass

def _encryption_key() -> bytes:
    secret = str(settings.SECRET_KEY or '').encode('utf-8')
    if len(secret) < 32:
        raise ArcaSecurityError('La clave maestra del servidor no tiene la longitud mínima requerida.')
    return HKDF(algorithm=hashes.SHA256(), length=32, salt=b'boutique-sabores-arca-v1', info=b'arca-credentials-encryption').derive(secret)

def encrypt_bytes(value: bytes) -> dict:
    nonce = os.urandom(12)
    encrypted = AESGCM(_encryption_key()).encrypt(nonce, value, b'arca-credentials-v1')
    return {'version': 1, 'nonce': base64.b64encode(nonce).decode('ascii'), 'ciphertext': base64.b64encode(encrypted).decode('ascii'), 'sha256': hashlib.sha256(value).hexdigest()}

def decrypt_bytes(value: dict) -> bytes:
    if not value or value.get('version') != 1:
        raise ArcaSecurityError('No hay credenciales ARCA válidas almacenadas.')
    try:
        nonce = base64.b64decode(value['nonce'])
        ciphertext = base64.b64decode(value['ciphertext'])
        plain = AESGCM(_encryption_key()).decrypt(nonce, ciphertext, b'arca-credentials-v1')
        if value.get('sha256') and hashlib.sha256(plain).hexdigest() != value['sha256']:
            raise ArcaSecurityError('La verificación de integridad de las credenciales falló.')
        return plain
    except Exception as exc:
        raise ArcaSecurityError('No se pudieron descifrar las credenciales ARCA. Verificá la clave maestra del servidor.') from exc

def validate_certificate_pair(certificate_bytes: bytes, private_key_bytes: bytes, passphrase: str | None=None) -> dict:
    try:
        certificate = x509.load_pem_x509_certificate(certificate_bytes)
    except ValueError:
        try:
            certificate = x509.load_der_x509_certificate(certificate_bytes)
        except ValueError as exc:
            raise ArcaSecurityError('El certificado no es PEM ni DER válido.') from exc
    try:
        password = passphrase.encode('utf-8') if passphrase else None
        private_key = serialization.load_pem_private_key(private_key_bytes, password=password)
    except (ValueError, TypeError):
        try:
            private_key = serialization.load_der_private_key(private_key_bytes, password=passphrase.encode('utf-8') if passphrase else None)
        except (ValueError, TypeError) as exc:
            raise ArcaSecurityError('La clave privada no se pudo leer. Revisá el formato y su contraseña.') from exc
    cert_public = certificate.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    key_public = private_key.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    if cert_public != key_public:
        raise ArcaSecurityError('El certificado y la clave privada no corresponden al mismo par criptográfico.')
    now = datetime.now(timezone.utc)
    not_before = getattr(certificate, 'not_valid_before_utc', certificate.not_valid_before.replace(tzinfo=timezone.utc))
    not_after = getattr(certificate, 'not_valid_after_utc', certificate.not_valid_after.replace(tzinfo=timezone.utc))
    if now < not_before or now > not_after:
        raise ArcaSecurityError('El certificado está vencido o todavía no entró en vigencia.')
    subject = certificate.subject.rfc4514_string()
    return {'subject': subject, 'serial_number': str(certificate.serial_number), 'valid_from': not_before.isoformat(), 'valid_until': not_after.isoformat(), 'fingerprint_sha256': certificate.fingerprint(hashes.SHA256()).hex(), 'private_key_type': private_key.__class__.__name__}