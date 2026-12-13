from app.db.models import Room
from sqlalchemy import select


class RoomRepository:
    def __init__(self, db):
        self.db = db

    def create(self, room):
        self.db.add(room)
        return room

    def get_available(self):
        stmt = select(Room).where(Room.is_active.is_(True)).order_by(Room.id)
        return self.db.scalars(stmt).all()

    def get_all(self):
        stmt = select(Room).order_by(Room.id)
        return self.db.scalars(stmt).all()

    def get_by_id(self, id):
        return self.db.get(Room, id)

    def delete(self, room):
        self.db.delete(room)
