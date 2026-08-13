import React from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { EmptyState } from '@/components/ui/EmptyState';
import { Send } from 'lucide-react';

export default function PublishingPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Send className="w-6 h-6 text-sky-400" />
              Publishing Monitor
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Live publication attempts & execution history
            </p>
          </div>
        </div>

        <EmptyState
          title="Publishing Execution Pipeline"
          description="Automated posting queue execution logs and retry status monitors will connect to worker engines in Phase 2."
          actionText="Trigger Manual Release"
          disabledAction
        />
      </main>
    </div>
  );
}
