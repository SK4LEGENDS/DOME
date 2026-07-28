import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, LineChart, Sparkles, Sliders } from 'lucide-react';
import { predictionService } from '../../../services/apiServices';
import { useApp } from '../../../contexts/AppContext';

export const MlXgbHowSlide: React.FC = () => {
  const { selectedDc } = useApp();
  const [forecastData, setForecastData] = useState<any[]>([]);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const data = await predictionService.getPowerForecast(selectedDc.id);
        const formatted = data.map((d: any) => ({
          ...d,
          timeLabel: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }));
        setForecastData(formatted);
      } catch (err) {
        console.error(err);
      }
    };
    fetchForecast();
  }, [selectedDc.id]);

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Sliders className="w-4 h-4" />
            <span>MODEL 01 OF 04 • SYSTEM IMPLEMENTATION</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            XGBoost in DOME: 24-Hour Predictive Extrapolation
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 07 / 17</span>
        </div>
      </div>

      {/* Grid: Left Technical Pipeline, Right Live Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: Pipeline Steps */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-semibold">Execution Routine</span>
            <h3 className="text-2xl font-bold text-white">How it Operates in DOME</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-emerald-400 font-mono font-bold">
                <span>1. Feature Matrix Construction</span>
                <span className="text-[10px] text-slate-500 font-normal">FastAPI</span>
              </div>
              <p className="text-slate-300">Extracts lag variables ($t-1, t-5, t-15$), rolling std dev, IT workload %, and ambient outdoor temperatures.</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-teal-400 font-mono font-bold">
                <span>2. 24-Step Forward Rollout</span>
                <span className="text-[10px] text-slate-500 font-normal">XGBoost</span>
              </div>
              <p className="text-slate-300">Iteratively projects predictions across 24 future 1-hour steps to build expected power & PUE curves.</p>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-emerald-400 font-mono font-bold">
                <span>3. Explainability & Confidence</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">96.1% Confidence</span>
              </div>
              <p className="text-slate-300">SHAP Feature Attribution: 1. GPU Utilization (42%), 2. Cooling Flow (31%), 3. Ambient Temp (18%).</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Live Extrapolated Chart */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-7 space-y-4"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Live Extrapolated Model Output (Next 24 Hours)</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-white flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Facility Power Forecast (kW)</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">mdl-xgb-01</span>
              </div>
              <div className="h-[120px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecastData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="pColorXgb" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                    <XAxis dataKey="timeLabel" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#64748b' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#64748b' }} domain={['dataMin - 50', 'dataMax + 50']} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '11px' }} />
                    <Area type="monotone" dataKey="predictedPowerKw" stroke="#10b981" strokeWidth={2} fill="url(#pColorXgb)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-white flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-teal-400" />
                  <span>Predicted PUE Trajectory</span>
                </span>
                <span className="text-[10px] font-mono text-teal-400 bg-teal-950 px-2 py-0.5 rounded border border-teal-900">mdl-xgb-01</span>
              </div>
              <div className="h-[120px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecastData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="pueColorXgb" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/><stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                    <XAxis dataKey="timeLabel" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#64748b' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#64748b' }} domain={['dataMin - 0.05', 'dataMax + 0.05']} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '11px' }} />
                    <Area type="monotone" dataKey="predictedPue" stroke="#14b8a6" strokeWidth={2} fill="url(#pueColorXgb)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>MODEL 01: XGBOOST REGRESSOR • DOME IMPLEMENTATION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
