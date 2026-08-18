import React from 'react';
import './DifficultySelector.css';

function DifficultySelector({ currentDifficulty, onDifficultyChange, disabled }) {
  const difficulties = [
    { id: 'easy', label: 'Easy', icon: 'fa-seedling' },
    { id: 'medium', label: 'Medium', icon: 'fa-fire' },
    { id: 'hard', label: 'Hard', icon: 'fa-dragon' }
  ];

  return (
    <div className="difficulty-selector">
      {difficulties.map((diff) => (
        <button
          key={diff.id}
          className={`difficulty-btn ${currentDifficulty === diff.id ? 'active' : ''}`}
          onClick={() => onDifficultyChange(diff.id)}
          disabled={disabled}
        >
          <i className={`fas ${diff.icon}`}></i>
          <span>{diff.label}</span>
        </button>
      ))}
    </div>
  );
}

export default DifficultySelector;