from app.database.connection import users_collection, password_reset_collection, cash_register_collection, cash_movement_collection

async def create_indexes():
    from app.database.connection import print_agents_collection, print_agent_pairings_collection
    await print_agents_collection.create_index('device_id', unique=True)
    await print_agents_collection.create_index('tenant_id')
    await print_agent_pairings_collection.create_index('expires_at', expireAfterSeconds=0)
    await print_agent_pairings_collection.create_index('code_hash', unique=True)
    from app.database.connection import database
    await database['print_agent_enrollment_attempts'].create_index('expires_at', expireAfterSeconds=0)
    await users_collection.create_index('username', unique=True)
    await users_collection.create_index('email', unique=True)
    await password_reset_collection.create_index('expires_at', expireAfterSeconds=0)
    await cash_register_collection.create_index('opened_by_user_id')
    await cash_register_collection.create_index('closed_by_user_id')
    await cash_movement_collection.create_index('user_id')
    await cash_movement_collection.create_index('updated_by_user_id')
    from app.database.connection import database
    await database['audit_logs'].create_index('created_at')
    await database['online_orders'].create_index('external_reference', unique=True, sparse=True)
    await database['online_orders'].create_index('created_at')
    await database['online_orders'].create_index('status')
    from app.database.connection import database
    customers = database['store_customers']
    await customers.create_index('phone', unique=True)
    # Upgrade the old non-sparse unique index in place. MongoDB rejects a
    # create_index call that changes options under the same generated name.
    existing_token_index = next(
        (index for index in await customers.list_indexes().to_list(length=None)
         if index.get('key') == {'token_hash': 1}),
        None,
    )
    if existing_token_index and not (
        existing_token_index.get('unique') is True
        and existing_token_index.get('sparse') is True
    ):
        await customers.drop_index(existing_token_index['name'])
    await customers.create_index('token_hash', unique=True, sparse=True)
    await database['online_orders'].create_index('customer_id')
    await database['orders'].create_index([('cash_register_id', 1), ('parent_order_id', 1), ('order_number', -1)], name='orders_by_cash_register_number')
    await database['orders'].create_index([('parent_order_id', 1), ('additional_number', -1)], name='orders_by_parent_additional_number')
    await database['online_orders'].create_index('customer_phone_normalized')
    await database['online_orders'].create_index([('checkout_key', 1), ('updated_at', -1)])
    await database['online_orders'].create_index('expires_at')
    await database['security_rate_limits'].create_index('expires_at', expireAfterSeconds=0)
    await database['auth_sessions'].create_index('expires_at', expireAfterSeconds=0)
    await database['auth_sessions'].create_index([('user_id', 1), ('token_hash', 1)], unique=True)
    # Force an interactive login after rollout for tokens issued before
    # auth_version checks were introduced.
    await users_collection.update_many({'auth_version': {'$exists': False}}, {'$set': {'auth_version': 1}})
    await database['management_push_subscriptions'].create_index('endpoint', unique=True)
    # Revoke legacy customer sessions that were issued using phone-only access.
    await database['store_customers'].update_many({'password_hash': {'$exists': False}}, {'$unset': {'token_hash': '', 'token_expires_at': ''}})

    await database['garnishes'].create_index('name_key', unique=True)
