import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';

import { useApp } from '../../contexts/AppContext';
import { modelService } from '../../services/apiServices';
import { MLModel, CandidateBenchmark } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';

export const ModelDetailPage: React.FC = () => {
  const { modelId } = useParams<{ modelId: string }>();
  const navigate = useNavigate();
  const { theme } = useApp();

  const [model, setModel] = useState<MLModel | null>(null);
  const [benchmarks, setBenchmarks] = useState<CandidateBenchmark[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!modelId) return;
      setLoading(true);
      const [m, b] = await Promise.all([
        modelService.getModelById(modelId),
        modelService.getCandidateBenchmarks(),
      ]);
      if (m) setModel(m);
      setBenchmarks(b);
      setLoading(false);
    };
    fetchData();
  }, [modelId]);

  if (loading || !model) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="h-64 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  const isDark = theme === 'dark';

  const actualVsPredictedData = [
    { sample: 1, actual: 810, predicted: 812 },
    { sample: 2, actual: 825, predicted: 822 },
    { sample: 3, actual: 840, predicted: 838 },
    { sample: 4, actual: 865, predicted: 868 },
    { sample: 5, actual: 890, predicted: 885 },
    { sample: 6, actual: 915, predicted: 917 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/models')}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors border border-slate-200 dark:border-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">{model.name}</h1>
              <StatusBadge status={model.status} />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Algorithm: <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{model.algorithm}</span> • Version: <span className="font-mono text-slate-800 dark:text-white">{model.version}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Model Overview Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">MAPE (Mean Abs. % Error)</span>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{model.mapePercent}%</div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">High accuracy threshold</div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">MAE (Mean Abs. Error)</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">{model.mae} kW</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Absolute kW error</div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">RMSE</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">{model.rmse}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Root mean squared error</div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">R² Goodness of Fit</span>
          <div className="text-2xl font-extrabold text-teal-600 dark:text-teal-400 font-mono">{model.r2Score}</div>
          <div className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold">Variance explained</div>
        </div>
      </div>

      {/* Model Architecture & Features Metadata */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-3 text-xs">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Model Training Metadata</h3>
          <div className="space-y-2 text-slate-700 dark:text-slate-300">
            <div><strong className="text-slate-500 dark:text-slate-400">Task:</strong> {model.task}</div>
            <div><strong className="text-slate-500 dark:text-slate-400">Target Variable:</strong> <span className="font-mono text-amber-600 dark:text-amber-400">{model.targetVariable}</span></div>
            <div><strong className="text-slate-500 dark:text-slate-400">Training Date:</strong> {model.trainingDate}</div>
            <div><strong className="text-slate-500 dark:text-slate-400">Dataset Info:</strong> {model.datasetInfo}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-3 text-xs">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Input Feature Vector ({model.features.length})</h3>
          <div className="flex flex-wrap gap-1.5">
            {model.features.map((f, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-mono text-[11px]">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actual vs Predicted Scatter/Line Chart */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Actual vs Predicted Model Residual Curve</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={actualVsPredictedData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} />
              <XAxis dataKey="sample" stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} />
              <YAxis domain={[780, 940]} stroke={isDark ? '#64748b' : '#94a3b8'} tick={{ fontSize: 11 }} unit=" kW" />
              <Tooltip contentStyle={{ backgroundColor: isDark ? '#0f172a' : '#ffffff', borderColor: isDark ? '#334155' : '#cbd5e1', borderRadius: '8px', fontSize: '12px' }} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2.5} name="Actual Telemetry (kW)" />
              <Line type="monotone" dataKey="predicted" stroke="#06b6d4" strokeWidth={2} strokeDasharray="4 4" name="Model Prediction (kW)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Candidate Model Comparison Benchmark Table */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Algorithm Selection & Benchmark Comparison</h3>
          <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">XGBoost Selected</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="p-3">Candidate Model</th>
                <th className="p-3">MAPE %</th>
                <th className="p-3">RMSE</th>
                <th className="p-3">R² Score</th>
                <th className="p-3">Selection Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 font-medium text-slate-800 dark:text-slate-200">
              {benchmarks.map((b, idx) => (
                <tr key={idx} className={b.isSelected ? 'bg-emerald-50 dark:bg-emerald-950/40 font-bold' : 'hover:bg-slate-50 dark:hover:bg-slate-850/60'}>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">{b.modelName}</td>
                  <td className="p-3 font-mono text-emerald-600 dark:text-emerald-400">{b.mapePercent}%</td>
                  <td className="p-3 font-mono">{b.rmse}</td>
                  <td className="p-3 font-mono text-teal-600 dark:text-teal-400">{b.r2Score}</td>
                  <td className="p-3">
                    {b.isSelected ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700 text-[10px] font-bold">
                        ✓ Selected Active Model
                      </span>
                    ) : (
                      <span className="text-slate-400 text-[10px]">Candidate</span>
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
