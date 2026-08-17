import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import ScoreBoard from './components/ScoreBoard';
import DifficultySelector from './components/DifficultySelector';
import LoadingSpinner from './components/LoadingSpinner';
import GameOverModal from './components/GameOverModal';
import WinModal from './components/WinModal';
import { shuffleArray } from './utils/shuffle';
import './App.css';

const DIFFICULTY_CONFIG = {
  easy: { count: 8, label: 'Easy' },
  medium: { count: 12, label: 'Medium' },
  hard: { count: 20, label: 'Hard' }
};

function App() {
  const [cards, setCards] = useState([]);
  const [clickedIds, setClickedIds] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameStatus, setGameStatus] = useState('playing');
  const [isLoading, setIsLoading] = useState(true);
  const [difficulty, setDifficulty] = useState('medium');
  const [showGameOver, setShowGameOver] = useState(false);
  const [showWin, setShowWin] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const getRandomIds = useCallback((count) => {
    const ids = [];
    const totalPokemon = 898;
    while (ids.length < count) {
      const id = Math.floor(Math.random() * totalPokemon) + 1;
      if (!ids.includes(id)) {
        ids.push(id);
      }
    }
    return ids;
  }, []);

  const fetchPokemon = useCallback(async () => {
    setIsLoading(true);
    try {
      const count = DIFFICULTY_CONFIG[difficulty].count;
      const ids = getRandomIds(count);
      const promises = ids.map(async (id) => {
        try {
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
          if (!response.ok) {
            throw new Error(`Failed to fetch Pokemon #${id}`);
          }
          const data = await response.json();
          
          return {
            id: data.id,
            name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
            image: data.sprites.other['official-artwork']?.front_default || 
                   data.sprites.other['home']?.front_default ||
                   data.sprites.other['dream_world']?.front_default ||
                   data.sprites.front_default,
            sprite: data.sprites.other['home']?.front_default || 
                    data.sprites.front_default,
            images: {
              official: data.sprites.other['official-artwork']?.front_default,
              home: data.sprites.other['home']?.front_default,
              dream: data.sprites.other['dream_world']?.front_default,
              default: data.sprites.front_default
            }
          };
        } catch (error) {
          console.error(`Error fetching Pokemon #${id}:`, error);
          return {
            id: id,
            name: `Pokemon #${id}`,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
            sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
            images: {}
          };
        }
      });
      
      const pokemon = await Promise.all(promises);
      setCards(shuffleArray(pokemon));
      setClickedIds([]);
      setScore(0);
      setGameStatus('playing');
      setShowGameOver(false);
      setShowWin(false);
    } catch (error) {
      console.error('Failed to load Pokemon:', error);
    } finally {
      setIsLoading(false);
    }
  }, [difficulty, getRandomIds]);

  useEffect(() => {
    fetchPokemon();
  }, [fetchPokemon]);

  useEffect(() => {
    const savedBest = localStorage.getItem('memoryCardBestScore');
    if (savedBest) {
      setBestScore(parseInt(savedBest, 10));
    }
  }, []);

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem('memoryCardBestScore', String(score));
    }
  }, [score, bestScore]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const handleCardClick = (cardId) => {
    if (gameStatus !== 'playing') return;
    if (isLoading) return;

    if (clickedIds.includes(cardId)) {
      setGameStatus('lost');
      setShowGameOver(true);
      return;
    }

    const newClickedIds = [...clickedIds, cardId];
    setClickedIds(newClickedIds);
    setScore(newClickedIds.length);

    if (newClickedIds.length === cards.length) {
      setGameStatus('won');
      setShowWin(true);
      return;
    }

    setCards(shuffleArray(cards));
  };

  const handleReset = () => {
    fetchPokemon();
  };

  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
      <div className="app-container">
        <header className="app-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon-wrapper">
                <i className="fas fa-bolt logo-icon"></i>
              </div>
              <div>
                <h1 className="app-title">
                  Memory <span>Card</span>
                </h1>
                <p className="app-subtitle">Pokemon Challenge</p>
              </div>
            </div>
            <div className="header-controls">
              <button 
                className="theme-toggle-btn" 
                onClick={toggleDarkMode}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
              <DifficultySelector 
                currentDifficulty={difficulty}
                onDifficultyChange={handleDifficultyChange}
                disabled={isLoading}
              />
              <button 
                className="reset-btn" 
                onClick={handleReset}
                disabled={isLoading}
                title="New Game"
              >
                <i className="fas fa-rotate-right"></i>
              </button>
            </div>
          </div>
        </header>

        <ScoreBoard score={score} bestScore={bestScore} isDarkMode={isDarkMode} />

        {isLoading ? (
          <LoadingSpinner isDarkMode={isDarkMode} />
        ) : (
          <GameBoard cards={cards} onCardClick={handleCardClick} isDarkMode={isDarkMode} />
        )}

        <footer className="app-footer">
          <div className="footer-content">
            <span>
              <i className="fas fa-regular fa-circle"></i>
              Click cards to score
            </span>
            <span className="footer-divider"></span>
            <span>
              <i className="fas fa-shield"></i>
              Don't repeat cards
            </span>
            <span className="footer-divider"></span>
            <span>
              <i className="fas fa-trophy"></i>
              Beat your best!
            </span>
          </div>
        </footer>
      </div>

      {showGameOver && (
        <GameOverModal 
          score={score} 
          bestScore={bestScore} 
          onPlayAgain={handleReset}
          isDarkMode={isDarkMode}
        />
      )}

      {showWin && (
        <WinModal 
          score={score} 
          bestScore={bestScore} 
          onPlayAgain={handleReset}
          isDarkMode={isDarkMode}
        />
      )}
    </div>
  );
}

export default App;