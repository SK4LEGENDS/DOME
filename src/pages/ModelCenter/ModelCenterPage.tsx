import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BrainCircuit 
} from 'lucide-react';
import { modelService } from '../../services/apiServices';
import { MLModel } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';

export const ModelCenterPage: React.FC = () => {
  const navigate = useNavigate();
  const [models, setModels] = useState<MLModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await modelService.getModels();
      setModels(data);
      setLoading(false);
    };
    fetchData();
  }, []);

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
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Machine Learning Model Management Center</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">XGBoost, LSTM, CNN CFD, and LLM Explainability models deployed across data center zones</div>
          </div>
        </div>
      </div>

      {/* Symmetrical 2x2 Model Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((m) => (
          <div
            key={m.id}
            onClick={() => navigate(`/models/${m.id}`)}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-sm dark:shadow-xl transition-all cursor-pointer space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800">
                {m.id}
              </span>
              <StatusBadge status={m.status} size="sm" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{m.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{m.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Algorithm</span>
                <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{m.algorithm}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Accuracy Score</span>
                <div className="font-mono font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {m.r2Score ? `${(m.r2Score * 100).toFixed(1)}%` : `MAE: ${m.mae}`}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800 font-mono">
              <span>Version {m.version}</span>
              <span>Task: {m.task}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
