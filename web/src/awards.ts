import { lessonProfession, trackProfession, type ProfessionId } from '../../content/meta';
import type { Profile } from '../../src/api-types';

type AwardLang = 'ru' | 'en';

export type AwardShape = 'hexagon' | 'shield' | 'circle';
export type AwardTone = 'amber' | 'flame' | 'ruby' | 'gold' | 'teal' | 'emerald' | 'indigo' | 'blue' | 'purple' | 'cyan' | 'bronze' | 'obsidian';
export type AwardIcon = 'flame' | 'bolt' | 'shield' | 'crown' | 'calendar' | 'compass' | 'target' | 'bug' | 'star' | 'layers' | 'book' | 'check' | 'trophy';

export interface Award {
  id: string;
  title: string;
  description: string;
  shape: AwardShape;
  tone: AwardTone;
  icon: AwardIcon;
  current: number;
  target: number;
  unlocked: boolean;
}

interface ProfessionAwardOverride {
  ru: string;
  en: string;
  descRu?: string;
  descEn?: string;
  icon?: AwardIcon;
}

const PROFESSION_AWARDS: Record<ProfessionId, Record<string, ProfessionAwardOverride>> = {
  ux: {
    'days-50': { ru: 'Марафонец UX', en: 'UX Marathon' },
    'accuracy-85': { ru: 'Точный глаз', en: 'Sharp Eye', icon: 'target' },
    'track-1': { ru: 'Знаток темы', en: 'Topic Master' },
    'track-5': { ru: 'Широкий кругозор', en: 'Broad Horizons' },
    'lessons-25': { ru: 'Книжный червь', en: 'Bookworm' },
    'correct-100': { ru: 'Сотня верных', en: 'Century Club' },
    'correct-500': { ru: 'Энциклопедист', en: 'Design Legend' },
  },
  qa: {
    'days-50': { ru: 'Марафонец QA', en: 'QA Marathon' },
    'accuracy-85': { ru: 'Охотник на баги', en: 'Bug Hunter', icon: 'bug' },
    'track-1': { ru: 'Зелёный билд', en: 'Green Build' },
    'track-5': { ru: 'Полное покрытие', en: 'Full Coverage' },
    'lessons-25': { ru: 'Знаток спеков', en: 'Spec Reader' },
    'correct-100': { ru: '100 тест-кейсов', en: '100 Test Cases' },
    'correct-500': { ru: 'Легенда QA', en: 'QA Legend' },
  },
  pm: {
    'days-50': { ru: 'Марафонец PM', en: 'PM Marathon' },
    'accuracy-85': { ru: 'Точный фокус', en: 'Sharp Focus', icon: 'target' },
    'track-1': { ru: 'Первый релиз', en: 'First Ship' },
    'track-5': { ru: 'Сильный бэклог', en: 'Strong Backlog' },
    'lessons-25': { ru: 'Мастер Discovery', en: 'Discovery Reader' },
    'correct-100': { ru: '100 гипотез', en: '100 Hypotheses' },
    'correct-500': { ru: 'Легенда PM', en: 'PM Legend' },
  },
  analytics: {
    'days-50': { ru: 'Марафонец данных', en: 'Data Marathon' },
    'accuracy-85': { ru: 'Статзначимо', en: 'Stat Significant', icon: 'target' },
    'track-1': { ru: 'Первый дашборд', en: 'First Dashboard' },
    'track-5': { ru: 'Глубокий срез', en: 'Deep Dive' },
    'lessons-25': { ru: 'Знаток данных', en: 'Data Scholar' },
    'correct-100': { ru: '100 запросов', en: '100 Queries' },
    'correct-500': { ru: 'Легенда аналитики', en: 'Analytics Legend' },
  },
};

export function awardStampId(profession: ProfessionId, awardId: string): string {
  return `award:${profession}:${awardId}`;
}

export function isAwardClaimed(
  stamps: Record<string, { stampedAt: number; tilt: number }> | undefined,
  profession: ProfessionId,
  awardId: string,
): { stampedAt: number; tilt: number } | undefined {
  if (!stamps) return undefined;
  const scoped = stamps[awardStampId(profession, awardId)];
  if (scoped) return scoped;
  // Legacy compatibility: patches claimed before per-profession scoping were stored as `award:${id}` for UX.
  return profession === 'ux' ? stamps[`award:${awardId}`] : undefined;
}

