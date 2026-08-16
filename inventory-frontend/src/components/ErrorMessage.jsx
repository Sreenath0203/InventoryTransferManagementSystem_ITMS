import React from 'react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-state">
      <span className="icon">cloud_off</span>
      <h3>Failed to Load Data</h3>
      <p>{message || 'An unexpected error occurred. Please try again.'}</p>
      {onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          <span className="icon">refresh</span>
          Try Again
        </button>
      )}
    </div>
  );
}
