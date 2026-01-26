# ResumeIQ Integration Guide

## Overview
ResumeIQ is a full-stack application that helps users match their resumes with job opportunities using AI-powered analysis.

## Architecture
- **Frontend**: React + Vite (Port 5173)
- **Backend**: FastAPI (Port 8000)
- **Database**: PostgreSQL (Supabase)
- **AI Service**: Groq API

## Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- PostgreSQL database (Supabase recommended)
- Groq API key

### Setup Instructions

#### 1. Backend Setup

```bash
cd resumeiq-backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Edit .env file with your credentials:
# - DATABASE_URL: Your PostgreSQL connection string
# - SECRET_KEY: A secure secret key for JWT tokens
# - GROQ_API_KEY: Your Groq API key
```

#### 2. Frontend Setup

```bash
cd resumeiq-frontend

# Install dependencies
npm install

# Environment is already configured to connect to backend
# VITE_API_URL=http://localhost:8000/api
```

### Running the Application

#### Option 1: Run Both Services Together
```bash
# From the root directory
./start-all.sh
```

#### Option 2: Run Services Separately

**Terminal 1 - Backend:**
```bash
./start-backend.sh
```

**Terminal 2 - Frontend:**
```bash
./start-frontend.sh
```

### Access Points
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs
- Interactive API: http://localhost:8000/redoc

## API Endpoints

### Authentication (`/api/auth`)
- `POST /signup` - Register new user
- `POST /login` - User login
- `POST /refresh-token` - Refresh access token

### Jobs (`/api/jobs`)
- `GET /` - List all jobs
- `GET /{job_id}` - Get job details
- `POST /{job_id}/apply` - Apply to a job

### Resume (`/api/resume`)
- `POST /upload` - Upload resume
- `POST /{resume_id}/parse` - Parse resume content
- `POST /{resume_id}/analyze` - AI-powered resume analysis
- `GET /{resume_id}/matches` - Get job matches
- `GET /{resume_id}/report` - Generate compatibility report

### Admin (`/api/admin`)
- `POST /jobs` - Create new job posting
- `PUT /jobs/{job_id}` - Update job posting
- `DELETE /jobs/{job_id}` - Delete job posting
- `GET /jobs/{job_id}/applicants` - View applicants

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@host:port/database
SECRET_KEY=your-secret-key-change-in-production
GROQ_API_KEY=your-groq-api-key
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000/api
```

## Authentication Flow
1. User signs up or logs in via frontend
2. Backend validates credentials and returns JWT token
3. Frontend stores token in localStorage
4. All subsequent API requests include the token in Authorization header
5. Backend validates token on protected routes

## CORS Configuration
The backend is configured to accept requests from:
- http://localhost:5173 (Vite dev server)
- http://localhost:3000 (Alternative frontend port)
- http://127.0.0.1:5173
- http://127.0.0.1:3000

Update `resumeiq-backend/app/main.py` to add production URLs before deployment.

## File Upload
- Supported formats: PDF, DOCX, DOC
- Max file size: 5MB
- Upload directory: `resumeiq-backend/uploads/resumes/`

## Database Models
- **User**: User accounts and authentication
- **Resume**: Uploaded resumes and parsed data
- **Job**: Job postings
- **Application**: Job applications linking users, resumes, and jobs

## AI Features
The application uses Groq API for:
- Resume parsing and extraction
- Skills analysis
- Job-resume compatibility scoring
- Match recommendations

## Development Tips

### Backend Development
- Auto-reload is enabled with `--reload` flag
- View API docs at `/docs` for interactive testing
- Use SQLAlchemy models for database operations
- JWT tokens expire after 7 days (configurable)

### Frontend Development
- Vite HMR (Hot Module Replacement) enabled
- Axios interceptors handle authentication
- Token stored in localStorage
- Automatic redirect to login on 401 errors

## Troubleshooting

### Backend Issues
- **Database connection error**: Check DATABASE_URL in .env
- **Module not found**: Ensure virtual environment is activated and dependencies installed
- **Port already in use**: Change port in start-backend.sh

### Frontend Issues
- **API connection error**: Verify backend is running on port 8000
- **CORS error**: Check CORS configuration in backend main.py
- **Node modules error**: Run `npm install` again

### Common Issues
- **JWT expired**: Token expires after 7 days, users need to log in again
- **File upload fails**: Check file size and format
- **API key error**: Verify GROQ_API_KEY is set in backend .env

## Deployment Considerations

### Backend
- Update SECRET_KEY with a strong random key
- Restrict CORS origins to production frontend URL
- Use environment variables for all secrets
- Set up proper logging
- Configure database connection pooling

### Frontend
- Build for production: `npm run build`
- Update VITE_API_URL to production backend URL
- Serve static files via CDN or hosting service
- Enable HTTPS

### Database
- Set up automated backups
- Configure connection pooling
- Optimize indexes for queries
- Monitor performance

## Project Structure

```
jobfit/
├── resumeiq-backend/        # FastAPI backend
│   ├── app/
│   │   ├── core/           # Config, database, security
│   │   ├── models/         # Database models
│   │   ├── routes/         # API endpoints
│   │   ├── schemas/        # Pydantic schemas
│   │   ├── services/       # Business logic
│   │   └── utils/          # Helper functions
│   └── uploads/            # Resume uploads
├── resumeiq-frontend/       # React frontend
│   └── src/
│       ├── api/            # API client functions
│       ├── components/     # Reusable components
│       ├── context/        # React context
│       ├── pages/          # Page components
│       └── utils/          # Helper functions
├── start-backend.sh        # Backend startup script
├── start-frontend.sh       # Frontend startup script
└── start-all.sh           # Start both services
```

## Support
For issues or questions, please check:
- Backend API docs: http://localhost:8000/docs
- Frontend console for error messages
- Backend logs for server errors
