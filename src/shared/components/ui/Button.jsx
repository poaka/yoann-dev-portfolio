import React from 'react';
import { cn } from '../../utils/cn';

export const Button = React.forwardRef(({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  as = 'button',
  ...props
}, ref) => {
  const Component = as;

  const baseStyles =
    'group/btn inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050A14] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary:
      'bg-blue-700 hover:bg-blue-600 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#050A14] shadow-lg shadow-blue-700/25 dark:shadow-cyan-400/20',
    secondary:
      'bg-slate-200/80 hover:bg-slate-300/80 text-slate-900 dark:bg-[#111D35] dark:hover:bg-[#1A2B4C] dark:text-slate-100 border border-slate-300 dark:border-[#1A2B4C]',
    outline:
      'border border-slate-300 dark:border-[#1A2B4C] hover:border-blue-600 dark:hover:border-cyan-400/70 text-slate-900 dark:text-slate-100 hover:bg-blue-500/5 dark:hover:bg-cyan-400/5',
    ghost:
      'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-[#111D35]',
    accent:
      'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20',
    whatsapp:
      'bg-[#25D366] hover:bg-[#1fb858] text-[#052e16] shadow-lg shadow-emerald-500/20 font-semibold',
  };

  const sizes = {
    sm: 'text-xs px-4 py-2 gap-1.5 min-h-9',
    md: 'text-sm px-5 py-2.5 gap-2 min-h-11',
    lg: 'text-sm sm:text-base px-6 py-3.5 gap-2.5 min-h-12',
  };

  return (
    <Component
      ref={ref}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        (disabled || isLoading) && 'opacity-50 pointer-events-none',
        className
      )}
      {...(Component === 'button'
        ? { disabled: disabled || isLoading }
        : { 'aria-disabled': disabled || isLoading || undefined })}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-1" />
      ) : Icon && iconPosition === 'left' ? (
        <Icon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:scale-110" />
      ) : null}

      <span>{children}</span>

      {!isLoading && Icon && iconPosition === 'right' ? (
        <Icon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
      ) : null}
    </Component>
  );
});

Button.displayName = 'Button';
