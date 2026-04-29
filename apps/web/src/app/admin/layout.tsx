import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/layout/AdminShell';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login?next=/admin/bookings');
  }
  if (user.role !== 'ADMIN') {
    // Logged-in non-admins — bounce back home.
    redirect('/');
  }
  return <AdminShell user={user}>{children}</AdminShell>;
}
