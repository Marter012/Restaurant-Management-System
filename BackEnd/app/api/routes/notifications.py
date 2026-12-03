import json
import asyncio
from datetime import datetime, timezone
from typing import Literal
from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, Field, HttpUrl, field_validator
from app.database.connection import database
from app.api.dependencies.auth import require_admin
from app.config.settings import settings
from app.websocket.manager import manager
from app.services.rate_limit_service import enforce_request_limit

router = APIRouter(prefix='/notifications', tags=['Notifications'])

class PushSubscription(BaseModel):
    endpoint: HttpUrl
    keys: dict[str, str]

    @field_validator('endpoint')
    @classmethod
    def require_secure_push_endpoint(cls, value):
        if value.scheme != 'https':
            raise ValueError('El endpoint de notificaciones debe usar HTTPS.')
        return value

    @field_validator('keys')
    @classmethod
    def validate_subscription_keys(cls, value):
        if not all(isinstance(value.get(key), str) and 8 <= len(value[key]) <= 200 for key in ('p256dh', 'auth')):
            raise ValueError('Las claves de suscripción no son válidas.')
        return value

class NotificationPayload(BaseModel):
    title: str = Field(min_length=1, max_length=80)
    body: str = Field(min_length=1, max_length=240)
    url: str = Field(default='/', max_length=500)
    category: Literal['commercial', 'transactional'] = 'commercial'
    audience: Literal['all_subscribers'] = 'all_subscribers'

    @field_validator('url')
    @classmethod
    def require_relative_target(cls, value):
        path = value.strip() or '/'
        if not path.startswith('/') or path.startswith('//') or '\\' in path:
            raise ValueError('El enlace debe ser una ruta interna de la aplicación.')
        return path

@router.get('/public-key')
async def public_key():
    return {'public_key': settings.VAPID_PUBLIC_KEY or None}

@router.post('/subscriptions')
async def save_subscription(data: PushSubscription, request: Request):
    endpoint = str(data.endpoint)
    await enforce_request_limit(request, 'store-push-subscribe', endpoint, ip_limit=30, identity_limit=10)
    await database['push_subscriptions'].update_one(
        {'endpoint': endpoint},
        {'$set': {'endpoint': endpoint, 'keys': data.keys, 'updated_at': datetime.now(timezone.utc)}},
        upsert=True,
    )
    return {'subscribed': True}

@router.delete('/subscriptions')
async def delete_subscription(data: PushSubscription):
    await database['push_subscriptions'].delete_one({'endpoint': str(data.endpoint)})
    return {'subscribed': False}

@router.post('/management-subscriptions')
async def save_management_subscription(data: PushSubscription, current_user=Depends(require_admin)):
    endpoint = str(data.endpoint)
    await database['management_push_subscriptions'].update_one(
        {'endpoint': endpoint},
        {'$set': {'endpoint': endpoint, 'keys': data.keys, 'user_id': str(current_user['sub']), 'updated_at': datetime.now(timezone.utc)}},
        upsert=True,
    )
    return {'subscribed': True}

@router.delete('/management-subscriptions')
async def delete_management_subscription(data: PushSubscription, current_user=Depends(require_admin)):
    await database['management_push_subscriptions'].delete_one({'endpoint': str(data.endpoint), 'user_id': str(current_user['sub'])})
    return {'subscribed': False}

@router.get('/status')
async def status(current_user=Depends(require_admin)):
    storefront_count, management_count = await asyncio.gather(
        database['push_subscriptions'].count_documents({}),
        database['management_push_subscriptions'].count_documents({}),
    )
    return {'push_configured': bool(settings.VAPID_PUBLIC_KEY and settings.VAPID_PRIVATE_KEY and settings.VAPID_SUBJECT), 'subscribers': storefront_count, 'storefront_subscribers': storefront_count, 'management_subscribers': management_count}

@router.get('/history')
async def notification_history(include_deleted: bool = False, current_user=Depends(require_admin)):
    query = {} if include_deleted else {'deleted_at': None}
    cursor = database['notification_history'].find(query).sort('created_at', -1).limit(200)
    records = []
    async for item in cursor:
        item['_id'] = str(item['_id'])
        records.append(item)
    return records

