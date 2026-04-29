import { PrismaClient, type Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

interface SeedDestination {
  slug: string;
  name: string;
  country: 'Россия' | 'Китай';
  summary: string;
  description: string;
  heroImage: string;
}

interface SeedTour {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  direction: 'RU_TO_CN' | 'CN_TO_RU';
  durationDays: number;
  priceRub: number;
  heroImage: string;
  featured: boolean;
  highlights: string[];
  itinerary: { day: number; title: string; body: string }[];
  includes: string[];
  excludes: string[];
  destinationSlugs: string[];
  images: { url: string; alt: string }[];
}

const destinations: SeedDestination[] = [
  {
    slug: 'beijing',
    name: 'Пекин',
    country: 'Китай',
    summary: 'Столица Поднебесной — Запретный город, Великая стена, хутуны',
    description:
      'Пекин совмещает 3000-летнюю историю и космическую современность. Запретный город, площадь Тяньаньмэнь, Великая китайская стена в Мутяньюй и Бадалин, дворец Гугун, храм Неба, рынок Ванфуцзин, ночные кварталы Саньлитунь и завтраки в хутунах — всё это в одном маршруте.',
    heroImage:
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'shanghai',
    name: 'Шанхай',
    country: 'Китай',
    summary: 'Финансовая столица — Бунд, небоскрёбы Пудуна, сад Юй-Юань',
    description:
      'Шанхай — это набережная Бунд с видом на футуристический Пудун, Шанхайская башня (632 м), исторический Французский квартал, сад Юй-Юань XVI века, концепт-сторы на улице Хуайхайлу и устрицы у Лужицзуй.',
    heroImage:
      'https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'harbin',
    name: 'Харбин',
    country: 'Китай',
    summary: 'Русский Китай — фестиваль льда и снега, Софийский собор',
    description:
      'Харбин — северная столица Китая, основанная российскими инженерами при строительстве КВЖД. Зимой здесь открывается крупнейший в мире фестиваль ледовых скульптур, летом — прогулки по Центральной улице с европейской архитектурой.',
    heroImage:
      'https://images.unsplash.com/photo-1554188248-986adbb73be4?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'sanya',
    name: 'Санья',
    country: 'Китай',
    summary: 'Гавайи Китая — пляжи Ялунвань и Дадунхай круглый год',
    description:
      'Санья — тропический курорт на острове Хайнань. Бухта Ялунвань с белым песком и водой 28°C круглый год, пятизвёздочные курорты Atlantis и Mandarin Oriental, парк культуры Наньшань с самой высокой статуей Гуаньинь и серфинг в Дадунхай.',
    heroImage:
      'https://images.unsplash.com/photo-1537956965359-7573183d1f57?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'moscow',
    name: 'Москва',
    country: 'Россия',
    summary: 'Красная площадь, Кремль, Третьяковка и метро как музей',
    description:
      'Москва принимает гостей из Китая по электронной визе. Маршрут: Красная площадь и Кремль, ВДНХ, Третьяковская галерея, парк «Зарядье», экскурсия по легендарному метро, обзорная с Воробьёвых гор и ужин с видом на Москву-Сити.',
    heroImage:
      'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'saint-petersburg',
    name: 'Санкт-Петербург',
    country: 'Россия',
    summary: 'Эрмитаж, белые ночи, Петергоф и каналы Северной Венеции',
    description:
      'Санкт-Петербург — главный туристический хит для китайских гостей. Эрмитаж, Дворцовая площадь, Петропавловская крепость, фонтаны Петергофа, Екатерининский дворец в Пушкине, прогулка по Неве и каналам, развод мостов в белые ночи.',
    heroImage:
      'https://images.unsplash.com/photo-1556610961-2fecc5927173?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'baikal',
    name: 'Байкал',
    country: 'Россия',
    summary: 'Самое глубокое озеро мира — Ольхон, Листвянка, ледовый трекинг',
    description:
      'Байкал зимой — это лёд цвета аквамарина, который видно на 30 метров вглубь. Летом — поход по Большой Байкальской тропе, остров Ольхон с шаманскими местами, нерпы, омуль на углях и баня на берегу.',
    heroImage:
      'https://images.unsplash.com/photo-1563089145-599997674d42?w=1600&q=80&auto=format&fit=crop',
  },
  {
    slug: 'vladivostok',
    name: 'Владивосток',
    country: 'Россия',
    summary: 'Тихоокеанские ворота — мосты, остров Русский, морепродукты',
    description:
      'Владивосток — ближайший крупный российский город к Китаю. Золотой и Русский мосты, видовая площадка с сопки Орлиное гнездо, Приморский океанариум на острове Русский, Спортивная гавань и крабы за треть московской цены.',
    heroImage:
      'https://images.unsplash.com/photo-1579537441316-b2c1ea98a4f9?w=1600&q=80&auto=format&fit=crop',
  },
];

const tours: SeedTour[] = [
  {
    slug: 'beijing-shanghai-classic-9',
    title: 'Классический Китай: Пекин и Шанхай',
    subtitle: 'Великая стена, Запретный город и небоскрёбы Пудуна',
    summary:
      'Идеальный маршрут для первого знакомства: 9 дней, два главных города, скоростной поезд и опытные русскоговорящие гиды.',
    description:
      'Программа сочетает имперскую древность Пекина и космический Шанхай. Между городами — поезд Fuxing на 350 км/ч за 4,5 часа. Размещение в отелях 4★ в центре, ежедневные экскурсии, перелёт включён.',
    direction: 'RU_TO_CN',
    durationDays: 9,
    priceRub: 189000,
    heroImage:
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1600&q=80&auto=format&fit=crop',
    featured: true,
    highlights: [
      'Великая китайская стена в Мутяньюй (без толп)',
      'Запретный город и площадь Тяньаньмэнь',
      'Скоростной поезд Пекин — Шанхай',
      'Шанхайская башня и набережная Бунд',
      'Сад Юй-Юань и старый Шанхай',
    ],
    itinerary: [
      { day: 1, title: 'Прилёт в Пекин', body: 'Встреча в аэропорту, трансфер в отель 4★ в Ванфуцзин, ужин с уткой по-пекински.' },
      { day: 2, title: 'Запретный город и Тяньаньмэнь', body: 'Экскурсия по сердцу Пекина, парк Цзиншань для вида сверху.' },
      { day: 3, title: 'Великая стена', body: 'Целый день на участке Мутяньюй — самый живописный и наименее людный.' },
      { day: 4, title: 'Храм Неба и хутуны', body: 'Утро в храме Неба, рикша по хутунам, ужин у местной семьи.' },
      { day: 5, title: 'Поезд в Шанхай', body: 'Скоростной поезд Fuxing 4,5 ч, заселение в отель на Бунде.' },
      { day: 6, title: 'Шанхайская башня и Пудун', body: 'Smot 360°, аквариум Oceanarium, ужин на 87 этаже.' },
      { day: 7, title: 'Сад Юй-Юань и старый Шанхай', body: 'Прогулка по Французскому кварталу, шопинг на Нанкинской.' },
      { day: 8, title: 'Чжуцзяцзяо', body: 'Поездка в водную деревню в часе езды от Шанхая, лодочная прогулка.' },
      { day: 9, title: 'Вылет домой', body: 'Трансфер в Pudong International, перелёт в Москву.' },
    ],
    includes: [
      'Перелёт Москва — Пекин — Шанхай — Москва (эконом)',
      'Размещение в отелях 4★ (двухместно)',
      'Завтраки + 5 обедов + 3 ужина',
      'Все трансферы и входные билеты',
      'Русскоговорящий гид на весь тур',
    ],
    excludes: ['Виза в Китай (2 500 ₽, оформляем под ключ)', 'Личные расходы и чаевые'],
    destinationSlugs: ['beijing', 'shanghai'],
    images: [
      { url: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1600&q=80&auto=format&fit=crop', alt: 'Великая китайская стена' },
      { url: 'https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=1600&q=80&auto=format&fit=crop', alt: 'Шанхай ночью' },
      { url: 'https://images.unsplash.com/photo-1513415564515-763d91423bdd?w=1600&q=80&auto=format&fit=crop', alt: 'Запретный город' },
    ],
  },
  {
    slug: 'sanya-beach-7',
    title: 'Санья: тропический Хайнань',
    subtitle: 'Пляжи Ялунвань и Дадунхай — китайские Гавайи',
    summary:
      'Прямой перелёт, безвизовый въезд для россиян на 30 дней. Пляжный отдых 5★ + однодневная экскурсия на тропический остров.',
    description:
      'Хайнань — единственный безвизовый регион Китая для России. Курорт Санья ничем не уступает Бали или Пхукету: бирюзовая вода, белый песок, отели Atlantis / Sheraton / Mandarin Oriental. Вылеты круглый год.',
    direction: 'RU_TO_CN',
    durationDays: 7,
    priceRub: 145000,
    heroImage:
      'https://images.unsplash.com/photo-1537956965359-7573183d1f57?w=1600&q=80&auto=format&fit=crop',
    featured: true,
    highlights: [
      'Без визы — только загранпаспорт',
      'Бухта Ялунвань — лучший пляж Китая',
      'Парк Наньшань и статуя Гуаньинь 108 м',
      'Шоу-программа в Atlantis Sanya',
      'Тропический остров Учжичжоу',
    ],
    itinerary: [
      { day: 1, title: 'Прилёт', body: 'Прямой перелёт Москва — Санья (10 ч), трансфер в отель.' },
      { day: 2, title: 'Пляж Ялунвань', body: 'Свободный день на лучшем пляже острова.' },
      { day: 3, title: 'Парк Наньшань', body: 'Буддийский парк, статуя Гуаньинь, ужин с морепродуктами.' },
      { day: 4, title: 'Учжичжоу', body: 'Однодневная экскурсия на тропический остров: снорклинг, парасейлинг.' },
      { day: 5, title: 'Свободный день', body: 'Спа, шопинг в Sanya Bay Mall или дополнительные экскурсии.' },
      { day: 6, title: 'Дадунхай', body: 'Серфинг, ночной рынок морепродуктов, прощальный ужин.' },
      { day: 7, title: 'Вылет', body: 'Трансфер в аэропорт, перелёт в Москву.' },
    ],
    includes: [
      'Перелёт Москва — Санья — Москва',
      'Отель 5★ на первой линии Ялунвань',
      'Завтраки и ужины',
      'Трансферы и страховка',
      'Русскоговорящий координатор',
    ],
    excludes: ['Личные расходы', 'Дополнительные экскурсии'],
    destinationSlugs: ['sanya'],
    images: [
      { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80&auto=format&fit=crop', alt: 'Тропический пляж' },
      { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1600&q=80&auto=format&fit=crop', alt: 'Бирюзовая вода' },
    ],
  },
  {
    slug: 'harbin-ice-festival-5',
    title: 'Харбин: фестиваль льда и снега',
    subtitle: 'Крупнейшие ледовые скульптуры мира — только зимой',
    summary:
      'Короткий, но насыщенный тур на главный зимний фестиваль Китая. Ледовый город размером с район мегаполиса.',
    description:
      'Каждую зиму с декабря по февраль Харбин превращается в гигантскую ледяную сказку. Тур включает посещение Ледового города (Ice and Snow World), Мира льда и снега, Софийского собора, прогулку по Центральной улице и катание на санях по Сунгари.',
    direction: 'RU_TO_CN',
    durationDays: 5,
    priceRub: 89000,
    heroImage:
      'https://images.unsplash.com/photo-1554188248-986adbb73be4?w=1600&q=80&auto=format&fit=crop',
    featured: false,
    highlights: [
      'Ice and Snow World ночью',
      'Софийский собор и российское наследие',
      'Сибирский тигровый парк',
      'Каток на реке Сунгари',
      'Сунгариевская кухня — пельмени и тушёная рыба',
    ],
    itinerary: [
      { day: 1, title: 'Прилёт', body: 'Перелёт через Пекин, заселение в отель в центре.' },
      { day: 2, title: 'Ice and Snow World', body: 'Вечерний визит на главный фестиваль.' },
      { day: 3, title: 'Город и собор', body: 'Центральная улица, Софийский собор, музей КВЖД.' },
      { day: 4, title: 'Тигровый парк', body: 'Сибирский тигровый парк + Sun Island.' },
      { day: 5, title: 'Возвращение', body: 'Трансфер в аэропорт, перелёт через Пекин.' },
    ],
    includes: [
      'Перелёт с пересадкой в Пекине',
      'Отель 4★',
      'Билеты на все фестивали',
      'Тёплая экипировка в подарок',
      'Гид',
    ],
    excludes: ['Виза', 'Питание помимо завтраков'],
    destinationSlugs: ['harbin'],
    images: [
      { url: 'https://images.unsplash.com/photo-1551582045-6ec9c11d8697?w=1600&q=80&auto=format&fit=crop', alt: 'Ледовые скульптуры' },
    ],
  },
  {
    slug: 'beijing-foundation-5',
    title: 'Пекин экспресс',
    subtitle: 'Главное за 5 дней — для занятых',
    summary:
      'Сжатый тур по столице: Стена, Запретный город, Храм Неба и Олимпийский парк. Прилёт в пятницу, обратно во вторник.',
    description:
      'Программа выходного дня — приземляетесь в Пекине в пятницу утром, в течение пяти дней успеваете увидеть всё ключевое и вылетаете во вторник. Подходит для первой поездки в Китай.',
    direction: 'RU_TO_CN',
    durationDays: 5,
    priceRub: 119000,
    heroImage:
      'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1600&q=80&auto=format&fit=crop',
    featured: false,
    highlights: [
      'Великая стена',
      'Запретный город',
      'Храм Неба',
      'Птичье гнездо (Олимпийский парк)',
      'Утка по-пекински',
    ],
    itinerary: [
      { day: 1, title: 'Прилёт', body: 'Перелёт Москва — Пекин, заселение, обзорная по вечернему городу.' },
      { day: 2, title: 'Запретный город + Тяньаньмэнь', body: 'Имперский Пекин + парк Цзиншань.' },
      { day: 3, title: 'Великая стена', body: 'Полный день на участке Мутяньюй.' },
      { day: 4, title: 'Храм Неба и Олимпийский парк', body: 'Парк храма Неба утром, Птичье гнездо вечером.' },
      { day: 5, title: 'Вылет', body: 'Свободное утро, шопинг на Ванфуцзин, трансфер в аэропорт.' },
    ],
    includes: ['Перелёт', 'Отель 4★', 'Завтраки', 'Все экскурсии и трансферы', 'Гид'],
    excludes: ['Виза', 'Обеды и ужины'],
    destinationSlugs: ['beijing'],
    images: [],
  },
  {
    slug: 'shanghai-business-4',
    title: 'Шанхай для бизнеса',
    subtitle: 'Короткий business trip с экскурсионной программой по вечерам',
    summary:
      'Вылет в среду вечером, возвращение в воскресенье. Удобно совместить с командировкой или Canton Fair.',
    description:
      'Идеален для предпринимателей, у которых встречи в Шанхае или Гуанчжоу. Дневное время — ваше, вечером — гид с программой: Бунд, Пудун, ужин на 87 этаже Park Hyatt, концерт в Sky Bar Roosevelt.',
    direction: 'RU_TO_CN',
    durationDays: 4,
    priceRub: 99000,
    heroImage:
      'https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=1600&q=80&auto=format&fit=crop',
    featured: false,
    highlights: [
      'Свободные дни для встреч',
      'Вечерние экскурсии с гидом',
      'Отель 4★ в Lujiazui',
      'Содействие с переводом и трансферами',
      'Помощь с визой и приглашениями',
    ],
    itinerary: [
      { day: 1, title: 'Прилёт + Бунд', body: 'Заселение, вечерняя прогулка по набережной.' },
      { day: 2, title: 'Свободный день', body: 'Ваши встречи. Вечером — Шанхайская башня и Пудун.' },
      { day: 3, title: 'Свободный день', body: 'Ваши встречи. Вечером — старый Шанхай и сад Юй-Юань.' },
      { day: 4, title: 'Возвращение', body: 'Свободное утро, трансфер в аэропорт, вылет.' },
    ],
    includes: ['Перелёт', 'Отель 4★ в деловом центре', 'Завтраки', 'Вечерняя программа с гидом', 'Помощь с визой'],
    excludes: ['Дневные экскурсии', 'Питание помимо завтраков'],
    destinationSlugs: ['shanghai'],
    images: [],
  },
  {
    slug: 'great-wall-private-3',
    title: 'Великая стена: приватный тур',
    subtitle: '3 дня, водитель и гид только для вашей группы',
    summary:
      'Идеально для семей и небольших компаний. Маршрут по трём участкам Стены: Мутяньюй, Цзиньшаньлин и Цзянькоу.',
    description:
      'Эксклюзивный маршрут по самым живописным участкам Великой стены вдалеке от туристов. Размещение в бутик-отелях рядом со Стеной — рассветы и закаты прямо из номера.',
    direction: 'RU_TO_CN',
    durationDays: 3,
    priceRub: 79000,
    heroImage:
      'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1600&q=80&auto=format&fit=crop',
    featured: false,
    highlights: [
      'Три разных участка Великой стены',
      'Бутик-отель прямо у Стены',
      'Рассвет и закат на Стене',
      'Личный гид и водитель',
      'Без других туристов',
    ],
    itinerary: [
      { day: 1, title: 'Мутяньюй', body: 'Самый живописный реконструированный участок.' },
      { day: 2, title: 'Цзиньшаньлин — Цзянькоу', body: 'Дикие, нереставрированные участки в горах.' },
      { day: 3, title: 'Возвращение в Пекин', body: 'Утренняя прогулка, трансфер в отель/аэропорт.' },
    ],
    includes: ['Бутик-отель', 'Завтраки и обеды', 'Личный водитель + гид', 'Все билеты'],
    excludes: ['Перелёт до Пекина', 'Виза'],
    destinationSlugs: ['beijing'],
    images: [],
  },
  {
    slug: 'moscow-spb-cn-7',
    title: 'Москва и Санкт-Петербург',
    subtitle: 'Тур для китайских гостей — Кремль, Эрмитаж, скоростной поезд',
    summary:
      'Главные жемчужины двух столиц России за неделю с китайскоговорящим гидом. Принимаем группы из КНР по электронной визе.',
    description:
      'Программа для китайских туристов: 4 дня в Москве (Красная площадь, Кремль, ВДНХ, Третьяковка) + 3 дня в Санкт-Петербурге (Эрмитаж, Петергоф, Пушкин). Сапсан между городами включён.',
    direction: 'CN_TO_RU',
    durationDays: 7,
    priceRub: 165000,
    heroImage:
      'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=1600&q=80&auto=format&fit=crop',
    featured: true,
    highlights: [
      'Кремль и Красная площадь',
      'Эрмитаж и Дворцовая площадь',
      'Сапсан между столицами',
      'Петергоф и Екатерининский дворец',
      'Китайскоговорящий гид',
    ],
    itinerary: [
      { day: 1, title: 'Прилёт в Москву', body: 'Встреча в Шереметьево, трансфер, ужин с видом на Кремль.' },
      { day: 2, title: 'Кремль', body: 'Кремль, Оружейная палата, Красная площадь, ГУМ.' },
      { day: 3, title: 'Москва', body: 'ВДНХ, Третьяковка, парк «Зарядье».' },
      { day: 4, title: 'Сапсан в Санкт-Петербург', body: 'Скоростной поезд 4 ч, заселение, прогулка по Невскому.' },
      { day: 5, title: 'Эрмитаж', body: 'Полный день в Эрмитаже + Дворцовая площадь.' },
      { day: 6, title: 'Петергоф и Пушкин', body: 'Фонтаны Петергофа + Екатерининский дворец.' },
      { day: 7, title: 'Вылет', body: 'Трансфер в Пулково, вылет.' },
    ],
    includes: ['Отели 4★', 'Поезд Сапсан', 'Все экскурсии', 'Китайскоговорящий гид', 'Завтраки + 4 ужина'],
    excludes: ['Перелёт в РФ', 'Виза (помогаем)'],
    destinationSlugs: ['moscow', 'saint-petersburg'],
    images: [
      { url: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=1600&q=80&auto=format&fit=crop', alt: 'Москва' },
      { url: 'https://images.unsplash.com/photo-1556610961-2fecc5927173?w=1600&q=80&auto=format&fit=crop', alt: 'Санкт-Петербург' },
    ],
  },
  {
    slug: 'baikal-winter-6',
    title: 'Зимний Байкал',
    subtitle: 'Прозрачный лёд и хивус по самому глубокому озеру мира',
    summary:
      'Февраль — пик красоты: лёд цвета аквамарина, ледяные пещеры, сияющие торосы. Поездка на хивусе на Ольхон.',
    description:
      'Зима на Байкале — это лёд, видимость в котором 30 метров вглубь. Маршрут включает Листвянку, Ольхон с шаманскими местами, ледовые пещеры, мыс Хобой и катание на хивусе. Группы до 8 человек.',
    direction: 'CN_TO_RU',
    durationDays: 6,
    priceRub: 135000,
    heroImage:
      'https://images.unsplash.com/photo-1563089145-599997674d42?w=1600&q=80&auto=format&fit=crop',
    featured: false,
    highlights: [
      'Ольхон и шаманские места',
      'Прозрачный байкальский лёд',
      'Хивус (судно на воздушной подушке)',
      'Ледовые пещеры',
      'Бурятская кухня и баня',
    ],
    itinerary: [
      { day: 1, title: 'Прилёт в Иркутск', body: 'Встреча, трансфер в Листвянку.' },
      { day: 2, title: 'Листвянка', body: 'Музей Байкала, нерпинарий, шаманский камень.' },
      { day: 3, title: 'Переезд на Ольхон', body: 'Хивус через Малое море, заселение в гостевом доме.' },
      { day: 4, title: 'Северная часть Ольхона', body: 'Мыс Хобой, ледовые гроты, обед на льду.' },
      { day: 5, title: 'Южный Ольхон', body: 'Скала Шаманка, бурятская баня.' },
      { day: 6, title: 'Возвращение', body: 'Возвращение в Иркутск, вылет.' },
    ],
    includes: ['Все трансферы', 'Гостевой дом на Ольхоне', 'Питание', 'Хивус, экскурсии', 'Тёплая экипировка'],
    excludes: ['Перелёт в Иркутск', 'Алкоголь'],
    destinationSlugs: ['baikal'],
    images: [],
  },
  {
    slug: 'vladivostok-3',
    title: 'Владивосток weekend',
    subtitle: 'Тихоокеанские ворота России — для гостей из Харбина',
    summary:
      'Идеален для туристов из Северо-Восточного Китая: всего 1 час на самолёте из Харбина. Мосты, океанариум, морепродукты.',
    description:
      'Самый удобный тур для жителей провинций Хэйлунцзян и Цзилинь — близкий перелёт и совершенно другая страна. Включает все главные точки: Золотой и Русский мосты, видовая Орлиное гнездо, остров Русский с Приморским океанариумом.',
    direction: 'CN_TO_RU',
    durationDays: 3,
    priceRub: 49000,
    heroImage:
      'https://images.unsplash.com/photo-1579537441316-b2c1ea98a4f9?w=1600&q=80&auto=format&fit=crop',
    featured: false,
    highlights: [
      'Перелёт 1 ч из Харбина',
      'Золотой и Русский мосты',
      'Видовая Орлиное гнездо',
      'Приморский океанариум',
      'Крабы и гребешки',
    ],
    itinerary: [
      { day: 1, title: 'Прилёт', body: 'Встреча, заселение, обзорная по вечернему городу.' },
      { day: 2, title: 'Остров Русский', body: 'Океанариум, кампус ДВФУ, Дальневосточный заповедник.' },
      { day: 3, title: 'Город и вылет', body: 'Орлиное гнездо, центр, ужин с морепродуктами, вылет.' },
    ],
    includes: ['Отель 4★', 'Завтраки', 'Все трансферы', 'Гид со знанием китайского', 'Билеты в океанариум'],
    excludes: ['Перелёт', 'Виза'],
    destinationSlugs: ['vladivostok'],
    images: [],
  },
  {
    slug: 'silk-road-12',
    title: 'Великий Шёлковый путь',
    subtitle: 'Из Москвы в Пекин по следам караванов',
    summary:
      'Большое путешествие на 12 дней: Москва → Казань → Иркутск → Улан-Батор → Пекин. Поездом и самолётом.',
    description:
      'Эпическое путешествие по маршруту, которым тысячу лет шли караваны. Москва, Казань с её казанским кремлём и татарской кухней, Байкал с прозрачным льдом, монгольская степь, и финал — Пекин.',
    direction: 'RU_TO_CN',
    durationDays: 12,
    priceRub: 285000,
    heroImage:
      'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1600&q=80&auto=format&fit=crop',
    featured: true,
    highlights: [
      'Москва, Казань, Иркутск, Улан-Батор, Пекин',
      'Транссиб и Транс-Монголия',
      'Байкал и монгольская степь',
      'Финиш на Великой стене',
      'Гид на каждом этапе',
    ],
    itinerary: [
      { day: 1, title: 'Москва', body: 'Прилёт, обзорная, вечерний поезд в Казань.' },
      { day: 2, title: 'Казань', body: 'Казанский кремль, татарская деревня, ужин.' },
      { day: 3, title: 'Перелёт в Иркутск', body: 'Прилёт, переезд в Листвянку.' },
      { day: 4, title: 'Байкал', body: 'Полный день на озере.' },
      { day: 5, title: 'Поезд в Улан-Батор', body: '34 часа в купе через границу.' },
      { day: 6, title: 'Улан-Батор', body: 'Обзорная, монгольский балет.' },
      { day: 7, title: 'Гоби', body: 'Перелёт в пустыню Гоби, юрта-кэмп.' },
      { day: 8, title: 'Гоби', body: 'Песчаные дюны, поющий песок, верблюды.' },
      { day: 9, title: 'Поезд в Пекин', body: 'Возвращение в Улан-Батор, поезд в Пекин (27 ч).' },
      { day: 10, title: 'Пекин', body: 'Запретный город, Тяньаньмэнь.' },
      { day: 11, title: 'Великая стена', body: 'Финал на Стене.' },
      { day: 12, title: 'Вылет', body: 'Перелёт в Москву.' },
    ],
    includes: ['Все перелёты и поезда', 'Отели 3★–4★', 'Завтраки + 6 ужинов', 'Все экскурсии', 'Гиды на всех этапах'],
    excludes: ['Визы (Монголия + Китай)', 'Личные расходы'],
    destinationSlugs: ['moscow', 'baikal', 'beijing'],
    images: [],
  },
];

async function main() {
  console.log('🌱 Очистка таблиц...');
  await prisma.booking.deleteMany();
  await prisma.tourImage.deleteMany();
  await prisma.tour.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.user.deleteMany();

  console.log('🏯 Создание направлений...');
  const destBySlug = new Map<string, { id: string }>();
  for (const d of destinations) {
    const created = await prisma.destination.create({
      data: {
        slug: d.slug,
        name: d.name,
        country: d.country,
        summary: d.summary,
        description: d.description,
        heroImage: d.heroImage,
      },
      select: { id: true },
    });
    destBySlug.set(d.slug, created);
  }
  console.log(`   создано ${destBySlug.size}`);

  console.log('🧳 Создание туров...');
  for (const t of tours) {
    await prisma.tour.create({
      data: {
        slug: t.slug,
        title: t.title,
        subtitle: t.subtitle,
        summary: t.summary,
        description: t.description,
        direction: t.direction,
        durationDays: t.durationDays,
        priceRub: t.priceRub,
        heroImage: t.heroImage,
        featured: t.featured,
        highlights: t.highlights,
        itinerary: t.itinerary as unknown as Prisma.InputJsonValue,
        includes: t.includes,
        excludes: t.excludes,
        destinations: {
          connect: t.destinationSlugs.map((s) => ({ id: destBySlug.get(s)!.id })),
        },
        images: {
          create: t.images.map((img, i) => ({ url: img.url, alt: img.alt, order: i })),
        },
      },
    });
  }
  console.log(`   создано ${tours.length}`);

  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@rf-cn-tourism.local';
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'admin12345';
  const adminName = process.env.ADMIN_NAME ?? 'Администратор';

  console.log('👑 Создание администратора...');
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await prisma.user.create({
    data: {
      name: adminName,
      email: adminEmail.toLowerCase(),
      password: passwordHash,
      role: 'ADMIN',
    },
  });
  console.log(`   email: ${adminEmail}`);
  console.log(`   пароль: ${adminPassword}`);

  console.log('✅ Готово.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
