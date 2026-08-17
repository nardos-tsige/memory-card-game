import React from 'react';
import Card from './Card';
import './GameBoard.css';

function GameBoard({ cards, onCardClick, isDarkMode }) {
  if (cards.length === 0) {
    return (
      <div className={`game-board-empty ${isDarkMode ? 'dark-mode' : ''}`}>
        <i className="fas fa-paw"></i>
        <p>No cards available</p>
      </div>
    );
  }

  return (
    <div className={`game-board ${isDarkMode ? 'dark-mode' : ''}`}>
      {cards.map((pokemon) => (
        <Card
          key={pokemon.id}
          pokemon={pokemon}
          onClick={() => onCardClick(pokemon.id)}
          isFlipped={true}
          isDarkMode={isDarkMode}
        />
      ))}
    </div>
  );
}

export default GameBoard;