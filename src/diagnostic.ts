/** Проверка уровня: 6 осей радара + срез по 5 этапам роадмапа для точной рекомендации старта. */
import type { ProfessionId, TrackId } from '../content/meta';
import { roadmapStagesForProfession, ROADMAP_STAGES, type RoadmapStage } from './roadmap';

export type DiagnosticAxisId =
  | 'ux'
  | 'ui'
  | 'research'
  | 'guidelines'
  | 'a11y'
  | 'figma'
  | 'qa-basics'
  | 'qa-bva'
  | 'qa-web'
  | 'qa-api-sql'
  | 'qa-mobile-sec'
  | 'qa-perf-aqa'
  | 'pm-discovery'
  | 'pm-strategy'
  | 'pm-metrics'
  | 'pm-growth'
  | 'pm-delivery'
  | 'pm-leadership'
  | 'da-axis-base'
  | 'da-axis-sql'
  | 'da-axis-metrics'
  | 'da-axis-bi'
  | 'da-axis-ab'
  | 'da-axis-scale';

export interface DiagnosticAxisDef {
  id: DiagnosticAxisId;
  /** Полное название оси */
  label: string;
  /** Короткая подпись для радара */
  shortLabel: string;
  tracks: TrackId[];
  /** Опционально: уточняющий фильтр по topic внутри треков */
  topics?: string[];
}

/** 6 осей радара: все 25 треков распределены ровно по одной оси */
export const DIAGNOSTIC_AXES: DiagnosticAxisDef[] = [
  { id: 'ux', label: 'База UX', shortLabel: 'База UX', tracks: ['design-process', 'heuristics', 'ux-laws', 'info-architecture', 'wireframing-flows', 'dark-patterns'] },
  { id: 'ui', label: 'UI и визуал', shortLabel: 'UI', tracks: ['visual-design', 'ui-patterns', 'motion-ux', 'ux-writing'] },
  { id: 'research', label: 'Исследования', shortLabel: 'Ресёрч', tracks: ['usability-testing', 'ux-research', 'product-metrics', 'ai-ux', 'portfolio-critique'] },
  { id: 'guidelines', label: 'Гайдлайны', shortLabel: 'Гайдлайны', tracks: ['hig', 'material', 'handoff-responsive'] },
  { id: 'a11y', label: 'Доступность', shortLabel: 'WCAG', tracks: ['wcag'] },
  { id: 'figma', label: 'Figma и ДС', shortLabel: 'Figma', tracks: ['figma-components', 'figma-props', 'figma-auto-layout', 'figma-variables', 'figma-prototyping', 'design-systems'] },
];

/** По сколько вопросов берём на каждую ось (6 × 3 = 18 вопросов) */
export const DIAGNOSTIC_PER_AXIS = 3;

/**
 * Сбалансированные группы для подбора 18 вопросов: одновременно закрывают
 * по 3 вопроса на каждую из 6 осей радара И минимум по 2–5 вопросов на каждый из 5 этапов роадмапа.
 */
export const DIAGNOSTIC_BUCKETS: { tracks: TrackId[]; count: number }[] = [
  { tracks: ['design-process', 'ux-laws', 'heuristics', 'dark-patterns'], count: 2 }, // ux · этап 01
  { tracks: ['info-architecture', 'wireframing-flows'], count: 1 }, // ux · этап 02
  { tracks: ['ux-research'], count: 1 }, // research · этап 02
  { tracks: ['usability-testing', 'product-metrics', 'ai-ux', 'portfolio-critique'], count: 2 }, // research · этап 05
  { tracks: ['visual-design', 'ux-writing', 'ui-patterns', 'motion-ux'], count: 3 }, // ui · этап 03
  { tracks: ['hig', 'material', 'handoff-responsive'], count: 3 }, // guidelines · этап 04
  { tracks: ['wcag'], count: 3 }, // a11y · этап 04
  { tracks: ['figma-auto-layout', 'figma-components', 'figma-props', 'figma-prototyping'], count: 2 }, // figma · этап 03
  { tracks: ['figma-variables', 'design-systems'], count: 1 }, // figma · этап 05
];

