import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import ScoreCard from '../components/ScoreCard';
import SkillsTags from '../components/SkillsTags';
import ReportButtons from '../components/ReportButtons';
import { resumeApi } from '../api/resumeApi';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumeData = async () => {
      try {
        const { data } = await resumeApi.getResumes();
        if (data.resumes?.length > 0) {
          const latestResume = data.resumes[0];
          const scoreData = await resumeApi.getResumeScore(latestResume.id);
          setResumeData({ ...latestResume, ...scoreData.data });
        }
      } catch (error) {
        console.error('Error fetching resume:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResumeData();
  }, []);

  const handleDownload = async (format) => {
    if (!resumeData) return;
    try {
      const response = await resumeApi.downloadReport(resumeData.id, format);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.download = `resume-report.${format}`;
      link.click();
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  if (loading) {
    return (
      <div className="dashboard loading">
        <div className="loader"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p>Here's an overview of your resume and job matches</p>
        </div>
        <Link to="/upload" className="upload-new-btn">
          Upload New Resume
        </Link>
      </div>

      {resumeData ? (
        <div className="dashboard-content">
          <div className="main-section">
            <ScoreCard
              score={resumeData.score || 75}
              title="Resume Score"
              subtitle="Based on industry standards and ATS compatibility"
              breakdown={[
                { label: 'Skills Match', value: resumeData.skillsScore || 80 },
                { label: 'Experience', value: resumeData.experienceScore || 70 },
                { label: 'Education', value: resumeData.educationScore || 85 },
                { label: 'ATS Friendly', value: resumeData.atsScore || 65 },
              ]}
            />

            <div className="skills-section">
              <SkillsTags
                title="Your Skills"
                skills={resumeData.skills || ['JavaScript', 'React', 'Node.js', 'Python', 'SQL']}
                matchedSkills={resumeData.matchedSkills || ['JavaScript', 'React']}
              />
            </div>

            <ReportButtons onDownload={handleDownload} />
          </div>

          <div className="sidebar-section">
            <div className="quick-stats">
              <h3>Quick Stats</h3>
              <div className="stat-item">
                <span className="stat-icon">📄</span>
                <div>
                  <span className="stat-value">{resumeData.totalResumes || 1}</span>
                  <span className="stat-label">Resumes</span>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🎯</span>
                <div>
                  <span className="stat-value">{resumeData.jobMatches || 12}</span>
                  <span className="stat-label">Job Matches</span>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">📝</span>
                <div>
                  <span className="stat-value">{resumeData.applications || 5}</span>
                  <span className="stat-label">Applications</span>
                </div>
              </div>
            </div>

            <div className="quick-actions">
              <h3>Quick Actions</h3>
              <Link to="/matches" className="action-link">View Job Matches →</Link>
              <Link to="/applications" className="action-link">Track Applications →</Link>
              <Link to="/history" className="action-link">Analysis History →</Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📄</div>
          <h2>No Resume Uploaded Yet</h2>
          <p>Upload your resume to get started with AI-powered analysis</p>
          <Link to="/upload" className="upload-btn">
            Upload Resume
          </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
