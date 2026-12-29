import { useEffect, useMemo, useState } from 'react';
import { lessons } from '../../../content/lessons';
import { PROFESSIONS_CATALOG, trackProfession, type ProfessionId } from '../../../content/meta';
import type { Profile as ProfileT } from '../../../src/api-types';
import { diagnosticAxesForProfession, type DiagnosticAxisScore } from '../../../src/diagnostic';
import { api } from '../api';
import { evaluateAwards } from '../awards';
import { BackButton } from '../buttons';
import { BookletPreviewCard } from '../components/BookletPreviewCard';
import { SkillRadar } from '../components/SkillRadar';
import { getTelegramIdentity, TelegramAvatar } from '../components/TelegramAvatar';
import { useLanguage } from '../i18n';
import { share } from '../share';
import { haptic } from '../tg';
import { ProfessionGrid } from './ProfessionOnboarding';

interface Props {
  profile: ProfileT;
  onBack: () => void;
  onCalendar: () => void;
  onSettings: () => void;
  onBooklet: () => void;
  onClaimStamp: (stampId: string, tilt: number) => void;
  onProfessionChanged?: (profession: ProfessionId) => void;
}

const AXIS_LABELS_EN: Record<string, { label: string; shortLabel: string }> = {
  ux: { label: 'UX Foundations', shortLabel: 'UX Base' },
  ui: { label: 'UI & Visual', shortLabel: 'UI' },
  research: { label: 'Research & Metrics', shortLabel: 'Research' },
  guidelines: { label: 'Guidelines', shortLabel: 'HIG / M3' },
  a11y: { label: 'Accessibility', shortLabel: 'WCAG' },
  figma: { label: 'Figma & Systems', shortLabel: 'Figma' },
  'qa-basics': { label: 'Basics & Process', shortLabel: 'ISTQB' },
  'qa-bva': { label: 'Design & Bugs', shortLabel: 'Design' },
  'qa-web': { label: 'Web & DevTools', shortLabel: 'Web' },
  'qa-api-sql': { label: 'API & SQL', shortLabel: 'API/SQL' },
  'qa-mobile-sec': { label: 'Mobile & Security', shortLabel: 'Sec/Mob' },
  'qa-perf-aqa': { label: 'Perf & AQA', shortLabel: 'AQA' },
};

function SwitchTrackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m16.5 4.5 3.5 3.5-3.5 3.5" />
      <path d="M4 8h16" />
      <path d="m7.5 19.5-3.5-3.5 3.5-3.5" />
      <path d="M20 16H4" />
    </svg>
  );
}

function StatFlameIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.6 2.3a.8.8 0 0 0-1.2 0c-1.8 2.2-2.6 4.4-2.8 6-.6-.5-1.1-1.3-1.4-2.2a.8.8 0 0 0-1.4-.2C4.2 8.2 3.5 10.9 3.5 13.5a8.5 8.5 0 0 0 17 0c0-4.7-3.4-7.9-7.9-11.2ZM12 19.5a3.5 3.5 0 0 1-3.5-3.5c0-1.5.9-2.8 2.3-3.9.4-.3 1-.1 1.1.4.2.9.7 1.6 1.3 2 .9.6 1.8 1.4 1.8 2.5A2.5 2.5 0 0 1 12 19.5Z" />
    </svg>
  );
}

function StatTargetIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function StatBookIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.5 4A2.5 2.5 0 0 1 7 1.5h12a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H7a1.5 1.5 0 0 0-1.5 1.5V4Zm14 16H7a1 1 0 0 0 0 2h12a1 1 0 0 0 1-1v-1h-1.5Z" />
    </svg>
  );
}

function CalendarSolidIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7.5 2a1 1 0 0 1 1 1v1h7V3a1 1 0 1 1 2 0v1H19a3 3 0 0 1 3 3v1.5H2V7a3 3 0 0 1 3-3h1.5V3a1 1 0 0 1 1-1ZM2 10.5h20V19a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8.5Zm5 3a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Zm5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z" />
    </svg>
  );
}

function ShareSolidIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.7 2.8a1 1 0 0 0-1.4 0l-4 4a1 1 0 1 0 1.4 1.4L11 5.9V15a1 1 0 1 0 2 0V5.9l2.3 2.3a1 1 0 0 0 1.4-1.4l-4-4ZM5 11a2 2 0 0 0-2 2v6a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-6a2 2 0 0 0-2-2h-2.5v2H19v6a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-6h2.5v-2H5Z" />
    </svg>
  );
}

function SettingsSolidIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M10.3 2.3a1 1 0 0 1 1-.8h1.4a1 1 0 0 1 1 .8l.3 1.8a7.9 7.9 0 0 1 1.7.7l1.5-1.1a1 1 0 0 1 1.3.1l1 1a1 1 0 0 1 .1 1.3l-1.1 1.5c.3.5.5 1.1.7 1.7l1.8.3a1 1 0 0 1 .8 1v1.4a1 1 0 0 1-.8 1l-1.8.3a7.9 7.9 0 0 1-.7 1.7l1.1 1.5a1 1 0 0 1-.1 1.3l-1 1a1 1 0 0 1-1.3.1l-1.5-1.1a7.9 7.9 0 0 1-1.7.7l-.3 1.8a1 1 0 0 1-1 .8h-1.4a1 1 0 0 1-1-.8l-.3-1.8a7.9 7.9 0 0 1-1.7-.7l-1.5 1.1a1 1 0 0 1-1.3-.1l-1-1a1 1 0 0 1-.1-1.3l1.1-1.5a7.9 7.9 0 0 1-.7-1.7l-1.8-.3a1 1 0 0 1-.8-1v-1.4a1 1 0 0 1 .8-1l1.8-.3c.2-.6.4-1.2.7-1.7L4.4 6.1a1 1 0 0 1 .1-1.3l1-1a1 1 0 0 1 1.3-.1l1.5 1.1c.5-.3 1.1-.5 1.7-.7l.3-1.8ZM12 8.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5Z" />
    </svg>
  );
}

function SupporterStar() {
  return (
    <svg className="profile-star-inline" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="m12 2.2 2.9 6.1 6.7.9-4.9 4.7 1.2 6.7L12 17.4l-5.9 3.2 1.2-6.7-4.9-4.7 6.7-.9L12 2.2Z" />
    </svg>
  );
}

