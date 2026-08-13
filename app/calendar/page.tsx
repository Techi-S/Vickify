import React from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { EmptyState } from '@/components/ui/EmptyState';
import { Calendar as CalendarIcon } from 'lucide-react';

export default function CalendarPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <CalendarIcon className="w-6 h-6 text-sky-400" />
              Content Calendar
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Visual release schedule and calendar planner
            </p>
          </div>

          <button
            disabled
            className="px-3 py-1.5 text-xs font-mono rounded-md bg-slate-800/50 text-slate-500 cursor-not-allowed border border-slate-700/40"
          >
            + Schedule Entry (Disabled)
          </button>
        </div>

        <EmptyState
          title="Content Calendar View"
          description="Interactive drag-and-drop calendar matrix will connect to PostgreSQL scheduled posts in Phase 2."
          actionText="Sync External Calendar"
          disabledAction
        />
      </main>
    </div>
  );
}
