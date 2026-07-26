import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface ConfidenceIndicatorProps {
  confidence: number; // 0.0 to 1.0 or 0 to 100
  label?: string;
}

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({ confidence, label = 'ML Confidence' }) => {
  const percent = confidence <= 1 ? Math.round(confidence * 100) : Math.round(confidence);

  return (
    <div className="flex items-center space-x-2 text-xs">
      <ShieldCheck className="w-3.5 h-3.5 text-brand-400 shrink-0" />
      <span className="text-slate-400 font-medium">{label}:</span>
      <div className="flex items-center space-x-1.5">
        <div className="w-20 h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className={`h-full rounded-full ${
              percent >= 90 ? 'bg-emerald-500' : percent >= 75 ? 'bg-amber-500' : 'bg-red-500'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="font-mono font-bold text-slate-200 text-xs">{percent}%</span>
      </div>
    </div>
  );
};
