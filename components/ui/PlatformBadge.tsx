import React from 'react';
import { Instagram, Linkedin, MessageSquare } from 'lucide-react';

interface PlatformBadgeProps {
  platform: 'INSTAGRAM' | 'LINKEDIN' | 'WHATSAPP' | string;
}

export const PlatformBadge: React.FC<PlatformBadgeProps> = ({ platform }) => {
  const getPlatformDetails = () => {
    switch (platform) {
      case 'INSTAGRAM':
        return {
          name: 'Instagram',
          icon: Instagram,
          styles: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
        };
      case 'LINKEDIN':
        return {
          name: 'LinkedIn',
          icon: Linkedin,
          styles: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        };
      case 'WHATSAPP':
        return {
          name: 'WhatsApp',
          icon: MessageSquare,
          styles: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        };
      default:
        return {
          name: platform,
          icon: MessageSquare,
          styles: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
        };
    }
  };

  const { name, icon: Icon, styles } = getPlatformDetails();

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border ${styles}`}>
      <Icon className="w-3.5 h-3.5" />
      {name}
    </span>
  );
};
