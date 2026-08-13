import React from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { EmptyState } from '@/components/ui/EmptyState';
import { CheckSquare } from 'lucide-react';

export default function ReviewQueuePage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <CheckSquare className="w-6 h-6 text-sky-400" />
              Review Queue
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Channel-level post approval requests
            </p>
          </div>
        </div>

        <EmptyState
          title="No Pending Approvals"
          description="There are currently no channel posts awaiting review in the database queue."
          actionText="Batch Approve"
          disabledAction
        />
      </main>
    </div>
  );
}
