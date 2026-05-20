

import './ErrorMessage.css';

const ErrorMessage = ({ errorType, message, onRetry }) => {

  // Determine details based on error type
  let title = 'Oops! Something went wrong';
  let isApiKeyError = false;

  if (errorType === '404') {
    title = 'City Not Found';
  } else if (errorType === 'network') {
    title = 'Network Connection Issue';
  } else if (errorType === 'api_key') {
    title = 'API Key Setup Required';
    isApiKeyError = true;
  }

  return (
    <div className="error-card glass-panel fade-in">
      <div className="error-icon-wrapper">
        {isApiKeyError ? (
          <svg className="error-icon key-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
          </svg>
        ) : (
          <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        )}
      </div>

      <div className="error-content">
        <h3 className="error-title">{title}</h3>
        <p className="error-message-text">{message}</p>

        {isApiKeyError && (
          <div className="setup-instructions glass-card">
            <h4>How to set up:</h4>
            <ol>
              <li>Create a <code>.env.local</code> file in the project root.</li>
              <li>Add <code>VITE_OPENWEATHER_API_KEY=your_api_key_here</code>.</li>
              <li>Restart the development server.</li>
            </ol>
          </div>
        )}
      </div>

      <div className="error-actions">
        {onRetry && (
          <button onClick={onRetry} className="error-btn primary-error-btn">
            Try Again
          </button>
        )}

      </div>
    </div>
  );
};

export default ErrorMessage;
