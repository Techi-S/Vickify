import React from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  subtitle?: string;
  variant?: 'default' | 'alert' | 'warning' | 'success';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  subtitle,
  variant = 'default',
}) => {
  const getBorderColor = () => {
    switch (variant) {
      case 'alert':
        return 'border-rose-500/30 bg-rose-500/5';
      case 'warning':
        return 'border-amber-500/30 bg-amber-500/5';
      case 'success':
        return 'border-emerald-500/30 bg-emerald-500/5';
      default:
        return 'border-slate-800 bg-slate-900/60';
    }
  };

  return (
    <div className={`p-5 rounded-xl border ${getBorderColor()} shadow-lg backdrop-blur-sm transition-all hover:border-slate-700`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400 font-mono tracking-wide uppercase">
          {title}
        </span>
        {icon && <div className="text-slate-400">{icon}</div>}
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <span className="text-3xl font-bold tracking-tight text-white font-mono">{value}</span>
      </div>

      {subtitle && <p className="mt-2 text-xs text-slate-400 font-mono">{subtitle}</p>}
    </div>
  );
};
