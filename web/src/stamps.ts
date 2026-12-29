import { tracks, type ProfessionId, type TrackId } from '../../content/meta';
import type { Profile } from '../../src/api-types';
import { roadmapStagesForProfession } from '../../src/roadmap';
import { awardStampId, evaluateAwards, isAwardClaimed } from './awards';
import type { EnContentBundle } from './enContent';

export type BookletItemKind = 'stamp' | 'patch';
export type BookletItemStatus = 'locked' | 'ready' | 'claimed';

export interface BookletItem {
  stampId: string;
  kind: BookletItemKind;
  title: string;
  description?: string;
  assetUrl: string;
  colorVar: string;
  status: BookletItemStatus;
  current: number;
  target: number;
  accuracy: number;
  master: boolean;
  stampedAt: number | null;
  tilt: number;
}

export interface BookletGroup {
  code: string;
  title: string;
  colorVar: string;
  items: BookletItem[];
}

export interface BookletData {
  profession: ProfessionId;
  code: string;
  accent: string;
  topicGroups: BookletGroup[];
  awardGroups: BookletGroup[];
  allTopics: BookletItem[];
  allAwards: BookletItem[];
  readyTopicsCount: number;
  readyAwardsCount: number;
  claimedTotal: number;
  totalCount: number;
}

const STAGE_COLOR_VARS: Record<string, string> = {
  '01': 'var(--bk-ink-s1)',
  '02': 'var(--bk-ink-s2)',
  '03': 'var(--bk-ink-s3)',
  '04': 'var(--bk-ink-s4)',
  '05': 'var(--bk-ink-s5)',
};

export function randomStampTilt(): number {
  return Number(((Math.random() > 0.5 ? 1 : -1) * (1.8 + Math.random() * 1.2)).toFixed(1));
}

function defaultTilt(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  const sign = h % 2 === 0 ? 1 : -1;
  return Number((sign * (1.6 + (Math.abs(h) % 13) * 0.1)).toFixed(1));
}

export function formatStampDate(ts: number, lang: 'ru' | 'en'): string {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'ru-RU', {
    day: 'numeric',
    month: 'short',
  })
    .format(new Date(ts))
    .replace('.', '');
}

const STAGE_TITLES_EN: Record<string, string> = {
  foundations: 'Foundations',
  discover: 'Research & IA',
  craft: 'Visual, UI & Figma',
  ship: 'Standards & Ship',
  scale: 'Testing & Growth',
  'qa-foundations': 'Basics & Process',
  'qa-design': 'Test Design & Bugs',
  'qa-web': 'Web, HTTP & DevTools',
  'qa-backend': 'API, SQL & Mobile',
  'qa-scale': 'Security, Perf & AQA',
  'pm-foundations': 'Basics & Discovery',
  'pm-strategy': 'Prioritization & Market',
  'pm-analytics': 'Metrics & Experiments',
  'pm-economics': 'Economics & Growth',
  'pm-execution': 'Delivery, People & AI',
  'da-stage-foundations': 'Basics & Data',
  'da-stage-sql': 'SQL Core to Tuning',
  'da-stage-metrics-bi': 'Metrics, Econ & BI',
  'da-stage-stats-ab': 'Stats & A/B Testing',
  'da-stage-scale': 'Python, DWH & Cases',
};

