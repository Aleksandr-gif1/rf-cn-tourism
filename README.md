# rf-cn-tourism — РФ ↔ Китай

Production-ready сайт турагентства по направлению **Россия ↔ Китай**: публичный каталог туров, страницы направлений, форма заявки и защищённая админ-панель для менеджеров.

- Дизайн: чёрный фон `#0a0a0a` + красные акценты `#ff3b3b` / `#e11d48`, glassmorphism, плавные переходы 200–300 мс.
- Авторизация: JWT в httpOnly-куках (никогда не в localStorage).
- Готов к расширению: Stripe, организации и API-ключи — архитектурные заготовки от базового SaaS-шаблона.

## Стек

- **Frontend** — Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend** — Node.js 20, Express, TypeScript, REST, JWT (httpOnly cookies)
- **Database** — PostgreSQL + Prisma ORM
- **DevOps** — Docker Compose, GitHub Actions CI

## Структура

```
rf-cn-tourism/
├── apps/
│   ├── web/      # Next.js публичный сайт + админка
│   └── server/   # Express REST API
├── docker-compose.yml
└── package.json  # npm workspaces root
```

## Быстрый старт

```bash
# 1. Зависимости
npm install

# 2. PostgreSQL
docker compose up -d db

# 3. Env файлы
cp apps/server/.env.example apps/server/.env
cp apps/web/.env.example apps/web/.env.local

# 4. Миграции + генерация клиента
npm run db:migrate
npm run db:generate

# 5. Наполнить демо-данными (8 направлений, 10 туров, админ)
npm run db:seed

# 6. Запуск (оба приложения параллельно)
npm run dev
```

- Фронт: http://localhost:3000
- API: http://localhost:4000
- Админка: http://localhost:3000/admin/bookings

Стандартный админ после сида: `admin@rf-cn-tourism.local` / `admin12345`.

## Скрипты

```bash
npm run dev         # web + server параллельно
npm run build       # собрать оба приложения
npm run lint        # ESLint для обоих
npm run typecheck   # tsc --noEmit для обоих
npm run db:migrate  # Prisma миграции (dev)
npm run db:seed     # Заполнение демо-данными
```

## API

Все эндпоинты под `/api`.

| Метод  | Путь                          | Описание                                   |
| ------ | ----------------------------- | ------------------------------------------ |
| POST   | `/auth/login`                 | Логин (ставит httpOnly cookie)             |
| POST   | `/auth/logout`                | Выход                                      |
| GET    | `/auth/me`                    | Текущий пользователь                       |
| GET    | `/tours`                      | Каталог туров (фильтры в query)            |
| GET    | `/tours/:slug`                | Детали тура                                |
| GET    | `/destinations`               | Все направления                            |
| GET    | `/destinations/:slug`         | Направление + туры                         |
| POST   | `/bookings`                   | Публичная заявка                           |
| GET    | `/bookings`                   | Список заявок (ADMIN)                      |
| PATCH  | `/bookings/:id/status`        | Обновление статуса заявки (ADMIN)          |

## Страницы

**Публичные:**
- `/` — лендинг: hero, хиты сезона, направления, преимущества, FAQ, CTA
- `/tours` — каталог с фильтрами (направление, цена, длительность)
- `/tours/[slug]` — страница тура: программа по дням, что включено, галерея, панель бронирования
- `/destinations` — сетка направлений по странам
- `/destinations/[slug]` — описание направления + туры
- `/booking` — форма заявки (имя/телефон/email/тур/кол-во/комментарий)
- `/about`, `/contacts` — о компании и контакты

**Админка (только для ADMIN):**
- `/login` — вход для сотрудников
- `/admin/bookings` — все заявки, смена статуса (Новая → Связались → Подтверждена / Отменена)
- `/admin/tours` — предпросмотр каталога

## Модели данных (Prisma)

- `User` — сотрудники (USER/ADMIN)
- `Destination` — направления (Пекин, Шанхай, Харбин, Санья, Москва, СПб, Байкал, Владивосток)
- `Tour` — туры с программой, включениями/исключениями, галереей
- `TourImage` — изображения тура
- `Booking` — заявки от клиентов со статусом (NEW / CONTACTED / CONFIRMED / CANCELLED)

## Безопасность

- JWT — только в `httpOnly`, `sameSite=lax`, `secure` (в prod) cookie
- Никакого хранения токена в `localStorage`
- Защита `/admin/*` двумя слоями: Next.js middleware + серверная проверка в layout через `/auth/me`
- Бэкенд использует `authMiddleware` + `requireRole('ADMIN')` для приватных эндпоинтов

## Лицензия

MIT
