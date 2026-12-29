import { Suspense, useMemo, type CSSProperties, type ReactNode } from 'react';
import { PROFESSIONS_CATALOG, sectionsForProfession, trackById, type SectionId, type TrackId } from '../../../content/meta';
import type { Profile } from '../../../src/api-types';
import { diagnosticAxesForProfession } from '../../../src/diagnostic';
import { roadmapStagesForProfession } from '../../../src/roadmap';
import { lazyRetry } from '../lazy';

const LearnTab = lazyRetry(() => import('./LearnTab'));
const SearchTab = lazyRetry(() => import('./SearchTab'));
import type { SessionMode } from '../App';
import { plural, questionsWord, shortDate } from '../format';
import { useEnContent } from '../enContent';
import { notificationsOff } from '../notify';
import { AUTHOR_URL, openTelegramLink } from '../tg';
import { SectionPager } from '../SectionPager';
import { StudyLinks } from '../StudyLinks';
import { SuggestCard } from '../SuggestCard';
import { APP_VERSION } from '../version';
import { getTelegramIdentity, TelegramAvatar } from '../components/TelegramAvatar';
import { useLanguage } from '../i18n';
import { Molti, type MoltiMood } from '../molti';
import { buildBookletData } from '../stamps';
import { Wireframe } from '../Wireframe';
import { BoltIcon } from '../components/EnergySheet';

export type HomeTab = 'progress' | 'tracks' | 'learn' | 'search';

/** Фильтр на вкладке «Темы»: все разделы сразу или один */
export type SectionFilter = 'all' | SectionId;

interface Props {
  profile: Profile | null;
  starting: boolean;
  tab: HomeTab;
  onTab: (tab: HomeTab) => void;
  /** Раздел на вкладке «Темы»: хранится в App, чтобы не сбрасываться после сессии */
  section: SectionFilter;
  onSection: (section: SectionFilter) => void;
  onStart: (s: SessionMode) => void;
  /** Открытый раздел учебника: хранится в App, как и раздел тем */
  learnSection: SectionId;
  onLearnSection: (section: SectionId) => void;
  /** Поисковый запрос по учебнику: хранится в App, чтобы не сбрасывался при возврате из урока */
  learnQuery: string;
  onLearnQuery: (query: string) => void;
  /** Этап роадмапа, к которому нужно прокрутить при переходе из проверки уровня */
  focusStageId?: string | null;
  onClearFocusStage?: () => void;
  /** Открыть тему учебника со списком уроков */
  onLearnTrack: (track: TrackId) => void;
  onLesson: (id: string, back?: 'home') => void;
  onSettings: () => void;
  onProfile?: () => void;
  onCalendar: () => void;
  onOpenEnergy?: () => void;
  onSuggest: () => void;
  onSupport: () => void;
}

/** Главная из трёх вкладок: прогресс с трекером занятий, список тем и учебник. */
export function Home({ profile, starting, tab, onTab, section, onSection, onStart, learnSection, onLearnSection, learnQuery, onLearnQuery, focusStageId, onClearFocusStage, onLearnTrack, onLesson, onSettings, onProfile, onCalendar, onOpenEnergy, onSuggest, onSupport }: Props) {
  return (
    <>
      {!profile ? (
        <HomeSkeleton />
      ) : tab === 'progress' ? (
        <ProgressTab profile={profile} starting={starting} onStart={onStart} onSettings={onSettings} onProfile={onProfile} onCalendar={onCalendar} onOpenEnergy={onOpenEnergy} onTab={onTab} onLesson={onLesson} onSupport={onSupport} />
      ) : tab === 'tracks' ? (
        <TracksTab profile={profile} starting={starting} onStart={onStart} section={section} onSection={onSection} onSuggest={onSuggest} />
      ) : tab === 'learn' ? (
        <Suspense fallback={<HomeSkeleton />}>
          <LearnTab profile={profile} learnSection={learnSection} onLearnSection={onLearnSection} focusStageId={focusStageId} onClearFocusStage={onClearFocusStage} onLearnTrack={onLearnTrack} onLesson={onLesson} />
        </Suspense>
      ) : (
        <Suspense fallback={<HomeSkeleton />}>
          <SearchTab profile={profile} query={learnQuery} onQuery={onLearnQuery} onLesson={onLesson} />
        </Suspense>
      )}
      <TabBar tab={tab} onTab={onTab} />
    </>
  );
}

