import { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { formatDate } from '../../utils/formatters';
import './Admin.css';

const Applicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {
    try {
      const { data } = await adminApi.getApplicants({});
      setApplicants(data.applicants || []);
    } catch (error) {
      console.error('Error fetching applicants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      await adminApi.updateApplicationStatus(applicationId, newStatus);
      setApplicants(applicants.map(app => 
        app.id === applicationId ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      console.error('Status update error:', error);
    }
  };

  const filteredApplicants = applicants.filter(app => 
    filter === 'all' || app.status === filter
  );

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
          <h1>Applicants</h1>
          <p>Review and manage job applications</p>
        </div>
        <div className="filter-tabs">
          {['all', 'pending', 'reviewed', 'interview', 'offered', 'rejected'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filteredApplicants.length > 0 ? (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Job</th>
              <th>Applied</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredApplicants.map((app) => (
              <tr key={app.id}>
                <td>
                  <div>
                    <strong style={{ color: '#e0e0e0' }}>{app.userName}</strong>
                    <br />
                    <span style={{ color: '#888', fontSize: '0.85rem' }}>{app.userEmail}</span>
                  </div>
                </td>
                <td>{app.jobTitle}</td>
                <td>{formatDate(app.appliedAt)}</td>
                <td>
                  <span 
                    style={{ 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: '12px', 
                      background: getStatusColor(app.status),
                      color: 'white',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      textTransform: 'capitalize'
                    }}
                  >
                    {app.status}
                  </span>
                </td>
                <td>
                  <select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                    style={{
                      padding: '0.4rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#e0e0e0',
                      fontSize: '0.85rem'
                    }}
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="interview">Interview</option>
                    <option value="offered">Offered</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
          <p>No applicants found for the selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default Applicants;
