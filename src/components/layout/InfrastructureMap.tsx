import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { Rack } from '../../types';
import { Server, ThermometerSnowflake } from 'lucide-react';

interface InfrastructureMapProps {
  racks: Rack[];
}

export const InfrastructureMap: React.FC<InfrastructureMapProps> = ({ racks }) => {
  const { liveTelemetry } = useApp();

  // Helper to determine thermal color based on temperature
  const getThermalColorClass = (temp: number) => {
    if (temp >= 70) return 'bg-rose-600 border-rose-400 shadow-rose-900/50 shadow-lg animate-pulse';
    if (temp >= 65) return 'bg-orange-500 border-orange-400';
    if (temp >= 55) return 'bg-amber-400 border-amber-300';
    if (temp >= 40) return 'bg-emerald-500 border-emerald-400';
    return 'bg-blue-500 border-blue-400';
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-800 text-white shadow-2xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-base font-bold text-white flex items-center space-x-2">
          <ThermometerSnowflake className="w-5 h-5 text-indigo-400" />
          <span>Live 2D Thermal Heatmap</span>
        </h3>
        <div className="flex space-x-3 text-[11px] font-mono font-medium text-slate-300">
          <div className="flex items-center"><div className="w-2.5 h-2.5 bg-blue-500 rounded-sm mr-1.5" /> &lt; 40°C</div>
          <div className="flex items-center"><div className="w-2.5 h-2.5 bg-emerald-500 rounded-sm mr-1.5" /> 40 - 55°C</div>
          <div className="flex items-center"><div className="w-2.5 h-2.5 bg-amber-400 rounded-sm mr-1.5" /> 55 - 65°C</div>
          <div className="flex items-center"><div className="w-2.5 h-2.5 bg-orange-500 rounded-sm mr-1.5" /> 65 - 70°C</div>
          <div className="flex items-center"><div className="w-2.5 h-2.5 bg-rose-600 animate-pulse rounded-sm mr-1.5" /> &gt; 70°C</div>
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-8 gap-2.5 p-3 bg-slate-950/90 rounded-xl border border-slate-800/80">
        {racks.map((rack) => {
          // Find live temp from websocket, fallback to db temp
          const liveTemp = liveTelemetry?.liveRacks?.find((r) => r.id === rack.id)?.temperatureC ?? rack.temperatureC;
          const colorClass = getThermalColorClass(liveTemp);

          return (
            <div 
              key={rack.id}
              className={`relative flex flex-col items-center justify-center p-2 rounded-lg border transition-colors duration-700 ${colorClass}`}
            >
              <Server className="w-4 h-4 text-white mb-0.5 opacity-90" />
              <span className="text-[9px] font-bold text-white uppercase tracking-wider">{rack.id}</span>
              <span className="text-[11px] font-black text-white mt-0.5 drop-shadow-md font-mono">{liveTemp.toFixed(1)}°C</span>
              
              {/* Highlight Critical Racks */}
              {liveTemp >= 70 && (
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
