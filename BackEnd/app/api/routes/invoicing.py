from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from pydantic import BaseModel, Field
from app.api.dependencies.auth import require_admin
from app.database.connection import database, orders_collection
from app.utils.object_id import validate_object_id
from app.services.arca_security_service import ArcaSecurityError, encrypt_bytes, decrypt_bytes, validate_certificate_pair
from app.services.arca_ws_service import request_access_ticket, get_last_authorized
router = APIRouter(prefix='/invoicing', tags=['Facturación ARCA'])
MAX_CREDENTIAL_SIZE = 2 * 1024 * 1024

class ArcaConfigUpdate(BaseModel):
    cuit: str = Field(min_length=11, max_length=11, pattern='^\\d{11}$')
    legal_name: str = Field(min_length=2, max_length=160)
    tax_condition: str = Field(pattern='^(monotributo|responsable_inscripto|exento)$')
    point_of_sale: int = Field(ge=1, le=99999)
    environment: str = Field(pattern='^(homologacion|produccion)$')

class InvoiceDraft(BaseModel):
    order_id: str = Field(min_length=1)
    voucher_type: str = Field(pattern='^(C)$')
    receiver_name: str = Field(min_length=2, max_length=160)
    receiver_document_type: int = Field(default=99, ge=0, le=99)
    receiver_document_number: str = Field(default='0', max_length=20)
    total: float = Field(gt=0)
    concept: str = 'Productos alimenticios'

async def _get_config() -> dict:
    return await database['app_settings'].find_one({'_id': 'arca_config'}) or {}

@router.get('/status')
async def status(_=Depends(require_admin)):
    config = await _get_config()
    credentials = config.get('credentials') or {}
    metadata = config.get('certificate_metadata') or {}
    configured = bool(config.get('cuit') and config.get('point_of_sale') and config.get('environment') and credentials.get('certificate_encrypted') and credentials.get('private_key_encrypted'))
    validated = bool(config.get('connection_validated'))
    return {'provider': 'ARCA · WSAA / WSFEv1', 'environment': config.get('environment', 'homologacion'), 'configured': configured, 'connection_validated': validated, 'ready_to_issue': False, 'cuit': config.get('cuit', ''), 'legal_name': config.get('legal_name', ''), 'tax_condition': config.get('tax_condition', ''), 'point_of_sale': config.get('point_of_sale', 0), 'certificate_configured': bool(credentials.get('certificate_encrypted')), 'private_key_configured': bool(credentials.get('private_key_encrypted')), 'certificate_metadata': {'subject': metadata.get('subject'), 'valid_from': metadata.get('valid_from'), 'valid_until': metadata.get('valid_until'), 'fingerprint_sha256': metadata.get('fingerprint_sha256')} if metadata else None, 'last_authorized_c': config.get('last_authorized_c'), 'last_connection_check': config.get('last_connection_check'), 'message': config.get('connection_message') or ('Completá los datos fiscales y cargá el certificado y la clave privada desde este panel.' if not configured else 'Configuración guardada. Validá la conexión con ARCA para continuar.')}

@router.put('/config')
async def update_arca_config(payload: ArcaConfigUpdate, user=Depends(require_admin)):
    now = datetime.now(timezone.utc).isoformat()
    data = payload.model_dump()
    data.update({'updated_at': now, 'updated_by': str(user['sub']), 'connection_validated': False, 'connection_message': 'La configuración cambió. Es necesario volver a validar la conexión.'})
    await database['app_settings'].update_one({'_id': 'arca_config'}, {'$set': data}, upsert=True)
    return {'saved': True, 'updated_at': now}

@router.post('/credentials')
async def upload_credentials(certificate: UploadFile=File(...), private_key: UploadFile=File(...), passphrase: str=Form(default=''), user=Depends(require_admin)):
    cert_bytes = await certificate.read(MAX_CREDENTIAL_SIZE + 1)
    key_bytes = await private_key.read(MAX_CREDENTIAL_SIZE + 1)
    if not cert_bytes or not key_bytes or len(cert_bytes) > MAX_CREDENTIAL_SIZE or (len(key_bytes) > MAX_CREDENTIAL_SIZE):
        raise HTTPException(status_code=413, detail='Cada archivo debe pesar menos de 2 MB.')
    try:
        metadata = validate_certificate_pair(cert_bytes, key_bytes, passphrase or None)
        encrypted = {'certificate_encrypted': encrypt_bytes(cert_bytes), 'private_key_encrypted': encrypt_bytes(key_bytes), 'passphrase_encrypted': encrypt_bytes(passphrase.encode('utf-8')) if passphrase else None}
    except ArcaSecurityError as exc:
        raise HTTPException(status_code=400, detail='El certificado, la clave privada o la contraseña no son válidos.') from exc
    now = datetime.now(timezone.utc).isoformat()
    await database['app_settings'].update_one({'_id': 'arca_config'}, {'$set': {'credentials': encrypted, 'certificate_metadata': metadata, 'credentials_updated_at': now, 'credentials_updated_by': str(user['sub']), 'connection_validated': False, 'connection_message': 'Certificado y clave validados localmente. Ejecutá la prueba de conexión con ARCA.'}}, upsert=True)
    return {'saved': True, 'certificate': {'subject': metadata['subject'], 'valid_until': metadata['valid_until'], 'fingerprint_sha256': metadata['fingerprint_sha256']}}

