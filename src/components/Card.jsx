import React, { useState } from 'react';
import './Card.css';

function Card({ pokemon, onClick, isFlipped, isDarkMode }) {
  const [imgError, setImgError] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const imageSources = [
    pokemon.images?.official,
    pokemon.images?.home,
    pokemon.images?.dream,
    pokemon.image,
    pokemon.sprite,
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokemon.id}.png`,
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`,
    `https://play.pokemonshowdown.com/sprites/xyani/${pokemon.id}.gif`,
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`
  ];

  const getCurrentImage = () => {
    const src = imageSources[imageIndex];
    return src || imageSources[imageSources.length - 1];
  };

  const handleImageError = () => {
    if (imageIndex < imageSources.length - 1) {
      setImageIndex(imageIndex + 1);
    } else {
      setImgError(true);
    }
  };

  return (
    <div className="card-container" onClick={onClick}>
      <div className={`card ${isFlipped ? 'flipped' : ''}`}>
        <div className={`card-front ${isDarkMode ? 'dark-mode' : ''}`}>
          <div className="card-content">
            <img 
              src={getCurrentImage()}
              alt={pokemon.name}
              className="pokemon-sprite"
              loading="lazy"
              onError={handleImageError}
            />
            <span className="pokemon-name">{pokemon.name}</span>
          </div>
        </div>
        <div className="card-back">
          <div className="card-back-content">
            <div className="card-back-pattern">
              <i className="fas fa-bolt"></i>
            </div>
            <div className="card-back-logo">
              <i className="fas fa-paw"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;