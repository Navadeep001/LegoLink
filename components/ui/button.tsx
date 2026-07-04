'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium transition-colors focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
          variant === 'primary' && 'bg-brand text-white hover:bg-brand-medium focus-visible:ring-brand',
          variant === 'secondary' && 'bg-brand-light text-brand-navy hover:bg-blue-200/60 dark:bg-brand-navy/40 dark:text-brand-light dark:hover:bg-brand-navy/60 focus-visible:ring-brand',
          variant === 'ghost' && 'bg-transparent text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-brand-card focus-visible:ring-brand',
          variant === 'danger' && 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500',
          variant === 'outline' && 'border border-gray-300 dark:border-brand-navy/50 bg-transparent text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-brand-card/50 focus-visible:ring-brand',
          size === 'sm' && 'rounded-md px-3 py-1.5 text-sm',
          size === 'md' && 'rounded-lg px-4 py-2 text-sm',
          size === 'lg' && 'rounded-lg px-6 py-3 text-base',
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {isLoading && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
