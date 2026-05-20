import { useState } from 'react';

import './WeatherCard.css';

const WeatherCard = ({ weatherData }) => {
  const [isCelsius, setIsCelsius] = useState(true);

  if (!weatherData) return null;

  const {
    name,
    sys: { country },
    main: { temp, feels_like, humidity, temp_min, temp_max, pressure },
    weather,
    wind: { speed },
    visibility,
  } = weatherData;


  const weatherDesc = weather[0].description;
  const iconCode = weather[0].icon;

  // Conversion logic
  const toFahrenheit = (celsius) => Math.round((celsius * 9) / 5 + 32);
  const formatTemp = (value) => {
    if (isCelsius) {
      return `${Math.round(value)}°C`;
    }
    return `${toFahrenheit(value)}°F`;
  };

  // Convert wind speed from m/s to km/h for a more friendly reading
  const windSpeedKmh = Math.round(speed * 3.6);

  // Convert visibility from meters to km
  const visibilityKm = (visibility / 1000).toFixed(1);

  // Format date and time
  const formatDate = () => {
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  const formatTime = () => {
    return new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="weather-card glass-panel fade-in">
      <div className="weather-header">
        <div className="location-info">
          <h2 className="city-name">
            {name}, <span className="country-code">{country}</span>
          </h2>
          <p className="current-date-time">
            {formatDate()} • {formatTime()}
          </p>
        </div>
        <div className="unit-toggle-container">
          <button
            className={`unit-btn ${isCelsius ? 'active' : ''}`}
            onClick={() => setIsCelsius(true)}
            aria-label="Toggle Celsius"
          >
            °C
          </button>
          <button
            className={`unit-btn ${!isCelsius ? 'active' : ''}`}
            onClick={() => setIsCelsius(false)}
            aria-label="Toggle Fahrenheit"
          >
            °F
          </button>
        </div>
      </div>

      <div className="weather-main">
        <div className="temp-display">
          <div className="icon-wrapper">
            <img
              src={`https://openweathermap.org/img/wn/${iconCode}@4x.png`}
              alt={weatherDesc}
              className="weather-icon-img"
              loading="lazy"
            />
          </div>
          <div className="temp-details">
            <h1 className="temperature">{formatTemp(temp)}</h1>
            <p className="condition-description">{weatherDesc}</p>
          </div>
        </div>

        <div className="temp-range-badge">
          <span>Min: {formatTemp(temp_min)}</span>
          <span className="divider">|</span>
          <span>Max: {formatTemp(temp_max)}</span>
        </div>
      </div>

      <div className="weather-details-grid">
        <div className="detail-item glass-card">
          <div className="detail-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">{formatTemp(feels_like)}</span>
          </div>
        </div>

        <div className="detail-item glass-card">
          <div className="detail-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22a7 7 0 0 0 5-12.2V6a5 5 0 0 0-10 0v3.8A7 7 0 0 0 12 22z" />
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{humidity}%</span>
          </div>
        </div>

        <div className="detail-item glass-card">
          <div className="detail-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">Wind Speed</span>
            <span className="detail-value">{windSpeedKmh} km/h</span>
          </div>
        </div>

        <div className="detail-item glass-card">
          <div className="detail-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">Pressure</span>
            <span className="detail-value">{pressure} hPa</span>
          </div>
        </div>

        <div className="detail-item glass-card">
          <div className="detail-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">Visibility</span>
            <span className="detail-value">{visibilityKm} km</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
