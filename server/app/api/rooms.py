from app.dependencies.room import get_room_service
from app.dependencies.user import require_admin
from app.schemas.room import RoomCreate, RoomResponse, RoomUpdate
from fastapi import APIRouter, Depends, status

router = APIRouter(prefix="/api/rooms")


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# RUTAS PÚBLICAS
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


@router.get("/", response_model=list[RoomResponse])
def get_available(service=Depends(get_room_service)):
    return service.get_available()


@router.get("/{room_id}", response_model=RoomResponse)
def get(room_id: int, service=Depends(get_room_service)):
    return service.get_by_id(room_id)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# RUTAS SOLO PARA ADMIN
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


@router.get("/admin/all", response_model=list[RoomResponse])
def get_all(
    admin=Depends(require_admin),
    service=Depends(get_room_service),
):
    return service.get_all()


@router.post("/", response_model=RoomResponse, status_code=status.HTTP_201_CREATED)
def create(
    data: RoomCreate,
    admin=Depends(require_admin),
    service=Depends(get_room_service),
):
    return service.create(data)


@router.put("/{room_id}", response_model=RoomResponse)
def update(
    room_id: int,
    data: RoomUpdate,
    admin=Depends(require_admin),
    service=Depends(get_room_service),
):
    return service.update(room_id, data)


@router.delete("/{room_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete(
    room_id: int,
    admin=Depends(require_admin),
    service=Depends(get_room_service),
):
    service.delete(room_id)
