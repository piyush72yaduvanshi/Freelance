import React from 'react';

interface BadgeProps {
  variant?: 'gold' | 'dark' | 'outline' | 'luxury';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'gold',
  children,
  className = '',
}) => {
  const variantStyles = {
    gold: 'bg-gold-500/15 text-gold-300 border border-gold-500/30',
    dark: 'bg-noir-800 text-ivory-300 border border-noir-700',
    outline: 'bg-transparent text-gold-400 border border-gold-500/50',
    luxury: 'bg-gradient-to-r from-gold-500/20 to-amber-500/10 text-gold-200 border border-gold-400/40 shadow-sm',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold tracking-widest uppercase rounded-full ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
