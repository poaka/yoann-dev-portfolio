import React from 'react';
import { cn } from '../../utils/cn';

export const Logo = ({ className = '', showWordmark = true, size = 'md' }) => {
  const iconSizes = {
    sm: 'h-8 px-2.5 text-xs rounded-lg',
    md: 'h-9 px-3 text-sm rounded-xl',
    lg: 'h-12 px-4 text-lg rounded-2xl',
  };

  return (
    <span className={cn('inline-flex items-center gap-2.5 group select-none', className)}>
      <span
        className={cn(
          'relative inline-flex items-center justify-center font-mono font-bold tracking-tight bg-gradient-to-br from-[#0B1324] to-[#050A14] border border-blue-600/45 dark:border-cyan-400/45 shadow-sm shadow-blue-900/15 dark:shadow-cyan-500/15 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-cyan-400 group-hover:shadow-cyan-400/25',
          iconSizes[size]
        )}
        aria-hidden="true"
      >
        <span className="text-blue-400 transition-transform duration-200 group-hover:-translate-x-0.5">
          &lt;
        </span>
        <span className="text-white font-extrabold mx-[0.5px]">Yd</span>
        <span className="text-cyan-400 transition-transform duration-200 group-hover:translate-x-0.5">
          /&gt;
        </span>
      </span>

      {showWordmark && (
        <span className="font-display font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
          Yoann<span className="text-blue-700 dark:text-cyan-400">_DEV</span>
        </span>
      )}
    </span>
  );
};
