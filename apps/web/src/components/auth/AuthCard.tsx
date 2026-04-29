import Link from 'next/link';
import { cn } from '@/lib/cn';

export interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function AuthCard({ title, subtitle, children, footer, className }: AuthCardProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <div className="absolute left-6 top-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-md bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow">
            <span className="text-[10px] font-bold text-white">🐉</span>
          </span>
          <span className="text-sm font-semibold tracking-tight">РФ ↔ Китай</span>
        </Link>
      </div>

      <div
        className={cn(
          'w-full max-w-md rounded-2xl glass-strong p-7 shadow-soft animate-fade-in',
          className,
        )}
      >
        <div className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          {subtitle ? <p className="mt-1.5 text-sm text-white/60">{subtitle}</p> : null}
        </div>
        {children}
        {footer ? <div className="mt-6 border-t border-white/[0.06] pt-5 text-sm text-white/60">{footer}</div> : null}
      </div>
    </div>
  );
}
