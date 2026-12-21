from datetime import datetime

from pydantic import BaseModel, ConfigDict


class RoomCreate(BaseModel):
    name: str
    description: str | None = None
    capacity: int
    location: str


class RoomUpdate(BaseModel):
    name: str
    description: str | None
    capacity: int
    location: str
    is_active: bool


class RoomResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    description: str | None
    capacity: int
    location: str
    is_active: bool
    created_at: datetime


class RoomPageResponse(BaseModel):
    items: list[RoomResponse]
    total: int
    page: int
    page_size: int
    total_pages: int
