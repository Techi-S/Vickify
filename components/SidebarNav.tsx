'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Calendar,
  PenTool,
  CheckSquare,
  Image as ImageIcon,
  Send,
  Bell,
  Share2,
  BarChart3,
  Settings,
} from 'lucide-react';

export const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Calendar', href: '/calendar', icon: Calendar },
  { name: 'Create Content', href: '/content/create', icon: PenTool },
  { name: 'Review Queue', href: '/reviews', icon: CheckSquare },
  { name: 'Media Studio', href: '/media', icon: ImageIcon },
  { name: 'Publishing', href: '/publishing', icon: Send },
  { name: 'Notifications', href: '/notifications', icon: Bell },
  { name: 'Social Accounts', href: '/accounts', icon: Share2 },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const SidebarNav: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-950 p-4 flex flex-col justify-between shrink-0 min-h-screen">
      <div>
        <div className="flex items-center gap-3 px-3 py-4 mb-6 border-b border-slate-900">
          <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 font-bold">
            CMS
          </div>
          <div>
            <span className="font-semibold text-slate-100 text-sm block">Social CMS</span>
            <span className="text-xs text-slate-500 font-mono">Local Foundation</span>
          </div>
        </div>

        <nav className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href === '/dashboard' && pathname === '/');

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-900 text-xs text-slate-500 font-mono">
        Status: <span className="text-emerald-400">Local Dev Engine</span>
      </div>
    </aside>
  );
};
