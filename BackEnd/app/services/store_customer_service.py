from __future__ import annotations
import hashlib
import secrets
from datetime import timedelta, timezone
from fastapi import HTTPException, Request
from pymongo.errors import DuplicateKeyError
from app.repositories.store_customer_repository import StoreCustomerRepository
from app.utils.password import hash_password, verify_password
from app.utils.dateZone import DateUtils

class StoreCustomerService:
    SESSION_MINUTES = 10

    def __init__(self, repository: StoreCustomerRepository | None=None) -> None:
        self.repository = repository or StoreCustomerRepository()

    @staticmethod
    def normalize_phone(value: str) -> str:
        return ''.join((char for char in str(value or '') if char.isdigit()))

    @staticmethod
    def _token_hash(token: str) -> str:
        return hashlib.sha256(token.encode('utf-8')).hexdigest()

    async def _issue_session(self, customer: dict, phone: str) -> dict:
        now = DateUtils.now_argentina()
        token = secrets.token_urlsafe(36)
        await self.repository.update(customer['_id'], {'token_hash': self._token_hash(token), 'token_expires_at': now + timedelta(minutes=self.SESSION_MINUTES), 'last_login_at': now})
        return {'token': token, 'customer_id': str(customer['_id']), 'first_name': customer.get('first_name', ''), 'last_name': customer.get('last_name', ''), 'phone': phone, 'location': customer.get('location', ''), 'expires_in': self.SESSION_MINUTES * 60}

    async def access(self, data) -> dict:
        phone = self.normalize_phone(data.phone)
        if len(phone) < 8 or len(phone) > 15:
            raise HTTPException(422, 'Ingresá un número de teléfono válido.')
        customer = await self.repository.get_by_phone(phone)
        invalid = HTTPException(status_code=401, detail='Teléfono o contraseña incorrectos.')
        if not customer or not customer.get('active', True) or not customer.get('password_hash'):
            raise invalid
        if not verify_password(data.password, customer['password_hash']):
            raise invalid
        return await self._issue_session(customer, phone)

    async def register(self, data) -> dict:
        phone = self.normalize_phone(data.phone)
        if len(phone) < 8 or len(phone) > 15:
            raise HTTPException(422, 'Ingresá un número de teléfono válido.')
        now = DateUtils.now_argentina()
        password_hash = hash_password(data.password)
        history_reset = False
        created_new = False
        customer = await self.repository.get_by_phone(phone)
        document = {'first_name': data.first_name.strip(), 'last_name': data.last_name.strip(), 'phone': phone, 'location': data.location.strip(), 'password_hash': password_hash, 'created_at': now, 'updated_at': now, 'active': True}
        if not customer:
            try:
                customer = await self.repository.create(document)
                created_new = True
            except DuplicateKeyError:
                customer = await self.repository.get_by_phone(phone)
                if not customer or customer.get('password_hash'):
                    raise HTTPException(status_code=409, detail='Ya existe una cuenta para ese teléfono. Iniciá sesión o comunicate con el comercio.')
        if customer and not created_new:
            if not customer.get('active', True):
                raise HTTPException(403, 'Esta cuenta no está activa. Comunicate con el establecimiento.')
            if customer.get('password_hash'):
                raise HTTPException(status_code=409, detail='Ya existe una cuenta para ese teléfono. Iniciá sesión.')
            # Old accounts trusted phone possession alone. Remove their old
            # linked orders and credentials before allowing password enrollment.
            history_reset = True
            await self.repository.detach_legacy_orders(str(customer['_id']))
            changed = await self.repository.customers.update_one(
                {'_id': customer['_id'], 'password_hash': {'$exists': False}},
                {'$set': document, '$unset': {'token_hash': '', 'token_expires_at': ''}},
            )
            if not changed.modified_count:
                raise HTTPException(status_code=409, detail='La cuenta cambió durante el registro. Intentá iniciar sesión.')
            customer.update(document)
        response = await self._issue_session(customer, phone)
        response['legacy_history_reset'] = history_reset
        return response

    async def change_password(self, data, request: Request) -> dict:
        customer = await self.get_from_request(request)
        if not customer:
            raise HTTPException(401, 'La sesión venció. Volvé a iniciar sesión.')
        if not verify_password(data.current_password, customer.get('password_hash', '')):
            raise HTTPException(400, 'La contraseña actual es incorrecta.')
        if data.current_password == data.new_password:
            raise HTTPException(422, 'La nueva contraseña debe ser diferente.')
        await self.repository.update_password(customer['_id'], hash_password(data.new_password))
        return {'success': True, 'message': 'La contraseña fue actualizada. Iniciá sesión nuevamente.'}

    async def delete_account(self, request: Request) -> dict:
        customer = await self.get_from_request(request)
        if not customer:
            raise HTTPException(401, 'La sesión venció. Volvé a iniciar sesión.')
        deleted = await self.repository.unlink_and_delete_account(customer['_id'])
        if not deleted:
            raise HTTPException(404, 'La cuenta ya no existe.')
        return {'deleted': True, 'orders_preserved': True}

    async def get_from_request(self, request: Request):
        authorization = request.headers.get('Authorization', '')
        scheme, _, token = authorization.partition(' ')
        if scheme.lower() != 'bearer' or not token:
            return None
        customer = await self.repository.get_by_token_hash(self._token_hash(token))
        if not customer:
            return None
        expires_at = customer.get('token_expires_at')
        if not expires_at:
            raise HTTPException(status_code=401, detail='La sesión del cliente ha expirado.')
        if expires_at.tzinfo is None:
            expires_at = expires_at.replace(tzinfo=timezone.utc)
        if expires_at <= DateUtils.now_argentina().astimezone(timezone.utc):
            raise HTTPException(status_code=401, detail='La sesión del cliente ha expirado.')
        return customer

    async def me(self, request: Request) -> dict:
        customer = await self.get_from_request(request)
        if not customer:
            raise HTTPException(401, 'La sesión venció. Volvé a iniciar sesión.')
        expires_at = customer.get('token_expires_at')
        return {'first_name': customer.get('first_name', ''), 'last_name': customer.get('last_name', ''), 'phone': customer.get('phone', ''), 'location': customer.get('location', ''), 'expires_at': expires_at.isoformat() if expires_at else None}

    async def update_account(self, data, request: Request) -> dict:
        customer = await self.get_from_request(request)
        if not customer:
            raise HTTPException(401, 'La sesión venció. Volvé a iniciar sesión.')
        changes = {'first_name': data.first_name.strip(), 'last_name': data.last_name.strip(), 'location': data.location.strip(), 'updated_at': DateUtils.now_argentina()}
        await self.repository.update(customer['_id'], changes)
        return {'first_name': changes['first_name'], 'last_name': changes['last_name'], 'phone': customer.get('phone', ''), 'location': changes['location']}

    async def orders(self, request: Request) -> list[dict]:
        customer = await self.get_from_request(request)
        if not customer:
            raise HTTPException(401, 'Iniciá sesión nuevamente para consultar tus compras.')
        phone = self.normalize_phone(customer.get('phone', ''))
        documents = await self.repository.find_orders_for_customer(str(customer['_id']), phone, self.normalize_phone)
        rows = []
        now = DateUtils.now_argentina()
        for order in documents:
            expires_at = order.get('payment_expires_at')
            if order.get('payment_status') == 'pending':
                if expires_at is None:
                    created_at = order.get('created_at')
                    if created_at is not None:
                        if created_at.tzinfo is None:
                            created_at = created_at.replace(tzinfo=timezone.utc)
                        expires_at = created_at + timedelta(minutes=30)
                if expires_at is not None:
                    if expires_at.tzinfo is None:
                        expires_at = expires_at.replace(tzinfo=timezone.utc)
                    expires_at = expires_at.astimezone(timezone.utc)
                    if expires_at <= now.astimezone(timezone.utc):
                        continue
            elif expires_at is not None:
                if expires_at.tzinfo is None:
                    expires_at = expires_at.replace(tzinfo=timezone.utc)
                expires_at = expires_at.astimezone(timezone.utc)
            created = order.get('created_at')
            if created is not None and hasattr(created, 'tzinfo'):
                if created.tzinfo is None:
                    created = created.replace(tzinfo=timezone.utc)
                created = created.astimezone(timezone.utc)
            requested_at = order.get('refund_requested_at')
            rows.append({'order_number': order.get('order_number'), 'created_at': created.isoformat() if hasattr(created, 'isoformat') else str(created or ''), 'total': order.get('total', 0), 'items': [{'name': item.get('name', ''), 'quantity': item.get('quantity', 0)} for item in order.get('items', [])], 'payment_status': order.get('payment_status', 'pending'), 'status': order.get('status', ''), 'refund_status': order.get('refund_status', ''), 'refund_requested_at': requested_at.isoformat() if hasattr(requested_at, 'isoformat') else None, 'payment_provider': order.get('payment_provider'), 'payment_method': order.get('payment_method'), 'checkout_url': order.get('checkout_url'), 'payment_expires_at': expires_at.isoformat() if expires_at is not None else None})
        return rows
store_customer_service = StoreCustomerService()
