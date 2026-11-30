from app.utils.dateZone import DateUtils
from app.services.base_service import BaseService
from app.repositories.cash_movement_repository import CashMovementRepository
from app.repositories.cash_register_repository import CashRegisterRepository
from app.repositories.order_repository import OrderRepository
from app.utils.object_id import validate_object_id
from app.utils.exceptions import NotFoundException

class CashMovementService(BaseService):

    def __init__(self):
        self.repository = CashMovementRepository()
        self.cash_register_repository = CashRegisterRepository()
        self.order_repository = OrderRepository()
        super().__init__(self.repository)

    async def _get_cash_register(self, cash_register_id):
        try:
            validate_object_id(cash_register_id)
            cash_register = await self.cash_register_repository.get_by_id(cash_register_id)
        except NotFoundException:
            raise NotFoundException('No se encontró la caja correspondiente al ID')
        if not cash_register:
            raise NotFoundException('No se encontró la caja correspondiente al ID')
        if cash_register['status_cash_register'] != 'open':
            raise NotFoundException('No se pueden registrar movimientos en una caja cerrada')
        return cash_register

    async def create(self, data, current_user_id):
        cash_register = await self._get_cash_register(data.cash_register_id)
        if data.order_id:
            if data.amount < 0:
                raise NotFoundException('El valor no puede ser negativo')
        elif data.amount <= 0:
            raise NotFoundException('El valor debe ser mayor a 0')
        amount = data.amount
        if data.order_id:
            try:
                validate_object_id(data.order_id)
                order = await self.order_repository.get_by_id(data.order_id)
            except NotFoundException:
                raise NotFoundException('No se encontró la orden correspondiente al ID')
            if not order:
                raise NotFoundException('No se encontró la orden correspondiente al ID')
            order_cash_register_id = order.get('cash_register_id')
            if order_cash_register_id and str(order_cash_register_id) != str(data.cash_register_id) and (data.category != 'refund'):
                raise NotFoundException('La orden no pertenece a la caja seleccionada')
        movement_data = data.model_dump(exclude_none=True)
        movement_data['amount'] = amount
        movement_data['user_id'] = str(current_user_id)
        if not movement_data.get('date'):
            movement_data['date'] = DateUtils.now_argentina()
        return await self.repository.create(movement_data)

    async def update(self, movement_id, data, current_user_id):
        old = await self.repository.get_by_id(movement_id)
        if not old:
            raise NotFoundException('Movimiento de caja no encontrado')
        update_data = data.model_dump(exclude_none=True, exclude_unset=True)
        update_data['updated_by_user_id'] = str(current_user_id)
        if 'amount' in update_data:
            if old.get('order_id'):
                if update_data['amount'] < 0:
                    raise NotFoundException('El valor no puede ser negativo')
            elif update_data['amount'] <= 0:
                raise NotFoundException('El valor debe ser mayor a 0')
        if 'order_id' in update_data:
            if update_data['order_id']:
                try:
                    validate_object_id(update_data['order_id'])
                    order = await self.order_repository.get_by_id(update_data['order_id'])
                except NotFoundException:
                    raise NotFoundException('No se encontró la orden correspondiente al ID')
                if not order:
                    raise NotFoundException('No se encontró la orden correspondiente al ID')
                selected_cash_register_id = update_data.get('cash_register_id', old.get('cash_register_id'))
                order_cash_register_id = order.get('cash_register_id')
                if order_cash_register_id and str(order_cash_register_id) != str(selected_cash_register_id):
                    raise NotFoundException('La orden no pertenece a la caja seleccionada')
        if 'cash_register_id' in update_data:
            await self._get_cash_register(update_data['cash_register_id'])
        return await self.repository.update(movement_id, update_data)

    async def update_order_movement(self, order_id, amount, method_payment, cash_register_id, current_user_id):
        cash_register = await self._get_cash_register(cash_register_id)
        try:
            validate_object_id(order_id)
            order = await self.order_repository.get_by_id(order_id)
        except NotFoundException:
            raise NotFoundException('No se encontró la orden correspondiente al ID')
        if not order:
            raise NotFoundException('No se encontró la orden correspondiente al ID')
        order_cash_register_id = order.get('cash_register_id')
        if order_cash_register_id and str(order_cash_register_id) != str(cash_register_id):
            raise NotFoundException('La orden no pertenece a la caja seleccionada')
        if amount < 0:
            raise NotFoundException('El valor no puede ser negativo')
        movement = await self.repository.get_sale_by_order_id(order_id)
        if not movement:
            raise NotFoundException('No se encontró el movimiento de la orden')
        update_data = {'amount': amount, 'method_payment': method_payment, 'cash_register_id': str(cash_register['id']), 'description': f"Venta pedido #{order['order_number']}", 'updated_by_user_id': str(current_user_id)}
        return await self.repository.update(movement['id'], update_data)

    async def deactivate_order_movement(self, order_id, current_user_id):
        try:
            validate_object_id(order_id)
        except NotFoundException:
            raise NotFoundException('No se encontró la orden correspondiente al ID')
        movement = await self.repository.get_sale_by_order_id(order_id)
        if not movement:
            raise NotFoundException('No se encontró el movimiento de venta de la orden')
        return await self.repository.update(movement['id'], {'status': False, 'updated_by_user_id': str(current_user_id)})

    async def delete_manual(self, movement_id, current_user_id):
        old = await self.repository.get_by_id(movement_id)
        if old.get('category') != 'manual' or old.get('order_id'):
            from fastapi import HTTPException, status
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='Solo se pueden eliminar movimientos manuales')
        return await self.repository.update(movement_id, {'status': False, 'updated_by_user_id': str(current_user_id)})