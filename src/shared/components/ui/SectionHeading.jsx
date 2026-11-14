import React from 'react';
import { cn } from '../../utils/cn';

export const SectionHeading = ({
  tag,
  title,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const alignment = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={cn('flex flex-col mb-12 md:mb-16 max-w-3xl', align === 'center' ? 'mx-auto' : '', alignment[align], className)}>
      {tag && (
        <span className="inline-block text-xs uppercase tracking-widest font-mono text-blue-600 dark:text-blue-400 font-semibold mb-3 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60">
          {tag}
        </span>
      )}
      
      {title && (
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans leading-tight">
          {title}
        </h2>
      )}
      
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

