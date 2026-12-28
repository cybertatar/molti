import { aiUxQuestions } from './ai-ux';
import { darkPatternsQuestions } from './dark-patterns';
import { designProcessQuestions } from './design-process';
import { designSystemsQuestions } from './design-systems';
import { figmaAutoLayoutQuestions } from './figma-auto-layout';
import { figmaComponentsQuestions } from './figma-components';
import { figmaPropsQuestions } from './figma-props';
import { figmaPrototypingQuestions } from './figma-prototyping';
import { figmaVariablesQuestions } from './figma-variables';
import { handoffResponsiveQuestions } from './handoff-responsive';
import { heuristics } from './heuristics';
import { higQuestions } from './hig';
import { infoArchitectureQuestions } from './info-architecture';
import { materialQuestions } from './material';
import { motionUxQuestions } from './motion-ux';
import { pmAiProductsQuestions } from './pm-ai-products';
import { pmDeliveryQuestions } from './pm-delivery';
import { pmDiscoveryQuestions } from './pm-discovery';
import { pmDocsQuestions } from './pm-docs';
import { pmExperimentsQuestions } from './pm-experiments';
import { pmFundamentalsQuestions } from './pm-fundamentals';
import { pmGrowthQuestions } from './pm-growth';
import { pmMarketQuestions } from './pm-market';
import { pmMetricsQuestions } from './pm-metrics';
import { pmPrioritizationQuestions } from './pm-prioritization';
import { pmStakeholdersQuestions } from './pm-stakeholders';
import { pmUnitEconQuestions } from './pm-unit-econ';
import { portfolioCritiqueQuestions } from './portfolio-critique';
import { productMetricsQuestions } from './product-metrics';
import { qaAgileProcessQuestions } from './qa-agile-process';
import { qaApiTestingQuestions } from './qa-api-testing';
import { qaAutomationQuestions } from './qa-automation';
import { qaDevtoolsQuestions } from './qa-devtools';
import { qaDocsBugsQuestions } from './qa-docs-bugs';
import { qaFundamentalsQuestions } from './qa-fundamentals';
import { qaMobileQuestions } from './qa-mobile';
import { qaPerfA11yQuestions } from './qa-perf-a11y';
import { qaSecurityQuestions } from './qa-security';
import { qaSqlDbQuestions } from './qa-sql-db';
import { qaTestDesignQuestions } from './qa-test-design';
import { qaWebHttpQuestions } from './qa-web-http';
import { uiPatternsQuestions } from './ui-patterns';
import { usabilityTestingQuestions } from './usability-testing';
import { uxResearchQuestions } from './ux-research';
import { visualDesignQuestions } from './visual-design';
import { wcagQuestions } from './wcag';
import { wireframingFlowsQuestions } from './wireframing-flows';
import { uxLaws } from './ux-laws';
import { uxWritingQuestions } from './ux-writing';
import type { Question, TrackId } from './types';

export { lessonById, lessonForTopic, lessons, nextLesson, readingMinutes } from './lessons';
export { correctOption, isTextOnly, lessonProfession, optionCount, PROFESSIONS_CATALOG, sections, sectionsForProfession, trackById, trackProfession, tracks, tracksForProfession } from './meta';
export { WARMUP_SHARE, WARMUP_SHARE_BY_PROFESSION, warmupPool } from './warmup';
export type { CatalogProfessionId, ChoiceQuestion, HotspotQuestion, ImageChoiceQuestion, Lesson, LessonBlock, Link, MatchQuestion, MultiQuestion, OrderQuestion, ProfessionId, Question, Section, SectionId, SliderQuestion, SpotQuestion, Track, TrackId } from './types';

export const questions: Question[] = [
  ...designProcessQuestions,
  ...heuristics,
  ...uxLaws,
  ...higQuestions,
  ...materialQuestions,
  ...wcagQuestions,
  ...handoffResponsiveQuestions,
  ...designSystemsQuestions,
  ...uxWritingQuestions,
  ...usabilityTestingQuestions,
  ...visualDesignQuestions,
  ...darkPatternsQuestions,
  ...uiPatternsQuestions,
  ...aiUxQuestions,
  ...infoArchitectureQuestions,
  ...wireframingFlowsQuestions,
  ...motionUxQuestions,
  ...uxResearchQuestions,
  ...productMetricsQuestions,
  ...portfolioCritiqueQuestions,
  ...figmaComponentsQuestions,
  ...figmaPropsQuestions,
  ...figmaAutoLayoutQuestions,
  ...figmaVariablesQuestions,
  ...figmaPrototypingQuestions,
  ...qaFundamentalsQuestions,
  ...qaAgileProcessQuestions,
  ...qaTestDesignQuestions,
  ...qaDocsBugsQuestions,
  ...qaWebHttpQuestions,
  ...qaDevtoolsQuestions,
  ...qaApiTestingQuestions,
  ...qaSqlDbQuestions,
  ...qaMobileQuestions,
  ...qaSecurityQuestions,
  ...qaPerfA11yQuestions,
  ...qaAutomationQuestions,
  ...pmFundamentalsQuestions,
  ...pmDiscoveryQuestions,
  ...pmPrioritizationQuestions,
  ...pmMarketQuestions,
  ...pmMetricsQuestions,
  ...pmExperimentsQuestions,
  ...pmUnitEconQuestions,
  ...pmGrowthQuestions,
  ...pmDeliveryQuestions,
  ...pmDocsQuestions,
  ...pmStakeholdersQuestions,
  ...pmAiProductsQuestions,
];

export const questionById = new Map(questions.map((q) => [q.id, q]));

export const questionsByTrack = (track: TrackId) => questions.filter((q) => q.track === track);
