import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobsApi } from '../../api/jobsApi';
import { adminApi } from '../../api/adminApi';
import { formatDate } from '../../utils/formatters';
import './Admin.css';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const { data } = await jobsApi.getAll();
      setJobs(data || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    
    try {
      await adminApi.deleteJob(id);
      setJobs(jobs.filter(job => job.id !== id));
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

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
        <div>
          <h1>Manage Jobs</h1>
          <p>Edit, update, or remove job listings</p>
        </div>
        <Link to="/admin/jobs/create" className="submit-btn" style={{ width: 'auto', padding: '0.75rem 1.5rem' }}>
          + Create New Job
        </Link>
      </div>

      {jobs.length > 0 ? (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Applications</th>
              <th>Posted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>{job.title}</td>
                <td>{job.company}</td>
                <td>{job.applicationCount || 0}</td>
                <td>{formatDate(job.createdAt)}</td>
                <td>
                  <div className="table-actions">
                    <Link to={`/admin/jobs/${job.id}/edit`} className="edit-btn">
                      Edit
                    </Link>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(job.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="no-applications" style={{ textAlign: 'center', padding: '3rem' }}>
          <p>No jobs found. Create your first job listing!</p>
          <Link to="/admin/jobs/create" className="submit-btn" style={{ display: 'inline-block', marginTop: '1rem', width: 'auto' }}>
            Create Job
          </Link>
        </div>
      )}
    </div>
  );
};

export default ManageJobs;
