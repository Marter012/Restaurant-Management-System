from app.services.base_service import BaseService
from app.repositories.garnish_repository import GarnishRepository
from app.utils.exceptions import ConflictException

class GarnishService(BaseService):
    def __init__(self):
        super().__init__(GarnishRepository())

    @staticmethod
    def _key(value: str) -> str:
        return ' '.join((value or '').split()).casefold()

    async def create(self, data):
        name = ' '.join(data.name.split())
        if len(name) < 2:
            raise ConflictException('El nombre de la guarnición debe tener al menos 2 caracteres.')
        if any(self._key(row.get('name', '')) == self._key(name) for row in await self.repository.get_all()):
            raise ConflictException('Ya existe una guarnición con ese nombre.')
        return await self.repository.create({'name': name, 'name_key': self._key(name), 'status': data.status})

    async def update(self, garnish_id, data):
        current = await self.repository.get_by_id(garnish_id)
        payload = data.model_dump(exclude_none=True, exclude_unset=True)
        if 'name' in payload:
            payload['name'] = ' '.join(payload['name'].split())
            if len(payload['name']) < 2:
                raise ConflictException('El nombre de la guarnición debe tener al menos 2 caracteres.')
            payload['name_key'] = self._key(payload['name'])
            if any(row.get('id') != garnish_id and self._key(row.get('name', '')) == self._key(payload['name']) for row in await self.repository.get_all()):
                raise ConflictException('Ya existe una guarnición con ese nombre.')
        if not payload:
            return current
        return await self.repository.update(garnish_id, payload)
