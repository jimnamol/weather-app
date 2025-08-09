import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { DailyForecast, ChartDataType, WeatherHighlights } from '../types/weather';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

interface WeatherChartProps {
    data: DailyForecast[];
    highlights: WeatherHighlights;
}

const WeatherChart: React.FC<WeatherChartProps> = ({ data, highlights }) => {
    const [chartType, setChartType] = useState<ChartDataType>('temperature');

    const getChartConfig = (type: ChartDataType) => {
        switch (type) {
            case 'temperature':
                return {
                    label: 'Temperature (°C)',
                    data: data.map(item => item.maxTemp),
                    borderColor: 'rgba(255,99,132,1)',
                    backgroundColor: (index: number) => 
                        index === highlights.maxTempDay ? 'rgba(255,0,0,0.2)' : 'rgba(255,99,132,0.2)',
                    yAxisLabel: 'Temperature (°C)'
                };
            case 'precipitation':
                return {
                    label: 'Precipitation Probability (%)',
                    data: data.map(item => item.precipitation),
                    borderColor: 'rgba(54, 162, 235, 1)',
                    backgroundColor: (index: number) =>
                        index === highlights.maxRainDay ? 'rgba(0,0,255,0.2)' : 'rgba(54, 162, 235, 0.2)',
                    yAxisLabel: 'Probability (%)'
                };
            case 'uv':
                return {
                    label: 'UV Index',
                    data: data.map(item => item.uvIndex),
                    borderColor: 'rgba(153, 102, 255, 1)',
                    backgroundColor: (index: number) =>
                        index === highlights.maxUvDay ? 'rgba(153,0,255,0.2)' : 'rgba(153, 102, 255, 0.2)',
                    yAxisLabel: 'UV Index'
                };
            default:
                return {
                    label: 'Temperature (°C)',
                    data: data.map(item => item.maxTemp),
                    borderColor: 'rgba(255,99,132,1)',
                    backgroundColor: (index: number) =>
                        index === highlights.maxTempDay ? 'rgba(255,0,0,0.2)' : 'rgba(255,99,132,0.2)',
                    yAxisLabel: 'Temperature (°C)'
                };
        }
    };

    const config = getChartConfig(chartType);

    const chartData = {
        labels: data.map(item => formatDate(item.date)),
        datasets: [
            {
                label: config.label,
                data: config.data,
                borderColor: config.borderColor,
                backgroundColor: data.map((_, index) => 
                    typeof config.backgroundColor === 'function' ? config.backgroundColor(index) : config.backgroundColor
                ),
                borderWidth: 2,
                tension: 0.4
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: true,
                text: `7-Day ${config.label} Forecast`
            }
        },
        scales: {
            y: {
                beginAtZero: chartType === 'precipitation',
                title: {
                    display: true,
                    text: config.yAxisLabel
                }
            }
        }
    };

    return (
        <div className="weather-chart">
            <div className="chart-controls">
                <select 
                    value={chartType}
                    onChange={(e) => setChartType(e.target.value as ChartDataType)}
                    className="chart-type-selector"
                >
                    <option value="temperature">Temperature</option>
                    <option value="precipitation">Precipitation</option>
                    <option value="uv">UV Index</option>
                </select>
            </div>
            <Line data={chartData} options={options} />
        </div>
    );
};

const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
    });
};

export default WeatherChart;