import React, { useState, useEffect } from 'react';
import WeatherDisplay from './components/WeatherDisplay';
import WeatherChart from './components/WeatherChart';
import SearchLocation from './components/SearchLocation';
import { fetchWeatherData } from './services/weatherApi';
import { WeatherData, Location } from './types/weather';
import { locations } from './data/locations';

const App: React.FC = () => {
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const sydneyLocation = locations.find(loc => loc.name === 'Sydney');
        if (sydneyLocation) {
            handleLocationSelect(sydneyLocation);
        }
    }, []);

    const handleLocationSelect = async (location: Location) => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchWeatherData(location);
            setWeatherData(data);
        } catch (err) {
            setError('Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="weather-app">
            <h1>Weather App</h1>
            <SearchLocation onLocationSelect={handleLocationSelect} />
            {loading && <p className="loading">Loading...</p>}
            {error && <p className="error">{error}</p>}
            {weatherData && (
                <>
                    <WeatherDisplay weatherData={weatherData.current} />
                    <div className="highlights-summary">
                        <h3>Weekly Highlights</h3>
                        <p>Highest Temperature: {weatherData.daily[weatherData.highlights.maxTempDay].maxTemp}°C</p>
                        <p>Highest UV Index: {weatherData.daily[weatherData.highlights.maxUvDay].uvIndex}</p>
                        <p>Maximum Rainfall: {weatherData.daily[weatherData.highlights.maxRainDay].precipitation}%</p>
                    </div>
                    <WeatherChart data={weatherData.daily} highlights={weatherData.highlights} />
                </>
            )}
        </div>
    );
};

export default App;