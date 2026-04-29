import * as React from 'react';
import { cn } from '@/lib/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, ...rest }, ref) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;
    const describedBy = error ? `${inputId}-err` : hint ? `${inputId}-hint` : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label ? (
          <label htmlFor={inputId} className="text-xs font-medium text-white/70">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-10 w-full rounded-xl border bg-white/[0.03] px-3.5 text-sm text-white placeholder:text-white/30',
            'border-white/[0.08] transition-colors duration-200',
            'hover:border-white/[0.14]',
            'focus:outline-none focus:border-brand-500/60 focus:bg-white/[0.05]',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-brand-500/60',
            className,
          )}
          {...rest}
        />
        {error ? (
          <p id={`${inputId}-err`} className="text-xs text-brand-400">
            {error}
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="text-xs text-white/40">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);
Input.displayName = 'Input';
