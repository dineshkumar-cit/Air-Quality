
import React from 'react';
import { getAqiLevel, AQI_LEVELS } from '../constants';
import type { AirQualityData } from '../types';
import { InfoIcon } from './icons';


interface CurrentAQIProps {
    aqi: number;
    level: AirQualityData['level'];
    recommendation: string;
    location: string;
}

export const CurrentAQI: React.FC<CurrentAQIProps> = ({ aqi, level, recommendation, location }) => {
    const levelInfo = AQI_LEVELS[level];

    const circumference = 2 * Math.PI * 52; // 2 * pi * radius
    const aqiPercentage = Math.min(aqi / 301, 1); // Cap at 301+ for full circle
    const strokeDashoffset = circumference - aqiPercentage * circumference;

    return (
        <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700/50 h-full flex flex-col justify-between">
            <div>
                <h2 className="text-lg font-semibold text-slate-300 mb-4">Current Air Quality in {location}</h2>
                <div className="flex items-center justify-center gap-6">
                    <div className="relative flex items-center justify-center">
                        <svg className="transform -rotate-90 w-36 h-36">
                            <circle cx="72" cy="72" r="52" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-700" />
                            <circle
                                cx="72"
                                cy="72"
                                r="52"
                                stroke="currentColor"
                                strokeWidth="12"
                                fill="transparent"
                                strokeLinecap="round"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                className={`${levelInfo.textColor} transition-all duration-1000 ease-out`}
                            />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                            <span className={`text-5xl font-bold ${levelInfo.textColor}`}>{aqi}</span>
                            <span className="text-sm text-slate-400">AQI</span>
                        </div>
                    </div>
                    <div className="flex-1">
                        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${levelInfo.color} text-white`}>
                            {level}
                        </span>
                        <p className="mt-2 text-slate-400 text-sm">{AQI_LEVELS[level].description}</p>
                    </div>
                </div>
            </div>
            <div className="mt-6 p-4 bg-slate-700/30 rounded-lg flex items-start gap-3">
                <InfoIcon className={`h-5 w-5 mt-0.5 shrink-0 ${levelInfo.textColor}`} />
                <div>
                    <h4 className="font-semibold text-slate-200">Recommendation</h4>
                    <p className="text-slate-300 text-sm">{recommendation}</p>
                </div>
            </div>
        </div>
    );
};
