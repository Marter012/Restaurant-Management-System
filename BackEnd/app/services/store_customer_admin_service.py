from __future__ import annotations

import re
from datetime import datetime
from bson import ObjectId
from fastapi import HTTPException
from app.database.connection import database


def _digits(value: object) -> str:
    return re.sub(r'\D', '', str(value or ''))


def _date(value):
    return value.isoformat() if isinstance(value, datetime) else value


def _order_payload(order: dict) -> dict:
    items = []
    for item in order.get('items', []) or []:
        items.append({key: item.get(key) for key in (
            'name', 'quantity', 'unit_price', 'line_total', 'garnish',
            'removed_ingredients', 'note',
        ) if item.get(key) is not None})
    return {
        'id': str(order.get('_id', '')),
        'order_number': order.get('order_number'),
        'customer_name': order.get('customer_name', ''),
        'phone': order.get('phone', ''),
        'email': order.get('email'),
        'fulfillment': order.get('fulfillment'),
        'address': order.get('address'),
        'pickup_time': order.get('pickup_time'),
        'note': order.get('note'),
        'items': items,
        'total': order.get('total', 0),
        'currency': order.get('currency', 'ARS'),
        'payment_status': order.get('payment_status', 'pending'),
        'payment_provider': order.get('payment_provider'),
        'payment_method': order.get('payment_method'),
        'status': order.get('status', ''),
        'refund_status': order.get('refund_status'),
        'refund_requested_at': _date(order.get('refund_requested_at')),
        'created_at': _date(order.get('created_at')),
        'updated_at': _date(order.get('updated_at')),
        'payment_expires_at': _date(order.get('payment_expires_at')),
        'administrative_order_number': order.get('administrative_order_number'),
    }


async def list_customer_phones() -> list[dict]:
    orders = database['online_orders']
    customers = database['store_customers']
    pipeline = [
        {'$match': {'customer_phone_normalized': {'$type': 'string', '$ne': ''}}},
        {'$group': {'_id': '$customer_phone_normalized', 'order_count': {'$sum': 1}, 'last_order_at': {'$max': '$created_at'}}},
    ]
    records: dict[str, dict] = {}
    async for item in orders.aggregate(pipeline):
        phone = _digits(item.get('_id'))
        if 8 <= len(phone) <= 15:
            records[phone] = {
                'phone': phone, 'order_count': item['order_count'],
                'last_order_at': _date(item.get('last_order_at')), 'has_account': False,
            }

    # Include older orders that predate customer_phone_normalized without
    # relying on MongoDB's newer $regexReplace aggregation operator.
    legacy_query = {
        '$and': [
            {'$or': [
                {'customer_phone_normalized': {'$exists': False}},
                {'customer_phone_normalized': None},
                {'customer_phone_normalized': ''},
            ]},
            {'phone': {'$exists': True, '$nin': ['', None]}},
        ]
    }
    async for order in orders.find(legacy_query, {'phone': 1, 'created_at': 1}):
        phone = _digits(order.get('phone'))
        if not 8 <= len(phone) <= 15:
            continue
        record = records.setdefault(phone, {
            'phone': phone, 'order_count': 0, 'last_order_at': None, 'has_account': False,
        })
        record['order_count'] += 1
        created_at = _date(order.get('created_at'))
        if created_at and (record['last_order_at'] is None or created_at > record['last_order_at']):
            record['last_order_at'] = created_at
    async for customer in customers.find({}, {'phone': 1}):
        phone = _digits(customer.get('phone'))
        if len(phone) < 8 or len(phone) > 15:
            continue
        records.setdefault(phone, {'phone': phone, 'order_count': 0, 'last_order_at': None, 'has_account': False})
        records[phone]['has_account'] = True
    return sorted(records.values(), key=lambda item: (item['last_order_at'] or '', item['phone']), reverse=True)


async def list_orders_for_phone(phone: str) -> list[dict]:
    normalized = _digits(phone)
    if len(normalized) < 8 or len(normalized) > 15:
        raise HTTPException(status_code=422, detail='El teléfono no es válido.')
    orders = database['online_orders']
    matching = [order async for order in orders.find({'customer_phone_normalized': normalized})]
    # Match legacy formatted phone values, for example +54 351-123-4567.
    phone_pattern = r'^\D*' + r'\D*'.join(re.escape(digit) for digit in normalized) + r'\D*$'
    legacy_query = {
        '$and': [
            {'$or': [
                {'customer_phone_normalized': {'$exists': False}},
                {'customer_phone_normalized': None},
                {'customer_phone_normalized': ''},
            ]},
            {'phone': {'$regex': phone_pattern}},
        ]
    }
    matching.extend([order async for order in orders.find(legacy_query)])
    matching.sort(key=lambda order: _date(order.get('created_at')) or '', reverse=True)
    return [_order_payload(order) for order in matching]
