import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col ${alignmentClasses[align]} max-w-3xl ${align === 'center' ? 'mx-auto' : ''} ${className}`}>
      {eyebrow && (
        <div className="flex items-center gap-2 mb-3">
          <span className="h-[1px] w-6 bg-gold-400/60" />
          <span className="text-xs uppercase font-semibold tracking-[0.25em] text-gold-400">
            {eyebrow}
          </span>
          <span className="h-[1px] w-6 bg-gold-400/60" />
        </div>
      )}

      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-ivory-50 leading-[1.2] mb-4">
        {title}
      </h2>

      {subtitle && (
        <p className="text-base sm:text-lg text-ivory-300/80 font-light leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}

      <div className={`mt-5 flex items-center gap-1.5 ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start'}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
        <span className="w-12 h-[1px] bg-gradient-to-r from-gold-400 to-transparent" />
      </div>
    </div>
  );
};
