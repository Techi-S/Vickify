import React from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { EmptyState } from '@/components/ui/EmptyState';
import { BarChart3 } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-sky-400" />
              Content Analytics
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Performance metrics & engagement tracking
            </p>
          </div>
        </div>

        <EmptyState
          title="Performance Analytics Hub"
          description="Social engagement telemetry and audience interaction graphs will connect to provider APIs in Phase 2."
          actionText="Export Analytics PDF"
          disabledAction
        />
      </main>
    </div>
  );
}
