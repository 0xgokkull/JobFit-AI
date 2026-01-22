import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { resumeApi } from '../api/resumeApi';
import { formatDate } from '../utils/formatters';
import './History.css';

const History = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data } = await resumeApi.getResumes();
        setResumes(data.resumes || []);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return;
    
    try {
      await resumeApi.deleteResume(id);
      setResumes(resumes.filter(r => r.id !== id));
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  if (loading) {
    return (
      <div className="history-page loading">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="history-header">
        <h1>Resume History</h1>
        <p>View and manage your uploaded resumes</p>
      </div>

      {resumes.length > 0 ? (
        <div className="history-list">
          {resumes.map((resume) => (
            <div key={resume.id} className="history-card">
              <div className="resume-icon">📄</div>
              <div className="resume-info">
                <h3>{resume.fileName}</h3>
                <p>Uploaded on {formatDate(resume.createdAt)}</p>
                <div className="resume-stats">
                  <span className="stat">Score: <strong>{resume.score || 'N/A'}</strong></span>
                  <span className="stat">Matches: <strong>{resume.matchCount || 0}</strong></span>
                </div>
              </div>
              <div className="resume-actions">
                <Link to={`/dashboard?resumeId=${resume.id}`} className="view-btn">
                  View Analysis
                </Link>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(resume.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-history">
          <span className="empty-icon">📋</span>
          <h3>No Resume History</h3>
          <p>Upload your first resume to get started</p>
          <Link to="/upload" className="upload-btn">Upload Resume</Link>
        </div>
      )}
    </div>
  );
};

export default History;
