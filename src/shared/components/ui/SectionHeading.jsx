import React from 'react';
import { cn } from '../../utils/cn';

export const SectionHeading = ({
  tag,
  title,
  subtitle,
  align = 'left',
  className = '',
  action,
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'mb-12 md:mb-16 flex flex-col gap-4',
        isCentered ? 'items-center text-center max-w-3xl mx-auto' : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn(isCentered ? 'max-w-3xl' : 'max-w-2xl')}>
        {tag && (
          <div
            className={cn(
              'inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-cyan-400 mb-3',
              isCentered && 'justify-center'
            )}
          >
            <span className="w-6 h-px bg-blue-700 dark:bg-cyan-400" aria-hidden="true" />
            <span>{tag}</span>
          </div>
        )}

        <h2 className="font-display text-3xl sm:text-4xl lg:text-[50px] font-extrabold tracking-[-0.035em] leading-[1.06] text-slate-900 dark:text-white">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
};
