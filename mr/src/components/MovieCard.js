import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, onClick }) => {
  const {
    title,
    original_title,
    name,
    poster_path,
    backdrop_path,
  } = movie;

  const displayTitle = title || original_title || name || 'Unknown Title';
  const imagePath = poster_path || backdrop_path;
  const imageUrl = imagePath 
    ? `https://image.tmdb.org/t/p/w500${imagePath}`
    : 'https://via.placeholder.com/300x450/2a2a2a/ffffff?text=No+Image';

  return (
    <div className="movie-card card hover-scale" onClick={() => onClick && onClick(movie)} tabIndex={0} role="button" aria-label={`Play trailer for ${displayTitle}`}> 
      <div className="movie-poster">
        <img 
          src={imageUrl} 
          alt={displayTitle}
          className="poster-image"
          loading="lazy"
        />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{displayTitle}</h3>
      </div>
    </div>
  );
};

export default MovieCard; 