export function buildBookletData(
  profile: Profile,
  lang: 'ru' | 'en',
  enContent?: EnContentBundle | null,
): BookletData {
  const isEn = lang === 'en';
  const profession: ProfessionId = profile.profession ?? 'ux';
  const stampsMap = profile.stamps ?? {};
  const trackById = new Map(tracks.map((t) => [t.id, t]));
  const statsByTrack = new Map(profile.tracks.map((t) => [t.id, t]));
  const stages = roadmapStagesForProfession(profession);

  const topicGroups: BookletGroup[] = stages.map((stage) => {
    const colorVar = STAGE_COLOR_VARS[stage.code] ?? 'var(--bk-ink-s1)';
    const items: BookletItem[] = [];

    for (const tid of stage.tracks) {
      const tr = trackById.get(tid as TrackId);
      if (!tr) continue;
      const st = statsByTrack.get(tid as TrackId);
      const total = st?.total ?? 0;
      const mastered = st?.mastered ?? 0;
      const attempts = st?.attempts ?? 0;
      const correct = st?.correct ?? 0;
      const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
      const completed = total > 0 && mastered >= total;
      const claimed = stampsMap[tid];

      const enTr = isEn ? enContent?.tracks.get(tid as TrackId) : undefined;
      items.push({
        stampId: tid,
        kind: 'stamp',
        title: enTr?.title ?? tr.title,
        description: enTr?.description ?? tr.description,
        assetUrl: `/stamps/${tid}.webp`,
        colorVar,
        status: claimed ? 'claimed' : completed ? 'ready' : 'locked',
        current: mastered,
        target: total,
        accuracy,
        master: completed && attempts > 0 && accuracy >= 90,
        stampedAt: claimed?.stampedAt ?? null,
        tilt: claimed?.tilt ?? defaultTilt(tid),
      });
    }

    return {
      code: stage.code,
      title: isEn ? (STAGE_TITLES_EN[stage.id] ?? stage.title) : stage.title,
      colorVar,
      items,
    };
  });

  const awards = evaluateAwards(profile, lang);
  const patchItems: BookletItem[] = awards.map((award) => {
    const stampId = awardStampId(profession, award.id);
    const claimed = isAwardClaimed(stampsMap, profession, award.id);
    return {
      stampId,
      kind: 'patch',
      title: award.title,
      description: award.description,
      assetUrl: `/patches/award-${award.id}.webp`,
      colorVar: 'var(--bk-gold)',
      status: claimed ? 'claimed' : award.unlocked ? 'ready' : 'locked',
      current: award.current,
      target: award.target,
      accuracy: 100,
      master: false,
      stampedAt: claimed?.stampedAt ?? null,
      tilt: claimed?.tilt ?? defaultTilt(stampId),
    };
  });

  const awardGroups: BookletGroup[] = [
    {
      code: '01',
      title: isEn ? 'Start' : 'Старт',
      colorVar: 'var(--bk-ink-s1)',
      items: patchItems.slice(0, 4),
    },
    {
      code: '02',
      title: isEn ? 'Habit' : 'Привычка',
      colorVar: 'var(--bk-ink-s3)',
      items: patchItems.slice(4, 9),
    },
    {
      code: '03',
      title: isEn ? 'Legend' : 'Легенда',
      colorVar: 'var(--bk-ink-s5)',
      items: patchItems.slice(9, 12),
    },
  ];

  const allTopics = topicGroups.flatMap((g) => g.items);
  const allAwards = patchItems;
  const readyTopicsCount = allTopics.filter((i) => i.status === 'ready').length;
  const readyAwardsCount = allAwards.filter((i) => i.status === 'ready').length;
  const claimedTotal = [...allTopics, ...allAwards].filter((i) => i.status === 'claimed').length;

  return {
    profession,
    code: profession === 'analytics' ? 'DA' : profession === 'pm' ? 'PM' : profession === 'qa' ? 'QA' : 'UX',
    accent: profession === 'analytics' ? '#d97706' : profession === 'pm' ? '#7c3aed' : profession === 'qa' ? '#0f766e' : '#1d4ed8',
    topicGroups,
    awardGroups,
    allTopics,
    allAwards,
    readyTopicsCount,
    readyAwardsCount,
    claimedTotal,
    totalCount: allTopics.length + allAwards.length,
  };
}

// ---------- Web Audio звуки ----------

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function makeNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * durationSec);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.6);
  }
  return buf;
}

export function playStampThud(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const body = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  body.type = 'triangle';
  body.frequency.setValueAtTime(118, now);
  body.frequency.exponentialRampToValueAtTime(38, now + 0.13);
  bodyGain.gain.setValueAtTime(0.42, now);
  bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  body.connect(bodyGain).connect(ctx.destination);
  body.start(now);
  body.stop(now + 0.17);

  const wood = ctx.createBufferSource();
  wood.buffer = makeNoiseBuffer(ctx, 0.055);
  const wf = ctx.createBiquadFilter();
  wf.type = 'bandpass';
  wf.frequency.setValueAtTime(380, now);
  wf.Q.setValueAtTime(2.6, now);
  const wg = ctx.createGain();
  wg.gain.setValueAtTime(0.22, now);
  wg.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
  wood.connect(wf).connect(wg).connect(ctx.destination);
  wood.start(now);
}

export function playStampLift(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const s = ctx.createBufferSource();
  s.buffer = makeNoiseBuffer(ctx, 0.035);
  const f = ctx.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(860, now);
  f.frequency.exponentialRampToValueAtTime(1600, now + 0.035);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.035, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
  s.connect(f).connect(g).connect(ctx.destination);
  s.start(now);
}

export function playFabricPress(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const n = ctx.createBufferSource();
  n.buffer = makeNoiseBuffer(ctx, 0.07);
  const f = ctx.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(420, now);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.22, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
  n.connect(f).connect(g).connect(ctx.destination);
  n.start(now);

  const osc = ctx.createOscillator();
  const og = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(90, now);
  osc.frequency.exponentialRampToValueAtTime(52, now + 0.09);
  og.gain.setValueAtTime(0.18, now);
  og.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  osc.connect(og).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

export function playStitchPull(progress = 0): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const s = ctx.createBufferSource();
  s.buffer = makeNoiseBuffer(ctx, 0.048);
  const f = ctx.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(1400 + progress * 900, now);
  f.Q.setValueAtTime(1.8, now);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.055, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
  s.connect(f).connect(g).connect(ctx.destination);
  s.start(now);
}

export function playPatchFinish(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.055);
    g.gain.setValueAtTime(0.06, now + idx * 0.055);
    g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.24);
    osc.connect(g).connect(ctx.destination);
    osc.start(now + idx * 0.055);
    osc.stop(now + idx * 0.055 + 0.26);
  });
}