type TabProps = Pick<Props, 'starting' | 'onStart'> & { profile: Profile };

function HomeFlameIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.6 2.3a.8.8 0 0 0-1.2 0c-1.8 2.2-2.6 4.4-2.8 6-.6-.5-1.1-1.3-1.4-2.2a.8.8 0 0 0-1.4-.2C4.2 8.2 3.5 10.9 3.5 13.5a8.5 8.5 0 0 0 17 0c0-4.7-3.4-7.9-7.9-11.2ZM12 19.5a3.5 3.5 0 0 1-3.5-3.5c0-1.5.9-2.8 2.3-3.9.4-.3 1-.1 1.1.4.2.9.7 1.6 1.3 2 .9.6 1.8 1.4 1.8 2.5A2.5 2.5 0 0 1 12 19.5Z" />
    </svg>
  );
}

function HomeSnowflakeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
    </svg>
  );
}

function HomeReviewIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function HomeCompassIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <polygon points="16 8 14 14 8 16 10 10 16 8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function HomeBellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
      <path d="M10 21h4" />
    </svg>
  );
}

function ProgressTab({ profile, starting, onStart, onSettings, onProfile, onCalendar, onOpenEnergy, onTab, onLesson, onSupport }: TabProps & Pick<Props, 'onSettings' | 'onProfile' | 'onCalendar' | 'onOpenEnergy' | 'onTab' | 'onLesson' | 'onSupport'>) {
  const { lang, tr } = useLanguage();
  const en = useEnContent(lang);
  const { streak } = profile;
  const firstRun = streak.activeDays === 0 && profile.lessonsRead.length === 0;
  const profession = profile.profession ?? 'ux';
  const currentCatalog = PROFESSIONS_CATALOG.find((p) => p.id === profession) ?? PROFESSIONS_CATALOG[0];
  const trackTitle = lang === 'en' ? currentCatalog.titleEn : currentCatalog.titleRu;
  const defaultName = tr('Гость', 'Guest');
  const identity = getTelegramIdentity(profile, defaultName);

  const booklet = useMemo(() => buildBookletData(profile, lang, en), [profile, lang, en]);
  const readyBookletCount = booklet.readyTopicsCount + booklet.readyAwardsCount;

  const profStages = roadmapStagesForProfession(profession);
  const byTrack = new Map(profile.tracks.map((t) => [t.id, t]));

  const coveredAxes = diagnosticAxesForProfession(profession).filter((axis) => {
    const fromServer = profile.axisStats?.[axis.id];
    if (fromServer) return fromServer.attempts > 0;
    return axis.tracks.some((tid) => (byTrack.get(tid)?.attempts ?? 0) > 0);
  }).length;
  const needsSkillCheck = !firstRun && coveredAxes < 4;

  const stageStats = profStages.map((stage) => {
    const total = stage.tracks.reduce((sum, id) => sum + (byTrack.get(id)?.total ?? 0), 0);
    const mastered = stage.tracks.reduce((sum, id) => sum + (byTrack.get(id)?.mastered ?? 0), 0);
    return { stage, total, mastered, done: total > 0 && mastered === total };
  });
  const activeStageIdx = Math.max(
    0,
    stageStats.findIndex((s) => !s.done),
  );
  const currentStage = stageStats[activeStageIdx] ?? stageStats[stageStats.length - 1];
  const currentStageTitle = en?.stages.get(currentStage.stage.id)?.title ?? currentStage.stage.title;
  const fallbackTrackId =
    currentStage.stage.tracks.find((id) => {
      const t = byTrack.get(id);
      return t && t.mastered < t.total;
    }) ?? currentStage.stage.tracks[0];
  const heroTrackId = profile.lastTrack && byTrack.has(profile.lastTrack) ? profile.lastTrack : fallbackTrackId;
  const heroTrackProgress = byTrack.get(heroTrackId);
  const heroTrackInfo = en?.tracks.get(heroTrackId) ?? trackById.get(heroTrackId)!;
  const heroPct =
    heroTrackProgress && heroTrackProgress.total > 0
      ? Math.round((heroTrackProgress.mastered / heroTrackProgress.total) * 100)
      : 0;

  const notifyPausedUntil = profile.settings.pausedUntil;
  const notifyOff = notificationsOff(profile.settings) || !!notifyPausedUntil;
  const showSecondaryList =
    profile.reviewDue > 0 || needsSkillCheck || (!firstRun && notifyOff);

  const moltiMood: MoltiMood = firstRun
    ? profession === 'qa'
      ? 'qa'
      : profession === 'pm' || profession === 'analytics'
        ? 'thinking'
        : 'ux'
    : streak.todayDone && streak.current >= 3
      ? 'fire'
      : streak.todayDone
        ? 'happy'
        : streak.freezePending
          ? 'thinking'
          : 'idle';

  const moltiLine = firstRun
    ? tr(
        'Пройди короткую диагностику, соберу карту навыков и подскажу, с чего начать.',
        'Take a quick check so I can map your skills and suggest where to start.',
      )
    : streak.todayDone
      ? tr('Сегодняшний минимум уже закрыт. Можно закрепить ещё одну тему.', 'Daily goal is done. Ready to explore one more topic?')
      : streak.freezePending
        ? tr('Заморозка держит стрик. Короткий тест сегодня спасёт серию.', 'Freeze is holding your streak. A quick quiz today saves it.')
        : tr('Три минуты практики, чтобы двигаться по маршруту дальше.', 'Three minutes of practice to keep moving forward.');

  return (
    <main className="screen" aria-busy={starting}>
      <h1 className="visually-hidden">{tr('Главная', 'Home')}</h1>

      {/* Compact top bar: Profile left, Streak pill right */}
      <header className="home-topbar">
        <button className="home-topbar__profile" onClick={onProfile} aria-label={tr('Открыть профиль и книжечку', 'Open profile and booklet')}>
          <TelegramAvatar photoUrl={identity.photoUrl} name={identity.displayName} size={42} />
          <span className="home-topbar__meta">
            <span className="home-topbar__name">
              <span>{identity.displayName}</span>
              <span className="home-topbar__chev" aria-hidden>
                ›
              </span>
            </span>
            <span className={`home-topbar__sub${readyBookletCount > 0 ? ' home-topbar__sub--accent' : ''}`}>
              {readyBookletCount > 0
                ? tr(`Ждут штампы: ${readyBookletCount}`, `Stamps ready: ${readyBookletCount}`)
                : trackTitle}
            </span>
          </span>
        </button>

        <div className="home-topbar__pills">
          <button
            className={`home-energy-pill${profile.premium?.active ? ' home-energy-pill--pro' : profile.energy?.current === 0 ? ' home-energy-pill--empty' : ''}`}
            onClick={onOpenEnergy}
            aria-label={
              profile.premium?.active
                ? tr('Molti Pro: безлимитные тренировки', 'Molti Pro: unlimited sessions')
                : tr(`Энергия: ${profile.energy?.current ?? 5} из ${profile.energy?.max ?? 5}`, `Energy: ${profile.energy?.current ?? 5} of ${profile.energy?.max ?? 5}`)
            }
          >
            <BoltIcon size={13} />
            <span>{profile.premium?.active ? 'PRO' : (profile.energy?.current ?? 5)}</span>
          </button>

          <button className="home-streak-pill" onClick={onCalendar} aria-label={tr('Открыть календарь занятий', 'Open activity calendar')}>
            <span className={`home-streak-pill__flame${streak.todayDone || streak.current > 0 ? ' is-lit' : ''}`}>
              <HomeFlameIcon />
            </span>
            <span>{streak.current}</span>
            {streak.freezes > 0 && (
              <span className="home-streak-pill__freeze">
                <HomeSnowflakeIcon />
                <span>{streak.freezes}</span>
              </span>
            )}
            <span className="home-streak-pill__chev" aria-hidden>›</span>
          </button>
        </div>
      </header>

      {/* Block 1: Living Hero Card with Molti + subtle stamp watermark */}
      <section
        className="card home-hero"
        style={{ '--hero-stamp-url': `url("/stamps/${heroTrackId}.webp")` } as CSSProperties}
      >
        <span className="home-hero__stamp-bg" aria-hidden />

        <div className="home-hero__scene">
          <div className="home-hero__mascot">
            <Molti mood={moltiMood} size={82} animated interactive />
          </div>
          <div className="home-hero__pitch">
            <div className="home-hero__eyebrow-row">
              <span className="home-hero__eyebrow">
                {firstRun
                  ? profession === 'qa'
                    ? tr(`Путь QA · ${profStages.length} этапов`, `QA Path · ${profStages.length} stages`)
                    : profession === 'pm'
                      ? tr(`Путь продакта · ${profStages.length} этапов`, `PM Path · ${profStages.length} stages`)
                      : profession === 'analytics'
                        ? tr(`Путь аналитика · ${profStages.length} этапов`, `Data Path · ${profStages.length} stages`)
                        : tr(`Путь дизайнера · ${profStages.length} этапов`, `Design Path · ${profStages.length} stages`)
                  : tr('Сегодня в фокусе', 'Focus for today')}
              </span>
              {firstRun && (
                <button
                  type="button"
                  className="link home-roadmap__more"
                  onClick={() => {
                    onTab('learn');
                    window.scrollTo({ top: 0 });
                  }}
                >
                  {tr('Маршрут ›', 'Roadmap ›')}
                </button>
              )}
            </div>
            <p className="home-hero__line">{moltiLine}</p>
          </div>
        </div>

        {firstRun ? (
          <>
            <div className="home-hero__subject">
              <div className="home-hero__title">
                {tr(`Этап ${currentStage.stage.code} · ${currentStageTitle}`, `Stage ${currentStage.stage.code} · ${currentStageTitle}`)}
              </div>
              <div className="home-hero__meta">
                <span>{tr('18 коротких вопросов и карта навыков', '18 short questions & skill radar')}</span>
              </div>
            </div>
            <button
              className="button button--primary home-hero__cta"
              disabled={starting}
              onClick={() => onStart({ mode: 'diagnostic' })}
            >
              {tr('Узнать свой уровень', 'Check your level')}
            </button>
          </>
        ) : (
          <>
            <div className="home-hero__subject">
              <div className="home-hero__title">{heroTrackInfo.title}</div>
              <span className="progress home-hero__bar" role="progressbar" aria-label={tr('Освоено вопросов', 'Questions mastered')} aria-valuenow={heroPct} aria-valuemin={0} aria-valuemax={100}>
                <span className="progress__fill" style={{ width: `${heroPct}%` }} />
              </span>
              {heroTrackProgress && (
                <div className="home-hero__meta">
                  <span>
                    {heroTrackProgress.mastered === heroTrackProgress.total
                      ? tr('Всё освоено, можно повторить', 'All mastered, ready to review')
                      : tr(`Освоено ${heroTrackProgress.mastered} из ${heroTrackProgress.total}`, `Mastered ${heroTrackProgress.mastered} of ${heroTrackProgress.total}`)}
                  </span>
                  <span className="home-hero__pct">{heroPct}%</span>
                </div>
              )}
            </div>
            <button
              className="button button--primary home-hero__cta"
              disabled={starting}
              onClick={() => onStart({ mode: 'track', track: heroTrackId })}
            >
              {tr('Продолжить тренировку', 'Continue practice')}
            </button>
          </>
        )}
      </section>

      {/* Block 2: Visual 5-stage Roadmap rail for returning users */}
      {!firstRun && (
        <RoadmapCard
          profile={profile}
          firstRun={false}
          starting={starting}
          onDiagnostic={() => onStart({ mode: 'diagnostic' })}
          onOpen={() => {
            onTab('learn');
            window.scrollTo({ top: 0 });
          }}
        />
      )}

      {/* Block 4: Contextual secondary actions only */}
      {showSecondaryList && (
        <div className="card home-list">
          {profile.reviewDue > 0 && (
            <button type="button" className="home-list__row" disabled={starting} onClick={() => onStart({ mode: 'review' })}>
              <span className="home-list__icon home-list__icon--flame">
                <HomeReviewIcon />
              </span>
              <span className="home-list__body">
                <span className="home-list__title">{tr('Повторение ошибок', 'Mistake Review')}</span>
                <span className="home-list__sub">
                  {tr(
                    `${profile.reviewDue} ${questionsWord(profile.reviewDue)} пора повторить`,
                    `${profile.reviewDue} ${profile.reviewDue === 1 ? 'question' : 'questions'} due`,
                  )}
                </span>
              </span>
              <span className="chevron" aria-hidden>
                ›
              </span>
            </button>
          )}

          {needsSkillCheck && (
            <button type="button" className="home-list__row" disabled={starting} onClick={() => onStart({ mode: 'diagnostic' })}>
              <span className="home-list__icon home-list__icon--success">
                <HomeCompassIcon />
              </span>
              <span className="home-list__body">
                <span className="home-list__title">{tr('Проверить уровень', 'Skill Check')}</span>
                <span className="home-list__sub">{tr('18 вопросов для карты навыков', '18 questions for skill radar')}</span>
              </span>
              <span className="chevron" aria-hidden>
                ›
              </span>
            </button>
          )}

          {!firstRun && notifyOff && (
            <button type="button" className="home-list__row" onClick={onSettings}>
              <span className="home-list__icon home-list__icon--muted">
                <HomeBellIcon />
              </span>
              <span className="home-list__body">
                <span className="home-list__title">
                  {notifyPausedUntil
                    ? tr('Напоминания на паузе', 'Reminders paused')
                    : tr('Напоминания выключены', 'Reminders are off')}
                </span>
                <span className="home-list__sub">
                  {notifyPausedUntil
                    ? tr(`До ${shortDate(notifyPausedUntil)}`, `Until ${shortDate(notifyPausedUntil)}`)
                    : tr('Включить, чтобы не терять стрик', 'Turn on to protect your streak')}
                </span>
              </span>
              <span className="chevron" aria-hidden>
                ›
              </span>
            </button>
          )}
        </div>
      )}

      {profile.weakTopics.length > 0 && <Reading topics={profile.weakTopics} onLesson={onLesson} />}

      <footer className="author">
        <div className="author__support">
          <button className="link author__support-btn" onClick={onSupport}>
            <span>{profile.supporter ? tr('Спасибо за поддержку ⭐', 'Thanks for supporting ⭐') : tr('Поддержать проект ⭐', 'Support project ⭐')}</span>
          </button>
        </div>
        <div className="author__credit">
          {tr('Автор:', 'Created by')}{' '}
          <button className="link" onClick={() => openTelegramLink(AUTHOR_URL)}>
            Daniil Tyncherov
          </button>
        </div>
        <div className="author__version">
          {tr('Версия', 'Version')} {APP_VERSION}
        </div>
      </footer>
    </main>
  );
}

