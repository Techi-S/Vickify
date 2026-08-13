import React from 'react';
import { PlatformBadge } from './PlatformBadge';
import { StatusBadge } from './StatusBadge';
import { Calendar, Clock } from 'lucide-react';

interface PostCardProps {
  post: {
    id: string;
    title?: string | null;
    caption: string;
    platform: string;
    status: string;
    scheduledAt?: string | null;
    createdAt: string;
  };
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="p-4 rounded-lg border border-slate-800 bg-slate-900/50 hover:bg-slate-900/80 transition-colors">
      <div className="flex items-center justify-between gap-2 mb-3">
        <PlatformBadge platform={post.platform} />
        <StatusBadge status={post.status} />
      </div>

      {post.title && <h4 className="text-sm font-semibold text-slate-200 mb-1 line-clamp-1">{post.title}</h4>}
      <p className="text-xs text-slate-300 line-clamp-3 mb-4">{post.caption}</p>

      <div className="flex items-center justify-between text-xs text-slate-500 font-mono pt-3 border-t border-slate-800/60">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>
            {post.scheduledAt
              ? new Date(post.scheduledAt).toLocaleDateString()
              : new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>

        {post.scheduledAt && (
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{new Date(post.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        )}
      </div>
    </div>
  );
};
