import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'РФ ↔ Китай — турагентство',
  description:
    'Туры между Россией и Китаем: Пекин, Шанхай, Санья, Харбин и Москва, Санкт-Петербург, Байкал, Владивосток. Подбор, визы, трансферы под ключ.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <body className="font-sans">{children}</body>
    </html>
  );
}
