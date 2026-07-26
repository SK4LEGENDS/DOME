import React from 'react';

type StatusType = 'Healthy' | 'Normal' | 'Warning' | 'Critical' | 'Offline' | 'Optimization' | 'Predicted' | 'Running' | 'Pending';

interface StatusBadgeProps {
  status: StatusType | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getBadgeStyle = () => {
    switch (status) {
      case 'Healthy':
      case 'Normal':
      case 'Running':
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-800/60';
      case 'Warning':
        return 'bg-amber-950/80 text-amber-400 border-amber-800/60';
      case 'Critical':
        return 'bg-red-950/80 text-red-400 border-red-800/60 animate-pulse';
      case 'Offline':
        return 'bg-slate-800 text-slate-400 border-slate-700';
      case 'Optimization':
      case 'Pending':
        return 'bg-purple-950/80 text-purple-300 border-purple-800/60';
      case 'Predicted':
        return 'bg-blue-950/80 text-blue-300 border-blue-800/60';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  const px = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center space-x-1.5 rounded-full border font-semibold tracking-wide ${px} ${getBadgeStyle()}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        status === 'Healthy' || status === 'Normal' || status === 'Running' ? 'bg-emerald-400' :
        status === 'Warning' ? 'bg-amber-400' :
        status === 'Critical' ? 'bg-red-500' :
        status === 'Optimization' ? 'bg-purple-400' : 'bg-slate-400'
      }`} />
      <span>{status}</span>
    </span>
  );
};
