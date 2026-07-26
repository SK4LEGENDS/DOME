import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';
import { predictionService } from '../../../services/apiServices';
import { useApp } from '../../../contexts/AppContext';

export const PredictionsSlide: React.FC = () => {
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
    <div className="w-full h-full flex flex-col items-center justify-center space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-bold text-white">Predictive AI Forecasting</h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          XGBoost models projecting Power, PUE, and Thermal behavior 24 hours into the future.
        </p>
      </div>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Power Chart */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-white">Facility Power</h3>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="sColor1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                  <linearGradient id="sBounds1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/><stop offset="95%" stopColor="#64748b" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="timeLabel" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={['dataMin - 50', 'dataMax + 50']} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                <Area type="monotone" dataKey="confidenceUpperKw" stroke="none" fill="url(#sBounds1)" />
                <Area type="monotone" dataKey="predictedPowerKw" stroke="#10b981" strokeWidth={3} fill="url(#sColor1)" activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PUE Chart */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="w-5 h-5 text-emerald-500" />
            <h3 className="font-bold text-white">Efficiency (PUE)</h3>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="sColor2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                  <linearGradient id="sBounds2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/><stop offset="95%" stopColor="#64748b" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="timeLabel" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={['dataMin - 0.1', 'dataMax + 0.1']} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                <Area type="monotone" dataKey="pueUpper" stroke="none" fill="url(#sBounds2)" />
                <Area type="monotone" dataKey="predictedPue" stroke="#3b82f6" strokeWidth={3} fill="url(#sColor2)" activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Thermal Chart */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
          <div className="flex items-center space-x-2 mb-4">
            <Activity className="w-5 h-5 text-rose-500" />
            <h3 className="font-bold text-white">Rack R17 Temp (°C)</h3>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="sColor3" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/><stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/></linearGradient>
                  <linearGradient id="sBounds3" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#64748b" stopOpacity={0.1}/><stop offset="95%" stopColor="#64748b" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="timeLabel" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={[60, 80]} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                <Area type="monotone" dataKey="tempUpper" stroke="none" fill="url(#sBounds3)" />
                <Area type="monotone" dataKey="predictedTemp" stroke="#f43f5e" strokeWidth={3} fill="url(#sColor3)" activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </motion.div>
    </div>
  );
};
