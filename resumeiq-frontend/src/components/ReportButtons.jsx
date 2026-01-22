import './ReportButtons.css';

const ReportButtons = ({ onDownload, onShare, isLoading }) => {
  return (
    <div className="report-buttons">
      <button
        className="report-btn btn-download"
        onClick={() => onDownload?.('pdf')}
        disabled={isLoading}
      >
        <span className="btn-icon">📄</span>
        Download PDF
      </button>
      
      <button
        className="report-btn btn-download-word"
        onClick={() => onDownload?.('docx')}
        disabled={isLoading}
      >
        <span className="btn-icon">📝</span>
        Download Word
      </button>
      
      <button
        className="report-btn btn-share"
        onClick={onShare}
        disabled={isLoading}
      >
        <span className="btn-icon">🔗</span>
        Share Report
      </button>
      
      <button
        className="report-btn btn-print"
        onClick={() => window.print()}
        disabled={isLoading}
      >
        <span className="btn-icon">🖨️</span>
        Print
      </button>
    </div>
  );
};

export default ReportButtons;
