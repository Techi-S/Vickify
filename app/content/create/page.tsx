'use client';

import React, { useState } from 'react';
import { SidebarNav } from '@/components/SidebarNav';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PlatformBadge } from '@/components/ui/PlatformBadge';
import { ErrorAlert } from '@/components/ui/ErrorAlert';
import { PenTool, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';

const CONTENT_TYPES = [
  'EDUCATIONAL',
  'PROMOTIONAL',
  'INFORMATIONAL',
  'ENGAGEMENT',
  'ANNOUNCEMENT',
  'CASE_STUDY',
  'PRODUCT',
  'INDUSTRY_NEWS',
  'CUSTOM',
];

const PLATFORMS = ['INSTAGRAM', 'LINKEDIN', 'WHATSAPP'];

export default function CreateContentPage() {
  const [formData, setFormData] = useState({
    campaignName: '',
    topic: '',
    objective: '',
    targetAudience: '',
    tone: 'Professional & Informative',
    contentType: 'INFORMATIONAL',
    keyPoints: '',
    callToAction: '',
    platforms: ['LINKEDIN', 'INSTAGRAM'] as string[],
    startDate: new Date().toISOString().split('T')[0],
    numberOfDays: 3,
  });

  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [createdData, setCreatedData] = useState<any | null>(null);

  const handlePlatformToggle = (platform: string) => {
    setFormData((prev) => {
      const exists = prev.platforms.includes(platform);
      if (exists) {
        return { ...prev, platforms: prev.platforms.filter((p) => p !== platform) };
      } else {
        return { ...prev, platforms: [...prev.platforms, platform] };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});
    setGlobalError(null);
    setCreatedData(null);

    try {
      const res = await fetch('/api/content/workflow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          numberOfDays: Number(formData.numberOfDays),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        } else {
          setGlobalError(data.error || 'Failed to execute content workflow');
        }
        return;
      }

      setCreatedData(data.data);
    } catch (err: any) {
      setGlobalError(err?.message || 'Network error occurred');
    } font-mono finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <SidebarNav />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-900">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <PenTool className="w-6 h-6 text-sky-400" />
              Content Creation Workflow
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Create Campaign &rarr; Create ContentItem &rarr; Select Platforms &rarr; Create ChannelPosts (DRAFT)
            </p>
          </div>
        </div>

        {globalError && <ErrorAlert title="Workflow Failed" message={globalError} />}

        {createdData ? (
          <div className="p-6 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-6">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-emerald-300">
                  Workflow Execution Succeeded!
                </h3>
                <p className="text-xs text-slate-300 font-mono">
                  Campaign, master ContentItem, and separate platform ChannelPosts saved as DRAFT in PostgreSQL.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-slate-400">
                <strong>Campaign Name:</strong> {createdData.campaign.name} (ID: {createdData.campaign.id})
              </div>
              <div className="text-xs font-mono text-slate-400">
                <strong>Master Content Item:</strong> {createdData.contentItem.title}
              </div>
              <div className="text-xs font-mono text-slate-400">
                <strong>Content Type:</strong> {createdData.contentItem.contentType}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider font-mono mb-3">
                Generated Individual ChannelPosts (Saved as DRAFT):
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {createdData.channelPosts.map((post: any) => (
                  <div key={post.id} className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <PlatformBadge platform={post.platform} />
                      <StatusBadge status={post.status} />
                    </div>
                    <p className="text-xs text-slate-300 font-mono line-clamp-3">{post.caption}</p>
                    <div className="text-[10px] text-slate-500 font-mono border-t border-slate-800/80 pt-2">
                      Post ID: {post.id}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setCreatedData(null)}
              className="px-4 py-2 text-xs font-mono rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium"
            >
              Create Another Campaign
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
            <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/50 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono border-b border-slate-800 pb-2">
                1. Campaign & Strategy Setup
              </h3>

              {/* Campaign Name */}
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                  Campaign Name *
                </label>
                <input
                  type="text"
                  value={formData.campaignName}
                  onChange={(e) => setFormData({ ...formData, campaignName: e.target.value })}
                  placeholder="e.g. Q3 Local-First Platform Launch"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                />
                {fieldErrors.campaignName && (
                  <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.campaignName[0]}</p>
                )}
              </div>

              {/* Topic & Content Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                    Topic *
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    placeholder="e.g. Offline-First Synchronization"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                  />
                  {fieldErrors.topic && (
                    <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.topic[0]}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                    Content Type *
                  </label>
                  <select
                    value={formData.contentType}
                    onChange={(e) => setFormData({ ...formData, contentType: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                  >
                    {CONTENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Objective & Target Audience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                    Objective *
                  </label>
                  <input
                    type="text"
                    value={formData.objective}
                    onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                    placeholder="e.g. Drive awareness & developer signups"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                  />
                  {fieldErrors.objective && (
                    <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.objective[0]}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                    Target Audience *
                  </label>
                  <input
                    type="text"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    placeholder="e.g. Senior Software Engineers & Tech Leads"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                  />
                  {fieldErrors.targetAudience && (
                    <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.targetAudience[0]}</p>
                  )}
                </div>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                  Tone *
                </label>
                <input
                  type="text"
                  value={formData.tone}
                  onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                  placeholder="e.g. Authoritative, Inspiring, Technical"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                />
                {fieldErrors.tone && (
                  <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.tone[0]}</p>
                )}
              </div>
            </div>

            <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/50 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono border-b border-slate-800 pb-2">
                2. Master Content Details
              </h3>

              {/* Key Points */}
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                  Key Points (One per line) *
                </label>
                <textarea
                  rows={4}
                  value={formData.keyPoints}
                  onChange={(e) => setFormData({ ...formData, keyPoints: e.target.value })}
                  placeholder="Local-first architecture ensures 100% data sovereignty&#10;Zero vendor lock-in with PostgreSQL & Prisma ORM&#10;Seamless offline drafting and fast multi-channel distribution"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                />
                {fieldErrors.keyPoints && (
                  <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.keyPoints[0]}</p>
                )}
              </div>

              {/* Call To Action */}
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                  Call To Action *
                </label>
                <input
                  type="text"
                  value={formData.callToAction}
                  onChange={(e) => setFormData({ ...formData, callToAction: e.target.value })}
                  placeholder="e.g. Star our repository on GitHub & test local setup!"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                />
                {fieldErrors.callToAction && (
                  <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.callToAction[0]}</p>
                )}
              </div>
            </div>

            <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/50 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono border-b border-slate-800 pb-2">
                3. Multi-Channel Distribution Settings
              </h3>

              {/* Target Platforms Selection */}
              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-2">
                  Target Platforms (Separate ChannelPost per platform) *
                </label>
                <div className="flex flex-wrap gap-3">
                  {PLATFORMS.map((platform) => {
                    const isSelected = formData.platforms.includes(platform);
                    return (
                      <button
                        type="button"
                        key={platform}
                        onClick={() => handlePlatformToggle(platform)}
                        className={`px-4 py-2 rounded-lg text-xs font-mono transition-all border ${
                          isSelected
                            ? 'bg-sky-500/20 border-sky-500 text-sky-300 font-semibold'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '} {platform}
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.platforms && (
                  <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.platforms[0]}</p>
                )}
              </div>

              {/* Start Date & Number of Days */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                  />
                  {fieldErrors.startDate && (
                    <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.startDate[0]}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                    Number of Days *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={365}
                    value={formData.numberOfDays}
                    onChange={(e) => setFormData({ ...formData, numberOfDays: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
                  />
                  {fieldErrors.numberOfDays && (
                    <p className="text-xs text-rose-400 font-mono mt-1">{fieldErrors.numberOfDays[0]}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-900">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 text-xs font-mono font-medium rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors flex items-center gap-2"
              >
                {loading ? 'Executing Workflow...' : 'Execute Workflow & Save as DRAFT'}
              </button>

              <span className="text-xs text-slate-500 font-mono">
                No AI API called &bull; Status: DRAFT &bull; No publishing
              </span>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
