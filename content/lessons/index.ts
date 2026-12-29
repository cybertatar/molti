import type { Lesson, LessonBlock, TrackId } from '../types';
import { aiUxLessons } from './ai-ux';
import { daAbAnalysisLessons } from './da-ab-analysis';
import { daAbDesignLessons } from './da-ab-design';
import { daBiDashboardsLessons } from './da-bi-dashboards';
import { daBusinessCasesLessons } from './da-business-cases';
import { daCohortsEconLessons } from './da-cohorts-econ';
import { daDataModelingLessons } from './da-data-modeling';
import { daDwhTrackingLessons } from './da-dwh-tracking';
import { daFundamentalsLessons } from './da-fundamentals';
import { daProductMetricsLessons } from './da-product-metrics';
import { daPythonPandasLessons } from './da-python-pandas';
import { daSpreadsheetsLessons } from './da-spreadsheets';
import { daSqlAdvancedLessons } from './da-sql-advanced';
import { daSqlCoreLessons } from './da-sql-core';
import { daSqlJoinsLessons } from './da-sql-joins';
import { daStatsCoreLessons } from './da-stats-core';
import { daVizLessons } from './da-viz';
import { darkPatternsLessons } from './dark-patterns';
import { designProcessLessons } from './design-process';
import { designSystemsLessons } from './design-systems';
import { figmaAutoLayoutLessons } from './figma-auto-layout';
import { figmaComponentsLessons } from './figma-components';
import { figmaPropsLessons } from './figma-props';
import { figmaPrototypingLessons } from './figma-prototyping';
import { figmaVariablesLessons } from './figma-variables';
import { handoffResponsiveLessons } from './handoff-responsive';
import { heuristicsLessons } from './heuristics';
import { higLessons } from './hig';
import { infoArchitectureLessons } from './info-architecture';
import { materialLessons } from './material';
import { motionUxLessons } from './motion-ux';
import { pmAiProductsLessons } from './pm-ai-products';
import { pmDeliveryLessons } from './pm-delivery';
import { pmDiscoveryLessons } from './pm-discovery';
import { pmDocsLessons } from './pm-docs';
import { pmExperimentsLessons } from './pm-experiments';
import { pmFundamentalsLessons } from './pm-fundamentals';
import { pmGrowthLessons } from './pm-growth';
import { pmMarketLessons } from './pm-market';
import { pmMetricsLessons } from './pm-metrics';
import { pmPrioritizationLessons } from './pm-prioritization';
import { pmStakeholdersLessons } from './pm-stakeholders';
import { pmUnitEconLessons } from './pm-unit-econ';
import { portfolioCritiqueLessons } from './portfolio-critique';
import { productMetricsLessons } from './product-metrics';
import { qaAgileProcessLessons } from './qa-agile-process';
import { qaApiTestingLessons } from './qa-api-testing';
import { qaAutomationLessons } from './qa-automation';
import { qaDevtoolsLessons } from './qa-devtools';
import { qaDocsBugsLessons } from './qa-docs-bugs';
import { qaFundamentalsLessons } from './qa-fundamentals';
import { qaMobileLessons } from './qa-mobile';
import { qaPerfA11yLessons } from './qa-perf-a11y';
import { qaSecurityLessons } from './qa-security';
import { qaSqlDbLessons } from './qa-sql-db';
import { qaTestDesignLessons } from './qa-test-design';
import { qaWebHttpLessons } from './qa-web-http';
import { uiPatternsLessons } from './ui-patterns';
import { uxLawsLessons } from './ux-laws';
import { uxResearchLessons } from './ux-research';
import { usabilityTestingLessons } from './usability-testing';
import { uxWritingLessons } from './ux-writing';
import { visualDesignLessons } from './visual-design';
import { wcagLessons } from './wcag';
import { wireframingFlowsLessons } from './wireframing-flows';

