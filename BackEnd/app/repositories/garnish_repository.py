from app.repositories.base_repository import BaseRepository
from app.database.connection import database

class GarnishRepository(BaseRepository):
    def __init__(self):
        super().__init__(database['garnishes'])
