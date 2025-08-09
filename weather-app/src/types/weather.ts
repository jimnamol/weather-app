export interface CurrentWeather {
    temperature: number;
    humidity: number;
    windSpeed: number;
    windDirection: number;
    precipitation: number;
    uvIndex: number;
    visibility: number;
    isDay: boolean;
    description: string;
    icon: string;
    weatherCode: number;
}

export interface DailyForecast {
    date: Date;
    maxTemp: number;
    minTemp: number;
    precipitation: number;
    weatherCode: number;
    uvIndex: number;
}

export interface WeatherHighlights {
    maxUvDay: number;
    maxTempDay: number;
    maxRainDay: number;
}

export interface WeatherData {
    current: CurrentWeather;
    daily: DailyForecast[];
    highlights: WeatherHighlights;
}

export interface Location {
    name: string;
    latitude: number;
    longitude: number;
}

export type ChartDataType = 'temperature' | 'precipitation' | 'humidity' | 'uv';