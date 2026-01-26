from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base
from app.routes import auth_routes, jobs_routes, resume_routes, admin_routes
from app.middleware.error_handler import global_exception_handler
# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.PROJECT_VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:3000",  # Alternative frontend port
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Middleware
app.add_exception_handler(Exception, global_exception_handler)

# Routes
app.include_router(auth_routes.router, prefix=f"{settings.API_V1_STR}/auth", tags=["authentication"])
app.include_router(jobs_routes.router, prefix=f"{settings.API_V1_STR}/jobs", tags=["jobs"])
app.include_router(resume_routes.router, prefix=f"{settings.API_V1_STR}/resume", tags=["resume"])
app.include_router(admin_routes.router, prefix=f"{settings.API_V1_STR}/admin", tags=["admin"])

@app.get("/")
def root():
    return {"message": "Welcome to ResumeIQ API"}
