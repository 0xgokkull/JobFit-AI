from sqlalchemy.orm import Session
from app.models.user_model import User
from app.core.security import get_password_hash, verify_password
from app.schemas.auth_schema import UserCreate

class AuthService:
    @staticmethod
    def create_user(db: Session, user: UserCreate) -> User:
        hashed_pw = get_password_hash(user.password)
        db_user = User(
            email=user.email,
            name=user.name,
            hashed_password=hashed_pw
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user
    
    @staticmethod
    def authenticate_user(db: Session, email: str, password: str):
        user = db.query(User).filter(User.email == email).first()
        if not user:
            return False
        if not verify_password(password, user.hashed_password):
            return False
        return user
