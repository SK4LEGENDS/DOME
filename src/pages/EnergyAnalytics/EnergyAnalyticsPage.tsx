import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  PieChart as PieIcon, 
  BarChart3, 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Legend 
} from 'recharts';

import { useApp } from '../../contexts/AppContext';
import { energyService } from '../../services/apiServices';
import { EnergyReading } from '../../types';
import { BeforeAfterComparison } from '../../components/common/BeforeAfterComparison';

export const EnergyAnalyticsPage: React.FC = () => {
  const { theme } = useApp();
  const [reading, setReading] = useState<EnergyReading | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const res = await energyService.getEnergyBreakdown();
      setReading(res);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading || !reading) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="h-44 bg-slate-200 dark:bg-slate-900 rounded-xl" />
        <div className="h-64 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  const isDark = theme === 'dark';

  const pieData = [
    { name: 'IT Equipment', value: reading.itPowerKw, color: '#10b981' },
    { name: 'Cooling Systems', value: reading.coolingPowerKw, color: '#f59e0b' },
    { name: 'Networking', value: reading.networkPowerKw, color: '#06b6d4' },
    { name: 'Power Conversion', value: reading.conversionPowerKw, color: '#8b5cf6' },
    { name: 'Other Infrastructure', value: reading.otherPowerKw, color: '#64748b' },
  ];

  const zoneEnergyData = [
    { zone: 'Zone A (Compute)', currentKw: 184, baselineKw: 210, optimizedKw: 168 },
    { zone: 'Zone B (GPU AI)', currentKw: 342, baselineKw: 380, optimizedKw: 310 },
    { zone: 'Zone C (DB & Storage)', currentKw: 195, baselineKw: 215, optimizedKw: 185 },
    { zone: 'Zone D (Network)', currentKw: 121, baselineKw: 135, optimizedKw: 120 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Facility Energy Analytics & Consumption Workspace</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Granular subsystem power breakdown & efficiency optimization</div>
          </div>
        </div>
      </div>

      {/* Consumption Overview KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Current Power</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">{reading.totalPowerKw} kW</div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">↓ 4.2% vs yesterday</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Daily Consumption</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">18.4 MWh</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">18,420 kWh</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Weekly Consumption</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">128.8 MWh</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">7-day cumulative</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Monthly Consumption</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">552.6 MWh</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">30-day cumulative</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Peak Demand</span>
          <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">917 kW</div>
          <div className="text-[10px] text-amber-600 dark:text-amber-400/80">Est. 16:00 peak</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Average Demand</span>
          <div className="text-xl font-extrabold text-slate-800 dark:text-slate-200 font-mono">768 kW</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Mean 24h load</div>
        </div>
      </div>

      {/* Prominent Baseline vs Current vs AI Optimized Comparison Matrix */}
      <BeforeAfterComparison
        baselinePowerKw={920}
        currentPowerKw={reading.totalPowerKw}
        optimizedPowerKw={783}
        baselinePue={1.31}
        optimizedPue={1.19}
        baselineTempC={71.2}
        optimizedTempC={63.6}
        costSavingsUsdDay={198.50}
      />

      {/* Charts Grid: Donut Breakdown + Zone Energy Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subsystem Donut Breakdown Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <PieIcon className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Facility Subsystem Energy Breakdown</h3>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">PUE {reading.pue}</span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#0f172a' : '#ffffff',
                    borderColor: isDark ? '#334155' : '#cbd5e1',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                  formatter={(val: any) => [`${val} kW`, 'Power']}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Energy by Zone Bar Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Power Demand Distribution by Data Center Zone</h3>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zoneEnergyData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                <XAxis dataKey="zone" stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 10 }} />
                <YAxis stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} unit=" kW" />
                <Tooltip contentStyle={{ backgroundColor: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#334155' : '#cbd5e1', borderRadius: '8px', fontSize: '12px' }} />
                <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="baselineKw" fill="#94a3b8" name="Baseline (kW)" />
                <Bar dataKey="currentKw" fill="#10b981" name="Current Observed (kW)" />
                <Bar dataKey="optimizedKw" fill="#059669" name="AI Optimized (kW)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