/** Единая карточка 5-этапного маршрута на главной */
function RoadmapCard({
  profile,
  firstRun,
  starting,
  onDiagnostic,
  onOpen,
}: {
  profile: Profile;
  firstRun: boolean;
  starting: boolean;
  onDiagnostic: () => void;
  onOpen: () => void;
}) {
  const { lang, tr } = useLanguage();
  const en = useEnContent(lang);
  const profession = profile.profession ?? 'ux';
  const profStages = roadmapStagesForProfession(profession);
  const byTrack = new Map(profile.tracks.map((t) => [t.id, t]));
  const stages = profStages.map((stage) => {
    const total = stage.tracks.reduce((sum, id) => sum + (byTrack.get(id)?.total ?? 0), 0);
    const mastered = stage.tracks.reduce((sum, id) => sum + (byTrack.get(id)?.mastered ?? 0), 0);
    return { stage, total, mastered, done: total > 0 && mastered === total };
  });
  const activeIdx = Math.max(
    0,
    stages.findIndex((s) => !s.done),
  );
  const current = stages[activeIdx] ?? stages[stages.length - 1];
  const currentTitle = en?.stages.get(current.stage.id)?.title ?? current.stage.title;
  const nextTrackId =
    current.stage.tracks.find((id) => {
      const t = byTrack.get(id);
      return t && t.mastered < t.total;
    }) ?? current.stage.tracks[0];
  const pct = current.total > 0 ? Math.round((current.mastered / current.total) * 100) : 0;

  const completedTracks = current.stage.tracks.filter((tid) => {
    const t = byTrack.get(tid);
    const stamped = Boolean(profile.stamps?.[`track:${tid}`]);
    return stamped || Boolean(t && t.total > 0 && t.mastered === t.total);
  }).length;

  const segments = (
    <div
      className="home-roadmap__segments"
      style={{ '--stages-count': stages.length } as CSSProperties}
      aria-label={tr(`Этап ${current.stage.code} из ${stages.length}`, `Stage ${current.stage.code} of ${stages.length}`)}
    >
      {stages.map((s, i) => {
        const isCurrent = i === activeIdx;
        const fillPct = s.done ? 100 : isCurrent ? Math.max(18, pct) : 0;
        return (
          <span key={s.stage.id} className="home-roadmap__seg">
            {fillPct > 0 && (
              <span
                className={`home-roadmap__seg-fill${s.done ? ' is-done' : ''}`}
                style={{ width: `${fillPct}%` }}
              />
            )}
          </span>
        );
      })}
    </div>
  );

  const stampsRow = (
    <div className="home-roadmap__stamps-row">
      <div className="home-roadmap__stamps" aria-hidden>
        {current.stage.tracks.map((tid) => {
          const t = byTrack.get(tid);
          const earned =
            Boolean(profile.stamps?.[`track:${tid}`]) ||
            Boolean(t && t.total > 0 && t.mastered === t.total);
          return (
            <span
              key={tid}
              className={`home-roadmap__stamp${earned ? ' is-earned' : ''}`}
              style={{ '--mini-stamp-url': `url("/stamps/${tid}.webp")` } as CSSProperties}
            >
              <span className="home-roadmap__stamp-ink" />
            </span>
          );
        })}
      </div>
      <span className="home-roadmap__stage-meta">
        {completedTracks}/{current.stage.tracks.length} {tr('тем', 'topics')}
      </span>
    </div>
  );

  void nextTrackId;

  if (firstRun) {
    return (
      <section className="card home-roadmap">
        <div className="home-roadmap__top">
          <span className="home-roadmap__label">
            {tr(`Этап ${activeIdx + 1} из ${stages.length}`, `Stage ${activeIdx + 1} of ${stages.length}`)}
          </span>
          <button type="button" className="link home-roadmap__more" onClick={onOpen}>
            {tr('Учебник ›', 'Handbook ›')}
          </button>
        </div>
        {segments}
        <div className="home-roadmap__title">{currentTitle}</div>
        {stampsRow}
        <button className="button button--primary home-roadmap__cta" disabled={starting} onClick={onDiagnostic}>
          {tr('Узнать свой уровень', 'Check your level')}
        </button>
      </section>
    );
  }

  return (
    <button className="card home-roadmap" onClick={onOpen}>
      <div className="home-roadmap__top">
        <span className="home-roadmap__label">
          {tr(`Этап ${activeIdx + 1} из ${stages.length}`, `Stage ${activeIdx + 1} of ${stages.length}`)}
        </span>
        <span className="home-roadmap__more" aria-hidden>
          {tr('Учебник ›', 'Handbook ›')}
        </span>
      </div>
      {segments}
      <div className="home-roadmap__title">{currentTitle}</div>
      {stampsRow}
    </button>
  );
}

