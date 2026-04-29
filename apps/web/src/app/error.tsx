'use client';

import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="max-w-md">
        <CardBody>
          <h1 className="text-lg font-semibold">Something went wrong</h1>
          <p className="mt-2 text-sm text-white/60">
            {error.message || 'An unexpected error occurred.'}
          </p>
          <div className="mt-5">
            <Button onClick={reset}>Try again</Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
