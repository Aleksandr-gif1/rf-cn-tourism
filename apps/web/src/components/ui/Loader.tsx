import { cn } from '@/lib/cn';

export interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const SIZE = { sm: 'size-4', md: 'size-6', lg: 'size-8' } as const;

export function Loader({ size = 'md', label, className, ...rest }: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('inline-flex items-center gap-2', className)}
      {...rest}
    >
      <span
        aria-hidden
        className={cn(
          'animate-spin rounded-full border-2 border-white/15 border-t-brand-500',
          SIZE[size],
        )}
      />
      {label ? <span className="text-sm text-white/60">{label}</span> : null}
      <span className="sr-only">{label ?? 'Loading'}</span>
    </div>
  );
}
