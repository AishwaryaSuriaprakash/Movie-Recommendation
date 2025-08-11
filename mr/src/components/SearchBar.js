import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onClear, value }) => {
  const [inputValue, setInputValue] = useState(value || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue.trim());
  };

  const handleClear = () => {
    setInputValue('');
    onClear();
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (newValue.trim() === '') {
      onClear();
    }
  };

  return (
    <div className="search-section">
      <div className="search-container">
        <form onSubmit={handleSubmit} className="search-form">
          <div className="search-input-group">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input input"
              placeholder="Search for movies, TV shows, actors..."
              value={inputValue}
              onChange={handleInputChange}
            />
            {inputValue && (
              <button
                type="button"
                className="clear-button"
                onClick={handleClear}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
          <button type="submit" className="search-button btn btn-primary">
            Search
          </button>
        </form>
      </div>
    </div>
  );
};

export default SearchBar; 