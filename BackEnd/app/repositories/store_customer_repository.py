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

    async def update_password(self, customer_id: Any, password_hash: str) -> None:
        await self.customers.update_one(
            {'_id': customer_id},
            {'$set': {'password_hash': password_hash}, '$unset': {'token_hash': '', 'token_expires_at': ''}},
        )

    async def get_by_token_hash(self, token_hash: str) -> dict | None:
        return await self.customers.find_one({'token_hash': token_hash, 'active': True})

    async def detach_legacy_orders(self, customer_id: str) -> int:
        result = await self.online_orders.update_many({'customer_id': customer_id}, {'$unset': {'customer_id': ''}})
        return int(result.modified_count)

    async def unlink_and_delete_account(self, customer_id: Any) -> bool:
        # Preserve every order and its customer phone/name as transaction
        # history; only remove the account relationship and customer profile.
        await self.online_orders.update_many(
            {'customer_id': str(customer_id)},
            {'$unset': {'customer_id': ''}},
        )
        result = await self.customers.delete_one({'_id': customer_id})
        return result.deleted_count == 1

    async def find_orders_for_customer(self, customer_id: str, normalized_phone: str, normalize) -> list[dict]:
        cursor = self.online_orders.find({'customer_id': customer_id}).sort('created_at', -1).limit(100)
        return [order async for order in cursor]
