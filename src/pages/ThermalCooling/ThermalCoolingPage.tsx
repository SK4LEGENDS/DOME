import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ThermometerSnowflake, 
  Flame, 
  Wind, 
  TrendingUp, 
  Sparkles 
} from 'lucide-react';
import { thermalService, infrastructureService } from '../../services/apiServices';
import { CoolingUnit, ThermalPrediction, Rack } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';

export const ThermalCoolingPage: React.FC = () => {
  const navigate = useNavigate();

  const [coolingUnits, setCoolingUnits] = useState<CoolingUnit[]>([]);
  const [predictions, setPredictions] = useState<ThermalPrediction[]>([]);
  const [racks, setRacks] = useState<Rack[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedForecastRack, setSelectedForecastRack] = useState<string>('R17');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [c, p, r] = await Promise.all([
        thermalService.getCoolingUnits(),
        thermalService.getThermalPredictions(),
        infrastructureService.getRacks(),
      ]);
      setCoolingUnits(c);
      setPredictions(p);
      setRacks(r);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="h-44 bg-slate-200 dark:bg-slate-900 rounded-xl" />
        <div className="h-64 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  const activeForecast = predictions.find(p => p.rackId === selectedForecastRack) || predictions[0];

  const getHeatmapBg = (tempC: number) => {
    if (tempC >= 70) return 'bg-rose-600 border-rose-500 text-white font-bold animate-hotspot';
    if (tempC >= 62) return 'bg-amber-600 border-amber-500 text-white font-bold';
    if (tempC >= 50) return 'bg-emerald-600 border-emerald-500 text-white font-medium';
    return 'bg-emerald-600 border-emerald-500 text-white font-medium';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60">
            <ThermometerSnowflake className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Cooling & Thermal Intelligence Workspace</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Rack-level temperature monitoring, CRAC unit performance & thermal forecasting</div>
          </div>
        </div>
      </div>

      {/* Cooling Metrics KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Avg Rack Temp</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">27.6°C</div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400">Normal range</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Max Rack Temp</span>
          <div className="text-xl font-extrabold text-rose-600 dark:text-rose-400 font-mono">71.2°C</div>
          <div className="text-[10px] text-rose-600 dark:text-rose-400 font-semibold">Rack R14 (Critical)</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Cooling Power</span>
          <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">163 kW</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">CRAC + Chiller</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Cooling Share %</span>
          <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">19.3%</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">of total facility load</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Active CRAC Units</span>
          <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">5 / 5</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Units operational</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Thermal Warnings</span>
          <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">4 Racks</div>
          <div className="text-[10px] text-amber-600 dark:text-amber-400/80">Predicted hotspot</div>
        </div>
      </div>

      {/* Thermal Heatmap & Thermal Forecasting Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Rack-Level Thermal Heatmap Grid */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Flame className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Rack-Level Thermal Heatmap Visualization</h3>
            </div>

            {/* Color scale legend */}
            <div className="flex items-center space-x-3 text-[10px] text-slate-600 dark:text-slate-400">
              <span className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded bg-emerald-600" /><span>Cool (&lt;50°C)</span></span>
              <span className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded bg-emerald-600" /><span>Normal (50-61°C)</span></span>
              <span className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded bg-amber-600" /><span>Warm (62-69°C)</span></span>
              <span className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded bg-rose-600" /><span>Hotspot (≥70°C)</span></span>
            </div>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-2 p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            {racks.map((rack) => (
              <div
                key={rack.id}
                onClick={() => {
                  setSelectedForecastRack(rack.id);
                  navigate(`/infrastructure/racks/${rack.id}`);
                }}
                className={`p-2 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-transform hover:scale-105 shadow-sm ${getHeatmapBg(
                  rack.temperatureC
                )}`}
                title={`Rack ${rack.id}: ${rack.temperatureC}°C (${rack.powerKw} kW)`}
              >
                <span className="font-mono text-[9px] uppercase font-bold">{rack.id}</span>
                <span className="font-mono text-xs font-extrabold">{rack.temperatureC}°</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: ML Thermal Forecasting Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">30-Min Thermal Forecast</h3>
            </div>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">Rack {activeForecast.rackId}</span>
          </div>

          <div className="space-y-4 text-xs">
            {/* Forecast Steps */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold">Current</div>
                <div className="text-base font-extrabold text-slate-900 dark:text-white font-mono mt-1">{activeForecast.currentTempC}°C</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold">+10 min</div>
                <div className="text-base font-extrabold text-amber-600 dark:text-amber-300 font-mono mt-1">{activeForecast.temp10MinC}°C</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold">+20 min</div>
                <div className="text-base font-extrabold text-amber-600 dark:text-amber-400 font-mono mt-1">{activeForecast.temp20MinC}°C</div>
              </div>
              <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/80">
                <div className="text-[10px] text-rose-700 dark:text-rose-400 font-bold">+30 min</div>
                <div className="text-base font-extrabold text-rose-700 dark:text-rose-400 font-mono mt-1">{activeForecast.temp30MinC}°C</div>
              </div>
            </div>

            {/* Contributing factors */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">Likely Contributing Factors:</span>
              <div className="space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                {activeForecast.contributingFactors.map((f, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span>• {f.factor}</span>
                    <span className="font-mono text-amber-600 dark:text-amber-400 font-semibold">+{f.impactC}°C</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended action */}
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 space-y-1.5">
              <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 uppercase flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-emerald-500" />
                <span>AI Recommended Countermeasure:</span>
              </span>
              <p className="text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed font-medium">
                {activeForecast.recommendedAction}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cooling Units Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Wind className="w-4 h-4 text-emerald-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Active Facility Cooling Units</h3>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">5 Cooling Assets</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="p-3">Unit ID</th>
                <th className="p-3">Cooling Type</th>
                <th className="p-3">Power</th>
                <th className="p-3">Fan Speed</th>
                <th className="p-3">Cooling Output</th>
                <th className="p-3">COP Efficiency</th>
                <th className="p-3">Setpoint</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 font-medium text-slate-800 dark:text-slate-200">
              {coolingUnits.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/60 transition-colors">
                  <td className="p-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">{u.id}</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{u.type}</td>
                  <td className="p-3 font-mono">{u.powerKw} kW</td>
                  <td className="p-3 font-mono">{u.fanSpeedPercent}%</td>
                  <td className="p-3 font-mono text-emerald-600 dark:text-emerald-400">{u.coolingOutputKw} kW</td>
                  <td className="p-3 font-mono text-teal-600 dark:text-teal-400">{u.efficiencyCop}</td>
                  <td className="p-3 font-mono">{u.setpointC}°C</td>
                  <td className="p-3">
                    <StatusBadge status={u.status} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
