/** Лёгкие метаданные треков и разделов без текстов вопросов и уроков — для быстрого старта Mini App. */
import type { CatalogProfessionId, ChoiceQuestion, ImageChoiceQuestion, ProfessionId, Question, Section, Track, TrackId } from './types';

export type {
  CatalogProfessionId,
  ChoiceQuestion,
  HotspotQuestion,
  ImageChoiceQuestion,
  Lesson,
  LessonBlock,
  Link,
  MatchQuestion,
  MultiQuestion,
  OrderQuestion,
  ProfessionId,
  Question,
  Section,
  SectionId,
  SliderQuestion,
  SpotQuestion,
  Track,
  TrackId,
} from './types';

export interface ProfessionCatalogItem {
  id: CatalogProfessionId;
  available: boolean;
  emoji: string;
  titleRu: string;
  titleEn: string;
  subtitleRu: string;
  subtitleEn: string;
}

/** Каталог из 8 профессий (сетка 2×4) для онбординга и переключателя в профиле. */
export const PROFESSIONS_CATALOG: ProfessionCatalogItem[] = [
  {
    id: 'ux',
    available: true,
    emoji: '🎨',
    titleRu: 'UX/UI-дизайнер',
    titleEn: 'UX/UI Designer',
    subtitleRu: '25 тем · 174 урока',
    subtitleEn: '25 topics · 174 lessons',
  },
  {
    id: 'qa',
    available: true,
    emoji: '🧪',
    titleRu: 'QA-инженер',
    titleEn: 'QA Engineer',
    subtitleRu: '12 тем · 52 урока',
    subtitleEn: '12 topics · 52 lessons',
  },
  {
    id: 'pm',
    available: false,
    emoji: '🧭',
    titleRu: 'Продакт-менеджер',
    titleEn: 'Product Manager',
    subtitleRu: 'Метрики и Discovery',
    subtitleEn: 'Metrics & Discovery',
  },
  {
    id: 'analytics',
    available: false,
    emoji: '📊',
    titleRu: 'Аналитик данных',
    titleEn: 'Data Analyst',
    subtitleRu: 'SQL и A/B-тесты',
    subtitleEn: 'SQL & A/B tests',
  },
  {
    id: 'frontend',
    available: false,
    emoji: '💻',
    titleRu: 'Frontend',
    titleEn: 'Frontend Dev',
    subtitleRu: 'JS, React и браузер',
    subtitleEn: 'JS, React & Web',
  },
  {
    id: 'backend',
    available: false,
    emoji: '⚙️',
    titleRu: 'Backend и дизайн',
    titleEn: 'Backend & Design',
    subtitleRu: 'API, БД и очереди',
    subtitleEn: 'APIs, DB & queues',
  },
  {
    id: 'mobile',
    available: false,
    emoji: '📱',
    titleRu: 'Мобильная разр.',
    titleEn: 'Mobile Dev',
    subtitleRu: 'iOS, Android и база',
    subtitleEn: 'iOS, Android & core',
  },
  {
    id: 'ai',
    available: false,
    emoji: '✨',
    titleRu: 'AI-инженер',
    titleEn: 'AI Engineer',
    subtitleRu: 'RAG, агенты и evals',
    subtitleEn: 'RAG, agents & evals',
  },
];

