import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  CheckCircle2, 
  FlaskConical, 
  RefreshCw 
} from 'lucide-react';
import { optimizationService } from '../../services/apiServices';
import { OptimizationRecommendation } from '../../types';
import { ConfidenceIndicator } from '../../components/common/ConfidenceIndicator';
import { useAi } from '../../contexts/AiContext';

export const OptimizationPage: React.FC = () => {
  const navigate = useNavigate();
  const { openAiPanelWithContext } = useAi();

  const [recommendations, setRecommendations] = useState<OptimizationRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [approvedIds, setApprovedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const r = await optimizationService.getRecommendations();
      setRecommendations(r);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisStep(1);

    const stepInterval = setInterval(() => {
      setAnalysisStep(prev => {
        if (prev >= 5) {
          clearInterval(stepInterval);
          setTimeout(() => setIsAnalyzing(false), 500);
          return 5;
        }
        return prev + 1;
      });
    }, 400);
  };

  const toggleApprove = (id: string) => {
    setApprovedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  if (loading) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 rounded w-1/4" />
        <div className="h-44 bg-slate-200 dark:bg-slate-900 rounded-xl" />
        <div className="h-64 bg-slate-200 dark:bg-slate-900 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/60 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">AI Optimization Center</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Automated ML recommendations for thermal balancing & energy reduction</div>
          </div>
        </div>

        {/* Run Optimization Button */}
        <button
          onClick={handleRunAnalysis}
          disabled={isAnalyzing}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
          <span>{isAnalyzing ? 'Analyzing Infrastructure...' : 'Run AI Optimization Engine'}</span>
        </button>
      </div>

      {/* Animated Multi-Step Analysis Overlay */}
      {isAnalyzing && (
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-500/50 shadow-2xl space-y-4 animate-fadeIn">
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 animate-spin text-emerald-500" />
            <span>Executing Multi-Model Optimization Analysis</span>
          </div>

          <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
            <div className="flex items-center space-x-2">
              <span className={analysisStep >= 1 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
                {analysisStep >= 1 ? '✓' : '○'} Energy forecast validation
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={analysisStep >= 2 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
                {analysisStep >= 2 ? '✓' : '○'} Thermal CFD hotspot prediction
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={analysisStep >= 3 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
                {analysisStep >= 3 ? '✓' : '○'} Workload SLA constraint checking
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={analysisStep >= 4 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
                {analysisStep >= 4 ? '✓' : '○'} Cooling COP setpoint evaluation
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={analysisStep >= 5 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400'}>
                {analysisStep >= 5 ? '✓' : '○'} Constraint matrix validation
              </span>
            </div>
          </div>

          {analysisStep >= 5 && (
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center justify-between">
              <span>7 feasible configurations found. Recommending Top-1 Configuration OPT-101.</span>
              <span className="text-emerald-900 dark:text-white font-mono text-xs">Potential Saving: 51 kW (6.1%)</span>
            </div>
          )}
        </div>
      )}

      {/* Top Summary Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Current Power</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">842 kW</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Observed facility load</div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">Predicted Peak</div>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 font-mono mt-1">917 kW</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Forecast horizon +1h</div>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 shadow-sm">
          <div className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase">AI Optimized Estimate</div>
          <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 font-mono mt-1">791 kW</div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Post-optimization load</div>
        </div>

        <div className="p-4 rounded-xl bg-emerald-100/60 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800/80 shadow-sm">
          <div className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase">Potential Saving</div>
          <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono mt-1">51 kW</div>
          <div className="text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold">6.1% Total Facility Saving</div>
        </div>
      </div>

      {/* Optimization Recommendation Cards List */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">AI Optimization Recommendations</h3>

        {recommendations.map((rec) => {
          const isApproved = approvedIds[rec.id];

          return (
            <div
              key={rec.id}
              className={`p-5 rounded-2xl border transition-all space-y-4 shadow-sm ${
                isApproved
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700/60'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-xs font-extrabold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800">
                    {rec.id}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{rec.action}</h4>
                  <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                    {rec.category}
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <ConfidenceIndicator confidence={rec.confidence} />
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                    rec.risk === 'low' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800' : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-800'
                  }`}>
                    {rec.risk} Risk
                  </span>
                </div>
              </div>

              {/* Metric Breakdown Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Affected Infrastructure</span>
                  <div className="font-semibold text-slate-900 dark:text-white">{rec.affectedEntity}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">{rec.currentConfig}</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Estimated Power Saving</span>
                  <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">-{rec.estimatedSavingKw} kW</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Facility load reduction</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Thermal Improvement</span>
                  <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{rec.thermalImpactC}°C</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Rack temp reduction</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">SLA & Perf Impact</span>
                  <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">+{rec.performanceImpactPercent}%</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Compute throughput</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => navigate('/simulation')}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-semibold transition-colors flex items-center space-x-1 border border-slate-200 dark:border-slate-700"
                  >
                    <FlaskConical className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Simulate Change</span>
                  </button>
                  <button
                    onClick={() => openAiPanelWithContext({ page: 'Optimization', entityType: 'General', entityId: rec.id }, `Explain optimization recommendation ${rec.id}: ${rec.action}.`)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-semibold transition-colors border border-slate-200 dark:border-slate-700"
                  >
                    Ask AI
                  </button>
                </div>

                <button
                  onClick={() => toggleApprove(rec.id)}
                  className={`px-4 py-1.5 rounded-lg font-bold transition-colors flex items-center space-x-1.5 ${
                    isApproved
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isApproved ? 'Recommendation Approved (Simulated)' : 'Approve Recommendation'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