/** Темы по разделам: пилюли сверху, разделы листаются свайпом */
function TracksTab({ profile, starting, onStart, section, onSection, onSuggest }: TabProps & Pick<Props, 'section' | 'onSection' | 'onSuggest'>) {
  const { lang, tr } = useLanguage();
  const en = useEnContent(lang);
  const profSections = sectionsForProfession(profile.profession ?? 'ux');
  const progress = new Map(profile.tracks.map((t) => [t.id, t]));
  const filters: { id: SectionFilter; title: string }[] = [
    { id: 'all', title: tr('Все', 'All') },
    ...profSections.map((s) => ({ id: s.id, title: en?.sections.get(s.id)?.title ?? s.title })),
  ];
  return (
    <main className="screen screen--tracks" aria-busy={starting}>
      <h1 className="visually-hidden">{tr('Темы', 'Topics')}</h1>
      <SectionPager
        label={tr('Разделы тем', 'Topic sections')}
        idPrefix="section"
        items={filters}
        active={section}
        onChange={onSection}
        renderPage={(id) => {
          const shown = id === 'all' ? profSections : profSections.filter((s) => s.id === id);
          const trackCount = shown.reduce((n, s) => n + s.tracks.length, 0);
          const count = shown.reduce((n, s) => n + s.tracks.reduce((m, t) => m + (progress.get(t)?.total ?? 0), 0), 0);
          return (
            <>
              <p className="hint section-hint">
                {tr(
                  `${trackCount} ${plural(trackCount, 'тема', 'темы', 'тем')}, ${count} ${questionsWord(count)}`,
                  `${trackCount} ${trackCount === 1 ? 'topic' : 'topics'}, ${count} questions`,
                )}
              </p>
              {shown.map((s) =>
                id === 'all' ? (
                  <section key={s.id} className="section-page__group" aria-labelledby={`group-${s.id}`}>
                    <h2 id={`group-${s.id}`} className="section-title">
                      {en?.sections.get(s.id)?.title ?? s.title}
                    </h2>
                    <TrackList ids={s.tracks} progress={progress} starting={starting} onStart={onStart} />
                  </section>
                ) : (
                  <TrackList key={s.id} ids={s.tracks} progress={progress} starting={starting} onStart={onStart} />
                ),
              )}
              <SuggestCard onClick={onSuggest} />
            </>
          );
        }}
      />
    </main>
  );
}

