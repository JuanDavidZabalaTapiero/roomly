from app.db.models import User
from sqlalchemy import func, select


class UserRepository:
    def __init__(self, db):
        self.db = db

    def create(self, user):
        self.db.add(user)
        return user

    def get_all(self):
        stmt = select(User).order_by(User.id)
        return self.db.scalars(stmt).all()

    def get_page(self, page, page_size):
        total_stmt = select(func.count()).select_from(User)
        total = self.db.scalar(total_stmt) or 0

        users_stmt = (
            select(User)
            .order_by(User.id)
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        users = self.db.scalars(users_stmt).all()

        return users, total

    def get_by_id(self, id):
        return self.db.get(User, id)

    def get_by_email(self, email):
        stmt = select(User).where(User.email == email)
        return self.db.scalar(stmt)

    def delete(self, user):
        self.db.delete(user)
