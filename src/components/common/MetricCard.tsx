import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: number; // percentage change
  changePeriod?: string;
  status?: 'normal' | 'warning' | 'critical' | 'offline' | 'optimization' | 'predicted';
  subtext?: string;
  icon?: React.ElementType;
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  unit,
  change,
  changePeriod = 'vs yesterday',
  status,
  subtext,
  icon: Icon,
  onClick,
}) => {
  const getStatusBorder = () => {
    switch (status) {
      case 'normal': return 'border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-950/20';
      case 'warning': return 'border-amber-500/40 bg-amber-500/5 dark:bg-amber-950/20';
      case 'critical': return 'border-rose-500/40 bg-rose-500/5 dark:bg-rose-950/20';
      case 'optimization': return 'border-purple-500/40 bg-purple-500/5 dark:bg-purple-950/20';
      case 'predicted': return 'border-cyan-500/40 bg-cyan-500/5 dark:bg-cyan-950/20';
      default: return 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80';
    }
  };

  const isDecreaseBetter = title.toLowerCase().includes('power') || title.toLowerCase().includes('pue') || title.toLowerCase().includes('cost') || title.toLowerCase().includes('carbon');

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-xl border ${getStatusBorder()} backdrop-blur hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 shadow-sm dark:shadow-lg ${
        onClick ? 'cursor-pointer hover:scale-[1.01]' : ''
      }`}
    >
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
        <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-700 dark:text-slate-300">{title}</span>
        {Icon && <Icon className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />}
      </div>

      <div className="flex items-baseline space-x-1.5 mb-1">
        <span className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-mono">{value}</span>
        {unit && <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{unit}</span>}
      </div>

      <div className="flex items-center justify-between text-xs">
        {change !== undefined ? (
          <div className={`flex items-center space-x-1 font-semibold text-[11px] ${
            change === 0 ? 'text-slate-400' :
            (change < 0 ? (isDecreaseBetter ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400') : (isDecreaseBetter ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'))
          }`}>
            {change > 0 && <ArrowUp className="w-3 h-3" />}
            {change < 0 && <ArrowDown className="w-3 h-3" />}
            {change === 0 && <Minus className="w-3 h-3" />}
            <span>{Math.abs(change)}%</span>
            <span className="text-slate-400 dark:text-slate-500 font-normal text-[10px] ml-1">{changePeriod}</span>
          </div>
        ) : (
          <div className="text-[10px] text-slate-500 dark:text-slate-400">{subtext || 'Telemetry normal'}</div>
        )}
      </div>
    </div>
  );
};
