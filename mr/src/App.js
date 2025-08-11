import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import MovieGrid from './components/MovieGrid';
import Header from './components/Header';
import { fetchMovies, searchMovies } from './services/movieService';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadInitialMovies();
  }, []);

  const loadInitialMovies = async () => {
    try {
      setLoading(true);
      const data = await fetchMovies();
      setMovies(data);
      setError(null);
    } catch (err) {
      setError('Failed to load movies. Please try again later.');
      console.error('Error loading movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      loadInitialMovies();
      return;
    }
    try {
      setLoading(true);
      const data = await searchMovies(query);
      setMovies(data);
      setError(null);
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error('Error searching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    loadInitialMovies();
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="container">
          <SearchBar 
            onSearch={handleSearch}
            onClear={handleClearSearch}
            value={searchQuery}
          />
          {error && (
            <div className="error-message fade-in">
              <p>{error}</p>
              <button className="btn btn-primary" onClick={loadInitialMovies}>
                Try Again
              </button>
            </div>
          )}
          {loading ? (
            <div className="loading-container">
              <div className="loading"></div>
              <p>Loading amazing movies...</p>
            </div>
          ) : (
            <MovieGrid movies={movies} isSearchActive={!!searchQuery.trim()} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App; 