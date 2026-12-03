import hmac
import hashlib
import json
import logging
import os
from datetime import datetime, timezone
from uuid import uuid4
from fastapi import APIRouter, Query, WebSocket, WebSocketDisconnect
from app.repositories.user_repository import UserRepository
from app.database.connection import database
from app.utils.jwt import decode_access_token
from app.websocket.manager import manager
router = APIRouter(tags=['WebSocket'])
logger = logging.getLogger(__name__)
user_repository = UserRepository()
agent_collection = database['print_agents']
ALLOWED_PRINT_ACTIONS = {'health', 'print', 'config_get', 'config_update', 'queue', 'printer_status', 'status', 'printers', 'test_print', 'jobs', 'cancel_job', 'history', 'open_queue'}

def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()

async def _reject_socket(websocket: WebSocket, message_type: str, error: str) -> None:
    try:
        await manager.send_to(websocket, {'type': message_type, 'error': error, 'timestamp': utc_now()})
    except Exception:
        pass
    try:
        await websocket.close(code=1008, reason=error[:120])
    except Exception:
        pass

async def _authenticate_browser(websocket: WebSocket, message: dict) -> None:
    if manager.get_role(websocket) != 'pending':
        await _reject_socket(websocket, 'AUTH_ERROR', 'La conexión ya fue autenticada.')
        return
    token = message.get('token')
    if not isinstance(token, str) or not token.strip():
        await _reject_socket(websocket, 'AUTH_ERROR', 'Falta el token de acceso.')
        return
    try:
        claims = decode_access_token(token.strip())
        user_id = claims.get('sub')
        if not user_id:
            raise ValueError('El token no contiene un usuario válido.')
        user = await user_repository.get_by_id(str(user_id))
        if not user or not user.get('status', False):
            raise ValueError('El usuario está inactivo o no existe.')
        if int(claims.get('auth_version', 0)) != int(user.get('auth_version', 0)):
            raise ValueError('La sesión fue invalidada.')
        current_claims = {'sub': str(user.get('id', user_id)), 'username': user.get('username', ''), 'role': user.get('role', ''), 'exp': claims.get('exp')}
        if not manager.authenticate_client(websocket, current_claims):
            raise ValueError('No se pudo autenticar esta conexión.')
    except Exception:
        logger.warning('Se rechazó la autenticación de un cliente WebSocket.')
        await _reject_socket(websocket, 'AUTH_ERROR', 'La sesión no es válida. Iniciá sesión nuevamente.')
        return
    await manager.send_to(websocket, {'type': 'AUTHENTICATED', 'timestamp': utc_now()})

async def _register_print_agent(websocket: WebSocket, message: dict) -> None:
    if manager.get_role(websocket) != 'pending':
        await _reject_socket(websocket, 'PRINT_AGENT_AUTH_ERROR', 'La conexión ya fue registrada.')
        return
    device_id = message.get('device_id')
    device_token = message.get('device_token')
    if not isinstance(device_id, str) or not isinstance(device_token, str):
        logger.warning('Se rechazó la autenticación del Print Agent.')
        await _reject_socket(websocket, 'PRINT_AGENT_AUTH_ERROR', 'Faltan las credenciales del dispositivo.')
        return
    record = await agent_collection.find_one({'device_id': device_id, 'status': 'active'})
    token_hash = hashlib.sha256(device_token.encode('utf-8')).hexdigest()
    if not record or not hmac.compare_digest(record.get('token_hash', ''), token_hash):
        await _reject_socket(websocket, 'PRINT_AGENT_AUTH_ERROR', 'Credenciales de dispositivo inválidas o revocadas.')
        return
    if not manager.register_agent(websocket, device_id, record['tenant_id']):
        await _reject_socket(websocket, 'PRINT_AGENT_AUTH_ERROR', 'No se pudo registrar el dispositivo.')
        return
    await agent_collection.update_one({'device_id': device_id}, {'$set': {'last_seen': datetime.now(timezone.utc)}})
    await manager.send_to(websocket, {'type': 'PRINT_AGENT_REGISTERED', 'device_id': device_id, 'timestamp': utc_now()})
    cached_status = manager.agent_statuses.get(device_id)
    if cached_status is not None:
        await manager.send_to(websocket, {'type': 'PRINT_STATUS', 'device_id': device_id, 'data': cached_status, 'timestamp': utc_now()})

