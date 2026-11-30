from __future__ import annotations
from typing import Any
from app.database.connection import database

class StoreCustomerRepository:

    def __init__(self) -> None:
        self.customers = database['store_customers']
        self.online_orders = database['online_orders']

    async def get_by_phone(self, phone: str) -> dict | None:
        return await self.customers.find_one({'phone': phone})

    async def create(self, document: dict) -> Any:
        result = await self.customers.insert_one(document)
        document['_id'] = result.inserted_id
        return document

    async def update(self, customer_id: Any, changes: dict) -> None:
        await self.customers.update_one({'_id': customer_id}, {'$set': changes})

    async def get_by_token_hash(self, token_hash: str) -> dict | None:
        return await self.customers.find_one({'token_hash': token_hash, 'active': True})

    async def attach_guest_orders(self, customer_id: str, normalized_phone: str, normalize=None) -> int:
        result = await self.online_orders.update_many({'customer_phone_normalized': normalized_phone, '$or': [{'customer_id': {'$exists': False}}, {'customer_id': None}, {'customer_id': ''}, {'customer_id': customer_id}]}, {'$set': {'customer_id': customer_id}})
        return int(result.modified_count)

    async def find_orders_for_customer(self, customer_id: str, normalized_phone: str, normalize) -> list[dict]:
        cursor = self.online_orders.find({'phone': {'$exists': True, '$ne': ''}}).sort('created_at', -1).limit(500)
        matched: dict[str, dict] = {}
        async for order in cursor:
            owner = order.get('customer_id')
            if owner not in (None, '', customer_id):
                continue
            if normalize(str(order.get('phone', ''))) != normalized_phone:
                continue
            order['customer_id'] = customer_id
            matched[str(order.get('_id'))] = order
        linked_cursor = self.online_orders.find({'customer_id': customer_id}).sort('created_at', -1).limit(500)
        async for order in linked_cursor:
            matched[str(order.get('_id'))] = order
        return sorted(matched.values(), key=lambda row: row.get('created_at') or 0, reverse=True)[:100]