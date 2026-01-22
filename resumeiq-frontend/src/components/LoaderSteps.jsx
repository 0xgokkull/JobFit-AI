import { useState, useEffect } from 'react';
import './LoaderSteps.css';

const LoaderSteps = ({ steps, currentStep, isComplete }) => {
  const [animatedStep, setAnimatedStep] = useState(-1);

  useEffect(() => {
    if (currentStep > animatedStep) {
      setAnimatedStep(currentStep);
    }
  }, [currentStep]);

  const defaultSteps = [
    { label: 'Uploading Resume', icon: '📤' },
    { label: 'Parsing Content', icon: '📋' },
    { label: 'Analyzing Skills', icon: '🔍' },
    { label: 'Matching Jobs', icon: '🎯' },
    { label: 'Generating Report', icon: '📊' },
  ];

  const displaySteps = steps || defaultSteps;

  return (
    <div className="loader-steps">
      <div className="steps-container">
        {displaySteps.map((step, index) => (
          <div
            key={index}
            className={`step-item ${
              index < currentStep ? 'completed' : ''
            } ${index === currentStep ? 'active' : ''} ${
              isComplete ? 'all-complete' : ''
            }`}
          >
            <div className="step-icon">
              {index < currentStep || isComplete ? (
                <span className="check-icon">✓</span>
              ) : index === currentStep ? (
                <div className="spinner"></div>
              ) : (
                <span className="step-emoji">{step.icon}</span>
              )}
            </div>
            <span className="step-label">{step.label}</span>
            {index < displaySteps.length - 1 && (
              <div className={`step-connector ${index < currentStep ? 'filled' : ''}`}></div>
            )}
          </div>
        ))}
      </div>
      
      {isComplete && (
        <div className="complete-message">
          <span className="success-icon">🎉</span>
          <p>Analysis Complete!</p>
        </div>
      )}
    </div>
  );
};

export default LoaderSteps;
