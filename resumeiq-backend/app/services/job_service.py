from sqlalchemy.orm import Session
from app.models.job_model import Job
from app.schemas.job_schema import JobCreate, JobUpdate

class JobService:
    @staticmethod
    def create_job(db: Session, job: JobCreate) -> Job:
        db_job = Job(**job.dict())
        db.add(db_job)
        db.commit()
        db.refresh(db_job)
        return db_job

    @staticmethod
    def get_jobs(db: Session, skip: int = 0, limit: int = 100, search: str = None) -> list[Job]:
        query = db.query(Job)
        if search:
            query = query.filter(Job.title.ilike(f"%{search}%") | Job.company.ilike(f"%{search}%"))
        return query.offset(skip).limit(limit).all()

    @staticmethod
    def get_job(db: Session, job_id: int) -> Job:
        return db.query(Job).filter(Job.id == job_id).first()

    @staticmethod
    def update_job(db: Session, job_id: int, job: JobUpdate) -> Job:
        db_job = db.query(Job).filter(Job.id == job_id).first()
        if db_job:
            for key, value in job.dict(exclude_unset=True).items():
                setattr(db_job, key, value)
            db.commit()
            db.refresh(db_job)
        return db_job
    
    @staticmethod
    def delete_job(db: Session, job_id: int) -> None:
        db_job = db.query(Job).filter(Job.id == job_id).first()
        if db_job:
            db.delete(db_job)
            db.commit()
