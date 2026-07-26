import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "DOME — Data Center Optimization & Monitoring Engine Backend"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"

    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./aura_energy.db")

    # Environment
    APP_ENV: str = os.getenv("APP_ENV", "development")
    DEBUG: bool = os.getenv("DEBUG", "True").lower() == "true"
    FRONTEND_ORIGIN: str = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000,http://localhost:5173")

    # Thresholds
    THERMAL_WARNING_THRESHOLD_C: float = 65.0
    THERMAL_CRITICAL_THRESHOLD_C: float = 72.0
    POWER_WARNING_THRESHOLD_KW: float = 24.0

    # LLM Provider Configuration
    LLM_PROVIDER: str = os.getenv("LLM_PROVIDER", "openrouter")
    OLLAMA_BASE_URL: str = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
    OLLAMA_MODEL: str = os.getenv("OLLAMA_MODEL", "llama3")
    OPENROUTER_API_KEY: str = os.getenv("OPENROUTER_API_KEY", "")
    OPENROUTER_MODEL: str = os.getenv("OPENROUTER_MODEL", "inclusionai/ling-3.0-flash:free")

    # ML Model Artifact Directory
    MODEL_ARTIFACT_DIR: str = os.getenv("MODEL_ARTIFACT_DIR", "ml/artifacts")

    class Config:
        case_sensitive = True

settings = Settings()
