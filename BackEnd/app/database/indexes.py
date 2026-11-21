from app.database.connection import (
    users_collection,
    password_reset_collection,
    cash_register_collection,
    cash_movement_collection,
)


async def create_indexes():

    await users_collection.create_index(
        "username",
        unique=True
    )

    await users_collection.create_index(
        "email",
        unique=True
    )

    await password_reset_collection.create_index(
        "expires_at",
        expireAfterSeconds=0
    )

    # Índices para las consultas de auditoría de caja.
    await cash_register_collection.create_index(
        "opened_by_user_id"
    )

    await cash_register_collection.create_index(
        "closed_by_user_id"
    )

    await cash_movement_collection.create_index(
        "user_id"
    )

    await cash_movement_collection.create_index(
        "updated_by_user_id"
    )

    from app.database.connection import database
    await database["audit_logs"].create_index("created_at")

    # Consultas y prevención de colisiones en pedidos online.
    await database["online_orders"].create_index("external_reference", unique=True, sparse=True)
    await database["online_orders"].create_index("created_at")
    await database["online_orders"].create_index("status")

    from app.database.connection import database
    await database["store_customers"].create_index("phone", unique=True)
    await database["store_customers"].create_index("token_hash", unique=True)
    await database["online_orders"].create_index("customer_id")

    # Acelera la asignación del siguiente número de comanda por caja.
    await database["orders"].create_index(
        [("cash_register_id", 1), ("parent_order_id", 1), ("order_number", -1)],
        name="orders_by_cash_register_number",
    )
    await database["orders"].create_index(
        [("parent_order_id", 1), ("additional_number", -1)],
        name="orders_by_parent_additional_number",
    )

    # Asociación rápida de compras de invitado con cuentas registradas por teléfono.
    await database["online_orders"].create_index("customer_phone_normalized")
    await database["online_orders"].create_index([("checkout_key", 1), ("updated_at", -1)])
    await database["online_orders"].create_index("expires_at")