@router.post('/test-connection')
async def test_connection(_=Depends(require_admin)):
    config = await _get_config()
    credentials = config.get('credentials') or {}
    if not config.get('cuit') or not credentials.get('certificate_encrypted') or (not credentials.get('private_key_encrypted')):
        raise HTTPException(status_code=400, detail='Primero completá los datos fiscales y cargá el certificado y la clave privada.')
    try:
        passphrase = decrypt_bytes(credentials['passphrase_encrypted']).decode('utf-8') if credentials.get('passphrase_encrypted') else None
        ticket = await request_access_ticket({**config, 'certificate_encrypted': credentials['certificate_encrypted'], 'private_key_encrypted': credentials['private_key_encrypted']}, passphrase)
        last_c = await get_last_authorized(config, ticket)
        now = datetime.now(timezone.utc).isoformat()
        await database['app_settings'].update_one({'_id': 'arca_config'}, {'$set': {'connection_validated': True, 'connection_message': 'Autenticación WSAA y consulta WSFEv1 correctas.', 'last_connection_check': now, 'last_authorized_c': last_c}})
        return {'connected': True, 'wsaa': 'ok', 'wsfev1': 'ok', 'last_authorized_c': last_c, 'checked_at': now, 'message': 'ARCA respondió correctamente. La autenticación y la consulta WSFEv1 están verificadas.'}
    except Exception as exc:
        message = 'No se pudo autenticar con ARCA. Verificá el certificado, la clave privada, la contraseña y el entorno seleccionado.'
        await database['app_settings'].update_one({'_id': 'arca_config'}, {'$set': {'connection_validated': False, 'connection_message': message, 'last_connection_check': datetime.now(timezone.utc).isoformat()}})
        raise HTTPException(status_code=502, detail=f'No se pudo validar la conexión con ARCA: {message}') from exc

@router.get('/invoices')
async def list_invoices(limit: int=100, _=Depends(require_admin)):
    rows = await database['arca_invoices'].find({}, {'_id': 0}).sort('created_at', -1).to_list(max(1, min(limit, 500)))
    return rows

@router.post('/drafts')
async def create_draft(payload: InvoiceDraft, user=Depends(require_admin)):
    config = await _get_config()
    if not config.get('connection_validated'):
        raise HTTPException(status_code=409, detail='Validá primero la conexión con ARCA desde Configuración.')
    if config.get('tax_condition') != 'monotributo' or payload.voucher_type != 'C':
        raise HTTPException(status_code=409, detail='Esta versión habilita borradores de comprobantes C para emisores monotributistas. La configuración fiscal actual requiere una integración específica antes de emitir.')
    now = datetime.now(timezone.utc).isoformat()
    try:
        order_object_id = validate_object_id(payload.order_id)
    except Exception as exc:
        raise HTTPException(status_code=400, detail='La comanda seleccionada no es válida.') from exc
    order = await orders_collection.find_one({'_id': order_object_id})
    if not order or not order.get('status', True) or order.get('status_payment') == 'cancelled':
        raise HTTPException(status_code=404, detail='La comanda no existe o está cancelada.')
    existing = await database['arca_invoices'].find_one({'order_id': payload.order_id, 'status': {'$in': ['draft', 'authorized']}})
    if existing:
        raise HTTPException(status_code=409, detail='Esta comanda ya tiene un borrador o comprobante registrado.')
    doc = payload.model_dump()
    doc['total'] = round(float(order.get('total_price', 0)), 2)
    if doc['total'] <= 0:
        raise HTTPException(status_code=400, detail='La comanda no tiene un total facturable.')
    doc.update({'status': 'draft', 'created_at': now, 'created_by': user['sub'], 'environment': config['environment'], 'provider': 'ARCA WSFEv1', 'cuit': config['cuit'], 'point_of_sale': config['point_of_sale']})
    await database['arca_invoices'].insert_one(doc)
    return doc

@router.post('/invoices/{invoice_id}/issue')
async def issue_invoice(invoice_id: str, _=Depends(require_admin)):
    raise HTTPException(status_code=501, detail='La autenticación WSAA y la consulta WSFEv1 están verificadas, pero la autorización FECAESolicitar todavía no está habilitada. No se generó ni simuló un CAE.')