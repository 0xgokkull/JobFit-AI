import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/adminApi';
import { jobsApi } from '../../api/jobsApi';
import { resumeApi } from '../../api/resumeApi';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Parallel fetch for MVP stats
        const [jobsRes, resumesRes] = await Promise.all([
            jobsApi.getAll(),
            resumeApi.getAll().catch(() => ({ data: [] })) // Handle failure gracefully
        ]);

        setStats({
            totalJobs: jobsRes.data?.length || 0,
            totalUsers: 0, // Placeholder
            totalApplications: 0, // Placeholder
            totalResumes: resumesRes.data?.length || 0,
            recentApplications: []
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats({ 
          totalJobs: 0, totalUsers: 0, totalApplications: 0, totalResumes: 0 
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="admin-page loading">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage jobs, applicants, and platform settings</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">💼</span>
          <div className="stat-content">
            <span className="stat-value">{stats?.totalJobs || 0}</span>
            <span className="stat-label">Total Jobs</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <div className="stat-content">
            <span className="stat-value">{stats?.totalUsers || 0}</span>
            <span className="stat-label">Total Users</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📝</span>
          <div className="stat-content">
            <span className="stat-value">{stats?.totalApplications || 0}</span>
            <span className="stat-label">Applications</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📄</span>
          <div className="stat-content">
            <span className="stat-value">{stats?.totalResumes || 0}</span>
            <span className="stat-label">Resumes</span>
          </div>
        </div>
      </div>

      <div className="admin-actions-grid">
        <Link to="/admin/jobs/create" className="admin-action-card">
          <span className="action-icon">➕</span>
          <h3>Create Job</h3>
          <p>Post a new job listing</p>
        </Link>
        <Link to="/admin/jobs" className="admin-action-card">
          <span className="action-icon">📋</span>
          <h3>Manage Jobs</h3>
          <p>Edit or remove job listings</p>
        </Link>
        <Link to="/admin/applicants" className="admin-action-card">
          <span className="action-icon">👤</span>
          <h3>View Applicants</h3>
          <p>Review job applications</p>
        </Link>
      </div>

      {stats?.recentApplications?.length > 0 && (
        <div className="recent-section">
          <h2>Recent Applications</h2>
          <div className="recent-list">
            {stats.recentApplications.map((app) => (
              <div key={app.id} className="recent-item">
                <div className="recent-info">
                  <span className="applicant-name">{app.userName}</span>
                  <span className="job-title">applied for {app.jobTitle}</span>
                </div>
                <span className="recent-time">{app.timeAgo}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
