import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="max-w-md">
        <CardBody>
          <span className="text-xs font-medium uppercase tracking-wide text-brand-400">404</span>
          <h1 className="mt-2 text-lg font-semibold">Page not found</h1>
          <p className="mt-2 text-sm text-white/60">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-5">
            <Link href="/">
              <Button variant="secondary">Go home</Button>
            </Link>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
