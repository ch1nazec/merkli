import enum

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path


ENV_PATH = Path(__file__).resolve().parent.parent / ".env"


class LogLevel(str, enum.Enum):
    NOTSET = "NOTSET"
    DEBUG = "DEBUG"
    INFO = "INFO"
    WARNING = "WARNING"
    ERROR = "ERROR"
    FATAL = "FATAL"


class Settings(BaseSettings):
    postgres_db: str = Field(validate_default='POSTGRES_DB')
    postgres_user: str = Field(validate_default='POSTGRES_USER')
    postgres_password: str = Field(validate_default='POSTGRES_PASSWORD')
    postgres_host: str = Field(validate_default='POSTGRES_HOST')
    postgres_port: int = Field(validate_default='POSTGRES_PORT')

    SECRET_KEY: str = Field(validate_default='SECRET_KEY')
    ALGORITHM: str = Field(validate_default='ALGORITHM')


    @property
    def line_of_db(self):
        return f'postgresql+asyncpg://{self.postgres_user}:{self.postgres_password}@{self.postgres_host}:{self.postgres_port}/{self.postgres_db}'

    model_config = SettingsConfigDict(
        env_file=ENV_PATH,
        env_file_encoding='utf-8',
        extra='ignore',)
    