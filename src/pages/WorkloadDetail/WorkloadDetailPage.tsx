import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Sparkles, 
  FlaskConical 
} from 'lucide-react';
import { workloadService } from '../../services/apiServices';
import { Workload } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useAi } from '../../contexts/AiContext';

export const WorkloadDetailPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { openAiPanelWithContext } = useAi();

  const [job, setJob] = useState<Workload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      if (!jobId) return;
      setLoading(true);
      const w = await workloadService.getWorkloadById(jobId);
      if (w) setJob(w);
      setLoading(false);
    };
    fetchJob();
  }, [jobId]);

  if (loading || !job) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="h-64 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/workloads')}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">{job.id}: {job.name}</h1>
              <StatusBadge status={job.status} />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Type: <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{job.type}</span> • Priority: <span className="text-slate-800 dark:text-white font-semibold">{job.priority}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => openAiPanelWithContext({ page: 'Workload Detail', entityType: 'Workload', entityId: job.id }, `Why is job ${job.id} recommended for relocation?`)}
            className="px-3 py-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 hover:bg-emerald-200 dark:hover:bg-emerald-900 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-semibold transition-colors flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask AI About Job {job.id}</span>
          </button>
          <button
            onClick={() => navigate('/simulation')}
            className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-semibold transition-colors flex items-center space-x-1.5 border border-slate-200 dark:border-slate-700"
          >
            <FlaskConical className="w-3.5 h-3.5 text-emerald-500" />
            <span>Simulate Relocation</span>
          </button>
        </div>
      </div>

      {/* Telemetry Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Current Power</div>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">{job.powerKw} kW</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Peak Load</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Cumulative Energy</div>
          <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{job.cumulativeEnergyKwh} kWh</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Since start</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">GPU Utilization</div>
          <div className="text-xl font-extrabold text-purple-600 dark:text-purple-400 font-mono">{job.gpuUtilizationPercent}%</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Active Tensor Cores</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">CPU Utilization</div>
          <div className="text-xl font-extrabold text-teal-600 dark:text-teal-400 font-mono">{job.cpuUtilizationPercent}%</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Host Execution</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Start Time</div>
          <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 font-mono mt-1">{job.startTime.split(' ')[1]}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">{job.startTime.split(' ')[0]}</div>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Est. Remaining</div>
          <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">{job.estimatedRemainingMinutes} mins</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">To completion</div>
        </div>
      </div>

      {/* AI Suggested Placement Box */}
      {job.suggestedRackId && (
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800/80 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">AI Suggested Placement Recommendation</h3>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
              Optimal Thermal-Power Placement
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Current Placement</span>
              <div className="text-lg font-extrabold text-amber-600 dark:text-amber-400 font-mono mt-1">Rack {job.rackId}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">SRV-R12-04 • Temp 61.4°C</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Recommended Placement</span>
              <div className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">Rack {job.suggestedRackId}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Zone A • Temp 48.2°C</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Potential Power Saving</span>
              <div className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
                {job.potentialSavingPercent}% (21.0 kW)
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Lower CRAC cooling demand</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">SLA / Perf Impact</span>
              <div className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
                +{job.performanceImpactPercent}%
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Negligible latency change</div>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              onClick={() => navigate('/optimization')}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-colors"
            >
              View Optimization Reasoning
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
