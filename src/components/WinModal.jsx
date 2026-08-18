import React from 'react';
import './WinModal.css';

function WinModal({ score, bestScore, onPlayAgain, isDarkMode }) {
  return (
    <div className={`modal-overlay ${isDarkMode ? 'dark-mode' : ''}`} onClick={onPlayAgain}>
      <div className={`modal win-modal ${isDarkMode ? 'dark-mode' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon win-icon">
          <i className="fas fa-crown"></i>
        </div>
        <h2 className="modal-title" style={{ color: isDarkMode ? '#FBBF24' : '#F59E0B' }}>You Win!</h2>
        <p className="modal-message">Amazing! You clicked every card!</p>
        <div className="modal-stats">
          <div className="modal-stat">
            <span className="modal-stat-label">
              <i className="fas fa-star"></i> Score
            </span>
            <span className="modal-stat-value">{score}</span>
          </div>
          <div className="modal-stat-divider"></div>
          <div className="modal-stat">
            <span className="modal-stat-label">
              <i className="fas fa-trophy"></i> Best
            </span>
            <span className="modal-stat-value">{bestScore}</span>
          </div>
        </div>
        <button className="modal-btn" onClick={onPlayAgain}>
          <i className="fas fa-rotate-right"></i> Play Again
        </button>
      </div>
    </div>
  );
}

export default WinModal;