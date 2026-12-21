from app.core.security import create_access_token
from app.db.models.enums import UserRole
from app.dependencies.user import (
    get_current_user,
    get_user_service,
    require_admin,
    require_self_or_admin,
)
from app.schemas.user import (
    TokenResponse,
    UserCreate,
    UserLogin,
    UserPageResponse,
    UserResponse,
    UserUpdate,
)
from fastapi import APIRouter, Depends, HTTPException, Query, status

router = APIRouter(prefix="/api/users")


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# RUTAS PÚBLICAS
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


@router.post("/login", response_model=TokenResponse)
def login(data: UserLogin, service=Depends(get_user_service)):
    user = service.authenticate(data.email, data.password)
    return {"access_token": create_access_token(user.id), "token_type": "bearer"}


@router.post("/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def create(data: UserCreate, service=Depends(get_user_service)):
    return service.create(data)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# RUTAS PARA USUARIOS AUTENTICADOS
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


@router.get("/me", response_model=UserResponse)
def get_me(current_user=Depends(get_current_user)):
    return current_user


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# RUTAS SOLO PARA ADMIN
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


@router.get("/", response_model=list[UserResponse])
def get_all(admin=Depends(require_admin), service=Depends(get_user_service)):
    return service.get_all()


@router.get("/paginated", response_model=UserPageResponse)
def get_paginated(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
    admin=Depends(require_admin),
    service=Depends(get_user_service),
):
    return service.get_page(page, page_size)


# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# RUTAS PARA EL PROPIETARIO O UN ADMIN
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


def ensure_role_change_allowed(current_user, data: UserUpdate):
    if current_user.role != UserRole.ADMIN and data.role != current_user.role:
        forbidden_role_change = HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permiso para cambiar el rol de la cuenta",
        )
        raise forbidden_role_change


@router.get("/{user_id}", response_model=UserResponse)
def get(
    user_id: int,
    current_user=Depends(require_self_or_admin),
    service=Depends(get_user_service),
):
    return service.get_by_id(user_id)


@router.put("/{user_id}", response_model=UserResponse)
def update(
    user_id: int,
    data: UserUpdate,
    current_user=Depends(require_self_or_admin),
    service=Depends(get_user_service),
):
    ensure_role_change_allowed(current_user, data)
    return service.update(user_id, data)


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete(
    user_id: int,
    current_user=Depends(require_self_or_admin),
    service=Depends(get_user_service),
):
    service.delete(user_id)
