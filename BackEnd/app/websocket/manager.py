from __future__ import annotations
import time
from typing import Any
from fastapi import WebSocket

class ConnectionManager:

    def __init__(self) -> None:
        self.active_connections: dict[WebSocket, str] = {}
        self.roles: dict[WebSocket, str] = {}
        self.user_claims: dict[WebSocket, dict[str, Any]] = {}
        self.print_server: WebSocket | None = None  # legacy compatibility
        self.print_server_status: dict[str, Any] | None = None
        self.agent_connections: dict[str, WebSocket] = {}
        self.agent_owners: dict[str, str] = {}
        self.agent_statuses: dict[str, dict[str, Any]] = {}
        self.pending_agent_requests: dict[str, tuple[WebSocket, float, str]] = {}

    async def connect(self, websocket: WebSocket, client_id: str) -> None:
        await websocket.accept()
        self.active_connections[websocket] = client_id
        self.roles[websocket] = 'pending'

    def disconnect(self, websocket: WebSocket) -> bool:
        was_print_server = self.print_server is websocket
        device_id = next((key for key, value in self.agent_connections.items() if value is websocket), None)
        self.active_connections.pop(websocket, None)
        self.roles.pop(websocket, None)
        self.user_claims.pop(websocket, None)
        for request_id, (requester, _created_at, _device_id) in list(self.pending_agent_requests.items()):
            if requester is websocket:
                self.pending_agent_requests.pop(request_id, None)
        if was_print_server:
            self.print_server = None
            self.print_server_status = None
        if device_id:
            self.agent_connections.pop(device_id, None)
            self.agent_owners.pop(device_id, None)
            self.agent_statuses.pop(device_id, None)
        return was_print_server

    def get_client_id(self, websocket: WebSocket) -> str | None:
        return self.active_connections.get(websocket)

    def get_role(self, websocket: WebSocket) -> str | None:
        return self.roles.get(websocket)

    def set_role(self, websocket: WebSocket, role: str) -> bool:
        if websocket not in self.active_connections:
            return False
        if role == 'print_server':
            current = self.get_print_server()
            if current is not None and current is not websocket:
                return False
            self.print_server = websocket
        self.roles[websocket] = role
        return True

    def register_agent(self, websocket: WebSocket, device_id: str, owner_id: str) -> bool:
        if websocket not in self.active_connections or self.roles.get(websocket) != 'pending':
            return False
        previous = self.agent_connections.get(device_id)
        if previous is not None and previous is not websocket:
            self.disconnect(previous)
        self.agent_connections[device_id] = websocket
        self.agent_owners[device_id] = owner_id
        self.roles[websocket] = 'print_agent'
        self.user_claims[websocket] = {'sub': owner_id, 'device_id': device_id}
        return True

    def agent_is_connected(self, device_id: str) -> bool:
        return device_id in self.agent_connections and self.agent_connections[device_id] in self.active_connections

    def get_agents_for_owner(self, owner_id: str) -> list[tuple[str, WebSocket]]:
        return [(device_id, socket) for device_id, socket in self.agent_connections.items() if self.agent_owners.get(device_id) == owner_id and socket in self.active_connections]

    def get_agents(self) -> list[tuple[str, WebSocket]]:
        return [(device_id, socket) for device_id, socket in self.agent_connections.items() if socket in self.active_connections]

    async def close_agent(self, device_id: str, reason: str) -> None:
        socket = self.agent_connections.get(device_id)
        if socket is not None:
            try:
                await socket.close(code=1008, reason=reason[:120])
            except Exception:
                self.disconnect(socket)

    def authenticate_client(self, websocket: WebSocket, claims: dict[str, Any]) -> bool:
        if websocket not in self.active_connections or self.roles.get(websocket) != 'pending':
            return False
        self.user_claims[websocket] = claims
        self.roles[websocket] = 'client'
        return True

    def is_client_authenticated(self, websocket: WebSocket) -> bool:
        if self.roles.get(websocket) != 'client':
            return False
        claims = self.user_claims.get(websocket) or {}
        expiration = claims.get('exp')
        if expiration is not None:
            try:
                if float(expiration) <= time.time():
                    return False
            except (TypeError, ValueError):
                return False
        return bool(claims.get('sub'))

    def get_print_server(self) -> WebSocket | None:
        websocket = self.print_server
        if websocket is None:
            return None
        if websocket not in self.active_connections or self.roles.get(websocket) != 'print_server':
            self.print_server = None
            self.print_server_status = None
            return None
        return websocket

    def set_print_server_status(self, status: dict[str, Any] | None) -> None:
        self.print_server_status = status

    def register_agent_request(self, request_id: str, requester: WebSocket, device_id: str) -> bool:
        self._remove_expired_requests()
        if not request_id or request_id in self.pending_agent_requests:
            return False
        if requester not in self.active_connections or not self.is_client_authenticated(requester):
            return False
        self.pending_agent_requests[request_id] = (requester, time.monotonic(), device_id)
        return True

    async def send_agent_response(self, request_id: str, message: dict[str, Any]) -> bool:
        pending = self.pending_agent_requests.pop(request_id, None)
        if pending is None:
            return False
        requester, _created_at, _device_id = pending
        return await self.send_to(requester, message)

    def agent_owns_request(self, request_id: str, device_id: str) -> bool:
        pending = self.pending_agent_requests.get(request_id)
        return bool(pending and pending[2] == device_id)

    async def fail_agent_requests(self, device_id: str, error: str) -> None:
        for request_id, (requester, _created_at, target_device) in list(self.pending_agent_requests.items()):
            if target_device == device_id:
                self.pending_agent_requests.pop(request_id, None)
                await self.send_to(requester, {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': False, 'error': error})

    async def fail_pending_agent_requests(self, error: str) -> None:
        pending = list(self.pending_agent_requests.items())
        self.pending_agent_requests.clear()
        for request_id, (requester, _created_at, _device_id) in pending:
            await self.send_to(requester, {'type': 'PRINT_AGENT_RESPONSE', 'request_id': request_id, 'success': False, 'error': error})

    def _remove_expired_requests(self, max_age_seconds: int=90) -> None:
        cutoff = time.monotonic() - max_age_seconds
        for request_id, (_requester, created_at, _device_id) in list(self.pending_agent_requests.items()):
            if created_at < cutoff:
                self.pending_agent_requests.pop(request_id, None)

    async def send_to(self, websocket: WebSocket | None, message: dict[str, Any]) -> bool:
        if websocket is None or websocket not in self.active_connections:
            return False
        try:
            await websocket.send_json(message)
            return True
        except Exception:
            return False

    async def send_to_client(self, client_id: str | None, message: dict[str, Any]) -> bool:
        if not client_id:
            return False
        for websocket, current_client_id in list(self.active_connections.items()):
            if current_client_id == client_id and self.roles.get(websocket) == 'client':
                return await self.send_to(websocket, message)
        return False

    async def broadcast_store_notification(self, message: dict[str, Any]) -> None:
        """Deliver only the explicitly public notification payload to storefront sockets."""
        for websocket, role in list(self.roles.items()):
            if role not in {'client', 'public_store'}:
                continue
            try:
                await websocket.send_json(message)
            except Exception:
                self.disconnect(websocket)

    async def broadcast(self, message: dict[str, Any]) -> None:
        allowed_roles = {'client', 'print_server', 'public_store'}
        public_resources = {
            'product', 'promotion', 'cash_register', 'settings',
            'stock_movement', 'store', 'catalog',
        }
        disconnected: list[WebSocket] = []
        for websocket in list(self.active_connections):
            role = self.roles.get(websocket)
            if role not in allowed_roles:
                continue
            outgoing = message
            # Public storefront sockets receive invalidation events only.
            # They must refetch through public endpoints; internal documents,
            # costs, customer data and administrative fields are never exposed.
            if role == 'public_store':
                if message.get('type') != 'DATA_CHANGED' or message.get('resource') not in public_resources:
                    continue
                outgoing = {
                    'type': 'STORE_DATA_CHANGED',
                    'resource': message.get('resource'),
                    'action': message.get('action'),
                    'timestamp': message.get('timestamp'),
                }
            try:
                await websocket.send_json(outgoing)
            except Exception:
                disconnected.append(websocket)
        for websocket in disconnected:
            self.disconnect(websocket)
manager = ConnectionManager()
