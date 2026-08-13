import React from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { EmptyState } from '@/components/ui/EmptyState';
import { Bell } from 'lucide-react';

export default function NotificationsPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Bell className="w-6 h-6 text-sky-400" />
              Notifications Center
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              System alerts, approval requests & release updates
            </p>
          </div>
        </div>

        <EmptyState
          title="Notifications Log"
          description="In-app system notifications for approvals and post releases will be logged here."
          actionText="Mark All as Read"
          disabledAction
        />
      </main>
    </div>
  );
}
