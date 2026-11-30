import base64
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
import httpx
from cryptography.hazmat.primitives import hashes, serialization
from cryptography import x509
from cryptography.hazmat.primitives.serialization import pkcs7
from app.services.arca_security_service import decrypt_bytes
WSAA_URLS = {'homologacion': 'https://wsaahomo.afip.gov.ar/ws/services/LoginCms', 'produccion': 'https://wsaa.afip.gov.ar/ws/services/LoginCms'}
WSFE_URLS = {'homologacion': 'https://wswhomo.afip.gov.ar/wsfev1/service.asmx', 'produccion': 'https://servicios1.afip.gov.ar/wsfev1/service.asmx'}
SOAP_NS = 'http://schemas.xmlsoap.org/soap/envelope/'
FE_NS = 'http://ar.gov.afip.dif.FEV1/'

def _local_name(tag: str) -> str:
    return tag.rsplit('}', 1)[-1]

def _find_text(root: ET.Element, name: str) -> str | None:
    for element in root.iter():
        if _local_name(element.tag) == name and element.text:
            return element.text.strip()
    return None

def _build_tra(service: str='wsfe') -> bytes:
    now = datetime.now(timezone.utc)
    root = ET.Element('loginTicketRequest', version='1.0')
    header = ET.SubElement(root, 'header')
    ET.SubElement(header, 'uniqueId').text = str(int(now.timestamp()))
    ET.SubElement(header, 'generationTime').text = (now - timedelta(minutes=5)).isoformat(timespec='seconds')
    ET.SubElement(header, 'expirationTime').text = (now + timedelta(hours=12)).isoformat(timespec='seconds')
    ET.SubElement(root, 'service').text = service
    return ET.tostring(root, encoding='utf-8', xml_declaration=True)

def _signed_tra(tra: bytes, certificate_bytes: bytes, private_key_bytes: bytes, passphrase: str | None) -> str:
    try:
        try:
            cert = x509.load_pem_x509_certificate(certificate_bytes)
        except ValueError:
            cert = x509.load_der_x509_certificate(certificate_bytes)
        try:
            key = serialization.load_pem_private_key(private_key_bytes, password=passphrase.encode() if passphrase else None)
        except ValueError:
            key = serialization.load_der_private_key(private_key_bytes, password=passphrase.encode() if passphrase else None)
        signature = pkcs7.PKCS7SignatureBuilder().set_data(tra).add_signer(cert, key, hashes.SHA256()).sign(serialization.Encoding.DER, [pkcs7.PKCS7Options.Binary])
        return base64.b64encode(signature).decode('ascii')
    except Exception as exc:
        raise RuntimeError('No se pudo firmar la solicitud de autenticación de ARCA.') from exc

async def request_access_ticket(config: dict, passphrase: str | None=None) -> dict:
    cert = decrypt_bytes(config['certificate_encrypted'])
    key = decrypt_bytes(config['private_key_encrypted'])
    cms = _signed_tra(_build_tra('wsfe'), cert, key, passphrase)
    envelope = '<?xml version="1.0" encoding="UTF-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><loginCms><in0>' + cms + '</in0></loginCms></soap:Body></soap:Envelope>'
    async with httpx.AsyncClient(timeout=35) as client:
        response = await client.post(WSAA_URLS[config['environment']], content=envelope.encode('utf-8'), headers={'Content-Type': 'text/xml; charset=utf-8', 'SOAPAction': '""'})
    response.raise_for_status()
    root = ET.fromstring(response.text)
    login_response = _find_text(root, 'loginCmsReturn')
    if not login_response:
        fault = _find_text(root, 'faultstring') or 'ARCA no devolvió un ticket de acceso.'
        raise RuntimeError(fault)
    ta_root = ET.fromstring(login_response)
    token = _find_text(ta_root, 'token')
    sign = _find_text(ta_root, 'sign')
    expiration = _find_text(ta_root, 'expirationTime')
    if not token or not sign or (not expiration):
        raise RuntimeError('La respuesta WSAA no contiene un ticket completo.')
    return {'token': token, 'sign': sign, 'expiration': expiration}

async def get_last_authorized(config: dict, ticket: dict) -> int:
    body = f"<ar:FECompUltimoAutorizado><ar:Auth><ar:Token>{ticket['token']}</ar:Token><ar:Sign>{ticket['sign']}</ar:Sign><ar:Cuit>{config['cuit']}</ar:Cuit></ar:Auth><ar:PtoVta>{config['point_of_sale']}</ar:PtoVta><ar:CbteTipo>11</ar:CbteTipo></ar:FECompUltimoAutorizado>"
    envelope = f'<soap:Envelope xmlns:soap="{SOAP_NS}" xmlns:ar="{FE_NS}"><soap:Header/><soap:Body>{body}</soap:Body></soap:Envelope>'
    async with httpx.AsyncClient(timeout=35) as client:
        response = await client.post(WSFE_URLS[config['environment']], content=envelope.encode('utf-8'), headers={'Content-Type': 'text/xml; charset=utf-8', 'SOAPAction': f'"{FE_NS}FECompUltimoAutorizado"'})
    response.raise_for_status()
    root = ET.fromstring(response.text)
    errors = [_find_text(root, 'Msg')]
    if any((_local_name(node.tag) == 'Errors' for node in root.iter())):
        raise RuntimeError('ARCA rechazó la consulta del último comprobante: ' + '; '.join((x for x in errors if x)))
    value = _find_text(root, 'CbteNro')
    if value is None:
        raise RuntimeError('WSFEv1 respondió sin número de último comprobante autorizado.')
    return int(value)