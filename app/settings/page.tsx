import React from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <SettingsIcon className="w-6 h-6 text-sky-400" />
              Application Settings
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Local environment, timezone, and system preferences
            </p>
          </div>
        </div>

        <div className="max-w-2xl space-y-6">
          <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 space-y-4">
            <h3 className="text-sm font-semibold text-slate-200">Default Application Timezone</h3>
            <p className="text-xs text-slate-400">
              Current system default configured in database models: <code className="text-sky-400">Asia/Kolkata</code>
            </p>

            <select
              disabled
              className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-400 cursor-not-allowed font-mono"
            >
              <option>Asia/Kolkata (IST +05:30)</option>
              <option>UTC (Coordinated Universal Time)</option>
              <option>America/New_York (EST/EDT)</option>
            </select>
          </div>

          <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 space-y-4">
            <h3 className="text-sm font-semibold text-slate-200">Database & System Configuration</h3>
            <div className="text-xs text-slate-400 font-mono space-y-1">
              <p>Database Engine: PostgreSQL 16 (Prisma ORM)</p>
              <p>Runtime Environment: Next.js App Router</p>
            </div>

            <button
              disabled
              className="px-3 py-1.5 text-xs font-mono rounded bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
            >
              Save Configuration (Disabled)
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
