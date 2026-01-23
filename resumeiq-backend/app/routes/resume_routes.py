from typing import List, Optional
import os
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, Body
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.core.config import settings
from app.models.user_model import User
from app.models.resume_model import Resume
from app.utils.file_handler import FileHandler
from app.services.parsing_service import ParsingService
from app.services.ai_service import AIService
from app.services.match_service import MatchService
from app.services.job_service import JobService
from app.schemas.resume_schema import ResumeResponse, ResumeAnalysisRequest
from app.schemas.job_schema import JobResponse

router = APIRouter()

@router.post("/upload", response_model=ResumeResponse)
async def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not FileHandler.allowed_file(file.filename):
        raise HTTPException(status_code=400, detail="Invalid file type")

    # Create user-specific directory
    user_upload_dir = os.path.join(settings.UPLOAD_DIR, str(current_user.id))
    file_path = os.path.join(user_upload_dir, file.filename)
    
    # Save file
    saved_path = await FileHandler.save_upload_file(file, file_path)
    
    # Create DB record
    new_resume = Resume(
        user_id=current_user.id,
        file_path=saved_path,
        file_name=file.filename,
        parsed_content={}, # Empty initially
        score=0
    )
    db.add(new_resume)
    db.commit()
    db.refresh(new_resume)
    
    return new_resume

@router.post("/{resume_id}/parse")
def parse_resume(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == current_user.id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    parser = ParsingService()
    extension = FileHandler.get_file_extension(resume.file_name)
    parsed_text = parser.parse_resume(resume.file_path, extension)
    
    # Update DB
    resume.parsed_content = {"raw_text": parsed_text}
    db.commit()
    
    return {"message": "Resume parsed successfully", "text_preview": parsed_text[:200]}

@router.post("/{resume_id}/analyze")
def analyze_resume(
    resume_id: int,
    request: ResumeAnalysisRequest = Body(...), # job_description optional
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == current_user.id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
        
    raw_text = resume.parsed_content.get("raw_text", "")
    if not raw_text:
         raise HTTPException(status_code=400, detail="Resume must be parsed first")

    # Call AI Service
    ai_service = AIService()
    analysis_result = ai_service.analyze_resume(raw_text, request.job_description)
    
    # Update DB with analysis (merging with existing parsed_content)
    updated_content = resume.parsed_content.copy()
    updated_content.update(analysis_result)
    resume.parsed_content = updated_content
    
    # Update scores if present
    if "score" in analysis_result:
        resume.score = analysis_result["score"]
        
    db.commit()
    
    return analysis_result

@router.get("/{resume_id}/matches", response_model=List[JobResponse])
def match_jobs(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == current_user.id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    # Get all jobs (in a real app, you'd filter/vector search)
    all_jobs = JobService.get_jobs(db, limit=50)
    
    # Simple matching logic (placeholder)
    # In real world: use MatchService to compare embeddings/skills
    matched_jobs = []
    
    raw_text = resume.parsed_content.get("raw_text", "").lower()
    
    for job in all_jobs:
        # Basic keyword match count
        score = 0
        if job.skills:
            for skill in job.skills:
                if isinstance(skill, str) and skill.lower() in raw_text:
                    score += 10
        
        if score > 0: # Only return jobs with some match
             matched_jobs.append(job)
             
    return matched_jobs

@router.get("/{resume_id}/report")
def get_report(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
     resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == current_user.id).first()
     if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
        
     return {
         "resume_id": resume.id,
         "score": resume.score,
         "analysis": resume.parsed_content,
         "download_url": f"/download/{resume.id}" # specific download endpoint would handle file serving
     }
