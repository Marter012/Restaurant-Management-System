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
    await database['store_customers'].create_index('phone', unique=True)
    await database['store_customers'].create_index('token_hash', unique=True)
    await database['online_orders'].create_index('customer_id')
    await database['orders'].create_index([('cash_register_id', 1), ('parent_order_id', 1), ('order_number', -1)], name='orders_by_cash_register_number')
    await database['orders'].create_index([('parent_order_id', 1), ('additional_number', -1)], name='orders_by_parent_additional_number')
    await database['online_orders'].create_index('customer_phone_normalized')
    await database['online_orders'].create_index([('checkout_key', 1), ('updated_at', -1)])
    await database['online_orders'].create_index('expires_at')