export const tracks: Track[] = [
  {
    id: 'design-process',
    title: 'Дизайн-процесс и бриф',
    description: 'Double Diamond, Problem Statement, HMW, User Stories и работа с командой.',
    art: 'track-design-process',
    emoji: '📋',
  },
  {
    id: 'heuristics',
    title: 'Эвристики Нильсена',
    description: '10 принципов юзабилити Якоба Нильсена — база любого дизайн-ревью.',
    art: 'track-heuristics',
    emoji: '🧭',
  },
  {
    id: 'ux-laws',
    title: 'Законы UX',
    description: 'Психология и гештальт: Фиттс, Хик, Миллер, Якоб и другие.',
    art: 'track-ux-laws',
    emoji: '🧠',
  },
  {
    id: 'ux-writing',
    title: 'UX-райтинг',
    description: 'Тексты интерфейса: кнопки, ошибки, пустые экраны, тон и ясность.',
    art: 'track-ux-writing',
    emoji: '✍️',
  },
  {
    id: 'usability-testing',
    title: 'Юзабилити-тестирование',
    description: 'Задания, модерация, выборка, метрики SUS и SEQ, приоритеты проблем.',
    art: 'track-usability-testing',
    emoji: '🔬',
  },
  {
    id: 'visual-design',
    title: 'Визуальный дизайн',
    description: 'Типографика, иерархия, сетки и отступы, цвет, тёмная тема и кликабельность.',
    art: 'track-visual-design',
    emoji: '🖌️',
  },
  {
    id: 'dark-patterns',
    title: 'Тёмные паттерны',
    description: 'Скрытые расходы, confirmshaming, фейковая срочность, манипуляции и этичный дизайн.',
    art: 'track-dark-patterns',
    emoji: '🎭',
  },
  {
    id: 'ui-patterns',
    title: 'Паттерны интерфейсов',
    description: 'Формы и валидация, фильтры, таблицы, модалки, шторки, онбординг и состояния экрана.',
    art: 'track-ui-patterns',
    emoji: '🧱',
  },
  {
    id: 'ai-ux',
    title: 'AI-интерфейсы',
    description: 'Стартовые промпты, стриминг, источники, доработка ответов и безопасность агентов.',
    art: 'track-ai-ux',
    emoji: '✨',
  },
  {
    id: 'info-architecture',
    title: 'Инфоархитектура',
    description: 'Глубина меню, хлебные крошки, карточная сортировка, tree testing и ярлыки.',
    art: 'track-info-architecture',
    emoji: '🗺️',
  },
  {
    id: 'wireframing-flows',
    title: 'User Flows и вайрфреймы',
    description: 'Схемы переходов, скетчинг, Low-Fi черновики и 5 состояний экрана.',
    art: 'track-wireframing-flows',
    emoji: '🔀',
  },
  {
    id: 'motion-ux',
    title: 'Моушн и отклик',
    description: 'Тайминги, кривые ускорения, непрерывность, микровзаимодействия и reduced motion.',
    art: 'track-motion-ux',
    emoji: '🎞️',
  },
  {
    id: 'ux-research',
    title: 'Интервью и CJM',
    description: '«Спроси маму», JTBD, карты пути и Service Blueprint, опросы без смещения и синтез.',
    art: 'track-ux-research',
    emoji: '🗣️',
  },
  {
    id: 'product-metrics',
    title: 'Метрики и A/B-тесты',
    description: 'Воронки, активация, Retention и когорты, HEART, North Star, A/B-тесты и UX ROI.',
    art: 'track-product-metrics',
    emoji: '📊',
  },
  {
    id: 'portfolio-critique',
    title: 'Портфолио и критика',
    description: 'Структура UX-кейса, дизайн-ревью, whiteboard-задачи и рост от Junior к Senior.',
    art: 'track-portfolio-critique',
    emoji: '💼',
  },
  {
    id: 'hig',
    title: 'Apple HIG',
    description: 'Гайдлайны Apple для iOS: контролы, навигация, типографика, Liquid Glass.',
    art: 'track-hig',
    emoji: '🍏',
  },
  {
    id: 'material',
    title: 'Material Design 3',
    description: 'Гайдлайны Google для Android: компоненты, цвет, типографика, адаптивность.',
    art: 'track-material',
    emoji: '🤖',
  },
  {
    id: 'wcag',
    title: 'Доступность (WCAG)',
    description: 'WCAG 2.2, уровень AA: контраст, цвет, размеры целей, фокус, формы, анимации.',
    art: 'track-wcag',
    emoji: '♿',
  },
  {
    id: 'handoff-responsive',
    title: 'Адаптив и хэндофф',
    description: 'Брейкпоинты, крайние состояния, Hover/Focus/Loading, rem/dvh и передача в код.',
    art: 'track-handoff-responsive',
    emoji: '📐',
  },
  {
    id: 'figma-components',
    title: 'Компоненты в Figma',
    description: 'Главный компонент и экземпляры, переопределения, вложенность и библиотеки.',
    art: 'track-figma-components',
    emoji: '💠',
  },
  {
    id: 'figma-props',
    title: 'Свойства и варианты',
    description: 'Boolean, text, instance swap и variant: как собрать удобный компонент.',
    art: 'track-figma-props',
    emoji: '🎛️',
  },
  {
    id: 'figma-auto-layout',
    title: 'Автолейаут',
    description: 'Hug, fill и fixed, отступы, перенос, Ignore auto layout и constraints.',
    art: 'track-figma-auto-layout',
    emoji: '📐',
  },
  {
    id: 'figma-variables',
    title: 'Переменные',
    description: 'Типы, коллекции и режимы, алиасы, scoping, стили и переменные в прототипах.',
    art: 'track-figma-variables',
    emoji: '🎨',
  },
  {
    id: 'figma-prototyping',
    title: 'Прототипирование',
    description: 'Триггеры и действия, Smart animate, easing, оверлеи, скролл и потоки.',
    art: 'track-figma-prototyping',
    emoji: '▶️',
  },
  {
    id: 'design-systems',
    title: 'Дизайн-системы',
    description: 'Токены, компоненты, варианты и atomic design: как собрать систему и поддерживать её.',
    art: 'track-design-systems',
    emoji: '🧩',
  },
  {
    id: 'qa-fundamentals',
    profession: 'qa',
    title: 'Основы тестирования',
    description: 'Принципы ISTQB 4.0, уровни и виды, статическое тестирование и модель качества ISO 25010.',
    art: 'track-qa-fundamentals',
    emoji: '🧪',
  },
  {
    id: 'qa-agile-process',
    profession: 'qa',
    title: 'Процессы, SDLC и Agile',
    description: 'Waterfall, V-Model, Kanban и Agile, риск-ориентированный подход, DoR/DoD и метрики.',
    art: 'track-qa-agile-process',
    emoji: '📋',
  },
  {
    id: 'qa-test-design',
    profession: 'qa',
    title: 'Техники тест-дизайна',
    description: 'Классы эквивалентности, границы, таблицы решений, переходы состояний и исследование.',
    art: 'track-qa-test-design',
    emoji: '🎯',
  },
  {
    id: 'qa-docs-bugs',
    profession: 'qa',
    title: 'Баги и документация',
    description: 'Баг-репорты, жизненный цикл, Severity и Priority, основы HTTP и DevTools.',
    art: 'track-qa-docs-bugs',
    emoji: '🐞',
  },
  {
    id: 'qa-web-http',
    profession: 'qa',
    title: 'Web и HTTP',
    description: 'Структура запросов, заголовки, кэширование, CORS, Cookies, сессии и JWT.',
    art: 'track-qa-web-http',
    emoji: '🌐',
  },
  {
    id: 'qa-devtools',
    profession: 'qa',
    title: 'Chrome DevTools',
    description: 'Elements, Network Waterfall и TTFB, Application Storage и троттлинг.',
    art: 'track-qa-devtools',
    emoji: '🛠️',
  },
  {
    id: 'qa-api-testing',
    profession: 'qa',
    title: 'Тестирование API',
    description: 'REST, OpenAPI-контракты, валидация JSON, Rate Limiting, пагинация и идемпотентность.',
    art: 'track-qa-api-testing',
    emoji: '🔌',
  },
  {
    id: 'qa-sql-db',
    profession: 'qa',
    title: 'Базы данных и SQL',
    description: 'SELECT, WHERE и NULL, JOIN, GROUP BY/HAVING, транзакции, ACID и SQL-инъекции.',
    art: 'track-qa-sql-db',
    emoji: '🗄️',
  },
  {
    id: 'qa-mobile',
    profession: 'qa',
    title: 'Мобильное тестирование',
    description: 'iOS и Android: прерывания, разрешения, жесты, офлайн, пуши и релиз в сторы.',
    art: 'track-qa-mobile',
    emoji: '📱',
  },
  {
    id: 'qa-security',
    profession: 'qa',
    title: 'Безопасность (OWASP)',
    description: 'XSS, CSRF, SQLi, IDOR, утечки данных, брутфорс и базовый чек-лист WSTG.',
    art: 'track-qa-security',
    emoji: '🛡️',
  },
  {
    id: 'qa-perf-a11y',
    profession: 'qa',
    title: 'Нагрузка и доступность',
    description: 'Load, Stress, Spike и Soak-тесты, перцентили p95/p99 и проверки WCAG 2.2.',
    art: 'track-qa-perf-a11y',
    emoji: '⚡',
  },
  {
    id: 'qa-automation',
    profession: 'qa',
    title: 'Git, CI/CD и автоматизация',
    description: 'Git и Pull Requests, пирамида тестов, локаторы Playwright, POM, flaky и CI/CD.',
    art: 'track-qa-automation',
    emoji: '🤖',
  },
];

