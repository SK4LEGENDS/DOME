import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Server, 
  ArrowLeft, 
  Sparkles, 
  TrendingUp, 
  FlaskConical 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

import { useApp } from '../../contexts/AppContext';
import { infrastructureService } from '../../services/apiServices';
import { Rack } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useAi } from '../../contexts/AiContext';

export const RackDetailPage: React.FC = () => {
  const { rackId } = useParams<{ rackId: string }>();
  const navigate = useNavigate();
  const { theme } = useApp();
  const { openAiPanelWithContext } = useAi();

  const [rack, setRack] = useState<Rack | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRack = async () => {
      if (!rackId) return;
      setLoading(true);
      const r = await infrastructureService.getRackById(rackId);
      if (r) setRack(r);
      setLoading(false);
    };
    fetchRack();
  }, [rackId]);

  if (loading || !rack) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="h-44 bg-slate-200 dark:bg-slate-900 rounded-xl" />
        <div className="h-64 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  const isDark = theme === 'dark';

  const chartHistoryData = [
    { time: '14:00', temp: rack.temperatureC - 5, power: rack.powerKw - 3, gpu: rack.gpuUtilization - 10 },
    { time: '14:15', temp: rack.temperatureC - 3.8, power: rack.powerKw - 2.2, gpu: rack.gpuUtilization - 6 },
    { time: '14:30', temp: rack.temperatureC - 2.1, power: rack.powerKw - 1.4, gpu: rack.gpuUtilization - 3 },
    { time: '14:45', temp: rack.temperatureC - 0.8, power: rack.powerKw - 0.5, gpu: rack.gpuUtilization - 1 },
    { time: '15:00', temp: rack.temperatureC, power: rack.powerKw, gpu: rack.gpuUtilization },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/infrastructure')}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">Rack {rack.id}</h1>
              <StatusBadge status={rack.status} />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Zone: <span className="text-slate-800 dark:text-white font-semibold">{rack.zoneId.toUpperCase()}</span> • {rack.serverCount} Physical Servers
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => openAiPanelWithContext({ page: 'Rack Detail', entityType: 'Rack', entityId: rack.id }, `Why is Rack ${rack.id} running at ${rack.temperatureC}°C?`)}
            className="px-3 py-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 hover:bg-emerald-200 dark:hover:bg-emerald-900 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-semibold transition-colors flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask AI About Rack {rack.id}</span>
          </button>
          <button
            onClick={() => navigate('/predictions')}
            className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-semibold transition-colors flex items-center space-x-1.5 border border-slate-200 dark:border-slate-700"
          >
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span>Predictions</span>
          </button>
          <button
            onClick={() => navigate('/simulation')}
            className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-semibold transition-colors flex items-center space-x-1.5 border border-slate-200 dark:border-slate-700"
          >
            <FlaskConical className="w-3.5 h-3.5 text-emerald-500" />
            <span>Simulate Changes</span>
          </button>
        </div>
      </div>

      {/* Rack Telemetry Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Power Demand</div>
          <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono">{rack.powerKw} kW</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Max {rack.maxCapacityKw} kW</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Rack Temperature</div>
          <div className={`text-lg font-extrabold font-mono ${rack.temperatureC >= 65 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200'}`}>
            {rack.temperatureC}°C
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Target {rack.targetTemperatureC}°C</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">GPU Load</div>
          <div className="text-lg font-extrabold text-purple-600 dark:text-purple-400 font-mono">{rack.gpuUtilization}%</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">High Compute</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">CPU Load</div>
          <div className="text-lg font-extrabold text-teal-600 dark:text-teal-400 font-mono">{rack.cpuUtilization}%</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Host CPU</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Memory Utilization</div>
          <div className="text-lg font-extrabold text-slate-800 dark:text-slate-200 font-mono">{rack.memoryUtilization}%</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">RAM Allocated</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Cooling Req.</div>
          <div className="text-lg font-extrabold text-amber-600 dark:text-amber-400 font-mono">{rack.coolingRequirementKw} kW</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">CRAC Load</div>
        </div>
      </div>

      {/* Historical Telemetry Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Power & GPU Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-3">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Power Demand & GPU Load History</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartHistoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                <XAxis dataKey="time" stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} />
                <YAxis stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#334155' : '#cbd5e1', borderRadius: '8px', fontSize: '12px' }} />
                <Line type="monotone" dataKey="power" stroke="#f59e0b" strokeWidth={2} name="Power (kW)" />
                <Line type="monotone" dataKey="gpu" stroke="#10b981" strokeWidth={2} name="GPU Utilization (%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Temperature History Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-3">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Temperature Trajectory History</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartHistoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                <XAxis dataKey="time" stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} />
                <YAxis domain={[40, 80]} stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} unit="°C" />
                <Tooltip contentStyle={{ backgroundColor: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#334155' : '#cbd5e1', borderRadius: '8px', fontSize: '12px' }} />
                <Line type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={2.5} name="Rack Temp (°C)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Server Inventory Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Server className="w-4 h-4 text-emerald-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Server Node Inventory inside Rack {rack.id}</h3>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">8 Physical Servers</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="p-3">Server ID</th>
                <th className="p-3">Hardware Model</th>
                <th className="p-3">Power</th>
                <th className="p-3">CPU %</th>
                <th className="p-3">GPU %</th>
                <th className="p-3">Temperature</th>
                <th className="p-3">Memory %</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 font-medium text-slate-800 dark:text-slate-200">
              {rack.servers?.map((srv) => (
                <tr key={srv.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/60 transition-colors">
                  <td className="p-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">{srv.id}</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{srv.model}</td>
                  <td className="p-3 font-mono">{srv.powerKw} kW</td>
                  <td className="p-3 font-mono">{srv.cpuUtilization}%</td>
                  <td className="p-3 font-mono text-purple-600 dark:text-purple-400">{srv.gpuUtilization}%</td>
                  <td className="p-3 font-mono text-rose-600 dark:text-rose-400">{srv.temperatureC}°C</td>
                  <td className="p-3 font-mono">{srv.memoryUtilization}%</td>
                  <td className="p-3">
                    <StatusBadge status={srv.status} size="sm" />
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
