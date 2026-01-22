import { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import { jobsApi } from '../api/jobsApi';
import './Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    location: '',
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await jobsApi.getJobs({ ...filters, search: searchQuery });
        setJobs(data.jobs || []);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [filters, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is handled by useEffect
  };

  const handleApply = async (jobId) => {
    try {
      await jobsApi.applyToJob(jobId, {});
      setJobs(jobs.map(job => 
        job.id === jobId ? { ...job, hasApplied: true } : job
      ));
    } catch (error) {
      console.error('Apply error:', error);
    }
  };

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <h1>Browse Jobs</h1>
        <p>Find opportunities that match your skills</p>
      </div>

      <div className="jobs-filters">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search jobs, skills, companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">Search</button>
        </form>

        <div className="filter-row">
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="filter-select"
          >
            <option value="">All Types</option>
            <option value="full-time">Full Time</option>
            <option value="part-time">Part Time</option>
            <option value="contract">Contract</option>
            <option value="remote">Remote</option>
          </select>

          <select
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            className="filter-select"
          >
            <option value="">All Locations</option>
            <option value="remote">Remote</option>
            <option value="new-york">New York</option>
            <option value="san-francisco">San Francisco</option>
            <option value="london">London</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="jobs-loading">
          <div className="loader"></div>
          <p>Loading jobs...</p>
        </div>
      ) : jobs.length > 0 ? (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onApply={handleApply}
              applied={job.hasApplied}
            />
          ))}
        </div>
      ) : (
        <div className="no-jobs">
          <span className="no-jobs-icon">💼</span>
          <h3>No jobs found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default Jobs;
