from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.job_schema import JobResponse
from app.schemas.application_schema import ApplicationCreate, ApplicationResponse
from app.services.job_service import JobService
from app.core.dependencies import get_current_user
from app.models.user_model import User
from app.models.application_model import Application
from app.models.resume_model import Resume

router = APIRouter()

@router.get("/", response_model=List[JobResponse])
def read_jobs(
    skip: int = 0, 
    limit: int = 100, 
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    return JobService.get_jobs(db, skip=skip, limit=limit, search=search)

@router.get("/{job_id}", response_model=JobResponse)
def read_job(job_id: int, db: Session = Depends(get_db)):
    job = JobService.get_job(db, job_id)
    if job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@router.post("/{job_id}/apply", response_model=ApplicationResponse)
def apply_job(
    job_id: int,
    application_data: ApplicationCreate, # Expects resume_id in body if needed, or we can take it from query
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Verify job exists
    job = JobService.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    # Check if already applied
    existing_app = db.query(Application).filter(
        Application.user_id == current_user.id,
        Application.job_id == job_id
    ).first()
    
    if existing_app:
        raise HTTPException(status_code=400, detail="Already applied to this job")
        
    # Verify resume belongs to user if provided
    if application_data.resume_id:
        resume = db.query(Resume).filter(
            Resume.id == application_data.resume_id, 
            Resume.user_id == current_user.id
        ).first()
        if not resume:
             raise HTTPException(status_code=404, detail="Resume not found")

    new_application = Application(
        user_id=current_user.id,
        job_id=job_id,
        resume_id=application_data.resume_id,
        status="pending"
    )
    db.add(new_application)
    db.commit()
    db.refresh(new_application)
    
    return new_application
