import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Thermometer, Sparkles, Flame, ShieldAlert } from 'lucide-react';
import { predictionService } from '../../../services/apiServices';
import { useApp } from '../../../contexts/AppContext';

export const MlRfHowSlide: React.FC = () => {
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
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Thermometer className="w-4 h-4" />
            <span>MODEL 02 OF 04 • SYSTEM IMPLEMENTATION</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Thermal Predictor in DOME: Excursion Detection
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 09 / 17</span>
        </div>
      </div>

      {/* Grid: Left Execution Pipeline, Right Live Thermal Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: Pipeline Steps */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">Thermal Risk Engine</span>
            <h3 className="text-2xl font-bold text-white">How it Works in DOME</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-blue-400 font-mono font-bold">
                <span>1. Spatial Temperature Ingestion</span>
                <span className="text-[10px] text-slate-500 font-normal">Sensors</span>
              </div>
              <p className="text-slate-300">Collects intake/exhaust temperature readings across 40 server racks in real-time via WebSocket broadcast.</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-rose-400 font-mono font-bold">
                <span>2. Multi-Tree Decision Voting</span>
                <span className="text-[10px] text-slate-500 font-normal">Random Forest</span>
              </div>
              <p className="text-slate-300">100 decision trees evaluate workload density to project future rack temperature trajectories (°C).</p>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-emerald-400 font-mono font-bold">
                <span>3. Explainability & Confidence</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">99.4% Confidence</span>
              </div>
              <p className="text-slate-300">SHAP Feature Attribution: 1. CPU/GPU Thermal Load (48%), 2. CRAC Fan Speed (34%), 3. Adjacent Rack Heat (18%).</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Live Rack R17 Forecast Chart */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-7 space-y-4"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Extrapolated Rack R17 Temperature Curve</span>
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
              <span className="text-xs font-bold text-white flex items-center space-x-2">
                <Flame className="w-4 h-4 text-rose-500 animate-pulse" />
                <span>Rack R17 Temperature Forecast (°C)</span>
              </span>
              <span className="text-[10px] font-mono text-rose-400 bg-rose-950 px-2 py-0.5 rounded border border-rose-900">mdl-rf-02</span>
            </div>

            <div className="h-[180px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rfTempColor" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/><stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="timeLabel" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#64748b' }} domain={[60, 80]} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '11px' }} />
                  <Area type="monotone" dataKey="predictedTemp" stroke="#f43f5e" strokeWidth={2.5} fill="url(#rfTempColor)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950/80 p-3 rounded-xl border border-slate-800 font-mono">
              <div className="flex items-center space-x-2 text-rose-400">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>Peak Temp Predicted: 74.6°C at 18:00 UTC</span>
              </div>
              <span className="text-emerald-400 font-bold">Action: Auto-Chiller Fan Boost Pre-Triggered</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>MODEL 02: RANDOM FOREST THERMAL PREDICTOR • DOME IMPLEMENTATION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
