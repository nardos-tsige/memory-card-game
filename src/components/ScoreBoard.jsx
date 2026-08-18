import React from 'react';
import './ScoreBoard.css';

function ScoreBoard({ score, bestScore, isDarkMode }) {
  return (
    <div className={`score-board ${isDarkMode ? 'dark-mode' : ''}`}>
      <div className="score-item">
        <div className="score-label">
          <i className="fas fa-star"></i>
          <span>Current Score</span>
        </div>
        <div className="score-value">{score}</div>
      </div>
      <div className="score-divider"></div>
      <div className="score-item">
        <div className="score-label">
          <i className="fas fa-trophy"></i>
          <span>Best Score</span>
        </div>
        <div className="score-value">{bestScore}</div>
      </div>
    </div>
  );
}

export default ScoreBoard;