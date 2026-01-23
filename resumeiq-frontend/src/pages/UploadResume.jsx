import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UploadBox from '../components/UploadBox';
import LoaderSteps from '../components/LoaderSteps';
import { resumeApi } from '../api/resumeApi';
import './UploadResume.css';

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const steps = [
    { label: 'Uploading Resume', icon: '📤' },
    { label: 'Parsing Content', icon: '📋' },
    { label: 'Extracting Skills', icon: '🔍' },
    { label: 'Analyzing Experience', icon: '💼' },
    { label: 'Generating Score', icon: '📊' },
  ];

  const handleUpload = async (selectedFile) => {
    setFile(selectedFile);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setUploading(true);
    setError('');
    setCurrentStep(0);

    try {
      // Step 1: Upload
      const formData = new FormData();
      formData.append('file', file); // Backend expects 'file'
      const uploadRes = await resumeApi.upload(formData);
      const resumeId = uploadRes.data.id;
      setCurrentStep(1);

      // Step 2: Parse
      await resumeApi.parse(resumeId);
      setCurrentStep(2);

      // Step 3: Analyze (AI)
      // Note: In a real flow we might call this for steps 3, 4, 5 implicitly or explicitly
      // For now, we call analyze once which does the heavy lifting
      setCurrentStep(3); 
      await resumeApi.analyze(resumeId);
      setCurrentStep(4);

      setIsComplete(true);

      setTimeout(() => {
        navigate(`/dashboard?resumeId=${resumeId}`);
      }, 1000);

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Failed to process resume');
      setCurrentStep(-1);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-resume-page">
      <div className="upload-container">
        <div className="upload-header">
          <h1>Upload Your Resume</h1>
          <p>Get instant AI-powered analysis and job matching</p>
        </div>

        {!uploading ? (
          <>
            <UploadBox onUpload={handleUpload} />
            
            {error && <div className="upload-error-msg">{error}</div>}
            
            {file && (
              <button 
                className="analyze-btn"
                onClick={handleAnalyze}
              >
                Analyze Resume
                <span className="btn-icon">🚀</span>
              </button>
            )}

            <div className="upload-tips">
              <h3>Tips for best results:</h3>
              <ul>
                <li>Use a clean, well-formatted resume</li>
                <li>Include relevant keywords for your industry</li>
                <li>List your skills and experience clearly</li>
                <li>Keep it to 1-2 pages for best analysis</li>
              </ul>
            </div>
          </>
        ) : (
          <LoaderSteps 
            steps={steps} 
            currentStep={currentStep} 
            isComplete={isComplete}
          />
        )}
      </div>
    </div>
  );
};

export default UploadResume;
