import React from 'react';
import { CheckCircle2, Zap } from 'lucide-react';

interface BeforeAfterComparisonProps {
  baselinePowerKw: number;
  currentPowerKw: number;
  optimizedPowerKw: number;
  baselinePue: number;
  optimizedPue: number;
  baselineTempC: number;
  optimizedTempC: number;
  costSavingsUsdDay?: number;
}

export const BeforeAfterComparison: React.FC<BeforeAfterComparisonProps> = ({
  baselinePowerKw,
  currentPowerKw,
  optimizedPowerKw,
  baselinePue,
  optimizedPue,
  baselineTempC,
  optimizedTempC,
  costSavingsUsdDay = 142.50,
}) => {
  const energySavingPercent = Number((((currentPowerKw - optimizedPowerKw) / currentPowerKw) * 100).toFixed(1));
  const coolingDiffC = Number((baselineTempC - optimizedTempC).toFixed(1));

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/60 shadow-sm dark:shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Baseline vs AI Optimized Impact Matrix</h3>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/60 text-xs font-semibold">
          AI Simulated Countermeasure
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        {/* Baseline */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
          <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px]">1. Historical Baseline</span>
          <div className="text-xl font-extrabold text-slate-800 dark:text-slate-300 font-mono">{baselinePowerKw} kW</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
            <div>PUE: <span className="font-mono text-slate-800 dark:text-slate-200">{baselinePue}</span></div>
            <div>Max Temp: <span className="font-mono text-slate-800 dark:text-slate-200">{baselineTempC}°C</span></div>
          </div>
        </div>

        {/* Current */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
          <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px]">2. Current Observed</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">{currentPowerKw} kW</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
            <div>Status: <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Active</span></div>
            <div>Facility Load: <span className="font-mono text-slate-800 dark:text-slate-200">70.1%</span></div>
          </div>
        </div>

        {/* AI Optimized */}
        <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/60 space-y-2 ring-1 ring-emerald-500/20">
          <span className="text-emerald-800 dark:text-emerald-300 font-bold uppercase text-[10px]">3. AI Optimized Estimate</span>
          <div className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 font-mono">{optimizedPowerKw} kW</div>
          <div className="text-[11px] text-emerald-800 dark:text-emerald-200/80 space-y-1">
            <div>PUE: <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">{optimizedPue}</span></div>
            <div>Max Temp: <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">{optimizedTempC}°C</span></div>
          </div>
        </div>
      </div>

      {/* Calculated Impact Summary */}
      <div className="p-3 rounded-xl bg-emerald-100/60 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800/50 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-800 dark:text-emerald-300">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="font-semibold">
            Energy Reduction: <span className="font-bold text-slate-900 dark:text-white">{currentPowerKw - optimizedPowerKw} kW ({energySavingPercent}%)</span>
          </span>
        </div>
        <div className="flex items-center space-x-4 font-semibold text-[11px]">
          <span>Cooling Temp Delta: <span className="text-slate-900 dark:text-white font-mono">-{coolingDiffC}°C</span></span>
          <span>Est. Cost Saved: <span className="text-slate-900 dark:text-white font-mono">${costSavingsUsdDay}/day</span></span>
        </div>
      </div>
    </div>
  );
};
