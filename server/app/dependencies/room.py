from app.db.database import get_db
from app.services.room_service import RoomService
from fastapi import Depends


def get_room_service(db=Depends(get_db)):
    return RoomService(db)
