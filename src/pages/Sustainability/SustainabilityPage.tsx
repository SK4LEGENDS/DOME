import React, { useState, useEffect } from 'react';
import { 
  Leaf,
  Wind,
  Sun,
  Droplets,
  Factory,
  TrendingDown,
  LineChart as LineChartIcon
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar, Legend, ComposedChart, Line
} from 'recharts';
import { sustainabilityService } from '../../services/apiServices';
import { SustainabilityMetrics } from '../../types';
import { useApp } from '../../contexts/AppContext';

// Mock historical data for visualizations
const getCarbonHistory = (multiplier: number) => [
  { time: '00:00', gridCarbon: Math.round(180 * multiplier), totalLoad: Number((12.5 * multiplier).toFixed(1)) },
  { time: '04:00', gridCarbon: Math.round(160 * multiplier), totalLoad: Number((11.0 * multiplier).toFixed(1)) },
  { time: '08:00', gridCarbon: Math.round(250 * multiplier), totalLoad: Number((15.5 * multiplier).toFixed(1)) },
  { time: '12:00', gridCarbon: Math.round(310 * multiplier), totalLoad: Number((18.2 * multiplier).toFixed(1)) },
  { time: '16:00', gridCarbon: Math.round(290 * multiplier), totalLoad: Number((17.8 * multiplier).toFixed(1)) },
  { time: '20:00', gridCarbon: Math.round(220 * multiplier), totalLoad: Number((14.5 * multiplier).toFixed(1)) },
  { time: '23:59', gridCarbon: Math.round(190 * multiplier), totalLoad: Number((13.0 * multiplier).toFixed(1)) },
];

const getEnergySources = (metrics: SustainabilityMetrics | null) => {
  const renewable = metrics?.renewableEnergySharePercent ?? 38.5;
  const grid = metrics?.gridEnergySharePercent ?? 61.5;
  const solar = Number((renewable * 0.53).toFixed(1));
  const wind = Number((renewable * 0.47).toFixed(1));

  return [
    { name: 'Grid (Fossil Mix)', value: grid, color: '#94a3b8' },
    { name: 'On-site Solar', value: solar, color: '#f59e0b' },
    { name: 'Purchased Wind', value: wind, color: '#10b981' }
  ];
};

const efficiencyHistory = [
  { day: 'Mon', pue: 1.15, wue: 0.40 },
  { day: 'Tue', pue: 1.18, wue: 0.42 },
  { day: 'Wed', pue: 1.14, wue: 0.38 },
  { day: 'Thu', pue: 1.12, wue: 0.35 },
  { day: 'Fri', pue: 1.16, wue: 0.41 },
  { day: 'Sat', pue: 1.11, wue: 0.33 },
  { day: 'Sun', pue: 1.10, wue: 0.31 },
];

export const SustainabilityPage: React.FC = () => {
  const { selectedDc } = useApp();
  const [metrics, setMetrics] = useState<SustainabilityMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await sustainabilityService.getMetrics(selectedDc?.id);
      setMetrics(data);
      setLoading(false);
    };
    fetchData();
  }, [selectedDc?.id]);

  const multiplier = selectedDc?.id?.includes('02') ? 1.25 : selectedDc?.id?.includes('03') ? 0.85 : 1.0;
  const carbonHistory = getCarbonHistory(multiplier);
  const energySources = getEnergySources(metrics);

  if (loading || !metrics) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="h-64 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Sustainability & Environmental Impact Dashboard</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Carbon intensity tracking, renewable energy integration, and PUE carbon offset analytics</div>
          </div>
        </div>
      </div>

      {/* Sustainability KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider flex items-center">
            <Factory className="w-4 h-4 mr-1.5 text-blue-500" /> Daily Total Energy
          </span>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">{((metrics?.totalEnergyKwhToday ?? 18420) / 1000).toFixed(1)} MWh</div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">{(metrics?.totalEnergyKwhToday ?? 18420).toLocaleString()} kWh</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider flex items-center">
            <Sun className="w-4 h-4 mr-1.5 text-emerald-500" /> Renewable Mix
          </span>
          <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">{metrics?.renewableEnergySharePercent ?? 38.5}%</div>
          <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400/80 font-semibold bg-emerald-50 dark:bg-emerald-950/50 inline-block px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
            Grid Mix {metrics?.gridEnergySharePercent ?? 61.5}%
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider flex items-center">
            <TrendingDown className="w-4 h-4 mr-1.5 text-rose-500" /> Est. CO2 Emissions
          </span>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">{metrics?.estimatedCo2TonsToday ?? 7.2} tons</div>
          <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/50 inline-block px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
            ↓ {metrics?.carbonAvoidedTonsToday ?? 1.4} tons avoided
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-teal-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider flex items-center">
            <Droplets className="w-4 h-4 mr-1.5 text-teal-500" /> Water Consumption
          </span>
          <div className="text-3xl font-extrabold text-teal-600 dark:text-teal-400 font-mono mt-1">{(metrics?.waterConsumptionLitersToday ?? 14200).toLocaleString()} L</div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Cooling tower evaporation</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Carbon Intensity Tracker */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center">
                <LineChartIcon className="w-4 h-4 mr-2 text-rose-500" /> Grid Carbon Intensity vs Load (24h)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Tracking real-time carbon intensity of the external power grid against our consumption.</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={carbonHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}g/kWh`} />
                <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}MW`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area yAxisId="left" type="monotone" dataKey="gridCarbon" name="Grid Carbon (gCO2/kWh)" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorCarbon)" />
                <Line yAxisId="right" type="monotone" dataKey="totalLoad" name="Facility Load (MW)" stroke="#3b82f6" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Energy Source Distribution */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="mb-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center">
              <Sun className="w-4 h-4 mr-2 text-amber-500" /> Energy Source Distribution
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Live breakdown of power sources.</p>
          </div>
          <div className="flex-1 min-h-[250px] relative w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={energySources}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {energySources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                  formatter={(value: number) => [`${value}%`, 'Share']}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-emerald-500">{metrics?.renewableEnergySharePercent ?? 38.5}%</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Renewable</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            {energySources.map((src, i) => (
              <div key={i} className="text-center">
                <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: src.color }}></div>
                <div className="text-[10px] font-bold text-slate-900 dark:text-white truncate" title={src.name}>{src.name}</div>
                <div className="text-[10px] text-slate-500 font-mono">{src.value}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PUE and WUE History */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center">
              <Leaf className="w-4 h-4 mr-2 text-emerald-500" /> Historical Efficiency (PUE & WUE)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Power Usage Effectiveness (PUE) and Water Usage Effectiveness (WUE) over the last 7 days.</p>
          </div>
          <div className="flex space-x-2 text-[10px] font-bold uppercase">
            <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">PUE Target: &lt; 1.20</span>
            <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">WUE Target: &lt; 0.50 L/kWh</span>
          </div>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={efficiencyHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} vertical={false} />
              <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis yAxisId="pue" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} domain={[1.0, 1.4]} tickFormatter={(val) => val.toFixed(2)} />
              <YAxis yAxisId="wue" orientation="right" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} domain={[0.2, 0.6]} tickFormatter={(val) => val.toFixed(2)} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                itemStyle={{ color: '#e2e8f0' }}
                cursor={{ fill: '#334155', opacity: 0.1 }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar yAxisId="pue" dataKey="pue" name="PUE (Ratio)" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar yAxisId="wue" dataKey="wue" name="WUE (L/kWh)" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
