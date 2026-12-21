from math import ceil

from app.db.models import Room
from app.exceptions.room import RoomNotFoundError
from app.repositories.room_repository import RoomRepository


class RoomService:
    def __init__(self, db):
        self.db = db
        self.repository = RoomRepository(db)

    # FUNCIONES AUXILIARES
    def _get_room_or_raise(self, room_id):
        room = self.repository.get_by_id(room_id)

        # Habitación no encontrada
        if room is None:
            raise RoomNotFoundError()

        return room

    # FUNCIONES CRUD
    def create(self, data):
        # Registrar habitación
        room = Room(
            name=data.name,
            description=data.description,
            capacity=data.capacity,
            location=data.location,
        )
        self.repository.create(room)
        self.db.commit()

        return room

    def get_available(self):
        return self.repository.get_available()

    def get_all(self):
        return self.repository.get_all()

    def get_page(self, page, page_size):
        rooms, total = self.repository.get_page(page, page_size)
        total_pages = ceil(total / page_size) if total else 0

        return {
            "items": rooms,
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": total_pages,
        }

    def get_by_id(self, room_id):
        return self._get_room_or_raise(room_id)

    def update(self, room_id, data):
        room = self._get_room_or_raise(room_id)

        # Actualizar campos
        room.name = data.name
        room.description = data.description
        room.capacity = data.capacity
        room.location = data.location
        room.is_active = data.is_active

        self.db.commit()

        return room

    def delete(self, room_id):
        room = self._get_room_or_raise(room_id)

        self.repository.delete(room)
        self.db.commit()
