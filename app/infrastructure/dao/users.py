from dao.base import BaseDAO
from app.infrastructure.database.users import User


class UserDAO(BaseDAO):
    model = User

    