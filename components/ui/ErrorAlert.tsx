import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorAlertProps {
  title?: string;
  message: string;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ title = 'Error', message }) => {
  return (
    <div className="p-4 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-300 flex items-start gap-3 my-4">
      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
      <div>
        <h5 className="text-xs font-bold uppercase tracking-wider font-mono">{title}</h5>
        <p className="text-xs mt-1 font-mono leading-relaxed">{message}</p>
      </div>
    </div>
  );
};
