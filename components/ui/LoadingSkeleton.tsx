import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-xl bg-slate-900 border border-slate-800" />
        ))}
      </div>
      <div className="h-64 rounded-xl bg-slate-900 border border-slate-800" />
    </div>
  );
};
