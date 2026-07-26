import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Zap, 
  ThermometerSnowflake, 
  Activity, 
  DollarSign, 
  Leaf, 
  Sparkles, 
  AlertTriangle, 
  Server, 
  ArrowRight,
  TrendingUp,
  HelpCircle,
  Clock,
  Building2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend, 
  ReferenceDot 
} from 'recharts';

import { useApp } from '../../contexts/AppContext';
import { useAi } from '../../contexts/AiContext';
import { energyService, infrastructureService } from '../../services/apiServices';
import { MetricReading, Rack } from '../../types';
import { MetricCard } from '../../components/common/MetricCard';
import { TimeRangeSelector } from '../../components/common/TimeRangeSelector';

export const OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { selectedDc, selectedTimeRange, setSelectedTimeRange, theme, liveTelemetry } = useApp();
  const { openAiPanelWithContext } = useAi();

  const [metrics, setMetrics] = useState<any>(null);
  const [chartData, setChartData] = useState<MetricReading[]>([]);
  const [racks, setRacks] = useState<Rack[]>([]);
  const [loading, setLoading] = useState(true);

  const isMumbai = selectedDc.id === 'dc-2';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [m, c, r] = await Promise.all([
        energyService.getOverviewMetrics(selectedDc.id),
        energyService.getLiveEnergySeries(selectedTimeRange),
        infrastructureService.getRacks(selectedDc.id),
      ]);
      setMetrics(m);
      setChartData(c);
      setRacks(r);
      setLoading(false);
    };
    fetchData();
  }, [selectedDc.id, selectedTimeRange]);

  if (loading || !metrics) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-28 bg-slate-200 dark:bg-slate-900 rounded-xl" />
          ))}
        </div>
        <div className="h-80 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  const isDark = theme === 'dark';

  return (
    <div className="space-y-6">
      {/* Top Banner & Operational Focus Bar */}
      <div className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl transition-colors ${
        isMumbai 
          ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800' 
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
      }`}>
        <div className="flex items-center space-x-3">
          <div className={`p-2.5 rounded-lg border ${
            isMumbai
              ? 'bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-800'
              : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60'
          }`}>
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">{selectedDc.name} Snapshot</span>
              {isMumbai && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-600 text-white font-extrabold tracking-wide uppercase animate-pulse">
                  CRITICAL THERMAL STRESS
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {selectedDc.location} • SQLite Active Facility DB ({racks.length} Racks)
            </div>
          </div>
        </div>

        {/* Operational Focus Guidance Pill */}
        <div className={`hidden xl:flex items-center space-x-3 text-xs px-3 py-1.5 rounded-lg border ${
          isMumbai
            ? 'bg-rose-100 dark:bg-rose-950/80 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 font-bold'
            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
        }`}>
          <AlertTriangle className={`w-4 h-4 ${isMumbai ? 'text-rose-600 dark:text-rose-400 animate-bounce' : 'text-emerald-500'}`} />
          <span>Operational Focus: <strong className={isMumbai ? 'text-rose-700 dark:text-rose-300 font-extrabold' : 'text-slate-900 dark:text-white'}>
            {isMumbai ? 'Heavy GPU Thermal Spike in Zone A (78.5°C)' : 'Predicted Peak 917 kW at 16:00 UTC'}
          </strong></span>
        </div>
      </div>

      {/* 8 Primary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Current Total Power"
          value={liveTelemetry?.totalPowerKw ?? metrics?.currentPowerKw ?? 842}
          unit="kW"
          change={metrics?.powerChangePercent ?? -4.2}
          changePeriod="vs yesterday"
          status={isMumbai ? 'critical' : 'normal'}
          icon={Zap}
        />
        <MetricCard
          title="PUE (Efficiency)"
          value={liveTelemetry?.pue ?? metrics?.pue ?? 1.24}
          unit="ratio"
          change={isMumbai ? 8.2 : -1.5}
          changePeriod="vs last week"
          status={isMumbai ? 'warning' : 'normal'}
          icon={Activity}
        />
        <MetricCard
          title="Cooling Power"
          value={liveTelemetry?.coolingPowerKw ?? metrics?.coolingPowerKw ?? 163}
          unit="kW"
          change={isMumbai ? 24.5 : 3.8}
          changePeriod="vs historical avg"
          status={isMumbai ? 'critical' : 'warning'}
          icon={ThermometerSnowflake}
        />
        <MetricCard
          title="IT Load"
          value={liveTelemetry?.itLoadKw ?? metrics?.itLoadKw ?? 679}
          unit="kW"
          change={isMumbai ? 12.1 : -2.1}
          changePeriod="vs yesterday"
          status={isMumbai ? 'warning' : 'normal'}
          icon={Server}
        />
        <MetricCard
          title="Energy Today"
          value={metrics?.energyTodayMwh ?? 18.4}
          unit="MWh"
          subtext={`${((metrics?.currentPowerKw ?? 842) * 24).toLocaleString()} kWh consumed`}
          status="normal"
          icon={Zap}
        />
        <MetricCard
          title="Estimated Cost Today"
          value={`$${(metrics?.costTodayUsd ?? 2576).toLocaleString()}`}
          subtext="@ $0.14 per kWh"
          status="normal"
          icon={DollarSign}
        />
        <MetricCard
          title="Est. Carbon Emissions"
          value={metrics?.carbonEmissionsTons ?? 7.2}
          unit="tons CO2e"
          subtext="38.5% renewable mix"
          status="normal"
          icon={Leaf}
        />
        <MetricCard
          title="AI Estimated Savings"
          value={metrics?.aiSavingsKw ?? 51}
          unit="kW"
          subtext="Optimization potential"
          status="optimization"
          icon={Sparkles}
          onClick={() => navigate('/optimization')}
        />
      </div>

      {/* Main Live Energy Chart (Observed vs ML Forecast) */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg border ${
              isMumbai
                ? 'bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-800'
                : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60'
            }`}>
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">{selectedDc.name} Power Consumption & ML Forecast</h2>
              <div className="text-xs text-slate-500 dark:text-slate-400">SQLite SQLite DB Telemetry • Observed actual power vs XGBoost v1.4 confidence region</div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <TimeRangeSelector selected={selectedTimeRange} onChange={setSelectedTimeRange} />
          </div>
        </div>

        {/* Recharts Composed Chart */}
        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={isMumbai ? '#ef4444' : isDark ? '#8b5cf6' : '#6366f1'} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={isMumbai ? '#ef4444' : isDark ? '#8b5cf6' : '#6366f1'} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} />
              <XAxis dataKey="timestamp" stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} />
              <YAxis domain={[750, 1850]} stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} unit=" kW" />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#0f172a' : '#ffffff',
                  borderColor: isDark ? '#334155' : '#cbd5e1',
                  color: isDark ? '#ffffff' : '#0f172a',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                formatter={(value: any, name: any) => [`${value} kW`, name === 'actualPowerKw' ? 'Observed Power' : name === 'predictedPowerKw' ? 'ML Forecast' : name]}
              />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />

              {/* Confidence Band */}
              <Area
                type="monotone"
                dataKey="confidenceUpperKw"
                stroke="none"
                fill="url(#colorConfidence)"
                name="Confidence Bound (95%)"
              />

              {/* Observed Actual */}
              <Line
                type="monotone"
                dataKey="actualPowerKw"
                stroke={isMumbai ? '#ef4444' : '#10b981'}
                strokeWidth={3}
                dot={{ r: 4, fill: isMumbai ? '#ef4444' : '#10b981' }}
                name="Observed Actual Power"
              />

              {/* ML Predicted */}
              <Line
                type="monotone"
                dataKey="predictedPowerKw"
                stroke={isMumbai ? '#f97316' : '#8b5cf6'}
                strokeWidth={2.5}
                strokeDasharray="5 5"
                dot={{ r: 4, fill: isMumbai ? '#f97316' : '#8b5cf6' }}
                name="ML Predicted Power"
              />

              {/* Reference Dot for Predicted Peak */}
              <ReferenceDot
                x="16:00"
                y={917}
                r={6}
                fill="#f43f5e"
                stroke="#ffffff"
                strokeWidth={2}
                label={{ value: 'Peak 917 kW', fill: isDark ? '#f43f5e' : '#e11d48', fontSize: 11, fontWeight: 'bold', position: 'top' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span>Facility DB: <strong className="text-slate-900 dark:text-white">{selectedDc.name} ({racks.length} Racks Connected via SQLite)</strong></span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5"><span className={`w-2.5 h-2.5 rounded-full ${isMumbai ? 'bg-rose-500' : 'bg-emerald-500'}`} /><span>Observed Actual</span></span>
            <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /><span>ML Forecast</span></span>
            <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /><span>Predicted Peak</span></span>
          </div>
        </div>
      </div>

      {/* AI Insights & Infrastructure Health 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: AI Insights Feed */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">AI Operational Insights — {selectedDc.name}</h3>
            </div>
            <span className="text-[11px] px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-800/60 font-semibold">
              3 Active Suggestions
            </span>
          </div>

          <div className="space-y-3">
            {/* Insight 1: Thermal Risk */}
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center space-x-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Thermal Risk — {isMumbai ? 'Rack M04' : 'Rack R17'}</span>
                </span>
                <span className="text-[10px] text-slate-400">14:52 UTC</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {isMumbai ? 'Rack M04 is running at 78.5°C under intensive DeepSeek-V3 LLM training load.' : 'Rack R17 is predicted to exceed preferred temperature range (72.0°C) within 23 minutes.'}
              </p>
              <div className="flex items-center space-x-3 pt-1">
                <Link
                  to={isMumbai ? '/infrastructure/racks/M04' : '/infrastructure/racks/R17'}
                  className="px-3 py-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/60 hover:bg-amber-200 dark:hover:bg-amber-800 text-amber-800 dark:text-amber-200 text-xs font-semibold transition-colors inline-flex items-center space-x-1"
                >
                  <span>Investigate {isMumbai ? 'Rack M04' : 'Rack R17'}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Infrastructure Health Summary */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Server className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Infrastructure Health</h3>
            </div>
            <Link to="/infrastructure" className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline font-semibold">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
              <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase font-bold">Racks Online</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono mt-1">{selectedDc.activeRacks} / {selectedDc.totalRacks}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
              <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase font-bold">Servers Online</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono mt-1">{selectedDc.totalRacks * 8} / {selectedDc.totalRacks * 8}</div>
            </div>
          </div>

          {/* Compact Rack Status Preview Grid */}
          <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-semibold">Rack Status Matrix ({racks.length} Racks)</span>
              <span className={`text-[10px] font-mono font-bold ${isMumbai ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                {isMumbai ? '78% Thermal Stress' : '95.8% Healthy'}
              </span>
            </div>

            <div className="grid grid-cols-8 gap-1.5 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 max-h-48 overflow-y-auto">
              {racks.map((rack) => (
                <Link
                  key={rack.id}
                  to={`/infrastructure/racks/${rack.id}`}
                  className={`h-6 rounded flex items-center justify-center font-mono text-[9px] font-bold text-white transition-transform hover:scale-110 ${
                    rack.status === 'Healthy' ? 'bg-emerald-600 hover:bg-emerald-500' :
                    rack.status === 'Warning' ? 'bg-amber-600 hover:bg-amber-500' :
                    rack.status === 'Critical' ? 'bg-rose-600 hover:bg-rose-500 animate-pulse' : 'bg-slate-400 dark:bg-slate-700'
                  }`}
                  title={`${rack.id}: ${rack.status} (${rack.temperatureC}°C, ${rack.powerKw} kW)`}
                >
                  {rack.id}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Rack Status Table Section */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Server className="w-4 h-4 text-blue-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Rack Status Table</h3>
          </div>
          <Link to="/infrastructure" className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline font-semibold">
            View Full Infrastructure
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4 font-semibold uppercase tracking-wider">Rack ID</th>
                <th className="py-3 px-4 font-semibold uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 font-semibold uppercase tracking-wider">Power (kW)</th>
                <th className="py-3 px-4 font-semibold uppercase tracking-wider">Temp (°C)</th>
                <th className="py-3 px-4 font-semibold uppercase tracking-wider">CPU / GPU</th>
                <th className="py-3 px-4 font-semibold uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-800/60">
              {racks.slice(0, 10).map((rack) => (
                <tr key={rack.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">
                    <Link to={`/infrastructure/racks/${rack.id}`} className="hover:text-blue-600 dark:hover:text-blue-400">
                      {rack.id}
                    </Link>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                      rack.status === 'Healthy' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400' :
                      rack.status === 'Warning' ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400' :
                      rack.status === 'Critical' ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-400' :
                      'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}>
                      {rack.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                    {rack.powerKw.toLocaleString()} <span className="text-xs text-slate-400">/ {rack.maxCapacityKw.toLocaleString()}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                    <span className={rack.temperatureC > rack.targetTemperatureC + 5 ? 'text-rose-600 dark:text-rose-400 font-semibold' : ''}>
                      {rack.temperatureC.toFixed(1)}°C
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-slate-500">CPU:</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">{rack.cpuUtilization}%</span>
                      <span className="text-slate-300 dark:text-slate-600">|</span>
                      <span className="text-slate-500">GPU:</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">{rack.gpuUtilization}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      to={`/infrastructure/racks/${rack.id}`}
                      className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {racks.length > 10 && (
            <div className="pt-4 text-center">
              <Link to="/infrastructure" className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                View all {racks.length} racks...
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
