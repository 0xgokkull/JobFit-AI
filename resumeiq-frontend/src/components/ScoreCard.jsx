import './ScoreCard.css';

const ScoreCard = ({ score, title, subtitle, breakdown }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#f59e0b';
    if (score >= 40) return '#f97316';
    return '#ef4444';
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Very Good';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Fair';
    if (score >= 50) return 'Needs Work';
    return 'Poor';
  };

  const scoreColor = getScoreColor(score);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="score-card">
      <div className="score-visual">
        <svg className="score-ring" viewBox="0 0 100 100">
          <circle
            className="score-ring-bg"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
          />
          <circle
            className="score-ring-progress"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            stroke={scoreColor}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="score-value">
          <span className="score-number" style={{ color: scoreColor }}>{score}</span>
          <span className="score-max">/100</span>
        </div>
      </div>

      <div className="score-details">
        <h3 className="score-title">{title || 'Resume Score'}</h3>
        <p className="score-grade" style={{ color: scoreColor }}>
          {getScoreGrade(score)}
        </p>
        {subtitle && <p className="score-subtitle">{subtitle}</p>}

        {breakdown && (
          <div className="score-breakdown">
            {breakdown.map((item, index) => (
              <div key={index} className="breakdown-item">
                <div className="breakdown-header">
                  <span className="breakdown-label">{item.label}</span>
                  <span className="breakdown-value">{item.value}%</span>
                </div>
                <div className="breakdown-bar">
                  <div
                    className="breakdown-fill"
                    style={{
                      width: `${item.value}%`,
                      background: getScoreColor(item.value),
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreCard;
