from app.database import Base

from datetime import datetime

from sqlalchemy import ForeignKey, String, Integer, Text, func, DateTime, CheckConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship


class Message(Base):
    __tablename__ = 'messages'

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    sender_id: Mapped[int] = mapped_column(Integer, ForeignKey('user.id'))
    recipient_id: Mapped[int] = mapped_column(Integer, ForeignKey('user.id'))
    content: Mapped[str] = mapped_column(Text)

    __table_args__ = (
        CheckConstraint("sender_id != recipient_id", name='sender_recipient_isnt_equals'),
    )