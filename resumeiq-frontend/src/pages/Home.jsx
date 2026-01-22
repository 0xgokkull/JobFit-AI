import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Land Your Dream Job with
            <span className="gradient-text"> AI-Powered</span> Resume Analysis
          </h1>
          <p className="hero-subtitle">
            Upload your resume and get instant feedback on how to improve it.
            Match with jobs that fit your skills perfectly.
          </p>
          <div className="hero-cta">
            <Link to="/upload" className="btn-primary">
              Analyze Your Resume
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/jobs" className="btn-secondary">
              Browse Jobs
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">50K+</span>
              <span className="stat-label">Resumes Analyzed</span>
            </div>
            <div className="stat">
              <span className="stat-value">10K+</span>
              <span className="stat-label">Jobs Available</span>
            </div>
            <div className="stat">
              <span className="stat-value">95%</span>
              <span className="stat-label">Success Rate</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <span className="card-icon">📊</span>
            <span>Resume Score: 85</span>
          </div>
          <div className="floating-card card-2">
            <span className="card-icon">✅</span>
            <span>Skills Matched</span>
          </div>
          <div className="floating-card card-3">
            <span className="card-icon">🎯</span>
            <span>12 Job Matches</span>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📤</div>
            <h3>Upload Resume</h3>
            <p>Simply drag and drop your resume in PDF or Word format</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Analysis</h3>
            <p>Our AI analyzes your skills, experience, and qualifications</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Get Score</h3>
            <p>Receive a detailed score with improvement suggestions</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Match Jobs</h3>
            <p>Get matched with jobs that fit your profile perfectly</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
