/** Последовательный роадмап продуктового UX/UI-дизайнера: 5 этапов от базы до масштабирования. */
import type { Lesson, ProfessionId, TrackId } from '../content/meta';

export interface RoadmapStage {
  /** Номер фрейма на холсте: '01'..'05' */
  code: string;
  id: string;
  title: string;
  subtitle: string;
  tracks: TrackId[];
}

/**
 * Порядок тем по консенсусу roadmap.sh (UX Design), Google UX Design Certificate и NN/g:
 * мышление → исследование и структура → визуал, паттерны и Figma → стандарты и продакшн → проверка и рост продукта.
 */
export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    code: '01',
    id: 'foundations',
    title: 'Мышление и база',
    subtitle: 'Как рождается фича и как люди думают и ошибаются',
    tracks: ['design-process', 'ux-laws', 'heuristics', 'dark-patterns'],
  },
  {
    code: '02',
    id: 'discover',
    title: 'Исследование и структура',
    subtitle: 'Как понять задачу, разложить продукт и нарисовать флоу',
    tracks: ['ux-research', 'info-architecture', 'wireframing-flows'],
  },
  {
    code: '03',
    id: 'craft',
    title: 'Визуал, паттерны и Figma',
    subtitle: 'Собираем живой интерфейс руками: от сетки до прототипа',
    tracks: [
      'visual-design',
      'ux-writing',
      'ui-patterns',
      'figma-auto-layout',
      'figma-components',
      'figma-props',
      'figma-prototyping',
      'motion-ux',
    ],
  },
  {
    code: '04',
    id: 'ship',
    title: 'Стандарты и продакшн',
    subtitle: 'Доступность, гайдлайны iOS/Android и передача в код',
    tracks: ['wcag', 'hig', 'material', 'handoff-responsive'],
  },
  {
    code: '05',
    id: 'scale',
    title: 'Проверка, системы и рост',
    subtitle: 'Тестируем гипотезы, растим дизайн-систему, метрики и карьеру',
    tracks: ['usability-testing', 'figma-variables', 'design-systems', 'product-metrics', 'ai-ux', 'portfolio-critique'],
  },
];

export const QA_ROADMAP_STAGES: RoadmapStage[] = [
  {
    code: '01',
    id: 'qa-foundations',
    title: 'Фундамент и процессы',
    subtitle: 'ISTQB, Agile-квадранты, риски и метрики качества',
    tracks: ['qa-fundamentals', 'qa-agile-process'],
  },
  {
    code: '02',
    id: 'qa-design',
    title: 'Тест-дизайн и баги',
    subtitle: 'Техники проверок и грамотные отчёты о дефектах',
    tracks: ['qa-test-design', 'qa-docs-bugs'],
  },
  {
    code: '03',
    id: 'qa-web',
    title: 'Веб, HTTP и DevTools',
    subtitle: 'HTTP, заголовки, CORS, Cookies, JWT и отладка браузера',
    tracks: ['qa-web-http', 'qa-devtools'],
  },
  {
    code: '04',
    id: 'qa-backend',
    title: 'API, SQL и мобилки',
    subtitle: 'Контракты REST, SQL, JOIN и тестирование iOS/Android',
    tracks: ['qa-api-testing', 'qa-sql-db', 'qa-mobile'],
  },
  {
    code: '05',
    id: 'qa-scale',
    title: 'Безопасность, нагрузка и AQA',
    subtitle: 'OWASP, k6-нагрузка, WCAG и автоматизация Playwright',
    tracks: ['qa-security', 'qa-perf-a11y', 'qa-automation'],
  },
];

export const PM_ROADMAP_STAGES: RoadmapStage[] = [
  {
    code: '01',
    id: 'pm-foundations',
    title: 'База и Discovery',
    subtitle: 'Product Trio, риски, интервью и JTBD',
    tracks: ['pm-fundamentals', 'pm-discovery'],
  },
  {
    code: '02',
    id: 'pm-strategy',
    title: 'Приоритизация и рынок',
    subtitle: 'RICE, Kano, рынок и позиционирование',
    tracks: ['pm-prioritization', 'pm-market'],
  },
  {
    code: '03',
    id: 'pm-analytics',
    title: 'Метрики и эксперименты',
    subtitle: 'North Star, воронки, когорты и A/B-тесты',
    tracks: ['pm-metrics', 'pm-experiments'],
  },
  {
    code: '04',
    id: 'pm-economics',
    title: 'Экономика и рост',
    subtitle: 'CAC/LTV, Payback, петли роста и PLG',
    tracks: ['pm-unit-econ', 'pm-growth'],
  },
  {
    code: '05',
    id: 'pm-execution',
    title: 'Delivery, люди и AI',
    subtitle: 'Спринты, PRD, стейкхолдеры и LLM-продукты',
    tracks: ['pm-delivery', 'pm-docs', 'pm-stakeholders', 'pm-ai-products'],
  },
];

export const DA_ROADMAP_STAGES: RoadmapStage[] = [
  {
    code: '01',
    id: 'da-stage-foundations',
    title: 'Фундамент и данные',
    subtitle: 'Цикл задачи, модели данных и таблицы',
    tracks: ['da-fundamentals', 'da-data-modeling', 'da-spreadsheets'],
  },
  {
    code: '02',
    id: 'da-stage-sql',
    title: 'SQL: от базы до оптимизации',
    subtitle: 'Агрегации, джойны, оконные функции и EXPLAIN',
    tracks: ['da-sql-core', 'da-sql-joins', 'da-sql-advanced'],
  },
  {
    code: '03',
    id: 'da-stage-metrics-bi',
    title: 'Метрики, экономика и BI',
    subtitle: 'Воронки, когорты, визуализация и дашборды',
    tracks: ['da-product-metrics', 'da-cohorts-econ', 'da-viz', 'da-bi-dashboards'],
  },
  {
    code: '04',
    id: 'da-stage-stats-ab',
    title: 'Статистика и A/B-тесты',
    subtitle: 'Распределения, дизайн тестов и критерии',
    tracks: ['da-stats-core', 'da-ab-design', 'da-ab-analysis'],
  },
  {
    code: '05',
    id: 'da-stage-scale',
    title: 'Python, DWH и бизнес-кейсы',
    subtitle: 'Pandas, витрины данных, RCA и выводы',
    tracks: ['da-python-pandas', 'da-dwh-tracking', 'da-business-cases'],
  },
];

export function roadmapStagesForProfession(p: ProfessionId = 'ux'): RoadmapStage[] {
  if (p === 'qa') return QA_ROADMAP_STAGES;
  if (p === 'pm') return PM_ROADMAP_STAGES;
  if (p === 'analytics') return DA_ROADMAP_STAGES;
  return ROADMAP_STAGES;
}

export interface RoadmapNextStep {
  stage: RoadmapStage;
  track: TrackId;
  lesson: Lesson;
}

/** Первый непрочитанный урок по порядку роадмапа (или null, если прочитано всё) */
export function nextRoadmapLesson(lessons: Lesson[], read: Set<string>, profession: ProfessionId = 'ux'): RoadmapNextStep | null {
  const stages = roadmapStagesForProfession(profession);
  for (const stage of stages) {
    for (const track of stage.tracks) {
      const lesson = lessons.find((l) => l.track === track && !read.has(l.id));
      if (lesson) return { stage, track, lesson };
    }
  }
  return null;
}