export function Profile({ profile, onBack, onCalendar, onSettings, onBooklet, onClaimStamp, onProfessionChanged }: Props) {
  const { lang, tr } = useLanguage();
  const [showTrackSwitch, setShowTrackSwitch] = useState(false);
  const [switchingTrack, setSwitchingTrack] = useState(false);
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    if (!showTrackSwitch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowTrackSwitch(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showTrackSwitch]);

  const profession: ProfessionId = profile.profession ?? 'ux';
  const currentCatalog = PROFESSIONS_CATALOG.find((p) => p.id === profession) ?? PROFESSIONS_CATALOG[0];
  const profLessons = useMemo(
    () => lessons.filter((l) => trackProfession(l.track) === profession),
    [profession],
  );
  const profLessonIds = useMemo(() => new Set(profLessons.map((l) => l.id)), [profLessons]);
  const lessonsReadCount = useMemo(
    () => profile.lessonsRead.filter((id) => profLessonIds.has(id)).length,
    [profile.lessonsRead, profLessonIds],
  );
  const totalLessons = profLessons.length;

  const defaultName = tr('Гость', 'Guest');
  const identity = getTelegramIdentity(profile, defaultName);

  const handleSwitchProfession = async (next: ProfessionId) => {
    if (next === profession || switchingTrack) return;
    setSwitchingTrack(true);
    try {
      await api.setProfession(next, true);
      setShowTrackSwitch(false);
      onProfessionChanged?.(next);
    } catch {
      // ignore transient error
    } finally {
      setSwitchingTrack(false);
    }
  };

  const awards = useMemo(() => {
    const all = evaluateAwards(profile, lang);
    // Сначала полученные, потом самые близкие к открытию
    return [...all].sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      return b.current / Math.max(1, b.target) - a.current / Math.max(1, a.target);
    });
  }, [profile, lang]);

  const unlockedCount = awards.filter((a) => a.unlocked).length;

  const totals = useMemo(() => {
    let attempts = 0;
    let correct = 0;
    let answered = 0;
    for (const t of profile.tracks) {
      attempts += t.attempts;
      correct += t.correct;
      answered += t.answered;
    }
    return {
      attempts,
      correct,
      answered,
      accPct: attempts > 0 ? Math.round((correct / attempts) * 100) : 0,
    };
  }, [profile.tracks]);

  const radarAxes: DiagnosticAxisScore[] = useMemo(() => {
    const trackMap = new Map(profile.tracks.map((t) => [t.id, t]));
    return diagnosticAxesForProfession(profession).map((axis) => {
      const fromServer = profile.axisStats?.[axis.id];
      let attempts = fromServer?.attempts ?? 0;
      let correct = fromServer?.correct ?? 0;
      if (!fromServer) {
        for (const tid of axis.tracks) {
          const t = trackMap.get(tid);
          if (!t) continue;
          attempts += t.attempts;
          correct += t.correct;
        }
      }
      const pct = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
      const en = AXIS_LABELS_EN[axis.id];
      return {
        id: axis.id,
        label: lang === 'en' && en ? en.label : axis.label,
        shortLabel: lang === 'en' && en ? en.shortLabel : axis.shortLabel,
        correct,
        total: attempts,
        pct,
      };
    });
  }, [profile.tracks, profile.axisStats, profession, lang]);

  const hasRadarData = radarAxes.some((a) => a.total > 0);

  const handleShare = async () => {
    if (sharing) return;
    haptic.tap();
    setSharing(true);
    try {
      await share(
        {
          kind: 'profile',
          name: identity.displayName,
          username: identity.username,
          accuracy: totals.accPct,
          lessons: lessonsReadCount,
          awardsUnlocked: unlockedCount,
          awardsTotal: awards.length,
        },
        {
          kind: 'profile',
          tag:
            profession === 'qa'
              ? tr('QA-тренажёр, профиль', 'QA Trainer, Profile')
              : profession === 'pm'
                ? tr('PM-тренажёр, профиль', 'PM Trainer, Profile')
                : profession === 'analytics'
                  ? tr('Аналитика, профиль', 'Data Analytics, Profile')
                  : tr('UX-тренажёр, профиль', 'UX Trainer, Profile'),
          name: identity.displayName,
          username: identity.username,
          streak: profile.streak.current,
          bestStreak: profile.streak.best,
          accuracy: totals.accPct,
          hasAccuracy: totals.attempts > 0,
          lessons: lessonsReadCount,
          totalLessons,
          awardsUnlocked: unlockedCount,
          awardsTotal: awards.length,
          awardTitles: awards.filter((a) => a.unlocked).map((a) => a.title),
          labels: {
            streak: tr('Стрик', 'Streak'),
            accuracy: tr('Точность', 'Accuracy'),
            lessons: tr('Учебник', 'Lessons'),
            awards: tr('Награды', 'Awards'),
            daysUnit: tr('дн.', 'd'),
          },
        },
      );
    } catch {
      haptic.error();
    } finally {
      setSharing(false);
    }
  };

  const trackTitle = lang === 'en' ? currentCatalog.titleEn : currentCatalog.titleRu;
  const identitySub = identity.username ? `${identity.username} · ${trackTitle}` : trackTitle;

  return (
    <main className="screen profile-screen">
      <BackButton onClick={onBack} />

      {/* Header Zone: Identity + Action tiles (separated from content by macro-gap) */}
      <div className="profile-top-zone">
        <section className="profile-identity">
          <TelegramAvatar photoUrl={identity.photoUrl} name={identity.displayName} size={104} />
          <h1 className="profile-identity__name">
            <span>{identity.displayName}</span>
            {profile.premium?.active && (
              <span
                className="profile-pro-badge"
                title={
                  profile.premium.tier === 'founder'
                    ? tr('Molti Pro · Первопроходец', 'Molti Pro · Founder')
                    : 'Molti Pro'
                }
              >
                PRO
              </span>
            )}
            {profile.supporter && <SupporterStar />}
          </h1>
          <div className="profile-identity__handle">{identitySub}</div>
        </section>

        <nav className="profile-actions" aria-label={tr('Действия профиля', 'Profile actions')}>
          <button
            type="button"
            className="profile-action-tile"
            aria-haspopup="dialog"
            aria-expanded={showTrackSwitch}
            aria-label={tr('Сменить направление обучения', 'Switch learning track')}
            onClick={() => {
              haptic.tap();
              setShowTrackSwitch(true);
            }}
          >
            <span className="profile-action-tile__icon">
              <SwitchTrackIcon />
            </span>
            <span className="profile-action-tile__label">{tr('профессия', 'track')}</span>
          </button>

          <button
            type="button"
            className="profile-action-tile"
            aria-label={tr('Открыть календарь активности', 'Open activity calendar')}
            onClick={() => {
              haptic.tap();
              onCalendar();
            }}
          >
            <span className="profile-action-tile__icon">
              <CalendarSolidIcon />
            </span>
            <span className="profile-action-tile__label">{tr('календарь', 'calendar')}</span>
          </button>

          <button
            type="button"
            className="profile-action-tile"
            aria-label={tr('Поделиться профилем', 'Share profile')}
            disabled={sharing}
            aria-busy={sharing}
            onClick={handleShare}
          >
            <span className="profile-action-tile__icon">
              <ShareSolidIcon />
            </span>
            <span className="profile-action-tile__label">{tr('поделиться', 'share')}</span>
          </button>

          <button
            type="button"
            className="profile-action-tile"
            aria-label={tr('Настройки приложения', 'App Settings')}
            onClick={() => {
              haptic.tap();
              onSettings();
            }}
          >
            <span className="profile-action-tile__icon">
              <SettingsSolidIcon />
            </span>
            <span className="profile-action-tile__label">{tr('настройки', 'settings')}</span>
          </button>
        </nav>
      </div>

      {/* Stamp & Patch Booklet preview (breaks up tile rows & anchors first viewport) */}
      <BookletPreviewCard profile={profile} onOpenBooklet={onBooklet} onClaimStamp={onClaimStamp} />

      {/* Apple Fitness / Oura-style 3-card metrics row */}
      <section className="profile-stats" aria-label={tr('Основные показатели', 'Key metrics')}>
        <button
          type="button"
          className="card profile-stat profile-stat--tap"
          aria-label={tr('Открыть календарь активности', 'Open activity calendar')}
          onClick={() => {
            haptic.tap();
            onCalendar();
          }}
        >
          <div className="profile-stat__head">
            <span className="profile-stat__label">{tr('Стрик', 'Streak')}</span>
            <span className="profile-stat__icon profile-stat__icon--streak">
              <StatFlameIcon />
            </span>
          </div>
          <span className="profile-stat__value">
            {profile.streak.current} <span className="profile-stat__unit">{tr('дн.', 'd')}</span>
          </span>
          <span className="profile-stat__sub">
            {tr('Рекорд', 'Best')} {profile.streak.best}
          </span>
        </button>

        <div className="card profile-stat">
          <div className="profile-stat__head">
            <span className="profile-stat__label">{tr('Точность', 'Accuracy')}</span>
            <span className="profile-stat__icon profile-stat__icon--acc">
              <StatTargetIcon />
            </span>
          </div>
          <span className="profile-stat__value">{totals.attempts > 0 ? `${totals.accPct}%` : '—'}</span>
          <span className="profile-stat__sub">
            {totals.answered} {tr('вопр.', 'Q')}
          </span>
        </div>

        <div className="card profile-stat">
          <div className="profile-stat__head">
            <span className="profile-stat__label">{tr('Учебник', 'Lessons')}</span>
            <span className="profile-stat__icon profile-stat__icon--book">
              <StatBookIcon />
            </span>
          </div>
          <span className="profile-stat__value">
            {lessonsReadCount}
            <span className="profile-stat__unit">/{totalLessons}</span>
          </span>
          <span className="profile-stat__sub">{tr('прочитано', 'read')}</span>
        </div>
      </section>

      {/* 6-axis Skill Radar (compact when empty) */}
      <section className={`card profile-radar${hasRadarData ? '' : ' profile-radar--empty'}`}>
        <div className="profile-radar__head">
          <h2 className="profile-card-title">{tr('Радар навыков', 'Skill Radar')}</h2>
          <p className="hint">
            {hasRadarData
              ? tr('Нажми на направление, чтобы увидеть детали', 'Tap any direction to inspect details')
              : tr('Пройди первый тест, чтобы заполнить карту навыков', 'Complete your first quiz to fill the skill radar')}
          </p>
        </div>
        {hasRadarData && <SkillRadar axes={radarAxes} tr={tr} />}
      </section>

      {/* Profession switcher bottom sheet */}
      {showTrackSwitch && (
        <div
          className="profile-sheet-backdrop"
          role="presentation"
          onClick={() => setShowTrackSwitch(false)}
        >
          <div
            className="profile-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-track-sheet-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="profile-sheet__handle" aria-hidden />
            <div className="profile-sheet__head">
              <h2 id="profile-track-sheet-title" className="profile-card-title">
                {tr('Направление обучения', 'Learning track')}
              </h2>
              <button
                type="button"
                className="profile-sheet__close"
                aria-label={tr('Закрыть', 'Close')}
                onClick={() => setShowTrackSwitch(false)}
              >
                ✕
              </button>
            </div>
            <p className="profile-sheet__sub">
              {tr('Прогресс по каждому направлению сохраняется', 'Progress for each track is saved separately')}
            </p>
            <ProfessionGrid
              selected={profession}
              onSelect={handleSwitchProfession}
              disabled={switchingTrack}
              compact
            />
          </div>
        </div>
      )}
    </main>
  );
}
