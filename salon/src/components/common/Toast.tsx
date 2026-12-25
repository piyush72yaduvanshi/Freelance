import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col gap-3 max-w-md w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-start gap-3 p-4 rounded-lg shadow-2xl border transition-all duration-300 transform translate-y-0 backdrop-blur-xl ${
            toast.type === 'success'
              ? 'bg-noir-900/95 border-gold-500/50 text-ivory-100 shadow-gold-900/20'
              : toast.type === 'error'
              ? 'bg-noir-900/95 border-red-500/50 text-ivory-100 shadow-red-950/30'
              : 'bg-noir-900/95 border-blue-500/50 text-ivory-100'
          }`}
        >
          <div className="flex-shrink-0 mt-0.5">
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-gold-400" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-400" />}
            {toast.type === 'info' && <Info className="w-5 h-5 text-blue-400" />}
          </div>

          <div className="flex-1">
            <h4 className="text-sm font-semibold text-ivory-50">{toast.title}</h4>
            <p className="text-xs text-ivory-300 mt-1 leading-relaxed">{toast.message}</p>
          </div>

          <button
            onClick={() => removeToast(toast.id)}
            className="text-ivory-400 hover:text-ivory-100 transition-colors p-1"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