async def _send(data: NotificationPayload):
    if not (settings.VAPID_PUBLIC_KEY and settings.VAPID_PRIVATE_KEY and settings.VAPID_SUBJECT):
        raise HTTPException(status_code=503, detail='Push web no está configurado. Definí las variables VAPID en el backend.')
    try:
        from pywebpush import webpush
    except ImportError:
        raise HTTPException(status_code=503, detail='Falta instalar la dependencia pywebpush en el backend.')

    message = {
        'type': 'STORE_PUSH_NOTIFICATION', 'title': data.title, 'body': data.body,
        'url': data.url, 'category': data.category,
        'timestamp': datetime.now(timezone.utc).isoformat(),
    }
    await manager.broadcast_store_notification(message)
    sent = failed = 0
    cursor = database['push_subscriptions'].find({})
    async for subscription in cursor:
        try:
            await asyncio.to_thread(
                webpush,
                subscription_info={'endpoint': subscription['endpoint'], 'keys': subscription['keys']},
                data=json.dumps({'title': data.title, 'body': data.body, 'url': data.url, 'category': data.category}),
                vapid_private_key=settings.VAPID_PRIVATE_KEY,
                vapid_claims={'sub': settings.VAPID_SUBJECT},
                ttl=60 * 60,
            )
            sent += 1
        except Exception as exc:
            failed += 1
            if getattr(exc, 'response', None) is not None and getattr(exc.response, 'status_code', None) in (404, 410):
                await database['push_subscriptions'].delete_one({'_id': subscription['_id']})
    return sent, failed

async def notify_management_order_created(order: dict) -> None:
    """Send a privacy-preserving background alert to opted-in Management PWAs."""
    if not (settings.VAPID_PUBLIC_KEY and settings.VAPID_PRIVATE_KEY and settings.VAPID_SUBJECT):
        return
    try:
        from pywebpush import webpush
    except ImportError:
        return
    order_number = order.get('order_number')
    payload = json.dumps({'title': 'Nueva comanda', 'body': f'Ingresó la comanda #{order_number}.' if order_number else 'Ingresó una nueva comanda.', 'url': '/orders', 'category': 'transactional'})
    stale = []
    cursor = database['management_push_subscriptions'].find({})
    async for subscription in cursor:
        try:
            await asyncio.to_thread(
                webpush,
                subscription_info={'endpoint': subscription['endpoint'], 'keys': subscription['keys']},
                data=payload,
                vapid_private_key=settings.VAPID_PRIVATE_KEY,
                vapid_claims={'sub': settings.VAPID_SUBJECT},
                ttl=60 * 60,
            )
        except Exception as exc:
            status_code = getattr(getattr(exc, 'response', None), 'status_code', None)
            if status_code in (404, 410):
                stale.append(subscription['_id'])
    if stale:
        await database['management_push_subscriptions'].delete_many({'_id': {'$in': stale}})

@router.post('/send')
async def send_notification(data: NotificationPayload, current_user=Depends(require_admin)):
    sent, failed = await _send(data)
    now = datetime.now(timezone.utc)
    result = await database['notification_history'].insert_one({
        'title': data.title, 'body': data.body, 'url': data.url,
        'category': data.category, 'audience': data.audience,
        'sent': sent, 'failed': failed, 'created_at': now, 'deleted_at': None,
    })
    return {'id': str(result.inserted_id), 'sent': sent, 'failed': failed}

@router.post('/{notification_id}/resend')
async def resend_notification(notification_id: str, current_user=Depends(require_admin)):
    if not ObjectId.is_valid(notification_id):
        raise HTTPException(status_code=400, detail='Identificador de notificación inválido.')
    previous = await database['notification_history'].find_one({'_id': ObjectId(notification_id)})
    if not previous:
        raise HTTPException(status_code=404, detail='No se encontró la notificación.')
    payload = NotificationPayload(
        title=previous['title'], body=previous['body'], url=previous.get('url', '/'),
        category=previous.get('category', 'commercial'), audience='all_subscribers',
    )
    sent, failed = await _send(payload)
    now = datetime.now(timezone.utc)
    result = await database['notification_history'].insert_one({
        'title': payload.title, 'body': payload.body, 'url': payload.url,
        'category': payload.category, 'audience': payload.audience,
        'sent': sent, 'failed': failed, 'created_at': now, 'deleted_at': None,
        'resent_from': notification_id,
    })
    return {'id': str(result.inserted_id), 'sent': sent, 'failed': failed}

@router.delete('/{notification_id}')
async def delete_notification(notification_id: str, current_user=Depends(require_admin)):
    if not ObjectId.is_valid(notification_id):
        raise HTTPException(status_code=400, detail='Identificador de notificación inválido.')
    result = await database['notification_history'].update_one(
        {'_id': ObjectId(notification_id), 'deleted_at': None},
        {'$set': {'deleted_at': datetime.now(timezone.utc)}},
    )
    if not result.modified_count:
        raise HTTPException(status_code=404, detail='La notificación no existe o ya fue eliminada.')
    return {'deleted': True}
