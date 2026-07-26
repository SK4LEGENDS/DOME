import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertTriangle, 
  Search, 
  ArrowRight 
} from 'lucide-react';
import { anomalyService } from '../../services/apiServices';
import { Anomaly } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';

export const AnomaliesPage: React.FC = () => {
  const navigate = useNavigate();
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await anomalyService.getAnomalies();
      setAnomalies(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const filtered = anomalies.filter(a => {
    const matchesSearch = a.id.toLowerCase().includes(search.toLowerCase()) || 
                          a.entityName.toLowerCase().includes(search.toLowerCase()) ||
                          a.entityId.toLowerCase().includes(search.toLowerCase());
    const matchesSev = filterSeverity === 'all' || a.severity === filterSeverity;
    return matchesSearch && matchesSev;
  });

  if (loading) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="h-64 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/60">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">AI Anomaly & Outlier Detection Center</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Isolation Forest & Autoencoder models detecting power surges, thermal spikes & equipment degradation</div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs shadow-sm">
        <div className="flex items-center space-x-2 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Anomaly ID or entity name..."
            className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center space-x-1.5">
          <span className="text-slate-500 dark:text-slate-400 font-semibold">Severity:</span>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* Anomalies List */}
      <div className="space-y-4">
        {filtered.map((a) => (
          <div
            key={a.id}
            onClick={() => navigate(`/anomalies/${a.id}`)}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-500/50 shadow-sm dark:shadow-xl transition-all cursor-pointer space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400 px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 border border-rose-300 dark:border-rose-800">
                  {a.id}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{a.type} - {a.entityName}</h3>
              </div>

              <div className="flex items-center space-x-3">
                <StatusBadge status={a.status} size="sm" />
                <span className="text-xs text-slate-400 font-mono">{a.timestamp}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Affected Entity</span>
                <div className="font-mono font-bold text-slate-900 dark:text-white mt-0.5">{a.entityName} ({a.entityId})</div>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Observed / Expected</span>
                <div className="font-mono font-bold text-rose-600 dark:text-rose-400 mt-0.5">{a.observedValue} vs {a.expectedRange}</div>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Anomaly Score</span>
                <div className="font-mono font-bold text-amber-600 dark:text-amber-400 mt-0.5">{(a.anomalyScore * 100).toFixed(0)}% Outlier Score</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
              <span>Probable Cause: <strong className="text-slate-800 dark:text-slate-200">{a.probableCauses[0]}</strong></span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center space-x-1 hover:underline">
                <span>View RCA</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
