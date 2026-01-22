import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobsApi } from '../api/jobsApi';
import { formatDate } from '../utils/formatters';
import './Applications.css';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const { data } = await jobsApi.getApplications();
        setApplications(data.applications || []);
      } catch (error) {
        console.error('Error fetching applications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'reviewed': return '#3b82f6';
      case 'interview': return '#8b5cf6';
      case 'offered': return '#22c55e';
      case 'rejected': return '#ef4444';
      default: return '#888';
    }
  };

  const handleWithdraw = async (id) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) return;
    
    try {
      await jobsApi.withdrawApplication(id);
      setApplications(applications.filter(app => app.id !== id));
    } catch (error) {
      console.error('Withdraw error:', error);
    }
  };

  if (loading) {
    return (
      <div className="applications-page loading">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="applications-page">
      <div className="applications-header">
        <h1>My Applications</h1>
        <p>Track the status of your job applications</p>
      </div>

      {applications.length > 0 ? (
        <div className="applications-list">
          {applications.map((app) => (
            <div key={app.id} className="application-card">
              <div className="app-info">
                <Link to={`/jobs/${app.job.id}`} className="app-title">
                  {app.job.title}
                </Link>
                <p className="app-company">{app.job.company}</p>
                <p className="app-date">Applied on {formatDate(app.appliedAt)}</p>
              </div>
              <div className="app-status-section">
                <span 
                  className="status-badge"
                  style={{ background: getStatusColor(app.status) }}
                >
                  {app.status}
                </span>
                {app.status === 'pending' && (
                  <button 
                    className="withdraw-btn"
                    onClick={() => handleWithdraw(app.id)}
                  >
                    Withdraw
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-applications">
          <span className="empty-icon">📝</span>
          <h3>No Applications Yet</h3>
          <p>Start applying to jobs to see them here</p>
          <Link to="/jobs" className="browse-btn">Browse Jobs</Link>
        </div>
      )}
    </div>
  );
};

export default Applications;
