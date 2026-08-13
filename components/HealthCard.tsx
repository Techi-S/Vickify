'use client';

import React, { useEffect, useState } from 'react';
import { StatusBadge } from './ui/StatusBadge';
import { HealthApiResponse } from '@/types';

export const HealthCard: React.FC = () => {
  const [health, setHealth] = useState<HealthApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setHealth(data);
    } catch (err: any) {
      setHealth({
        status: 'error',
        database: 'disconnected',
        error: err?.message || 'Failed to reach API health endpoint',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono">
          System Health Status
        </h3>
        <button
          onClick={fetchHealth}
          className="text-xs px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors font-mono"
        >
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-slate-950/40 border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1 font-mono">App Runtime Status</span>
          {loading ? (
            <StatusBadge status="loading" text="CHECKING..." />
          ) : (
            <StatusBadge status={health?.status === 'ok' ? 'ok' : 'disconnected'} />
          )}
        </div>

        <div className="p-4 rounded-lg bg-slate-950/40 border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1 font-mono">PostgreSQL Database</span>
          {loading ? (
            <StatusBadge status="loading" text="CHECKING..." />
          ) : (
            <StatusBadge
              status={health?.database === 'connected' ? 'connected' : 'disconnected'}
              text={health?.database === 'connected' ? 'CONNECTED' : 'DISCONNECTED'}
            />
          )}
        </div>
      </div>

      {health?.error && (
        <div className="mt-4 p-3 rounded-md bg-rose-500/10 border border-rose-500/20 text-xs font-mono text-rose-300">
          <strong>Database Notice:</strong> {health.error}
        </div>
      )}

      <div className="mt-4 text-xs text-slate-500 font-mono flex items-center justify-between border-t border-slate-800/50 pt-3">
        <span>Endpoint: GET /api/health</span>
        <span>JSON: {JSON.stringify(health)}</span>
      </div>
    </div>
  );
};
