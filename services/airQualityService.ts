
import type { AirQualityData, AqiRankingItem } from '../types';
import { getAqiLevel } from '../constants';

const generateRandomData = (location: string): AirQualityData => {
  const aqi = Math.floor(Math.random() * 350);
  const level = getAqiLevel(aqi);

  const pollutants = [
    { name: 'PM2.5', symbol: 'PM₂.₅', value: parseFloat((Math.random() * 150).toFixed(1)), unit: 'µg/m³', level: getPollutantLevel() },
    { name: 'PM10', symbol: 'PM₁₀', value: parseFloat((Math.random() * 200).toFixed(1)), unit: 'µg/m³', level: getPollutantLevel() },
    { name: 'Ozone', symbol: 'O₃', value: parseFloat((Math.random() * 100).toFixed(1)), unit: 'ppb', level: getPollutantLevel() },
    { name: 'Nitrogen Dioxide', symbol: 'NO₂', value: parseFloat((Math.random() * 50).toFixed(1)), unit: 'ppb', level: getPollutantLevel() },
    { name: 'Sulfur Dioxide', symbol: 'SO₂', value: parseFloat((Math.random() * 20).toFixed(1)), unit: 'ppb', level: getPollutantLevel() },
    { name: 'Carbon Monoxide', symbol: 'CO', value: parseFloat((Math.random() * 5).toFixed(1)), unit: 'ppm', level: getPollutantLevel() },
  ];

  const forecast = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => ({
    day,
    aqi: Math.floor(Math.random() * 200)
  }));

  const historical = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (30 - i));
    return {
      date: d.toLocaleString('en-US', { month: 'short', day: 'numeric' }),
      aqi: Math.floor(Math.random() * 250) + 20,
    };
  });

  return {
    location,
    aqi,
    level,
    recommendation: getRecommendation(level),
    pollutants,
    forecast,
    historical,
  };
};

const getPollutantLevel = (): 'Good' | 'Moderate' | 'Unhealthy' => {
  const rand = Math.random();
  if (rand < 0.6) return 'Good';
  if (rand < 0.9) return 'Moderate';
  return 'Unhealthy';
};

const getRecommendation = (level: keyof typeof import('../constants').AQI_LEVELS) => {
  switch (level) {
    case 'Good':
      return "It's a great day to be active outside.";
    case 'Moderate':
      return 'Unusually sensitive people should consider reducing prolonged or heavy exertion.';
    case 'Unhealthy for Sensitive Groups':
      return 'Sensitive groups should reduce prolonged or heavy exertion. Go for a walk instead of a run.';
    case 'Unhealthy':
      return 'Everyone should reduce prolonged or heavy exertion. Take more breaks during outdoor activities.';
    case 'Very Unhealthy':
      return 'Avoid prolonged or heavy exertion. Consider moving activities indoors or rescheduling.';
    case 'Hazardous':
      return 'Everyone should avoid all outdoor exertion. Remain indoors and keep activity levels low.';
    default:
      return 'No recommendation available.';
  }
};


export const getMockAirQualityData = (location: string): AirQualityData => {
    return generateRandomData(location);
}

const CITIES = [
    { city: 'Delhi', country: 'India' },
    { city: 'Beijing', country: 'China' },
    { city: 'Los Angeles', country: 'USA' },
    { city: 'London', country: 'UK' },
    { city: 'Mexico City', country: 'Mexico' },
    { city: 'São Paulo', country: 'Brazil' },
    { city: 'Cairo', country: 'Egypt' },
    { city: 'Moscow', country: 'Russia' },
    { city: 'Tokyo', country: 'Japan' },
    { city: 'Sydney', country: 'Australia' },
    { city: 'Paris', country: 'France' },
    { city: 'Dubai', country: 'UAE' },
    { city: 'Lagos', country: 'Nigeria' },
    { city: 'Buenos Aires', country: 'Argentina' },
    { city: 'Zurich', country: 'Switzerland' }
];

export const getMockRankingsData = (): AqiRankingItem[] => {
    return CITIES.map(c => {
        const aqi = Math.floor(Math.random() * 350);
        return {
            location: c.city,
            country: c.country,
            aqi,
            level: getAqiLevel(aqi)
        };
    }).sort((a, b) => b.aqi - a.aqi); // Sort from highest AQI to lowest
};