export const QA_DIAGNOSTIC_AXES: DiagnosticAxisDef[] = [
  { id: 'qa-basics', label: 'База и процессы', shortLabel: 'ISTQB', tracks: ['qa-fundamentals', 'qa-agile-process'] },
  { id: 'qa-bva', label: 'Дизайн и баги', shortLabel: 'Дизайн', tracks: ['qa-test-design', 'qa-docs-bugs'] },
  { id: 'qa-web', label: 'Web и DevTools', shortLabel: 'Web', tracks: ['qa-web-http', 'qa-devtools'] },
  { id: 'qa-api-sql', label: 'API и SQL', shortLabel: 'API/SQL', tracks: ['qa-api-testing', 'qa-sql-db'] },
  { id: 'qa-mobile-sec', label: 'Mobile и Security', shortLabel: 'Sec/Mob', tracks: ['qa-mobile', 'qa-security'] },
  { id: 'qa-perf-aqa', label: 'Нагрузка и AQA', shortLabel: 'AQA', tracks: ['qa-perf-a11y', 'qa-automation'] },
];

export const QA_DIAGNOSTIC_BUCKETS: { tracks: TrackId[]; topics?: string[]; count: number }[] = [
  { tracks: ['qa-fundamentals', 'qa-agile-process'], count: 3 },
  { tracks: ['qa-test-design', 'qa-docs-bugs'], count: 3 },
  { tracks: ['qa-web-http', 'qa-devtools'], count: 3 },
  { tracks: ['qa-api-testing', 'qa-sql-db'], count: 3 },
  { tracks: ['qa-mobile', 'qa-security'], count: 3 },
  { tracks: ['qa-perf-a11y', 'qa-automation'], count: 3 },
];

export const PM_DIAGNOSTIC_AXES: DiagnosticAxisDef[] = [
  { id: 'pm-discovery', label: 'База и Discovery', shortLabel: 'Discovery', tracks: ['pm-fundamentals', 'pm-discovery'] },
  { id: 'pm-strategy', label: 'Стратегия и рынок', shortLabel: 'Стратегия', tracks: ['pm-prioritization', 'pm-market'] },
  { id: 'pm-metrics', label: 'Метрики и A/B', shortLabel: 'Метрики', tracks: ['pm-metrics', 'pm-experiments'] },
  { id: 'pm-growth', label: 'Экономика и рост', shortLabel: 'Рост', tracks: ['pm-unit-econ', 'pm-growth'] },
  { id: 'pm-delivery', label: 'Delivery и спеки', shortLabel: 'Delivery', tracks: ['pm-delivery', 'pm-docs'] },
  { id: 'pm-leadership', label: 'Люди и AI', shortLabel: 'Люди/AI', tracks: ['pm-stakeholders', 'pm-ai-products'] },
];

export const PM_DIAGNOSTIC_BUCKETS: { tracks: TrackId[]; topics?: string[]; count: number }[] = [
  { tracks: ['pm-fundamentals', 'pm-discovery'], count: 3 },
  { tracks: ['pm-prioritization', 'pm-market'], count: 3 },
  { tracks: ['pm-metrics', 'pm-experiments'], count: 3 },
  { tracks: ['pm-unit-econ', 'pm-growth'], count: 3 },
  { tracks: ['pm-delivery', 'pm-docs'], count: 3 },
  { tracks: ['pm-stakeholders', 'pm-ai-products'], count: 3 },
];

