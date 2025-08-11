import React, { useState } from 'react';
import MovieCard from './MovieCard';
import './MovieGrid.css';
import TrailerModal from './TrailerModal';

const MovieGrid = ({ movies, isSearchActive }) => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleCardClick = (movie) => {
    setSelectedMovie(movie);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedMovie(null);
  };

  if (!movies || movies.length === 0) {
    return (
      <div className="no-results fade-in">
        <div className="no-results-content">
          <span className="no-results-icon">🎭</span>
          <h3>No movies found</h3>
          <p>Try adjusting your search terms or browse our popular categories</p>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-grid-container fade-in">
      {isSearchActive && (
        <div className="results-header">
          <h2 className="results-title">
            Found {movies.length} {movies.length === 1 ? 'movie' : 'movies'}
          </h2>
        </div>
      )}
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={handleCardClick} />
        ))}
      </div>
      {showModal && selectedMovie && (
        <TrailerModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default MovieGrid; 