import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner({ isDarkMode }) {
  return (
    <div className={`loading-spinner ${isDarkMode ? 'dark-mode' : ''}`}>
      <div className="spinner-container">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-content">
          <i className="fas fa-bolt"></i>
          <p>Loading Pokemon...</p>
        </div>
      </div>
    </div>
  );
}

export default LoadingSpinner;