export const DA_DIAGNOSTIC_AXES: DiagnosticAxisDef[] = [
  { id: 'da-axis-base', label: 'База и данные', shortLabel: 'База', tracks: ['da-fundamentals', 'da-data-modeling', 'da-spreadsheets'] },
  { id: 'da-axis-sql', label: 'SQL', shortLabel: 'SQL', tracks: ['da-sql-core', 'da-sql-joins', 'da-sql-advanced'] },
  { id: 'da-axis-metrics', label: 'Метрики и экономика', shortLabel: 'Метрики', tracks: ['da-product-metrics', 'da-cohorts-econ'] },
  { id: 'da-axis-bi', label: 'Визуал и BI', shortLabel: 'BI', tracks: ['da-viz', 'da-bi-dashboards'] },
  { id: 'da-axis-ab', label: 'Статистика и A/B', shortLabel: 'A/B', tracks: ['da-stats-core', 'da-ab-design', 'da-ab-analysis'] },
  { id: 'da-axis-scale', label: 'Python, DWH и кейсы', shortLabel: 'DWH/Py', tracks: ['da-python-pandas', 'da-dwh-tracking', 'da-business-cases'] },
];

export const DA_DIAGNOSTIC_BUCKETS: { tracks: TrackId[]; topics?: string[]; count: number }[] = [
  { tracks: ['da-fundamentals', 'da-data-modeling', 'da-spreadsheets'], count: 3 },
  { tracks: ['da-sql-core', 'da-sql-joins', 'da-sql-advanced'], count: 3 },
  { tracks: ['da-product-metrics', 'da-cohorts-econ'], count: 3 },
  { tracks: ['da-viz', 'da-bi-dashboards'], count: 3 },
  { tracks: ['da-stats-core', 'da-ab-design', 'da-ab-analysis'], count: 3 },
  { tracks: ['da-python-pandas', 'da-dwh-tracking', 'da-business-cases'], count: 3 },
];

export function diagnosticAxesForProfession(p: ProfessionId = 'ux'): DiagnosticAxisDef[] {
  if (p === 'qa') return QA_DIAGNOSTIC_AXES;
  if (p === 'pm') return PM_DIAGNOSTIC_AXES;
  if (p === 'analytics') return DA_DIAGNOSTIC_AXES;
  return DIAGNOSTIC_AXES;
}

export function diagnosticBucketsForProfession(p: ProfessionId = 'ux'): { tracks: TrackId[]; topics?: string[]; count: number }[] {
  if (p === 'qa') return QA_DIAGNOSTIC_BUCKETS;
  if (p === 'pm') return PM_DIAGNOSTIC_BUCKETS;
  if (p === 'analytics') return DA_DIAGNOSTIC_BUCKETS;
  return DIAGNOSTIC_BUCKETS;
}

export function matchesAxis(axis: DiagnosticAxisDef, track: TrackId, topic?: string): boolean {
  if (!axis.tracks.includes(track)) return false;
  if (!axis.topics) return true;
  return topic !== undefined && axis.topics.includes(topic);
}

const stageByTrack = new Map<TrackId, RoadmapStage>(
  [
    ...ROADMAP_STAGES,
    ...roadmapStagesForProfession('qa'),
    ...roadmapStagesForProfession('pm'),
    ...roadmapStagesForProfession('analytics'),
  ].flatMap((s) => s.tracks.map((t) => [t, s] as const)),
);

export interface DiagnosticAxisScore {
  id: DiagnosticAxisId;
  label: string;
  shortLabel: string;
  correct: number;
  total: number;
  pct: number;
}

export interface DiagnosticStageScore {
  stage: RoadmapStage;
  correct: number;
  total: number;
  pct: number;
}

export interface DiagnosticLevel {
  title: 'Junior' | 'Junior+' | 'Middle' | 'Senior';
  summary: string;
}

export interface DiagnosticSummary {
  correct: number;
  total: number;
  pct: number;
  level: DiagnosticLevel;
  axes: DiagnosticAxisScore[];
  stages: DiagnosticStageScore[];
  strongest: DiagnosticAxisScore;
  weakest: DiagnosticAxisScore;
  /** Первый этап роадмапа с точностью < 67%; null — все 5 этапов пройдены уверенно */
  recommendedStage: RoadmapStage | null;
  /** Человеческое пояснение, почему рекомендован именно этот этап */
  stageReason: string;
  /** Трек из самой слабой оси для точечной практики */
  recommendedTrack: TrackId;
}

