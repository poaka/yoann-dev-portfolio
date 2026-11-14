import React from 'react';
import { cn } from '../../utils/cn';

export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-2xl border transition-all duration-300',
        'bg-white dark:bg-[#0E1626] border-slate-200/80 dark:border-[#1E2D4A]',
        'shadow-sm dark:shadow-none',
        hoverEffect && 'hover:border-blue-500/40 dark:hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 dark:hover:shadow-blue-900/10 hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

