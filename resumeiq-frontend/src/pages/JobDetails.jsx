import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SkillsTags from '../components/SkillsTags';
import { jobsApi } from '../api/jobsApi';
import './JobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await jobsApi.getJobById(id);
        setJob(data.job);
        setApplied(data.job.hasApplied);
      } catch (error) {
        console.error('Error fetching job:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleApply = async () => {
    setApplying(true);
    try {
      await jobsApi.apply(id, null); // Resume ID would come from context/selection in a full implementation
      setApplied(true);
    } catch (error) {
      console.error('Apply error:', error);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="job-details loading">
        <div className="loader"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="job-details not-found">
        <h2>Job Not Found</h2>
        <Link to="/jobs" className="back-link">← Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="job-details">
      <div className="job-details-container">
        <Link to="/jobs" className="back-link">← Back to Jobs</Link>

        <div className="job-header">
          <div className="job-main-info">
            <h1>{job.title}</h1>
            <p className="company-name">{job.company}</p>
            <div className="job-meta">
              <span>📍 {job.location}</span>
              <span>💼 {job.type}</span>
              {job.salary && <span>💰 {job.salary}</span>}
            </div>
          </div>
          <div className="job-actions">
            <button
              className={`apply-btn ${applied ? 'applied' : ''}`}
              onClick={handleApply}
              disabled={applying || applied}
            >
              {applied ? '✓ Applied' : applying ? 'Applying...' : 'Apply Now'}
            </button>
            <button className="save-btn">Save Job</button>
          </div>
        </div>

        <div className="job-content">
          <section className="job-section">
            <h2>Description</h2>
            <div className="job-description">{job.description}</div>
          </section>

          {job.requirements && (
            <section className="job-section">
              <h2>Requirements</h2>
              <ul className="requirements-list">
                {job.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </section>
          )}

          {job.skills && (
            <section className="job-section">
              <h2>Required Skills</h2>
              <SkillsTags skills={job.skills} />
            </section>
          )}

          {job.benefits && (
            <section className="job-section">
              <h2>Benefits</h2>
              <ul className="benefits-list">
                {job.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
