import React from 'react';
import { CurrentWeather } from '../types/weather';

interface WeatherDisplayProps {
    weatherData: CurrentWeather;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ weatherData }) => {
    const getWindDirection = (degrees: number): string => {
        const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
        const index = Math.round(degrees / 22.5) % 16;
        return directions[index];
    };

    const getUVLevel = (index: number): string => {
        if (index <= 2) return 'Low';
        if (index <= 5) return 'Moderate';
        if (index <= 7) return 'High';
        if (index <= 10) return 'Very High';
        return 'Extreme';
    };

    return (
        <div className="weather-display">
            <h2>Current Weather {weatherData.isDay ? '☀️' : '🌙'}</h2>
            <div className="weather-info">
                <div className="weather-primary">
                    <div className="weather-icon">
                        <span>{weatherData.icon}</span>
                    </div>
                    <div className="weather-main">
                        <p className="temperature">{weatherData.temperature}°C</p>
                        <p className="description">{weatherData.description}</p>
                    </div>
                </div>
                <div className="weather-details">
                    <div className="detail-item">
                        <span className="label">Humidity:</span>
                        <span className="value">{weatherData.humidity}%</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Wind:</span>
                        <span className="value">
                            {weatherData.windSpeed} km/h {getWindDirection(weatherData.windDirection)}
                        </span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Precipitation:</span>
                        <span className="value">{weatherData.precipitation} mm</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">UV Index:</span>
                        <span className="value">{weatherData.uvIndex} ({getUVLevel(weatherData.uvIndex)})</span>
                    </div>
                    <div className="detail-item">
                        <span className="label">Visibility:</span>
                        <span className="value">{weatherData.visibility / 1000} km</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherDisplay;