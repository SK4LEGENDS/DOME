import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  ShieldAlert 
} from 'lucide-react';
import { anomalyService } from '../../services/apiServices';
import { Anomaly } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useAi } from '../../contexts/AiContext';

export const AnomalyDetailPage: React.FC = () => {
  const { anomalyId } = useParams<{ anomalyId: string }>();
  const navigate = useNavigate();
  const { openAiPanelWithContext } = useAi();

  const [anomaly, setAnomaly] = useState<Anomaly | null>(null);
  const [loading, setLoading] = useState(true);
  const [isResolved, setIsResolved] = useState(false);

  useEffect(() => {
    const fetchAnomaly = async () => {
      if (!anomalyId) return;
      setLoading(true);
      const a = await anomalyService.getAnomalyById(anomalyId);
      if (a) setAnomaly(a);
      setLoading(false);
    };
    fetchAnomaly();
  }, [anomalyId]);

  if (loading || !anomaly) {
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/anomalies')}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">{anomaly.id}: {anomaly.type}</h1>
              <StatusBadge status={isResolved ? 'Resolved' : anomaly.status} />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Affected Entity: <span className="text-slate-800 dark:text-white font-semibold">{anomaly.entityName}</span> • Detected at <span className="font-mono">{anomaly.timestamp}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => openAiPanelWithContext({ page: 'Anomaly Detail', entityType: 'Anomaly', entityId: anomaly.id }, `Investigate anomaly ${anomaly.id} on ${anomaly.entityName}.`)}
            className="px-3 py-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 hover:bg-emerald-200 dark:hover:bg-emerald-900 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-semibold transition-colors flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Investigate with AI</span>
          </button>
          <button
            onClick={() => setIsResolved(true)}
            disabled={isResolved}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold transition-colors flex items-center space-x-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isResolved ? 'Marked Resolved' : 'Mark Resolved'}</span>
          </button>
        </div>
      </div>

      {/* Observed vs Expected Comparison Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800/60 shadow-sm dark:shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-rose-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Isolation Forest Anomaly Deviation Matrix</h3>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800">
            Anomaly Score: {(anomaly.anomalyScore * 100).toFixed(0)}%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Expected Baseline Range</span>
            <div className="text-lg font-extrabold text-slate-800 dark:text-slate-300 font-mono">{anomaly.expectedRange}</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Historical 60-day norm</div>
          </div>

          <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/80 space-y-1">
            <span className="text-[10px] text-rose-700 dark:text-rose-400 font-bold uppercase">Observed Value</span>
            <div className="text-xl font-extrabold text-rose-600 dark:text-rose-400 font-mono">{anomaly.observedValue}</div>
            <div className="text-[10px] text-rose-700 dark:text-rose-300 font-bold">Deviation detected</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Detection Model</span>
            <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">Isolation Forest v1.2</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Unsupervised sensor baseline</div>
          </div>
        </div>

        {/* Historical Context */}
        {anomaly.historicalContext && (
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white uppercase text-[10px]">Historical Telemetry Context:</span>
            <p className="leading-relaxed">{anomaly.historicalContext}</p>
          </div>
        )}

        {/* Probable Root Causes */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
          <span className="font-bold text-slate-900 dark:text-white uppercase text-[10px]">ML Probable Root Causes:</span>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300 list-disc list-inside">
            {anomaly.probableCauses.map((cause, idx) => (
              <li key={idx} className="font-medium">{cause}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
