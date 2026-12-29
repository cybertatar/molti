export type ProfessionId = 'ux' | 'qa' | 'pm' | 'analytics';

export type CatalogProfessionId = 'ux' | 'qa' | 'pm' | 'analytics' | 'frontend' | 'backend' | 'mobile' | 'ai';

export type TrackId =
  | 'design-process'
  | 'heuristics'
  | 'ux-laws'
  | 'hig'
  | 'material'
  | 'wcag'
  | 'design-systems'
  | 'ux-writing'
  | 'usability-testing'
  | 'visual-design'
  | 'dark-patterns'
  | 'ui-patterns'
  | 'ai-ux'
  | 'info-architecture'
  | 'wireframing-flows'
  | 'motion-ux'
  | 'ux-research'
  | 'product-metrics'
  | 'portfolio-critique'
  | 'handoff-responsive'
  | 'figma-components'
  | 'figma-props'
  | 'figma-auto-layout'
  | 'figma-variables'
  | 'figma-prototyping'
  | 'qa-fundamentals'
  | 'qa-agile-process'
  | 'qa-test-design'
  | 'qa-docs-bugs'
  | 'qa-web-http'
  | 'qa-devtools'
  | 'qa-api-testing'
  | 'qa-sql-db'
  | 'qa-mobile'
  | 'qa-security'
  | 'qa-perf-a11y'
  | 'qa-automation'
  | 'pm-fundamentals'
  | 'pm-discovery'
  | 'pm-prioritization'
  | 'pm-market'
  | 'pm-metrics'
  | 'pm-experiments'
  | 'pm-unit-econ'
  | 'pm-growth'
  | 'pm-delivery'
  | 'pm-docs'
  | 'pm-stakeholders'
  | 'pm-ai-products'
  | 'da-fundamentals'
  | 'da-data-modeling'
  | 'da-spreadsheets'
  | 'da-sql-core'
  | 'da-sql-joins'
  | 'da-sql-advanced'
  | 'da-product-metrics'
  | 'da-cohorts-econ'
  | 'da-viz'
  | 'da-bi-dashboards'
  | 'da-stats-core'
  | 'da-ab-design'
  | 'da-ab-analysis'
  | 'da-python-pandas'
  | 'da-dwh-tracking'
  | 'da-business-cases';

export type SectionId =
  | 'ux'
  | 'guidelines'
  | 'figma'
  | 'qa-base'
  | 'qa-design'
  | 'qa-practice'
  | 'pm-discovery'
  | 'pm-analytics'
  | 'pm-delivery'
  | 'da-base'
  | 'da-sql'
  | 'da-metrics-bi'
  | 'da-stats-ab'
  | 'da-code-infra';

export interface Link {
  title: string;
  url: string;
}

interface BaseQuestion {
  /** Стабильный id: по нему хранится прогресс, менять нельзя. */
  id: string;
  track: TrackId;
  /** Тема внутри трека, например «Видимость состояния системы». */
  topic: string;
  text: string;
  /** Суть разбора в одну строку — её видят сразу после ответа. */
  summary: string;
  /** Полный разбор: показывается сразу после ответа, и верного, и неверного. */
  explanation: string;
  /** Иллюстрация «как правильно» из web/src/illustrations. */
  fix?: string;
  /** Куда идти изучать тему. Первая ссылка — основная. */
  links: Link[];
  /** Кто предложил вопрос через «Предложить вопрос»: ник или имя, видно под разбором */
  author?: string;
}

/** Классический вопрос: текстовые варианты, опционально картинка-сценарий. */
export interface ChoiceQuestion extends BaseQuestion {
  kind?: 'choice';
  image?: string;
  options: string[];
  /** Индекс правильного варианта в options. */
  correct: number;
}

/** Варианты-картинки. Два варианта показываются как A/B, больше — сеткой. */
export interface ImageChoiceQuestion extends BaseQuestion {
  kind: 'image-choice';
  /** Картинка к самому вопросу, если нужна. */
  image?: string;
  options: string[];
  correct: number;
}

