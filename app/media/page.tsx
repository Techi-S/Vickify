import React from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { EmptyState } from '@/components/ui/EmptyState';
import { Image as ImageIcon } from 'lucide-react';

export default function MediaStudioPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-sky-400" />
              Media Studio
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Local media assets library & storage
            </p>
          </div>

          <button
            disabled
            className="px-3 py-1.5 text-xs font-mono rounded-md bg-slate-800/50 text-slate-500 cursor-not-allowed border border-slate-700/40"
          >
            + Upload Asset (Disabled)
          </button>
        </div>

        <EmptyState
          title="Media Asset Library"
          description="Uploaded images, videos, and documents will appear here."
          actionText="Upload Media"
          disabledAction
        />
      </main>
    </div>
  );
}
