export const formatTemperature = (temp: number, unit: 'C' | 'F' = 'C'): string => {
    return unit === 'C' ? `${temp.toFixed(1)} °C` : `${((temp * 9) / 5 + 32).toFixed(1)} °F`;
};

export const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

export const formatWindSpeed = (speed: number): string => {
    return `${speed.toFixed(1)} m/s`;
};