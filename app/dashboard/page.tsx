'use client';

import React, { useEffect, useState } from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { StatCard } from '@/components/ui/StatCard';
import { PostCard } from '@/components/ui/PostCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { ErrorAlert } from '@/components/ui/ErrorAlert';
import { DashboardMetrics } from '@/server/services/dashboard.service';
import {
  Calendar,
  CheckSquare,
  Clock,
  CheckCircle2,
  AlertOctagon,
  RefreshCw,
  TrendingUp,
  Share2,
  Plus,
} from 'lucide-react';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/dashboard/metrics');
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}: Failed to fetch dashboard data`);
      }
      const data = await res.json();
      setMetrics(data);
    } catch (err: any) {
      setError(err?.message || 'Error fetching metrics from database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Dashboard Overview</h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Real-time database aggregated metrics & content pipeline
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchMetrics}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh DB Data
            </button>

            <button
              disabled
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md bg-slate-800/50 text-slate-500 cursor-not-allowed border border-slate-700/40"
              title="Content creation workflow disabled in phase 1"
            >
              <Plus className="w-3.5 h-3.5" />
              New Post (Disabled)
            </button>
          </div>
        </div>

        {error && <ErrorAlert title="Database Query Error" message={error} />}

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <div className="space-y-8">
            {/* Real Database Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Today's Posts"
                value={metrics?.todayPostsCount ?? 0}
                icon={<Calendar className="w-4 h-4" />}
                subtitle="Scheduled or due today"
              />

              <StatCard
                title="Pending Approvals"
                value={metrics?.pendingApprovalsCount ?? 0}
                icon={<CheckSquare className="w-4 h-4" />}
                variant={metrics && metrics.pendingApprovalsCount > 0 ? 'warning' : 'default'}
                subtitle="Awaiting reviewer action"
              />

              <StatCard
                title="Scheduled Posts"
                value={metrics?.scheduledPostsCount ?? 0}
                icon={<Clock className="w-4 h-4" />}
                subtitle="Queued in release pipeline"
              />

              <StatCard
                title="Published Posts"
                value={metrics?.publishedPostsCount ?? 0}
                icon={<CheckCircle2 className="w-4 h-4" />}
                variant="success"
                subtitle="Successfully published"
              />

              <StatCard
                title="Failed Posts"
                value={metrics?.failedPostsCount ?? 0}
                icon={<AlertOctagon className="w-4 h-4" />}
                variant={metrics && metrics.failedPostsCount > 0 ? 'alert' : 'default'}
                subtitle="Requires manual attention"
              />

              <StatCard
                title="Retrying Posts"
                value={metrics?.retryingPostsCount ?? 0}
                icon={<RefreshCw className="w-4 h-4" />}
                subtitle="Automatic retry queue"
              />

              <StatCard
                title="Future Coverage"
                value={`${metrics?.futureContentCoverageDays ?? 0} Days`}
                icon={<TrendingUp className="w-4 h-4" />}
                subtitle="Scheduled content horizon"
              />

              <StatCard
                title="Social Accounts"
                value={metrics?.connectedSocialAccountsCount ?? 0}
                icon={<Share2 className="w-4 h-4" />}
                subtitle="Active social connections"
              />
            </div>

            {/* Recent Posts Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono">
                  Recent Channel Posts (Database Records)
                </h3>
              </div>

              {metrics?.recentPosts && metrics.recentPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {metrics.recentPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No Channel Posts Found"
                  description="Your database does not contain any channel posts yet. Use Prisma seed script or API to add initial content."
                  actionText="Create Post"
                  disabledAction
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
