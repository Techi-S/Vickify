import React from 'react';

export type StatusType =
  | 'DRAFT'
  | 'REVIEW'
  | 'REJECTED'
  | 'APPROVED'
  | 'SCHEDULED'
  | 'PUBLISHING'
  | 'PUBLISHED'
  | 'FAILED'
  | 'RETRYING'
  | 'CANCELLED'
  | 'connected'
  | 'disconnected'
  | 'ok'
  | 'loading';

interface StatusBadgeProps {
  status: StatusType | string;
  label?: string;
  text?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, text }) => {
  const getStyles = () => {
    switch (status) {
      case 'PUBLISHED':
      case 'APPROVED':
      case 'connected':
      case 'ok':
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
          dot: 'bg-emerald-400',
        };
      case 'SCHEDULED':
      case 'PUBLISHING':
        return {
          bg: 'bg-sky-500/10 border-sky-500/20 text-sky-400',
          dot: 'bg-sky-400 animate-pulse',
        };
      case 'REVIEW':
      case 'RETRYING':
      case 'loading':
        return {
          bg: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
          dot: 'bg-amber-400 animate-ping',
        };
      case 'REJECTED':
      case 'FAILED':
      case 'disconnected':
        return {
          bg: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
          dot: 'bg-rose-400',
        };
      case 'CANCELLED':
      case 'DRAFT':
      default:
        return {
          bg: 'bg-slate-500/10 border-slate-500/20 text-slate-400',
          dot: 'bg-slate-400',
        };
    }
  };

  const { bg, dot } = getStyles();
  const displayText = label || text || status.toUpperCase();

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-mono font-medium rounded-full border ${bg}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {displayText}
    </span>
  );
};
