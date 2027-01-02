from pydantic import BaseModel, field_validator, Field, EmailStr


class SUserRegister(BaseModel):
    email: EmailStr = Field(..., description='Электронная почта')
    password: str = Field(..., min_length=5, max_length=50, description='Пароль от 5 до 50')
    password_check: str = Field(..., min_length=5, max_length=50, description='Пароль от 5 до 50')


class SUserAuth(BaseModel):
    email: EmailStr = Field(..., description='Эл. почта')
    password: str = Field(..., min_length=5, max_length=50, description='Пароль от 5 до 50')