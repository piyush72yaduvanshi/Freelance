import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/businessConfig';

export const DemoBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-noir-900 via-gold-950/40 to-noir-900 border-b border-gold-500/20 px-4 py-1.5 text-xs text-ivory-300 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-300 font-medium text-[10px] tracking-widest uppercase border border-gold-500/30">
            <Sparkles className="w-3 h-3 text-gold-400 animate-pulse" />
            Client Demo Portfolio
          </span>
          <span className="hidden sm:inline text-ivory-400">|</span>
          <span className="hidden sm:inline text-ivory-300">
            {BUSINESS_CONFIG.demoDisclaimer}
          </span>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-ivory-400 hover:text-gold-300 transition-colors p-1"
          aria-label="Dismiss banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