type TrackProgress = Profile['tracks'][number];

function TrackList({ ids, progress, starting, onStart }: Pick<Props, 'starting' | 'onStart'> & { ids: TrackId[]; progress: Map<TrackId, TrackProgress> }) {
  const { lang, tr } = useLanguage();
  const en = useEnContent(lang);
  return (
    <div className="tracks">
      {ids.map((id) => {
        const t = progress.get(id)!;
        const track = en?.tracks.get(id) ?? trackById.get(id)!;
        const pct = Math.round((t.mastered / t.total) * 100);
        return (
          <button key={id} className="card track" disabled={starting} onClick={() => onStart({ mode: 'track', track: id })}>
            <span className="track__art" aria-hidden>
              <Wireframe name={track.art} />
            </span>
            <span className="track__body">
              <span className="track__title">{track.title}</span>
              <span className="hint">{track.description}</span>
              <span className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <span className="progress__fill" style={{ width: `${pct}%` }} />
              </span>
              <span className="track__meta">
                {tr(`Освоено ${t.mastered} из ${t.total}`, `Mastered ${t.mastered} of ${t.total}`)}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Темы, где больше всего ошибок: урок учебника простым языком и статья-первоисточник */
function Reading({ topics, onLesson }: { topics: Profile['weakTopics'] } & Pick<Props, 'onLesson'>) {
  const { tr } = useLanguage();
  return (
    <>
      <h2 className="section-title">{tr('Что почитать', 'Recommended Reading')}</h2>
      <p className="hint section-hint">{tr('Уроки и статьи по темам, где чаще попадались ошибки.', 'Lessons and sources for topics with the most mistakes.')}</p>
      <div className="mistakes">
        {topics.map((t) => (
          <div key={`${t.track}|${t.topic}`} className="card mistake">
            <span className="reading__head">
              <span className="chip">{t.topic}</span>
              <span className="hint nowrap">
                {t.mistakes} {tr(plural(t.mistakes, 'ошибка', 'ошибки', 'ошибок'), t.mistakes === 1 ? 'mistake' : 'mistakes')}
              </span>
            </span>
            <StudyLinks track={t.track} topic={t.topic} links={[t.link]} onLesson={onLesson} />
          </div>
        ))}
      </div>
    </>
  );
}

type MainTab = 'progress' | 'tracks' | 'learn';

/** Иконки вкладок 24×24: столбики прогресса, стопка карточек тем и раскрытая книга */
const TAB_ICONS: Record<MainTab, ReactNode> = {
  progress: (
    <path d="M4 10.6a2.5 2.5 0 0 1 .93-1.95l5.5-4.4a2.5 2.5 0 0 1 3.14 0l5.5 4.4A2.5 2.5 0 0 1 20 10.6V18a2.5 2.5 0 0 1-2.5 2.5h-2.75a1 1 0 0 1-1-1V15a1.75 1.75 0 0 0-3.5 0v4.5a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 18v-7.4Z" />
  ),
  tracks: (
    <>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2.5" />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="2.5" />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="2.5" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="2.5" />
    </>
  ),
  learn: (
    <>
      <path d="M3 6a2 2 0 0 1 2-2h4a2.75 2.75 0 0 1 2.25 1.17V20.5A2.75 2.75 0 0 0 9 19.25H5a2 2 0 0 1-2-2z" />
      <path d="M21 6a2 2 0 0 0-2-2h-4a2.75 2.75 0 0 0-2.25 1.17V20.5A2.75 2.75 0 0 1 15 19.25h4a2 2 0 0 0 2-2z" />
    </>
  ),
};

/** Плавающий таббар-капсула + отдельная круглая кнопка поиска справа (паттерн iOS 26 HIG) */
function TabBar({ tab, onTab }: Pick<Props, 'tab' | 'onTab'>) {
  const { tr } = useLanguage();
  const labels: Record<MainTab, string> = {
    progress: tr('Главная', 'Home'),
    tracks: tr('Темы', 'Topics'),
    learn: tr('Учебник', 'Handbook'),
  };
  const select = (t: HomeTab) => {
    if (t === tab) return;
    onTab(t);
    window.scrollTo({ top: 0 });
  };
  return (
    <nav className="tabbar" aria-label={tr('Разделы', 'Sections')}>
      <div className="tabbar__pill" role="tablist">
        {(Object.keys(labels) as MainTab[]).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={`tabbar__item ${tab === t ? 'is-active' : ''}`}
            onClick={() => select(t)}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              {TAB_ICONS[t]}
            </svg>
            <span>{labels[t]}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        role="tab"
        aria-selected={tab === 'search'}
        aria-label={tr('Поиск по учебнику', 'Search handbook')}
        className={`tabbar__search ${tab === 'search' ? 'is-active' : ''}`}
        onClick={() => select('search')}
      >
        <span className="tabbar__search-inner">
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="11" cy="11" r="6.5" />
            <path d="M19.5 19.5l-3.6-3.6" />
          </svg>
        </span>
      </button>
    </nav>
  );
}

function HomeSkeleton() {
  return (
    <main className="screen" aria-busy>
      <div className="card skeleton" style={{ height: 76 }} />
      <div className="card skeleton" style={{ height: 148 }} />
      <div className="skeleton skeleton--text" style={{ width: 100, marginTop: 24 }} />
      <div className="card skeleton" style={{ height: 260 }} />
    </main>
  );
}
