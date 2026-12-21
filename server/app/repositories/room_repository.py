from app.db.models import Room
from sqlalchemy import func, select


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

    def get_page(self, page, page_size):
        total_stmt = select(func.count()).select_from(Room)
        total = self.db.scalar(total_stmt) or 0

        rooms_stmt = (
            select(Room)
            .order_by(Room.id)
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        rooms = self.db.scalars(rooms_stmt).all()

        return rooms, total

    def get_by_id(self, id):
        return self.db.get(Room, id)

    def delete(self, room):
        self.db.delete(room)
