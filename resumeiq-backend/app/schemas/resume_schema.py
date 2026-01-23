from typing import Optional, List, Dict, Any
from pydantic import BaseModel
from datetime import datetime

class ResumeBase(BaseModel):
    file_name: str

class ResumeCreate(ResumeBase):
    pass

class ResumeResponse(ResumeBase):
    id: int
    user_id: int
    file_path: str
    parsed_content: Optional[Dict[str, Any]] = None
    score: Optional[int] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

class ResumeAnalysisRequest(BaseModel):
    resume_id: int
    job_description: Optional[str] = None
