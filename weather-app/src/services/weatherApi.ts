import axios from 'axios';
import { Location, WeatherData, DailyForecast } from '../types/weather';

const BASE_URL = 'https://api.open-meteo.com/v1';

const weatherDescriptions: Record<string, string> = {
  clear: 'Clear sky',
  partlyCloudy: 'Partly cloudy',
  cloudy: 'Cloudy',
  rain: 'Rain',
  snow: 'Snow',
  thunderstorm: 'Thunderstorm',
  fog: 'Foggy',
  drizzle: 'Drizzle'
};

const weatherIcons: Record<string, string> = {
  clear: '☀️',
  partlyCloudy: '⛅',
  cloudy: '☁️',
  rain: '🌧️',
  snow: '🌨️',
  thunderstorm: '⛈️',
  fog: '🌫️',
  drizzle: '🌦️'
};

export const getWeatherDescription = (code: number): string => {
  if (code === 0) return weatherDescriptions.clear;
  if (code >= 1 && code <= 3) return weatherDescriptions.partlyCloudy;
  if (code >= 45 && code <= 48) return weatherDescriptions.fog;
  if (code >= 51 && code <= 55) return weatherDescriptions.drizzle;
  if (code >= 61 && code <= 65) return weatherDescriptions.rain;
  if (code >= 71 && code <= 77) return weatherDescriptions.snow;
  if (code >= 80 && code <= 82) return weatherDescriptions.rain;
  if (code >= 95 && code <= 99) return weatherDescriptions.thunderstorm;
  return weatherDescriptions.clear;
};

export const getWeatherIcon = (code: number): string => {
  if (code === 0) return weatherIcons.clear;
  if (code >= 1 && code <= 3) return weatherIcons.partlyCloudy;
  if (code >= 45 && code <= 48) return weatherIcons.fog;
  if (code >= 51 && code <= 55) return weatherIcons.drizzle;
  if (code >= 61 && code <= 65) return weatherIcons.rain;
  if (code >= 71 && code <= 77) return weatherIcons.snow;
  if (code >= 80 && code <= 82) return weatherIcons.rain;
  if (code >= 95 && code <= 99) return weatherIcons.thunderstorm;
  return weatherIcons.clear;
};

export const fetchWeatherData = async (location: Location): Promise<WeatherData> => {
  const response = await axios.get(`${BASE_URL}/forecast`, {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,
      hourly: 'temperature_2m,relativehumidity_2m,precipitation_probability,weathercode,visibility,uv_index,is_day,windspeed_10m,winddirection_10m',
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode,uv_index_max',
      timezone: 'auto',
      forecast_days: 7
    }
  });

  const currentHour = new Date().getHours();
  const weatherCode = response.data.hourly.weathercode[currentHour];
  const current = {
    temperature: response.data.hourly.temperature_2m[currentHour],
    humidity: response.data.hourly.relativehumidity_2m[currentHour],
    precipitation: response.data.hourly.precipitation_probability[currentHour],
    weatherCode,
    visibility: response.data.hourly.visibility[currentHour],
    uvIndex: response.data.hourly.uv_index[currentHour],
    isDay: response.data.hourly.is_day[currentHour] === 1,
    windSpeed: response.data.hourly.windspeed_10m[currentHour],
    windDirection: response.data.hourly.winddirection_10m[currentHour],
    description: getWeatherDescription(weatherCode),
    icon: getWeatherIcon(weatherCode)
  };

  const daily: DailyForecast[] = response.data.daily.time.map((time: string, index: number) => ({
    date: new Date(time),
    maxTemp: response.data.daily.temperature_2m_max[index],
    minTemp: response.data.daily.temperature_2m_min[index],
    precipitation: response.data.daily.precipitation_probability_max[index],
    weatherCode: response.data.daily.weathercode[index],
    uvIndex: response.data.daily.uv_index_max[index]
  }));

  const highlights = {
    maxUvDay: daily.reduce((max, day, index) => day.uvIndex > daily[max].uvIndex ? index : max, 0),
    maxTempDay: daily.reduce((max, day, index) => day.maxTemp > daily[max].maxTemp ? index : max, 0),
    maxRainDay: daily.reduce((max, day, index) => day.precipitation > daily[max].precipitation ? index : max, 0)
  };

  return {
    current,
    daily,
    highlights
  };
};