export function evaluateAwards(profile: Profile, lang: AwardLang): Award[] {
  const isEn = lang === 'en';
  const profession: ProfessionId = profile.profession ?? 'ux';
  const overrides = PROFESSION_AWARDS[profession] ?? PROFESSION_AWARDS.ux;

  const lessonsCount = profile.lessonsRead.filter((id) => lessonProfession(id) === profession).length;

  let totalAttempts = 0;
  let totalCorrect = 0;
  let completedTracks = 0;
  for (const t of profile.tracks) {
    if (trackProfession(t.id) !== profession) continue;
    totalAttempts += t.attempts;
    totalCorrect += t.correct;
    if (t.total > 0 && t.mastered >= t.total) {
      completedTracks += 1;
    }
  }
  const hasProfessionActivity = totalAttempts > 0 || lessonsCount > 0;
  const bestStreak = profile.professionActivity
    ? profile.professionActivity.bestStreak
    : hasProfessionActivity
      ? Math.max(profile.streak.current, profile.streak.best)
      : 0;
  const activeDays = profile.professionActivity
    ? profile.professionActivity.activeDays
    : hasProfessionActivity
      ? profile.streak.activeDays
      : 0;
  const accPct = totalAttempts >= 20 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const base: Omit<Award, 'unlocked'>[] = [
    {
      id: 'streak-3',
      title: isEn ? 'First Spark' : 'Первая искра',
      description: isEn ? 'Practice 3 days in a row' : 'Занимайся 3 дня подряд',
      shape: 'hexagon',
      tone: 'amber',
      icon: 'flame',
      current: Math.min(bestStreak, 3),
      target: 3,
    },
    {
      id: 'streak-7',
      title: isEn ? 'Week in Rhythm' : 'Неделя в ритме',
      description: isEn ? 'Keep a 7-day streak' : 'Держи стрик 7 дней подряд',
      shape: 'hexagon',
      tone: 'flame',
      icon: 'bolt',
      current: Math.min(bestStreak, 7),
      target: 7,
    },
    {
      id: 'streak-14',
      title: isEn ? 'Iron Habit' : 'Железная привычка',
      description: isEn ? '14 days of practice in a row' : '14 дней практики подряд',
      shape: 'hexagon',
      tone: 'ruby',
      icon: 'shield',
      current: Math.min(bestStreak, 14),
      target: 14,
    },
    {
      id: 'streak-30',
      title: isEn ? 'Month on Fire' : 'Месяц в деле',
      description: isEn ? '30-day streak milestone' : '30 дней подряд в тренажёре',
      shape: 'hexagon',
      tone: 'gold',
      icon: 'crown',
      current: Math.min(bestStreak, 30),
      target: 30,
    },
    {
      id: 'days-10',
      title: isEn ? 'Steady Pace' : 'Свой темп',
      description: isEn ? '10 active days in total' : '10 активных дней всего',
      shape: 'shield',
      tone: 'teal',
      icon: 'calendar',
      current: Math.min(activeDays, 10),
      target: 10,
    },
    {
      id: 'days-50',
      title: isEn ? 'UX Marathon' : 'Марафонец UX',
      description: isEn ? '50 active days in total' : '50 активных дней всего',
      shape: 'shield',
      tone: 'emerald',
      icon: 'compass',
      current: Math.min(activeDays, 50),
      target: 50,
    },
    {
      id: 'accuracy-85',
      title: isEn ? 'Sharp Eye' : 'Точный глаз',
      description: isEn ? 'Reach 85%+ accuracy (20+ answers)' : 'Держи точность от 85% (от 20 ответов)',
      shape: 'shield',
      tone: 'indigo',
      icon: 'target',
      current: Math.min(accPct, 85),
      target: 85,
    },
    {
      id: 'track-1',
      title: isEn ? 'Topic Master' : 'Знаток темы',
      description: isEn ? 'Master all questions in 1 topic' : 'Закрой все вопросы в 1 теме',
      shape: 'circle',
      tone: 'blue',
      icon: 'star',
      current: Math.min(completedTracks, 1),
      target: 1,
    },
    {
      id: 'track-5',
      title: isEn ? 'Broad Horizons' : 'Широкий кругозор',
      description: isEn ? 'Master 5 full topics' : 'Закрой полностью 5 тем',
      shape: 'circle',
      tone: 'purple',
      icon: 'layers',
      current: Math.min(completedTracks, 5),
      target: 5,
    },
    {
      id: 'lessons-25',
      title: isEn ? 'Bookworm' : 'Книжный червь',
      description: isEn ? 'Read 25 handbook lessons' : 'Прочитай 25 уроков учебника',
      shape: 'circle',
      tone: 'cyan',
      icon: 'book',
      current: Math.min(lessonsCount, 25),
      target: 25,
    },
    {
      id: 'correct-100',
      title: isEn ? 'Century Club' : 'Сотня верных',
      description: isEn ? 'Give 100 correct answers' : 'Дай 100 правильных ответов',
      shape: 'hexagon',
      tone: 'bronze',
      icon: 'check',
      current: Math.min(totalCorrect, 100),
      target: 100,
    },
    {
      id: 'correct-500',
      title: isEn ? 'Design Legend' : 'Энциклопедист',
      description: isEn ? 'Give 500 correct answers' : 'Дай 500 правильных ответов',
      shape: 'shield',
      tone: 'obsidian',
      icon: 'trophy',
      current: Math.min(totalCorrect, 500),
      target: 500,
    },
  ];

  return base.map((item) => {
    const ov = overrides[item.id];
    const title = ov ? (isEn ? ov.en : ov.ru) : item.title;
    const description = ov ? (isEn ? (ov.descEn ?? item.description) : (ov.descRu ?? item.description)) : item.description;
    const icon = ov?.icon ?? item.icon;
    return {
      ...item,
      title,
      description,
      icon,
      unlocked: item.current >= item.target,
    };
  });
}
