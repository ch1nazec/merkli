from app.database import Base

from datetime import datetime

from sqlalchemy import CheckConstraint, ForeignKey, String, func, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship


class User(Base):
    __tablename__ = 'user'

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    email: Mapped[str] = mapped_column(unique=True)
    password_hash: Mapped[str] = mapped_column(nullable=False)

    created_at: Mapped[datetime] = mapped_column(
                                            DateTime(timezone=True),
                                            server_default=func.now(),
                                        )

    is_active: Mapped[bool] = mapped_column(default=True)
    detail: Mapped["UserDetail"] = relationship(back_populates="user")


class UserDetail(Base):
    __tablename__ = 'user_detail'

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    username: Mapped[str] = mapped_column(String(100))

    first_name: Mapped[str] = mapped_column(String(50), nullable=False)
    last_name: Mapped[str] = mapped_column(String(50), nullable=False)
    bio: Mapped[str | None] = mapped_column(String(100), nullable=True)
    avatar: Mapped[str | None] = mapped_column(String(255), nullable=True)

    user_id: Mapped[int] = mapped_column(ForeignKey('user.id'))
    user: Mapped["User"] = relationship(back_populates="detail")


    def __str__(self) -> str:
        return f"{self.first_name}"


    __table_args__ = (
        CheckConstraint("char_length(username) >= 5", name="ck_user_detail_username_min_len"),
        CheckConstraint("char_length(username) <= 50", name="ck_user_detail_username_max_len"),
    )