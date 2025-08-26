
export interface Pollutant {
  name: string;
  symbol: string;
  value: number;
  unit: string;
  level: 'Good' | 'Moderate' | 'Unhealthy';
}

export interface ForecastDay {
  day: string;
  aqi: number;
}

export interface HistoricalDataPoint {
  date: string;
  aqi: number;
}

export interface AirQualityData {
  location: string;
  aqi: number;
  level: 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';
  recommendation: string;
  pollutants: Pollutant[];
  forecast: ForecastDay[];
  historical: HistoricalDataPoint[];
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
}

export interface AqiRankingItem {
    location: string;
    country: string;
    aqi: number;
    level: AirQualityData['level'];
}
