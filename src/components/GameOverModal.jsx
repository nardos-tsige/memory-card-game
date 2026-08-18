import React from 'react';
import './GameOverModal.css';

function GameOverModal({ score, bestScore, onPlayAgain, isDarkMode }) {
  return (
    <div className={`modal-overlay ${isDarkMode ? 'dark-mode' : ''}`} onClick={onPlayAgain}>
      <div className={`modal ${isDarkMode ? 'dark-mode' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon game-over-icon">
          <i className="fas fa-times-circle"></i>
        </div>
        <h2 className="modal-title">Game Over</h2>
        <p className="modal-message">You clicked the same card twice!</p>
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

export default GameOverModal;