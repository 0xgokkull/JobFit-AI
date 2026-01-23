from typing import Optional
from pydantic import BaseModel
from datetime import datetime
from app.schemas.job_schema import JobResponse

class ApplicationBase(BaseModel):
    job_id: int
    resume_id: Optional[int] = None

class ApplicationCreate(ApplicationBase):
    pass

class ApplicationUpdate(BaseModel):
    status: str

class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    resume_id: Optional[int]
    status: str
    applied_at: datetime
    # job: Optional[JobResponse] = None # Can include nested objects if needed

    class Config:
        from_attributes = True
