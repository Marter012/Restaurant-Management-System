from pydantic import BaseModel, Field
from app.schema.base_schema import MongoModel

class GarnishCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    status: bool = True

class GarnishUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=80)
    status: bool | None = None

class GarnishResponse(GarnishCreate, MongoModel):
    pass
