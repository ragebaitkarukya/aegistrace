"""
Engine configuration using pydantic-settings.
Loads from environment variables and .env file.
"""

from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """AegisTrace Engine configuration."""

    # Database
    database_url: str = "sqlite:///./aegistrace.db"

    # Redis (for future async task queue)
    redis_url: str = "redis://localhost:6379/0"

    # Engine
    engine_host: str = "0.0.0.0"
    engine_port: int = 8000

    # Anomaly detection
    kill_threshold: float = 0.8
    warning_threshold: float = 0.3
    high_threshold: float = 0.6

    # Security
    secret_key: str = "change-this-to-a-random-secret"

    # Dashboard CORS
    dashboard_origin: str = "http://localhost:3001"

    model_config = {
        "env_prefix": "AEGIS_",
        "env_file": ".env",
        "env_file_encoding": "utf-8",
    }


settings = Settings()
