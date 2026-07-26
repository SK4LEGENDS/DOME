import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Sparkles,
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { ConfidenceIndicator } from '../../components/common/ConfidenceIndicator';
import { predictionService } from '../../services/apiServices';
import { useApp } from '../../contexts/AppContext';

export const PredictionsPage: React.FC = () => {
  const { selectedDc } = useApp();
  const [selectedHorizon, setSelectedHorizon] = useState<'1h' | '6h' | '24h'>('24h');
  const [forecastData, setForecastData] = useState<any[]>([]);

  useEffect(() => {
    const fetchForecast = async () => {
      const data = await predictionService.getPowerForecast(selectedDc.id);
      
      // format timestamps
      const formatted = data.map((d: any) => ({
        ...d,
        timeLabel: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }));
      
      setForecastData(formatted);
    };
    
    fetchForecast();
  }, [selectedDc.id]);

  const predictionsList = [
    {
      id: 'PRED-101',
      target: 'Facility Total Power Peak',
      horizon: '1 Hour (16:00 UTC)',
      predictedValue: '917 kW',
      baselineValue: '842 kW',
      confidence: 94.2,
      driver: 'Scheduled LLM fine-tuning job batch starting in Zone B',
      action: 'Pre-cool Zone B racks by lowering CRAC-02 setpoint to 21°C',
    },
    {
      id: 'PRED-102',
      target: 'Thermal Excursion Risk - Rack R17',
      horizon: '23 Minutes',
      predictedValue: '72.4°C (Exceeds 70°C SLA)',
      baselineValue: '68.1°C',
      confidence: 91.8,
      driver: 'High ambient temperature (32°C outside) combined with GPU spike',
      action: 'Throttle non-critical job J-182 or migrate to Rack R08',
    },
    {
      id: 'PRED-103',
      target: 'Cooling COP Efficiency Shift',
      horizon: '6 Hours',
      predictedValue: '3.15 COP',
      baselineValue: '3.40 COP',
      confidence: 88.5,
      driver: 'Ambient temperature rise during peak solar hours',
      action: 'Shift 45 kW compute to liquid-cooled racks in Zone D',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Predictive Energy & Thermal Forecasting Hub</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">XGBoost & LSTM models forecasting facility power, PUE, and thermal hotspots</div>
          </div>
        </div>

        {/* Horizon selector */}
        <div className="flex items-center space-x-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
          {(['1h', '6h', '24h'] as const).map((h) => (
            <button
              key={h}
              onClick={() => setSelectedHorizon(h)}
              className={`px-3 py-1 rounded-md font-bold uppercase transition-all ${
                selectedHorizon === h
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {h} Horizon
            </button>
          ))}
        </div>
      </div>

      {/* Forecast Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Power Forecast */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl">
          <div className="flex items-center space-x-2 mb-6">
            <Activity className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">Facility Power (Next 24h)</h3>
          </div>
          <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorBounds" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
              <XAxis 
                dataKey="timeLabel" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#64748b' }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#64748b' }}
                domain={['dataMin - 50', 'dataMax + 50']}
                dx={-10}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }}
                itemStyle={{ color: '#10b981' }}
              />
              <Area 
                type="monotone" 
                dataKey="confidenceUpperKw" 
                stroke="none" 
                fill="url(#colorBounds)" 
              />
              <Area 
                type="monotone" 
                dataKey="confidenceLowerKw" 
                stroke="none" 
                fill="#ffffff" 
                fillOpacity={0} // Whiteout the bottom part of the bounds to create a band
              />
              <Area 
                type="monotone" 
                dataKey="predictedPowerKw" 
                stroke="#10b981" 
                strokeWidth={3}
                fill="url(#colorPredicted)" 
                activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* PUE Forecast */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl">
          <div className="flex items-center space-x-2 mb-6">
            <Activity className="w-5 h-5 text-emerald-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">PUE Forecast (Next 24h)</h3>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPueBounds" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="timeLabel" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={['dataMin - 0.1', 'dataMax + 0.1']} dx={-10} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                <Area type="monotone" dataKey="pueUpper" stroke="none" fill="url(#colorPueBounds)" />
                <Area type="monotone" dataKey="pueLower" stroke="none" fill="#ffffff" fillOpacity={0} />
                <Area type="monotone" dataKey="predictedPue" stroke="#10b981" strokeWidth={3} fill="url(#colorPue)" activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Thermal Forecast */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl">
          <div className="flex items-center space-x-2 mb-6">
            <Activity className="w-5 h-5 text-rose-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">Rack R17 Temp (°C)</h3>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTempBounds" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="timeLabel" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={[60, 80]} dx={-10} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                <Area type="monotone" dataKey="tempUpper" stroke="none" fill="url(#colorTempBounds)" />
                <Area type="monotone" dataKey="tempLower" stroke="none" fill="#ffffff" fillOpacity={0} />
                <Area type="monotone" dataKey="predictedTemp" stroke="#f43f5e" strokeWidth={3} fill="url(#colorTemp)" activeDot={{ r: 6, fill: '#f43f5e', stroke: '#fff', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Forecast Cards */}
      <div className="space-y-4">
        {predictionsList.map((p) => (
          <div key={p.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800">
                  {p.id}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{p.target}</h3>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                  Forecast Window: {p.horizon}
                </span>
              </div>
              <ConfidenceIndicator confidence={p.confidence} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Forecast Value</span>
                <div className="text-lg font-extrabold text-amber-600 dark:text-amber-400 font-mono">{p.predictedValue}</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Baseline: {p.baselineValue}</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Key Forecast Driver</span>
                <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">{p.driver}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 space-y-1">
                <span className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-emerald-500" />
                  <span>Proactive Recommendation</span>
                </span>
                <p className="text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed font-semibold">{p.action}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
