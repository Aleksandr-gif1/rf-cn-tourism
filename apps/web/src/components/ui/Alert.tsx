import * as React from 'react';
import { cn } from '@/lib/cn';

type Variant = 'error' | 'success' | 'info';

const STYLES: Record<Variant, string> = {
  error: 'border-brand-500/30 bg-brand-500/[0.06] text-brand-100',
  success: 'border-emerald-500/30 bg-emerald-500/[0.06] text-emerald-100',
  info: 'border-white/[0.08] bg-white/[0.04] text-white/80',
};

export function Alert({
  variant = 'info',
  children,
  className,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { variant?: Variant }) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn('rounded-xl border px-3.5 py-2.5 text-sm', STYLES[variant], className)}
      {...rest}
    >
      {children}
    </div>
  );
}
