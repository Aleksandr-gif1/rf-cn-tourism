import Link from 'next/link';
import { AuthCard } from '@/components/auth/AuthCard';
import { LoginForm } from './LoginForm';

export const metadata = { title: 'Вход — РФ ↔ Китай' };

export default function LoginPage({
  searchParams,
}: {
  searchParams?: { next?: string };
}) {
  const next = searchParams?.next || '/admin/bookings';
  return (
    <AuthCard
      title="Вход для сотрудников"
      subtitle="Доступ к админ-панели с заявками клиентов."
      footer={
        <span>
          Не нашли что искали?{' '}
          <Link href="/" className="font-medium text-brand-400 hover:text-brand-300">
            Вернуться на сайт
          </Link>
        </span>
      }
    >
      <LoginForm redirectTo={next} />
    </AuthCard>
  );
}