async def handle_message(websocket: WebSocket, message: dict) -> None:
    message_type = message.get('type')
    if message_type == 'ping':
        await manager.send_to(websocket, {'type': 'pong', 'timestamp': utc_now()})
        return
    if message_type == 'AUTHENTICATE':
        await _authenticate_browser(websocket, message)
        return
    if message_type == 'REGISTER_PRINT_SERVER':
        await _register_print_agent(websocket, message)
        return
    if message_type == 'SUBSCRIBE_PUBLIC_STORE':
        if manager.get_role(websocket) != 'pending':
            await _reject_socket(websocket, 'STORE_SUBSCRIPTION_ERROR', 'La conexión ya fue registrada.')
            return
        # This role is deliberately read-only and can receive only redacted
        # storefront invalidation events from ConnectionManager.broadcast().
        if not manager.set_role(websocket, 'public_store'):
            await _reject_socket(websocket, 'STORE_SUBSCRIPTION_ERROR', 'No se pudo iniciar la suscripción pública.')
            return
        await manager.send_to(websocket, {'type': 'PUBLIC_STORE_SUBSCRIBED', 'timestamp': utc_now()})
        return
    if message_type == 'PRINT_STATUS':
        if manager.get_role(websocket) != 'print_agent':
            return
        status = message.get('data')
        if not isinstance(status, dict):
            return
        status['agent_connected'] = True
        claims = manager.user_claims.get(websocket) or {}
        device_id = claims.get('device_id')
        owner_id = claims.get('sub')
        if not device_id or not owner_id:
            return
        manager.agent_statuses[device_id] = status
        await agent_collection.update_one({'device_id': device_id, 'status': 'active'}, {'$set': {'last_seen': datetime.now(timezone.utc)}})
        for client_socket, client_claims in list(manager.user_claims.items()):
            if manager.get_role(client_socket) == 'client':
                await manager.send_to(client_socket, {'type': 'PRINT_STATUS', 'device_id': device_id, 'data': status, 'timestamp': utc_now()})
        return
    if message_type == 'PRINT_AGENT_REQUEST':
        if not manager.is_client_authenticated(websocket):
            request_id = message.get('request_id')
            if isinstance(request_id, str) and request_id:
                await manager.send_to(websocket, {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': False, 'error': 'La sesión no está autenticada o expiró.'})
            else:
                await _reject_socket(websocket, 'AUTH_ERROR', 'La sesión no está autenticada.')
            return
        request_id = message.get('request_id')
        action = message.get('action')
        payload = message.get('payload', {})
        if not isinstance(request_id, str) or not request_id:
            return
        if not isinstance(action, str) or action not in ALLOWED_PRINT_ACTIONS:
            await manager.send_to(websocket, {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': False, 'error': 'La operación del Print Agent no está permitida.'})
            return
        if not isinstance(payload, dict):
            await manager.send_to(websocket, {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': False, 'error': 'Los datos de la operación no son válidos.'})
            return
        agents = manager.get_agents()
        requested_device = message.get('device_id')
        target = next(((device_id, socket) for device_id, socket in agents if device_id == requested_device), None) if requested_device else (agents[0] if agents else None)
        if target is None:
            await manager.send_to(websocket, {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': False, 'error': 'No hay un Print Agent conectado al backend.'})
            return
        selected_device, print_server = target
        if not manager.register_agent_request(request_id, websocket, selected_device):
            await manager.send_to(websocket, {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': False, 'error': 'No se pudo registrar la solicitud de impresión.'})
            return
        delivered = await manager.send_to(print_server, {'type': 'PRINT_AGENT_COMMAND', 'request_id': request_id, 'source_client_id': manager.get_client_id(websocket), 'device_id': selected_device, 'action': action, 'payload': payload, 'timestamp': utc_now()})
        if not delivered:
            manager.pending_agent_requests.pop(request_id, None)
            await manager.send_to(websocket, {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': False, 'error': 'No se pudo enviar la operación al Print Agent.'})
        return
    if message_type == 'PRINT_AGENT_RESULT':
        if manager.get_role(websocket) != 'print_agent':
            return
        request_id = message.get('request_id')
        if not isinstance(request_id, str) or not request_id:
            return
        claims = manager.user_claims.get(websocket) or {}
        if not manager.agent_owns_request(request_id, str(claims.get('device_id', ''))):
            return
        result = {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': bool(message.get('success'))}
        if 'response' in message:
            result['response'] = message['response']
        if 'error' in message:
            result['error'] = str(message['error'])
        await manager.send_agent_response(request_id, result)
        return
    if message_type == 'PRINT_REQUEST':
        message['type'] = 'PRINT_AGENT_REQUEST'
        message['action'] = 'print'
        message['payload'] = {'ticket': message.get('ticket', '')}
        await handle_message(websocket, message)

@router.websocket('/ws')
async def websocket_endpoint(websocket: WebSocket, client_id: str | None=Query(default=None)):
    client_id = client_id or str(uuid4())
    await manager.connect(websocket, client_id)
    try:
        while True:
            raw_message = await websocket.receive_text()
            try:
                message = json.loads(raw_message)
            except (json.JSONDecodeError, TypeError):
                continue
            if isinstance(message, dict):
                await handle_message(websocket, message)
    except WebSocketDisconnect:
        pass
    except RuntimeError as exc:
        if 'WebSocket is not connected' not in str(exc):
            pass
    except Exception:
        pass
    finally:
        was_print_server = manager.get_role(websocket) in {'print_server', 'print_agent'}
        claims = manager.user_claims.get(websocket) or {}
        owner_id = claims.get('sub')
        device_id = claims.get('device_id')
        manager.disconnect(websocket)
        if was_print_server:
            if device_id:
                await manager.fail_agent_requests(device_id, 'El Print Agent se desconectó del backend.')
            status = {'agent_connected': False, 'connected': False, 'online': False, 'status': 'DISCONNECTED', 'status_message': 'El Print Agent no está conectado.', 'printer': '', 'printer_type': '', 'driver': None, 'server': None, 'queue_count': 0, 'jobs': [], 'agent_queue_count': 0}
            for client_socket, client_claims in list(manager.user_claims.items()):
                if manager.get_role(client_socket) == 'client':
                    await manager.send_to(client_socket, {'type': 'PRINT_STATUS', 'device_id': device_id, 'data': status, 'timestamp': utc_now()})