/** Разделы экрана «Темы». Каждый трек — ровно в одном разделе, порядок совпадает с tracks. */
export const sections: Section[] = [
  { id: 'ux', title: 'UX/UI', tracks: ['design-process', 'heuristics', 'ux-laws', 'ux-writing', 'usability-testing', 'visual-design', 'dark-patterns', 'ui-patterns', 'ai-ux', 'info-architecture', 'wireframing-flows', 'motion-ux', 'ux-research', 'product-metrics', 'portfolio-critique'] },
  { id: 'guidelines', title: 'Гайдлайны', tracks: ['hig', 'material', 'wcag', 'handoff-responsive'] },
  { id: 'figma', title: 'Figma', tracks: ['figma-components', 'figma-props', 'figma-auto-layout', 'figma-variables', 'figma-prototyping', 'design-systems'] },
  { id: 'qa-base', profession: 'qa', title: 'Фундамент и процессы', tracks: ['qa-fundamentals', 'qa-agile-process', 'qa-test-design', 'qa-docs-bugs'] },
  { id: 'qa-design', profession: 'qa', title: 'Web, API и SQL', tracks: ['qa-web-http', 'qa-devtools', 'qa-api-testing', 'qa-sql-db'] },
  { id: 'qa-practice', profession: 'qa', title: 'Mobile, Security и AQA', tracks: ['qa-mobile', 'qa-security', 'qa-perf-a11y', 'qa-automation'] },
];