export function diagnosticLevel(pct: number): DiagnosticLevel {
  if (pct >= 85) return { title: 'Senior', summary: 'Уверенный и ровный уровень по всем направлениям!' };
  if (pct >= 65) return { title: 'Middle', summary: 'Крепкая база — точечная практика быстро закроет пробелы.' };
  if (pct >= 40) return { title: 'Junior+', summary: 'Хорошая база — пара тем заметно прокачают твои навыки.' };
  return { title: 'Junior', summary: 'Отличный старт: теперь понятно, с каких тем лучше начать.' };
}

/** Считает результат проверки уровня: 6 осей радара + срез по этапам роадмапа */
export function scoreDiagnostic(
  tracks: TrackId[],
  answers: boolean[],
  profession: ProfessionId = 'ux',
  topics?: (string | undefined)[],
): DiagnosticSummary {
  const activeAxes = diagnosticAxesForProfession(profession);
  const activeStages = roadmapStagesForProfession(profession);

  const axisCounts = new Map<DiagnosticAxisId, { correct: number; total: number }>(
    activeAxes.map((a) => [a.id, { correct: 0, total: 0 }]),
  );
  const stageCounts = new Map<string, { correct: number; total: number }>(
    activeStages.map((s) => [s.id, { correct: 0, total: 0 }]),
  );
  const trackErrors = new Map<TrackId, number>();

  for (let i = 0; i < tracks.length; i++) {
    const track = tracks[i];
    const topic = topics?.[i];
    const ok = !!answers[i];
    const matchedAxis = activeAxes.find((a) => matchesAxis(a, track, topic));
    if (matchedAxis) {
      const c = axisCounts.get(matchedAxis.id)!;
      c.total += 1;
      if (ok) c.correct += 1;
    }
    const stage = stageByTrack.get(track);
    if (stage && stageCounts.has(stage.id)) {
      const s = stageCounts.get(stage.id)!;
      s.total += 1;
      if (ok) s.correct += 1;
    }
    if (!ok) trackErrors.set(track, (trackErrors.get(track) ?? 0) + 1);
  }

  const axes: DiagnosticAxisScore[] = activeAxes.map((a) => {
    const c = axisCounts.get(a.id)!;
    const pct = c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0;
    return { id: a.id, label: a.label, shortLabel: a.shortLabel, correct: c.correct, total: c.total, pct };
  });

  const stages: DiagnosticStageScore[] = activeStages.map((stage) => {
    const c = stageCounts.get(stage.id)!;
    const pct = c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0;
    return { stage, correct: c.correct, total: c.total, pct };
  });

  const total = tracks.length;
  const correct = answers.filter(Boolean).length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  const sorted = [...axes].sort((a, b) => b.pct - a.pct);
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];

  // Первый этап по порядку, где есть реальные пробелы (< 67%)
  const firstGap = stages.find((s) => s.total > 0 && s.pct < 67);
  const recommendedStage = firstGap ? firstGap.stage : null;
  const stageIdx = recommendedStage ? activeStages.findIndex((s) => s.id === recommendedStage.id) : -1;

  let stageReason: string;
  if (!recommendedStage) {
    stageReason = `Уверенные результаты на всех ${activeStages.length} этапах! Можешь свободно выбирать любые темы или точечно подтянуть «${weakest.label}».`;
  } else if (stageIdx === 0) {
    stageReason = `Лучше начать с самого начала (этап 01) и быстро закрыть базу.`;
  } else {
    const cleared = stageIdx === 1 ? 'Этап 01 уже' : `Этапы 01–${activeStages[stageIdx - 1].code} уже`;
    stageReason = `${cleared} уверенно закрыты, можно сразу стартовать с этапа ${recommendedStage.code}.`;
  }

  const weakDef = activeAxes.find((a) => a.id === weakest.id)!;
  const recommendedTrack = [...weakDef.tracks].sort((a, b) => (trackErrors.get(b) ?? 0) - (trackErrors.get(a) ?? 0))[0];

  return {
    correct,
    total,
    pct,
    level: diagnosticLevel(pct),
    axes,
    stages,
    strongest,
    weakest,
    recommendedStage,
    stageReason,
    recommendedTrack,
  };
}
