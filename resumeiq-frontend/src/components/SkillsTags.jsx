import './SkillsTags.css';

const SkillsTags = ({ skills, matchedSkills = [], title }) => {
  return (
    <div className="skills-tags">
      {title && <h4 className="skills-title">{title}</h4>}
      <div className="tags-container">
        {skills.map((skill, index) => (
          <span
            key={index}
            className={`skill-tag ${matchedSkills.includes(skill) ? 'matched' : ''}`}
          >
            {matchedSkills.includes(skill) && <span className="match-icon">✓</span>}
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillsTags;
