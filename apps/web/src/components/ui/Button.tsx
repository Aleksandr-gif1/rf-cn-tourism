import * as React from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap ' +
  'transition-all duration-200 ease-out-soft ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900 ' +
  'disabled:pointer-events-none disabled:opacity-50';

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
};

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-500 text-white shadow-[0_0_0_1px_rgba(255,59,59,0.4),0_8px_24px_rgba(255,59,59,0.25)] ' +
    'hover:bg-brand-600 hover:translate-y-[-1px] active:translate-y-0',
  secondary:
    'bg-white/[0.06] text-white border border-white/[0.08] backdrop-blur ' +
    'hover:bg-white/[0.1] hover:border-white/[0.14]',
  danger:
    'bg-brand-600 text-white shadow-[0_0_0_1px_rgba(225,29,72,0.5),0_8px_24px_rgba(225,29,72,0.3)] ' +
    'hover:bg-brand-700',
  ghost: 'bg-transparent text-white/80 hover:text-white hover:bg-white/[0.04]',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'primary', size = 'md', loading, fullWidth, children, disabled, ...rest },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(base, sizes[size], variants[variant], fullWidth && 'w-full', className)}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...rest}
      >
        {loading ? (
          <span
            aria-hidden
            className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
          />
        ) : null}
        {children}
      </button>
    );
  },
);
Button.displayName = 'Button';