/** «Тапни на проблему»: правильный ответ — попасть в зону `zone` иллюстрации `image`. */
export interface HotspotQuestion extends BaseQuestion {
  kind: 'hotspot';
  image: string;
  zone: string;
}

/** «Расставь по порядку»: items перечислены в правильном порядке, на экране — перемешанными. */
export interface OrderQuestion extends BaseQuestion {
  kind: 'order';
  image?: string;
  items: string[];
}

/** «Выбери все верные»: засчитывается, только если отмечены все верные и ни одного лишнего. */
export interface MultiQuestion extends BaseQuestion {
  kind: 'multi';
  image?: string;
  /** Тексты вариантов, а с images: true — ключи иллюстраций, они показываются сеткой. */
  options: string[];
  /** Индексы верных вариантов в options. */
  correct: number[];
  images?: boolean;
}

/** «Найди все проблемы»: на иллюстрации `image` нужно отметить каждую из зон `zones`. */
export interface SpotQuestion extends BaseQuestion {
  kind: 'spot';
  image: string;
  zones: string[];
}

/** «Слайдер»: нужно выставить значение на шкале в пределах target ± tolerance. */
export interface SliderQuestion extends BaseQuestion {
  kind: 'slider';
  image?: string;
  min: number;
  max: number;
  step: number;
  /** Единица измерения, например ' pt', ':1', ' мс' */
  unit: string;
  target: number;
  tolerance: number;
}

/** «Сопоставь пары»: pairs перечислены в правильном соответствии [левый, правый]. */
export interface MatchQuestion extends BaseQuestion {
  kind: 'match';
  image?: string;
  pairs: [string, string][];
}

export type Question =
  | ChoiceQuestion
  | ImageChoiceQuestion
  | HotspotQuestion
  | OrderQuestion
  | MultiQuestion
  | SpotQuestion
  | SliderQuestion
  | MatchQuestion;

export interface Track {
  id: TrackId;
  profession?: ProfessionId;
  title: string;
  description: string;
  /** Иллюстрация обложки из web/src/illustrations. */
  art: string;
  /** Для сообщений бота, где картинок нет. */
  emoji: string;
}

/** Раздел на экране «Темы»: группа треков одной области. */
export interface Section {
  id: SectionId;
  profession?: ProfessionId;
  title: string;
  tracks: TrackId[];
}

/**
 * Блок текста урока. В строках можно выделять **жирным**.
 * compare — две иллюстрации рядом: «Так себе» и «Лучше».
 */
export type LessonBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  /** Пример из жизни вне интерфейсов: на нём новичку проще понять идею */
  | { type: 'life'; text: string }
  /** Термин и его объяснение простыми словами */
  | { type: 'term'; term: string; text: string }
  /** Мини-задача «На подумать» с раскрывающимся ответом */
  | { type: 'think'; question: string; answer: string }
  | { type: 'image'; image: string; caption: string }
  | { type: 'compare'; bad: string; good: string; caption: string };

/** Урок в «Учебнике»: тема, пересказанная простым языком по первоисточникам, и вопросы на закрепление. */
export interface Lesson {
  /** Стабильный id: по нему хранится отметка «прочитано», менять нельзя. */
  id: string;
  track: TrackId;
  title: string;
  /** Одна строка в списке уроков: о чём урок и зачем его читать. */
  description: string;
  /** Темы вопросов трека (поле topic), которые урок объясняет: по ним из результатов ведём в урок. */
  topics: string[];
  blocks: LessonBlock[];
  /** «Запомни главное»: 2–4 коротких тезиса. */
  takeaways: string[];
  /** Вопросы из трека на закрепление: 3 штуки, задаются в этом порядке. */
  practice: string[];
  /** Статьи, по которым написан урок. Первая — основная. */
  sources: Link[];
}
