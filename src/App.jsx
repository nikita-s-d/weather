import { useState, useEffect, useCallback } from 'react';

import SearchBar from './components/SearchBar/SearchBar';
import WeatherCard from './components/WeatherCard/WeatherCard';
import Loader from './components/Loader/Loader';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import './App.css';



function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCity, setCurrentCity] = useState('London');


  const [theme, setTheme] = useState(() => {
    // Check local storage or prefers-color-scheme
    const saved = localStorage.getItem('weather-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('weather-theme', theme);
  }, [theme]);

  // Fetch API Key from env
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const fetchWeather = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    setCurrentCity(city);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('api_key');
        } else if (response.status === 404) {
          throw new Error('404');
        } else {
          throw new Error('generic');
        }
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      if (err.message === 'api_key') {
        setError({
          type: 'api_key',
          message: 'The provided OpenWeatherMap API Key is invalid or unauthorized.'
        });
      } else if (err.message === '404') {
        setError({
          type: '404',
          message: `We couldn't find "${city}". Please check the spelling and try again.`
        });
      } else if (err instanceof TypeError && !navigator.onLine) {
        setError({
          type: 'network',
          message: 'Network error. Please check your internet connection and try again.'
        });
      } else {
        setError({
          type: 'generic',
          message: 'An unexpected error occurred while fetching the weather. Please try again.'
        });
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }, [API_KEY]);





  const toggleTheme = () => {

    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };







  const handleSearch = (city) => {
    if (!API_KEY) {
      setError({
        type: 'api_key',
        message:
          'API Key is missing. Please add VITE_OPENWEATHER_API_KEY in your local environment setup.'
      });
      setWeather(null);
      return;
    }

    fetchWeather(city);
  };

  const handleRetry = () => {
    handleSearch(currentCity);
  };


  // Determine background weather condition class
  const getWeatherClass = () => {
    if (!weather || loading || error) return 'weather-default';
    
    const condition = weather.weather[0].main.toLowerCase();
    switch (condition) {
      case 'clear':
        return 'weather-clear';
      case 'clouds':
        return 'weather-clouds';
      case 'rain':
      case 'drizzle':
        return 'weather-rain';
      case 'snow':
        return 'weather-snow';
      case 'thunderstorm':
        return 'weather-thunderstorm';
      default:
        // atmosphere conditions (mist, smoke, haze, fog, squall, etc)
        return 'weather-atmosphere';
    }
  };

  return (
    <div className={`app-wrapper ${getWeatherClass()}`}>
      <header className="app-header glass-panel">

        <div className="app-logo">
          <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            <circle cx="12" cy="12" r="4" fill="currentColor" opacity="0.1" />
          </svg>
          <h1>AeroSky</h1>
        </div>

        <div className="header-actions">
          <button 
            className="theme-toggle-btn glass-card" 
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            title="Toggle theme"
          >

            {theme === 'light' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>
        </div>
      </header>



      <main className="app-main">
        <SearchBar onSearch={handleSearch} />

        <div className="dashboard-content">
          {loading && <Loader />}
          
          {!loading && error && (
            <ErrorMessage 
              errorType={error.type} 
              message={error.message} 
              onRetry={handleRetry} 
            />

          )}

          {!loading && !error && weather && (
            <WeatherCard weatherData={weather} />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2026 AeroSky Weather Dashboard • Powered by React & OpenWeather API</p>
      </footer>
    </div>
  );
}

export default App;
