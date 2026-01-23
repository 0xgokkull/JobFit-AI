import os
import shutil
from typing import List
from fastapi import UploadFile
from app.core.config import settings

class FileHandler:
    @staticmethod
    async def save_upload_file(upload_file: UploadFile, destination: str) -> str:
        try:
            os.makedirs(os.path.dirname(destination), exist_ok=True)
            with open(destination, "wb") as buffer:
                shutil.copyfileobj(upload_file.file, buffer)
            return destination
        finally:
            upload_file.file.close()

    @staticmethod
    def allowed_file(filename: str) -> bool:
        return '.' in filename and \
               filename.rsplit('.', 1)[1].lower() in settings.ALLOWED_EXTENSIONS

    @staticmethod
    def get_file_extension(filename: str) -> str:
        return filename.rsplit('.', 1)[1].lower() if '.' in filename else ""
