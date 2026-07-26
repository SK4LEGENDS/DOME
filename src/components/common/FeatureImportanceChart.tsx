import React from 'react';
import { FeatureImportance } from '../../types';

interface FeatureImportanceChartProps {
  features: FeatureImportance[];
  title?: string;
}

export const FeatureImportanceChart: React.FC<FeatureImportanceChartProps> = ({
  features,
  title = 'SHAP Feature Contribution Decomposition',
}) => {
  const maxKw = Math.max(...features.map(f => Math.abs(f.contributionKw)), 1);

  return (
    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
        <span className="font-bold text-white uppercase tracking-wider">{title}</span>
        <span className="text-[10px] text-slate-400 font-mono">SHAP TreeExplainer v1.4</span>
      </div>

      <div className="space-y-2 text-xs">
        {features.map((item, idx) => {
          const isPositive = item.contributionKw >= 0;
          const barWidthPercent = Math.min(100, Math.round((Math.abs(item.contributionKw) / maxKw) * 100));

          return (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300 font-medium">
                <span>{item.feature}</span>
                <span className={`font-mono font-bold ${isPositive ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {isPositive ? `+${item.contributionKw} kW` : `${item.contributionKw} kW`}
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-slate-800 flex overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isPositive ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${barWidthPercent}%` }}
                />
              </div>

              <div className="text-[10px] text-slate-400 italic">{item.description}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
