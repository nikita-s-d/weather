import { useState } from 'react';

import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setError(true);
      setTimeout(() => setError(false), 500); // clear shake animation
      return;
    }
    setError(false);
    onSearch(trimmed);
  };

  const handleQuickSearch = (city) => {
    setQuery(city);
    onSearch(city);
  };

  const quickCities = ['London', 'New York', 'Tokyo', 'Sydney', 'Paris'];

  return (
    <div className="search-container">
      <form 
        onSubmit={handleSubmit} 
        className={`search-form glass-card ${isFocused ? 'focused' : ''} ${error ? 'shake' : ''}`}
      >
        <div className="search-input-wrapper">
          <svg 
            className="search-icon" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search for a city..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (error && e.target.value.trim()) setError(false);
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </div>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <div className="quick-search-chips">
        {quickCities.map((city) => (
          <button
            key={city}
            type="button"
            className="quick-chip glass-card"
            onClick={() => handleQuickSearch(city)}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