/** Уроки «Учебника». Внутри трека — в порядке изучения: от общего к частному. */
export const lessons: Lesson[] = [
  ...designProcessLessons,
  ...heuristicsLessons,
  ...uxLawsLessons,
  ...uxWritingLessons,
  ...usabilityTestingLessons,
  ...visualDesignLessons,
  ...darkPatternsLessons,
  ...uiPatternsLessons,
  ...aiUxLessons,
  ...infoArchitectureLessons,
  ...wireframingFlowsLessons,
  ...motionUxLessons,
  ...uxResearchLessons,
  ...productMetricsLessons,
  ...portfolioCritiqueLessons,
  ...higLessons,
  ...materialLessons,
  ...wcagLessons,
  ...handoffResponsiveLessons,
  ...figmaComponentsLessons,
  ...figmaPropsLessons,
  ...figmaAutoLayoutLessons,
  ...figmaVariablesLessons,
  ...figmaPrototypingLessons,
  ...designSystemsLessons,
  ...qaFundamentalsLessons,
  ...qaAgileProcessLessons,
  ...qaTestDesignLessons,
  ...qaDocsBugsLessons,
  ...qaWebHttpLessons,
  ...qaDevtoolsLessons,
  ...qaApiTestingLessons,
  ...qaSqlDbLessons,
  ...qaMobileLessons,
  ...qaSecurityLessons,
  ...qaPerfA11yLessons,
  ...qaAutomationLessons,
  ...pmFundamentalsLessons,
  ...pmDiscoveryLessons,
  ...pmPrioritizationLessons,
  ...pmMarketLessons,
  ...pmMetricsLessons,
  ...pmExperimentsLessons,
  ...pmUnitEconLessons,
  ...pmGrowthLessons,
  ...pmDeliveryLessons,
  ...pmDocsLessons,
  ...pmStakeholdersLessons,
  ...pmAiProductsLessons,
  ...daFundamentalsLessons,
  ...daDataModelingLessons,
  ...daSpreadsheetsLessons,
  ...daSqlCoreLessons,
  ...daSqlJoinsLessons,
  ...daSqlAdvancedLessons,
  ...daProductMetricsLessons,
  ...daCohortsEconLessons,
  ...daVizLessons,
  ...daBiDashboardsLessons,
  ...daStatsCoreLessons,
  ...daAbDesignLessons,
  ...daAbAnalysisLessons,
  ...daPythonPandasLessons,
  ...daDwhTrackingLessons,
  ...daBusinessCasesLessons,
];

export const lessonById = new Map(lessons.map((l) => [l.id, l]));

const lessonByTopic = new Map(lessons.flatMap((l) => l.topics.map((topic) => [`${l.track}|${topic}`, l] as const)));

/** Урок, который объясняет тему вопроса, — чтобы из результатов вести не только в статью, но и в учебник */
export const lessonForTopic = (track: TrackId, topic: string): Lesson | undefined => lessonByTopic.get(`${track}|${topic}`);

/** Следующий урок того же трека или null, если этот последний */
export function nextLesson(id: string): Lesson | null {
  const i = lessons.findIndex((l) => l.id === id);
  const next = lessons[i + 1];
  return next && next.track === lessons[i].track ? next : null;
}

const blockText = (b: LessonBlock): string[] => {
  switch (b.type) {
    case 'list':
      return b.items;
    case 'term':
      return [b.term, b.text];
    case 'think':
      return [b.question, b.answer];
    case 'image':
    case 'compare':
      return [b.caption];
    default:
      return [b.text];
  }
};

/** Новичок читает медленнее, чем позволяет обычная оценка в 200 слов в минуту, — считаем по 150 */
const WORDS_PER_MINUTE = 150;

/** Иллюстрацию тоже разглядывают: считаем её как 25 слов, то есть около 10 секунд */
const WORDS_PER_IMAGE = 25;

export function readingMinutes(lesson: Lesson): number {
  const text = [...lesson.blocks.flatMap(blockText), ...lesson.takeaways].join(' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  const images = lesson.blocks.reduce((n, b) => n + (b.type === 'compare' ? 2 : b.type === 'image' ? 1 : 0), 0);
  return Math.max(1, Math.round((words + images * WORDS_PER_IMAGE) / WORDS_PER_MINUTE));
}
