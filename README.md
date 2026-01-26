# ResumeIQ - AI-Powered Resume-Job Matching Platform

A full-stack web application that uses AI to analyze resumes, match them with job opportunities, and provide detailed compatibility reports.

## 🚀 Quick Start

```bash
# Start both frontend and backend
./start-all.sh
```

Then visit:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 📋 Features

- **Resume Upload & Parsing**: Upload PDF/DOCX resumes and extract structured data
- **AI-Powered Analysis**: Analyze skills, experience, and qualifications using Groq AI
- **Job Matching**: Get ranked job recommendations based on resume compatibility
- **Application Tracking**: Apply to jobs and track application status
- **Admin Dashboard**: Create and manage job postings, view applicants
- **Detailed Reports**: Generate comprehensive resume-job compatibility reports

## 🛠️ Tech Stack

### Frontend
- React 19 with Vite
- React Router for navigation
- Axios for API calls
- CSS for styling

### Backend
- FastAPI (Python)
- SQLAlchemy ORM
- PostgreSQL database
- JWT authentication
- Groq AI for resume analysis

## 📦 Installation

### Prerequisites
- Python 3.9+
- Node.js 18+
- PostgreSQL (Supabase recommended)
- Groq API key

### Backend Setup

```bash
cd resumeiq-backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure .env file
# DATABASE_URL=postgresql://...
# SECRET_KEY=your-secret-key
# GROQ_API_KEY=your-groq-api-key
```

### Frontend Setup

```bash
cd resumeiq-frontend

# Install dependencies
npm install
```

## 🎯 Usage

### Run Both Services
```bash
./start-all.sh
```

### Run Separately

**Backend:**
```bash
./start-backend.sh
```

**Frontend:**
```bash
./start-frontend.sh
```

## 📚 Documentation

See [INTEGRATION.md](INTEGRATION.md) for detailed integration guide including:
- Complete API endpoints
- Authentication flow
- Environment configuration
- Deployment guidelines
- Troubleshooting tips

## 🏗️ Project Structure

```
jobfit/
├── resumeiq-backend/          # FastAPI backend application
│   ├── app/
│   │   ├── core/             # Configuration & database
│   │   ├── models/           # SQLAlchemy models
│   │   ├── routes/           # API routes
│   │   ├── schemas/          # Pydantic schemas
│   │   ├── services/         # Business logic
│   │   └── utils/            # Utilities
│   ├── uploads/              # Resume uploads
│   └── requirements.txt
│
├── resumeiq-frontend/         # React frontend application
│   ├── src/
│   │   ├── api/              # API client
│   │   ├── components/       # Reusable components
│   │   ├── context/          # React context
│   │   ├── pages/            # Page components
│   │   └── utils/            # Utilities
│   └── package.json
│
├── start-all.sh              # Start both services
├── start-backend.sh          # Start backend only
├── start-frontend.sh         # Start frontend only
└── INTEGRATION.md            # Integration guide
```

## 🔐 Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@host:port/database
SECRET_KEY=your-secret-key
GROQ_API_KEY=your-groq-api-key
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000/api
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Jobs
- `GET /api/jobs` - List jobs
- `GET /api/jobs/{id}` - Job details
- `POST /api/jobs/{id}/apply` - Apply to job

### Resume
- `POST /api/resume/upload` - Upload resume
- `POST /api/resume/{id}/analyze` - AI analysis
- `GET /api/resume/{id}/matches` - Get matches
- `GET /api/resume/{id}/report` - Compatibility report

### Admin
- `POST /api/admin/jobs` - Create job
- `PUT /api/admin/jobs/{id}` - Update job
- `DELETE /api/admin/jobs/{id}` - Delete job
- `GET /api/admin/jobs/{id}/applicants` - View applicants

## 🔧 Development

### Backend
- FastAPI auto-reload enabled
- Interactive API docs at `/docs`
- SQLAlchemy for database operations

### Frontend
- Vite HMR for instant updates
- Axios interceptors for auth
- Automatic token management

## 📊 Features in Detail

### For Job Seekers
1. Upload your resume (PDF/DOCX)
2. AI extracts and analyzes your skills and experience
3. Get personalized job recommendations
4. View detailed compatibility scores
5. Apply to jobs directly
6. Track application status

### For Employers (Admin)
1. Create detailed job postings
2. View all applicants
3. See resume compatibility scores
4. Manage job listings
5. Track applications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary.

## 🐛 Troubleshooting

### Backend won't start
- Check if PostgreSQL is running
- Verify DATABASE_URL is correct
- Ensure all dependencies are installed
- Check if port 8000 is available

### Frontend can't connect
- Verify backend is running on port 8000
- Check VITE_API_URL in frontend .env
- Check browser console for errors

### Authentication issues
- Verify SECRET_KEY is set in backend
- Check token expiration (7 days default)
- Clear browser localStorage if needed

## 📞 Support

For detailed documentation, see [INTEGRATION.md](INTEGRATION.md)

---

Built with ❤️ using React, FastAPI, and AI
