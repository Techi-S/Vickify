import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 font-bold">
            CMS
          </div>
          <div>
            <h1 className="font-semibold text-slate-100 text-sm tracking-tight">
              Social Content Management Platform
            </h1>
            <p className="text-xs text-slate-400 font-mono">Local-First Architecture</p>
          </div>
        </div>
      </div>
    </header>
  );
};
