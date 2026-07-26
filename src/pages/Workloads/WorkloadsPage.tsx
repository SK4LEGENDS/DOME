import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Cpu, 
  Search, 
  Sparkles 
} from 'lucide-react';
import { workloadService } from '../../services/apiServices';
import { Workload } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';

export const WorkloadsPage: React.FC = () => {
  const navigate = useNavigate();
  const [workloads, setWorkloads] = useState<Workload[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const w = await workloadService.getWorkloads();
      setWorkloads(w);
      setLoading(false);
    };
    fetchData();
  }, []);

  const filteredWorkloads = workloads.filter(w => {
    const matchesSearch = w.id.toLowerCase().includes(search.toLowerCase()) || 
                          w.name.toLowerCase().includes(search.toLowerCase()) ||
                          w.rackId.toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedType === 'all' || w.type === selectedType;
    const matchesPriority = selectedPriority === 'all' || w.priority === selectedPriority;
    return matchesSearch && matchesType && matchesPriority;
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
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Active Workload & Job Placement Center</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Compute job power allocation, GPU scheduling & relocation recommendations</div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs shadow-sm">
        <div className="flex items-center space-x-2 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Job ID, name, or rack..."
            className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-1.5">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">Workload Type:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="LLM Training">LLM Training</option>
              <option value="ML Training">ML Training</option>
              <option value="AI Inference">AI Inference</option>
              <option value="Analytics">Analytics</option>
              <option value="Database">Database</option>
            </select>
          </div>

          <div className="flex items-center space-x-1.5">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">Priority:</span>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="all">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Workloads Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Active Job Telemetry ({filteredWorkloads.length})</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="p-3">Job ID</th>
                <th className="p-3">Job Name</th>
                <th className="p-3">Type</th>
                <th className="p-3">Rack</th>
                <th className="p-3">CPU %</th>
                <th className="p-3">GPU %</th>
                <th className="p-3">Power</th>
                <th className="p-3">Energy Used</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Status</th>
                <th className="p-3">AI Relocation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 font-medium text-slate-800 dark:text-slate-200">
              {filteredWorkloads.map((job) => (
                <tr
                  key={job.id}
                  onClick={() => navigate(`/workloads/${job.id}`)}
                  className="hover:bg-slate-50 dark:hover:bg-slate-850/60 transition-colors cursor-pointer"
                >
                  <td className="p-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">{job.id}</td>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">{job.name}</td>
                  <td className="p-3 text-slate-600 dark:text-slate-300">{job.type}</td>
                  <td className="p-3 font-mono font-semibold text-amber-600 dark:text-amber-400">{job.rackId}</td>
                  <td className="p-3 font-mono">{job.cpuUtilizationPercent}%</td>
                  <td className="p-3 font-mono text-teal-600 dark:text-teal-400">{job.gpuUtilizationPercent}%</td>
                  <td className="p-3 font-mono">{job.powerKw} kW</td>
                  <td className="p-3 font-mono">{job.cumulativeEnergyKwh} kWh</td>
                  <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">{job.priority}</td>
                  <td className="p-3">
                    <StatusBadge status={job.status} size="sm" />
                  </td>
                  <td className="p-3">
                    {job.suggestedRackId ? (
                      <span className="inline-flex items-center space-x-1 text-[10px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/60 font-semibold">
                        <Sparkles className="w-2.5 h-2.5 text-emerald-500" />
                        <span>Move to {job.suggestedRackId} (-{job.potentialSavingPercent}%)</span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 dark:text-slate-500">Optimal</span>
                    )}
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
