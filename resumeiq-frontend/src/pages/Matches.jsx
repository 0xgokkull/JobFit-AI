import { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import { resumeApi } from '../api/resumeApi';
import './Matches.css';

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const { data } = await resumeApi.getResumes();
        if (data.resumes?.length > 0) {
          const matchesData = await resumeApi.getResumeMatches(data.resumes[0].id);
          setMatches(matchesData.data.matches || []);
        }
      } catch (error) {
        console.error('Error fetching matches:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const filteredMatches = matches.filter((match) => {
    if (filter === 'all') return true;
    if (filter === 'high') return match.score >= 80;
    if (filter === 'medium') return match.score >= 60 && match.score < 80;
    return match.score < 60;
  });

  if (loading) {
    return (
      <div className="matches-page loading">
        <div className="loader"></div>
        <p>Finding your best matches...</p>
      </div>
    );
  }

  return (
    <div className="matches-page">
      <div className="matches-header">
        <div>
          <h1>Job Matches</h1>
          <p>Jobs that match your skills and experience</p>
        </div>
        <div className="filter-tabs">
          {['all', 'high', 'medium', 'low'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f === 'high' ? '80%+' : f === 'medium' ? '60-79%' : '<60%'}
            </button>
          ))}
        </div>
      </div>

      {filteredMatches.length > 0 ? (
        <div className="matches-grid">
          {filteredMatches.map((match) => (
            <JobCard
              key={match.job.id}
              job={match.job}
              matchScore={match.score}
            />
          ))}
        </div>
      ) : (
        <div className="no-matches">
          <span className="no-matches-icon">🔍</span>
          <h3>No matches found</h3>
          <p>Try uploading a more detailed resume or adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default Matches;
