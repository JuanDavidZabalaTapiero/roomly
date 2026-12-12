from .base import AppError


class RoomNotFoundError(AppError):
    default_message = "Habitación no encontrada"
    status_code = 404
    code = "ROOM_NOT_FOUND"
