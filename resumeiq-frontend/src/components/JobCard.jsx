import { Link } from 'react-router-dom';
import './JobCard.css';

const JobCard = ({ job, matchScore, onApply, applied }) => {
  const {
    id,
    title,
    company,
    location,
    type,
    salary,
    postedAt,
    skills = [],
    description,
  } = job;

  const formatDate = (date) => {
    const now = new Date();
    const posted = new Date(date);
    const diffDays = Math.floor((now - posted) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const getMatchColor = (score) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="job-info">
          <Link to={`/jobs/${id}`} className="job-title">{title}</Link>
          <p className="job-company">{company}</p>
        </div>
        {matchScore !== undefined && (
          <div 
            className="match-badge"
            style={{ background: getMatchColor(matchScore) }}
          >
            {matchScore}% Match
          </div>
        )}
      </div>

      <div className="job-meta">
        <span className="meta-item">
          <span className="meta-icon">📍</span> {location}
        </span>
        <span className="meta-item">
          <span className="meta-icon">💼</span> {type}
        </span>
        {salary && (
          <span className="meta-item">
            <span className="meta-icon">💰</span> {salary}
          </span>
        )}
        <span className="meta-item">
          <span className="meta-icon">🕒</span> {formatDate(postedAt)}
        </span>
      </div>

      {description && (
        <p className="job-description">
          {description.length > 150 ? `${description.slice(0, 150)}...` : description}
        </p>
      )}

      {skills.length > 0 && (
        <div className="job-skills">
          {skills.slice(0, 5).map((skill, index) => (
            <span key={index} className="job-skill-tag">{skill}</span>
          ))}
          {skills.length > 5 && (
            <span className="more-skills">+{skills.length - 5} more</span>
          )}
        </div>
      )}

      <div className="job-card-actions">
        <Link to={`/jobs/${id}`} className="btn-view">View Details</Link>
        {onApply && (
          <button 
            className={`btn-apply ${applied ? 'applied' : ''}`}
            onClick={() => !applied && onApply(id)}
            disabled={applied}
          >
            {applied ? 'Applied' : 'Quick Apply'}
          </button>
        )}
      </div>
    </div>
  );
};

export default JobCard;
