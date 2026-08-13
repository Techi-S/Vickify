import React from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { PlatformBadge } from '@/components/ui/PlatformBadge';
import { Share2, Plus } from 'lucide-react';

export default function SocialAccountsPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <Share2 className="w-6 h-6 text-sky-400" />
              Social Accounts
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Connected platform channels & access credentials
            </p>
          </div>

          <button
            disabled
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md bg-slate-800/50 text-slate-500 cursor-not-allowed border border-slate-700/40"
            title="Social OAuth integration coming in Phase 2"
          >
            <Plus className="w-3.5 h-3.5" />
            Connect Channel (Disabled)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/50">
            <div className="flex items-center justify-between mb-3">
              <PlatformBadge platform="LINKEDIN" />
              <span className="text-xs text-emerald-400 font-mono">Configured</span>
            </div>
            <h3 className="text-sm font-semibold text-slate-200">LinkedIn Company Page</h3>
            <p className="text-xs text-slate-400 font-mono mt-1 mb-4">@company-local-cms</p>

            <button
              disabled
              className="w-full py-1.5 text-xs font-mono rounded bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
            >
              Re-authenticate (Disabled)
            </button>
          </div>

          <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/50">
            <div className="flex items-center justify-between mb-3">
              <PlatformBadge platform="INSTAGRAM" />
              <span className="text-xs text-emerald-400 font-mono">Configured</span>
            </div>
            <h3 className="text-sm font-semibold text-slate-200">Instagram Business Profile</h3>
            <p className="text-xs text-slate-400 font-mono mt-1 mb-4">@instacms_official</p>

            <button
              disabled
              className="w-full py-1.5 text-xs font-mono rounded bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
            >
              Re-authenticate (Disabled)
            </button>
          </div>

          <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/50">
            <div className="flex items-center justify-between mb-3">
              <PlatformBadge platform="WHATSAPP" />
              <span className="text-xs text-emerald-400 font-mono">Configured</span>
            </div>
            <h3 className="text-sm font-semibold text-slate-200">WhatsApp Business API</h3>
            <p className="text-xs text-slate-400 font-mono mt-1 mb-4">+1 (555) 019-2831</p>

            <button
              disabled
              className="w-full py-1.5 text-xs font-mono rounded bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
            >
              Re-authenticate (Disabled)
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
