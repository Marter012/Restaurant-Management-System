from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field, field_validator
from app.schema.base_schema import MongoModel
from app.schema.order_item_schema import OrderItemLoad, OrderItemResponse
from app.schema.payment_schema import PaymentMethod, PaymentStatus, PaymentSplit

class OrderCreate(BaseModel):
    order_number: int
    customer_name: str
    customer_phone: str | None = Field(default=None, max_length=30)
    items: list[OrderItemLoad]
    method_payment: PaymentMethod
    status_payment: PaymentStatus
    delivery_time: str
    cash_register_id: str | None = None
    status: bool = True
    discount_type: Literal['percent', 'amount'] | None = None
    discount_value: float = Field(default=0, ge=0)
    extra_items: list[dict] = Field(default_factory=list)
    payments: list[PaymentSplit] = Field(default_factory=list)
    confirmed_out_of_stock: bool = False
    observation: str | None = None
    parent_order_id: str | None = None
    source: Literal['admin', 'online'] = 'admin'
    online_order_id: str | None = None

    @field_validator('customer_phone', mode='before')
    @classmethod
    def validate_customer_phone(cls, value):
        phone = str(value or '').strip()
        digits = ''.join(character for character in phone if character.isdigit())
        if phone and (not all(character.isdigit() or character in '+- ()' for character in phone) or not (8 <= len(digits) <= 15)):
            raise ValueError('El teléfono debe contener entre 8 y 15 dígitos y usar un formato válido.')
        return phone or None

class OrderUpdate(BaseModel):
    order_number: int | None = None
    customer_name: str | None = None
    customer_phone: str | None = Field(default=None, max_length=30)
    items: list[OrderItemLoad] | None = None
    method_payment: PaymentMethod | None = None
    status_payment: PaymentStatus | None = None
    delivery_time: str | None = None
    cash_register_id: str | None = None
    status: bool | None = None
    discount_type: Literal['percent', 'amount'] | None = None
    discount_value: float | None = Field(default=None, ge=0)
    extra_items: list[dict] | None = None
    payments: list[PaymentSplit] | None = None
    observation: str | None = None

    @field_validator('customer_phone', mode='before')
    @classmethod
    def validate_customer_phone(cls, value):
        phone = str(value or '').strip()
        digits = ''.join(character for character in phone if character.isdigit())
        if phone and (not all(character.isdigit() or character in '+- ()' for character in phone) or not (8 <= len(digits) <= 15)):
            raise ValueError('El teléfono debe contener entre 8 y 15 dígitos y usar un formato válido.')
        return phone or None

class OrderResponse(MongoModel):
    order_number: int
    customer_name: str
    customer_phone: str | None = Field(default=None, max_length=30)
    items: list[OrderItemResponse]
    method_payment: PaymentMethod
    status_payment: PaymentStatus
    delivery_time: str
    cash_register_id: str | None = None
    status: bool = True
    total_price: float
    created_at: datetime
    discount_type: str | None = None
    discount_value: float = 0
    extra_items: list[dict] = Field(default_factory=list)
    payments: list[PaymentSplit] = Field(default_factory=list)
    stock_deducted: bool = True
    out_of_stock_confirmed: bool = False
    out_of_stock_confirmed_by_user_id: str | None = None
    observation: str | None = None
    parent_order_id: str | None = None
    additional_number: int | None = None
    source: Literal['admin', 'online'] = 'admin'
    online_order_id: str | None = None