import React, { useState } from 'react';
import { 
  TrendingUp, 
  Sparkles 
} from 'lucide-react';
import { ConfidenceIndicator } from '../../components/common/ConfidenceIndicator';

export const PredictionsPage: React.FC = () => {
  const [selectedHorizon, setSelectedHorizon] = useState<'1h' | '6h' | '24h'>('1h');

  const predictionsList = [
    {
      id: 'PRED-101',
      target: 'Facility Total Power Peak',
      horizon: '1 Hour (16:00 UTC)',
      predictedValue: '917 kW',
      baselineValue: '842 kW',
      confidence: 94.2,
      driver: 'Scheduled LLM fine-tuning job batch starting in Zone B',
      action: 'Pre-cool Zone B racks by lowering CRAC-02 setpoint to 21°C',
    },
    {
      id: 'PRED-102',
      target: 'Thermal Excursion Risk - Rack R17',
      horizon: '23 Minutes',
      predictedValue: '72.4°C (Exceeds 70°C SLA)',
      baselineValue: '68.1°C',
      confidence: 91.8,
      driver: 'High ambient temperature (32°C outside) combined with GPU spike',
      action: 'Throttle non-critical job J-182 or migrate to Rack R08',
    },
    {
      id: 'PRED-103',
      target: 'Cooling COP Efficiency Shift',
      horizon: '6 Hours',
      predictedValue: '3.15 COP',
      baselineValue: '3.40 COP',
      confidence: 88.5,
      driver: 'Ambient temperature rise during peak solar hours',
      action: 'Shift 45 kW compute to liquid-cooled racks in Zone D',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Predictive Energy & Thermal Forecasting Hub</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">XGBoost & LSTM models forecasting facility power, PUE, and thermal hotspots</div>
          </div>
        </div>

        {/* Horizon selector */}
        <div className="flex items-center space-x-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
          {(['1h', '6h', '24h'] as const).map((h) => (
            <button
              key={h}
              onClick={() => setSelectedHorizon(h)}
              className={`px-3 py-1 rounded-md font-bold uppercase transition-all ${
                selectedHorizon === h
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {h} Horizon
            </button>
          ))}
        </div>
      </div>

      {/* Forecast Cards */}
      <div className="space-y-4">
        {predictionsList.map((p) => (
          <div key={p.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800">
                  {p.id}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{p.target}</h3>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                  Forecast Window: {p.horizon}
                </span>
              </div>
              <ConfidenceIndicator confidence={p.confidence} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Forecast Value</span>
                <div className="text-lg font-extrabold text-amber-600 dark:text-amber-400 font-mono">{p.predictedValue}</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Baseline: {p.baselineValue}</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Key Forecast Driver</span>
                <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">{p.driver}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 space-y-1">
                <span className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-emerald-500" />
                  <span>Proactive Recommendation</span>
                </span>
                <p className="text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed font-semibold">{p.action}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
