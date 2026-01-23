from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_admin_user
from app.schemas.job_schema import JobCreate, JobResponse, JobUpdate
from app.schemas.application_schema import ApplicationResponse
from app.services.job_service import JobService
from app.models.user_model import User
from app.models.application_model import Application

router = APIRouter()

@router.post("/jobs", response_model=JobResponse)
def create_job(
    job: JobCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_admin_user)
):
    return JobService.create_job(db, job)

@router.put("/jobs/{job_id}", response_model=JobResponse)
def update_job(
    job_id: int, 
    job: JobUpdate, 
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    updated_job = JobService.update_job(db, job_id, job)
    if updated_job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    return updated_job

@router.delete("/jobs/{job_id}")
def delete_job(
    job_id: int, 
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    JobService.delete_job(db, job_id)
    return {"message": "Job deleted successfully"}

@router.get("/jobs/{job_id}/applicants", response_model=List[ApplicationResponse])
def get_job_applicants(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    # Verify job exists
    job = JobService.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    return db.query(Application).filter(Application.job_id == job_id).all()
