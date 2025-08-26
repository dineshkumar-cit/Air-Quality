
import React from 'react';
import { getAqiLevel, AQI_LEVELS } from '../constants';
import { MapPinIcon } from './icons';

interface MapPlaceholderProps {
  aqi: number;
  location: string;
}

export const MapPlaceholder: React.FC<MapPlaceholderProps> = ({ aqi, location }) => {
  const level = getAqiLevel(aqi);
  const levelInfo = AQI_LEVELS[level];

  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl shadow-lg border border-slate-700/50 h-full flex flex-col items-center justify-center">
        <h3 className="text-lg font-semibold text-slate-300 mb-4 self-start">Location Overview</h3>
        <div className="relative w-full aspect-square rounded-lg bg-slate-700/50 flex items-center justify-center overflow-hidden">
            <div className={`absolute inset-0 ${levelInfo.color} opacity-20`}></div>
            <div className={`absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent`}></div>
            <div className="z-10 flex flex-col items-center text-center">
                <MapPinIcon className={`h-12 w-12 ${levelInfo.textColor}`}/>
                <p className="mt-2 text-xl font-bold text-white">{location}</p>
                <p className={`text-sm font-semibold ${levelInfo.textColor}`}>{level}</p>
            </div>
            <div className={`absolute w-48 h-48 rounded-full ${levelInfo.color} blur-3xl opacity-30 animate-pulse`}></div>
        </div>
    </div>
  );
};