export const trackById = new Map(tracks.map((t) => [t.id, t]));

export const trackProfession = (id: TrackId): ProfessionId => trackById.get(id)?.profession ?? 'ux';

export const lessonProfession = (lessonId: string): ProfessionId => (lessonId.startsWith('qa') ? 'qa' : 'ux');

export const tracksForProfession = (p: ProfessionId): Track[] => tracks.filter((t) => (t.profession ?? 'ux') === p);

export const sectionsForProfession = (p: ProfessionId): Section[] => sections.filter((s) => (s.profession ?? 'ux') === p);

/** Вопрос с одним выбором из вариантов: ответ — индекс варианта. */
const isSingleChoice = (q: Question): q is ChoiceQuestion | ImageChoiceQuestion => q.kind === undefined || q.kind === 'choice' || q.kind === 'image-choice';

/**
 * Ответ кодируется индексом. В остальных механиках («тапни», «по порядку», «выбери все», «найди все»)
 * верность считает приложение: 0 — верно, 1 — нет.
 */
export const optionCount = (q: Question) => (isSingleChoice(q) ? q.options.length : 2);
export const correctOption = (q: Question) => (isSingleChoice(q) ? q.correct : 0);

/** Вопрос, который можно задать в чате с ботом: без картинок и особых механик, только текст. */
export const isTextOnly = (q: Question): q is ChoiceQuestion => (q.kind ?? 'choice') === 'choice' && !(q as ChoiceQuestion).image;
