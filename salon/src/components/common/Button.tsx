import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  iconPosition = 'right',
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium tracking-wider uppercase transition-all duration-300 relative group overflow-hidden select-none focus:outline-none focus:ring-2 focus:ring-gold-400/50 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-1.5 rounded-sm',
    md: 'text-xs sm:text-sm px-6 py-3.5 gap-2.5 rounded-sm',
    lg: 'text-sm sm:text-base px-8 py-4 gap-3 rounded-sm',
  };

  const variantStyles = {
    primary: 'bg-gold-500 hover:bg-gold-400 text-noir-950 font-semibold shadow-lg shadow-gold-900/30 hover:shadow-gold-500/20 active:scale-[0.98]',
    gold: 'bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 text-noir-950 font-bold shadow-gold-glow active:scale-[0.98]',
    secondary: 'bg-noir-800 hover:bg-noir-750 text-ivory-100 border border-noir-700 hover:border-gold-500/40 active:scale-[0.98]',
    outline: 'bg-transparent text-gold-300 border border-gold-500/50 hover:bg-gold-500/10 hover:border-gold-400 hover:text-gold-200 active:scale-[0.98]',
    ghost: 'bg-transparent text-ivory-200 hover:text-gold-300 hover:bg-noir-850 active:scale-[0.98]',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && iconPosition === 'left' && (
        <span className="transition-transform duration-300 group-hover:-translate-x-0.5">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>
      )}
    </button>
  );
};
