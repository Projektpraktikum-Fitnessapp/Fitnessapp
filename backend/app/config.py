from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql+psycopg://fitness:change-me@localhost:5432/fitness"


settings = Settings()
