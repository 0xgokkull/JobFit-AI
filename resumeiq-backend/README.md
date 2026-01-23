# ResumeIQ Backend

FastAPI backend for the ResumeIQ application.

## Setup

1. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Configure environment variables:
   Copy `.env` and update with your credentials.

4. Run the development server:
   ```bash
   uvicorn app.main:app --reload
   ```

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Project Structure

- `app/core`: Configuration, database, security
- `app/models`: SQLAlchemy database models
- `app/schemas`: Pydantic data schemas
- `app/routes`: API route handlers
- `app/services`: Business logic (Auth, AI, Parsing)
- `uploads`: Stores uploaded resume files
