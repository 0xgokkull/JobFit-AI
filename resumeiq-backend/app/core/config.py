import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    PROJECT_NAME: str = "ResumeIQ API"
    PROJECT_VERSION: str = "1.0.0"
    
    API_V1_STR: str = "/api"
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://user:password@localhost/resumeiq")
    
    # Security
    SECRET_KEY: str = os.getenv("SECRET_KEY", "your-secret-key-please-change-in-production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 1 week
    
    # Uploads
    UPLOAD_DIR: str = os.path.join(os.getcwd(), "uploads", "resumes")
    MAX_UPLOAD_SIZE: int = 5 * 1024 * 1024  # 5MB
    ALLOWED_EXTENSIONS: set = {"pdf", "docx", "doc"}
    
    # AI Service
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    
    class Config:
        case_sensitive = True

settings = Settings()
