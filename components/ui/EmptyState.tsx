import React from 'react';
import { FolderOpen } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  disabledAction?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Items Found',
  description = 'There are no records to display for this view yet.',
  actionText,
  onAction,
  disabledAction = false,
}) => {
  return (
    <div className="p-8 rounded-xl border border-dashed border-slate-800 text-center flex flex-col items-center justify-center my-4">
      <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-3 text-slate-500">
        <FolderOpen className="w-6 h-6" />
      </div>
      <h4 className="text-sm font-semibold text-slate-200">{title}</h4>
      <p className="text-xs text-slate-400 max-w-sm mt-1 mb-4">{description}</p>

      {actionText && (
        <button
          onClick={onAction}
          disabled={disabledAction}
          className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors ${
            disabledAction
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
              : 'bg-sky-600 hover:bg-sky-500 text-white font-medium'
          }`}
        >
          {actionText} {disabledAction && '(Disabled)'}
        </button>
      )}
    </div>
  );
};
