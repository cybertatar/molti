import { Suspense, useCallback, useEffect, useState } from 'react';
import { sectionsForProfession, tracks, type ProfessionId, type SectionId, type TrackId } from '../../content/meta';
import type { CompleteResponse, EnergyInfo, Profile } from '../../src/api-types';
import { api, ApiError } from './api';
import { EnergySheet } from './components/EnergySheet';
import { ErrorBoundary } from './ErrorBoundary';
import { Molti } from './molti';
import { importWithRetry, lazyRetry } from './lazy';
import { OverscrollCat } from './OverscrollCat';
import { Home, type HomeTab, type SectionFilter } from './screens/Home';
import type { QuizResult } from './screens/Quiz';
import { tg } from './tg';

const Quiz = lazyRetry(() => import('./screens/Quiz').then((m) => ({ default: m.Quiz })));
const Result = lazyRetry(() => import('./screens/Result').then((m) => ({ default: m.Result })));
const LearnTrack = lazyRetry(() => import('./screens/LearnTrack').then((m) => ({ default: m.LearnTrack })));
const Lesson = lazyRetry(() => import('./screens/Lesson').then((m) => ({ default: m.Lesson })));
const Calendar = lazyRetry(() => import('./screens/Calendar').then((m) => ({ default: m.Calendar })));
const Settings = lazyRetry(() => import('./screens/Settings').then((m) => ({ default: m.Settings })));
const ProfileScreen = lazyRetry(() => import('./screens/Profile').then((m) => ({ default: m.Profile })));
const StampBooklet = lazyRetry(() => import('./screens/StampBooklet').then((m) => ({ default: m.StampBooklet })));
const Suggest = lazyRetry(() => import('./screens/Suggest').then((m) => ({ default: m.Suggest })));
const Support = lazyRetry(() => import('./screens/Support').then((m) => ({ default: m.Support })));
const SupportOffer = lazyRetry(() => import('./screens/Support').then((m) => ({ default: m.SupportOffer })));
const Pro = lazyRetry(() => import('./screens/Pro').then((m) => ({ default: m.Pro })));
const ProfessionOnboarding = lazyRetry(() =>
  import('./screens/ProfessionOnboarding').then((m) => ({ default: m.ProfessionOnboarding })),
);

export type SessionMode =
  | { mode: 'track'; track: TrackId }
  | { mode: 'review' }
  | { mode: 'warmup' }
  | { mode: 'diagnostic' }
  | { mode: 'lesson'; lesson: string };

/** Куда звать после разминки: тема, где больше всего ошибок (при равенстве — раньше в списке тем). Без ошибок — null. */
function warmupNext(result: QuizResult): TrackId | null {
  const mistakes = new Map<TrackId, number>();
  for (const q of result.mistakes) mistakes.set(q.track, (mistakes.get(q.track) ?? 0) + 1);
  let best: TrackId | null = null;
  for (const t of tracks) if ((mistakes.get(t.id) ?? 0) > (best ? mistakes.get(best)! : 0)) best = t.id;
  return best;
}

type Screen =
  | { name: 'home' }
  | { name: 'quiz'; session: SessionMode; questionIds: string[] }
  | { name: 'result'; session: SessionMode; result: QuizResult }
  | { name: 'learn-track'; track: TrackId }
  | { name: 'lesson'; id: string; back?: 'home' }
  | { name: 'settings' }
  | { name: 'profile' }
  | { name: 'booklet' }
  | { name: 'calendar' }
  | { name: 'support' }
  | { name: 'pro' }
  /** back — куда вернуться: на главную или к итогам сессии, не потеряв их */
  | { name: 'suggest'; track?: TrackId; back: Screen };

/** Скелет экрана на время подгрузки ленивого чанка */
function ScreenFallback() {
  return (
    <main className="screen" aria-busy>
      <div className="card skeleton" style={{ height: 120 }} />
      <div className="card skeleton" style={{ height: 220, marginTop: 12 }} />
    </main>
  );
}

/** Последний открытый раздел тем и тему учебника помним на устройстве: кто учит Figma, не переключается каждый раз */
const SECTION_KEY = 'tracks-section';
const LEARN_KEY = 'learn-section';

function loadPref<T extends string>(key: string, fallback: T): T {
  try {
    return (localStorage.getItem(key) as T | null) ?? fallback;
  } catch {
    return fallback;
  }
}

function savePref(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Хранилище недоступно — просто не запоминаем
  }
}

export function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState(false);
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [starting, setStarting] = useState(false);
  // Предложение поддержать ждёт возвращения на главную: экран итогов им не перебиваем
  const [offerSupport, setOfferSupport] = useState<CompleteResponse['offerSupport']>(null);
  const [tab, setTab] = useState<HomeTab>('progress');
  const [section, setSection] = useState<SectionFilter>(() => loadPref<SectionFilter>(SECTION_KEY, 'all'));
  // Неизвестный раздел пейджер сам заменит первым
  const [learnSection, setLearnSection] = useState<SectionId>(() => loadPref<SectionId>(LEARN_KEY, 'ux'));
  const [learnQuery, setLearnQuery] = useState('');
  const [focusStageId, setFocusStageId] = useState<string | null>(null);
  const [savingProfession, setSavingProfession] = useState(false);
  const [energySheet, setEnergySheet] = useState<{ open: boolean; mode: 'info' | 'empty'; message?: string | null }>({
    open: false,
    mode: 'info',
  });
  const [promoAutoTried, setPromoAutoTried] = useState(false);
  const [previewMode] = useState<'result-reward' | 'result-progress' | null>(() => {
    if (!import.meta.env.DEV) return null;
    try {
      const p = new URLSearchParams(window.location.search).get('preview');
      if (p === 'result-reward' || p === 'result-progress') return p;
      return null;
    } catch {
      return null;
    }
  });
  const [previewApplied, setPreviewApplied] = useState(false);
  const [previewOnboarding, setPreviewOnboarding] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('onboarding') === '1';
    } catch {
      return false;
    }
  });

  // Ссылка t.me/<бот>?startapp=<id урока> или startapp=promo_<КОД>
  useEffect(() => {
    const param = tg?.initDataUnsafe?.start_param;
    if (!param || param.startsWith('promo_')) return;
    importWithRetry(() => import('../../content/lessons'))
      .then(({ lessonById }) => {
        if (lessonById.has(param)) setScreen({ name: 'lesson', id: param });
      })
      .catch(() => {});
  }, []);

  // Автоактивация промокода по ссылке t.me/<бот>?startapp=promo_<КОД>
  useEffect(() => {
    const param = tg?.initDataUnsafe?.start_param;
    if (!profile || promoAutoTried || !param || !param.startsWith('promo_')) return;
    const rawCode = param.slice(6).trim();
    if (!rawCode) return;
    setPromoAutoTried(true);
    api
      .redeemPromo(rawCode)
      .then((res) => {
        setProfile((p) => (p ? { ...p, premium: res.premium, energy: res.energy } : p));
        setEnergySheet({
          open: true,
          mode: 'info',
          message:
            res.durationDays === null
              ? 'Molti Pro активирован навсегда!'
              : `Molti Pro активирован на ${res.durationDays} дн.`,
        });
      })
      .catch(() => {
        setEnergySheet({ open: true, mode: 'info' });
      });
  }, [profile, promoAutoTried]);

  const refresh = useCallback(() => {
    api
      .me()
      .then((p) => {
        setProfile(p);
        setError(false);
      })
      .catch(() => setError(true));
  }, []);

  useEffect(refresh, [refresh]);

  // DEV-only preview: opens Result directly with ready stamp+patch or progress-to-stamp without mutating DB
  useEffect(() => {
    if (!import.meta.env.DEV || !previewMode || !profile || previewApplied) return;
    setPreviewApplied(true);
    const targetTrack: TrackId = 'design-process';
    const nextTracks = profile.tracks.map((t) => {
      if (t.id !== targetTrack) return t;
      if (previewMode === 'result-reward') {
        return {
          ...t,
          answered: t.total,
          mastered: t.total,
          attempts: Math.max(t.attempts, t.total),
          correct: Math.max(t.correct, t.total),
        };
      }
      const mastered = Math.max(0, t.total - 3);
      return {
        ...t,
        answered: Math.max(mastered, t.answered),
        mastered,
      };
    });
    const nextStamps = { ...(profile.stamps ?? {}) };
    delete nextStamps[targetTrack];
    delete nextStamps['award:first-topic'];
    setProfile({
      ...profile,
      profession: 'ux',
      onboardingDone: true,
      tracks: nextTracks,
      stamps: nextStamps,
    });
    setScreen({
      name: 'result',
      session: { mode: 'track', track: targetTrack },
      result:
        previewMode === 'result-reward'
          ? {
              correct: 10,
              total: 10,
              answers: Array(10).fill(true),
              mistakes: [],
              tracks: Array(10).fill(targetTrack),
              topics: Array(10).fill('Дизайн-процесс'),
            }
          : {
              correct: 8,
              total: 10,
              answers: [true, true, false, true, true, true, false, true, true, true],
              mistakes: [],
              tracks: Array(10).fill(targetTrack),
              topics: Array(10).fill('Дизайн-процесс'),
            },
    });
  }, [previewMode, profile, previewApplied]);

  const start = async (session: SessionMode) => {
    if (starting) return;
    setStarting(true);
    try {
      const { questionIds, energy } = await api.session(session);
      if (energy) setProfile((p) => (p ? { ...p, energy } : p));
      if (questionIds.length > 0) setScreen({ name: 'quiz', session, questionIds });
    } catch (err) {
      if (err instanceof ApiError && err.status === 429 && err.data?.error === 'no_energy') {
        const nextEnergy = err.data.energy as EnergyInfo | undefined;
        if (nextEnergy) setProfile((p) => (p ? { ...p, energy: nextEnergy } : p));
        setEnergySheet({ open: true, mode: 'empty' });
      } else {
        setError(true);
      }
    } finally {
      setStarting(false);
    }
  };

  const applyProfessionReset = (next: ProfessionId) => {
    const firstSection = sectionsForProfession(next)[0]?.id ?? 'ux';
    setSection('all');
    savePref(SECTION_KEY, 'all');
    setLearnSection(firstSection);
    savePref(LEARN_KEY, firstSection);
    setLearnQuery('');
    setFocusStageId(null);
  };

  const completeOnboarding = async (next: ProfessionId) => {
    if (savingProfession) return;
    setSavingProfession(true);
    try {
      await api.setProfession(next, true);
      applyProfessionReset(next);
      setPreviewOnboarding(false);
      setProfile((p) => (p ? { ...p, profession: next, onboardingDone: true } : p));
      refresh();
      window.scrollTo({ top: 0 });
    } catch {
      setError(true);
    } finally {
      setSavingProfession(false);
    }
  };

  const handleClaimStamp = useCallback((stampId: string, tilt: number) => {
    const stampedAt = Date.now();
    setProfile((p) => {
      if (!p) return p;
      return {
        ...p,
        stamps: {
          ...(p.stamps ?? {}),
          [stampId]: p.stamps?.[stampId] ?? { stampedAt, tilt },
        },
      };
    });
    api.claimStamp(stampId, tilt).then((res) => {
      setProfile((p) => (p ? { ...p, stamps: { ...(p.stamps ?? {}), [stampId]: res.stamp } } : p));
    }).catch(() => {});
  }, []);

  const handleProfessionChanged = (next: ProfessionId) => {
    applyProfessionReset(next);
    setProfile((p) => (p ? { ...p, profession: next, onboardingDone: true } : p));
    setTab('progress');
    refresh();
  };

  const goHome = () => {
    setScreen({ name: 'home' });
    // Экран результатов длинный — без этого главная открылась бы с его прокруткой
    window.scrollTo({ top: 0 });
    refresh();
  };

  const openRoadmapStage = (stageId: string | null) => {
    setFocusStageId(stageId);
    setTab('learn');
    setScreen({ name: 'home' });
    refresh();
  };

  const openTracksSelfStudy = () => {
    setTab('tracks');
    goHome();
  };

  const openSupport = () => {
    setScreen({ name: 'support' });
    window.scrollTo({ top: 0 });
  };

  const openPro = () => {
    setScreen({ name: 'pro' });
    window.scrollTo({ top: 0 });
  };

  const openLesson = (id: string, back?: 'home') => setScreen({ name: 'lesson', id, back });
  const openSuggest = (back: Screen, track?: TrackId) => {
    setScreen({ name: 'suggest', track, back });
    window.scrollTo({ top: 0 });
  };
  // Тема учебника: сюда ведут «Назад» из урока и «Учебник» после закрепления
  const openLearnTrack = (track: TrackId) => {
    setTab('learn');
    setScreen({ name: 'learn-track', track });
  };

  // Отметку ставим сразу: сеть не должна задерживать галочку в списке уроков
  const markRead = (id: string) => {
    setProfile((p) => (p && !p.lessonsRead.includes(id) ? { ...p, lessonsRead: [...p.lessonsRead, id] } : p));
    api.lessonRead(id).catch(() => {
      // Не критично: урок отметится при следующем прочтении
    });
  };

  if (error && !profile) {
    return (
      <main className="screen screen--center">
        <div className="empty">
          <Molti mood="sleep" size={96} />
          <p>Не вышло загрузить тренажёр. Проверь интернет и попробуй ещё раз.</p>
          <button className="button button--secondary" onClick={refresh}>
            Повторить
          </button>
        </div>
      </main>
    );
  }

  return (
    <ErrorBoundary onReset={goHome}>
      <Suspense fallback={<ScreenFallback />}>{renderScreen()}</Suspense>
      {offerSupport && screen.name === 'home' && profile && (
        <Suspense fallback={null}>
          <SupportOffer
            kind={offerSupport}
            onSupport={() => {
              setOfferSupport(null);
              openSupport();
            }}
            onClose={() => setOfferSupport(null)}
          />
        </Suspense>
      )}
      {energySheet.open && profile && (
        <EnergySheet
          profile={profile}
          mode={energySheet.mode}
          initialMessage={energySheet.message}
          onProfileUpdate={setProfile}
          onOpenLearn={() => {
            setTab('learn');
            setScreen({ name: 'home' });
            window.scrollTo({ top: 0 });
          }}
          onOpenPro={openPro}
          onClose={() => setEnergySheet({ open: false, mode: 'info', message: null })}
        />
      )}
      <OverscrollCat />
    </ErrorBoundary>
  );

  function renderScreen() {
    if (profile && (!profile.onboardingDone || previewOnboarding) && screen.name === 'home') {
      return (
        <ProfessionOnboarding
          initialProfession={profile.profession ?? 'ux'}
          saving={savingProfession}
          isTelegram={previewOnboarding ? false : Boolean(tg?.initData)}
          onConfirm={completeOnboarding}
        />
      );
    }
    switch (screen.name) {
      case 'quiz':
        return (
          <Quiz
            key={screen.questionIds.join()}
            session={screen.session}
            questionIds={screen.questionIds}
            streakCounted={profile?.streak.todayDone ?? false}
            onExit={goHome}
            onFinish={(result) => setScreen({ name: 'result', session: screen.session, result })}
          />
        );
      case 'lesson':
        return (
          <Lesson
            key={screen.id}
            lessonId={screen.id}
            read={profile?.lessonsRead.includes(screen.id) ?? false}
            starting={starting}
            onBack={(track) => (screen.back === 'home' ? setScreen({ name: 'home' }) : openLearnTrack(track))}
            onRead={() => markRead(screen.id)}
            onPractice={() => start({ mode: 'lesson', lesson: screen.id })}
          />
        );
      case 'result': {
        const { session } = screen;
        const next = session.mode === 'warmup' ? warmupNext(screen.result) : undefined;
        return (
          <Result
            result={screen.result}
            session={session}
            profile={profile}
            onProfile={setProfile}
            onOfferSupport={setOfferSupport}
            onSettings={() => setScreen({ name: 'settings' })}
            onOpenPro={openPro}
            onClaimStamp={handleClaimStamp}
            onOpenBooklet={() => {
              setScreen({ name: 'booklet' });
              window.scrollTo({ top: 0 });
            }}
            skipRemoteRefresh={Boolean(previewMode)}
            onHome={goHome}
            onAgain={() => start(screen.session)}
            onOpenStage={openRoadmapStage}
            onOpenTracks={openTracksSelfStudy}
            onLesson={openLesson}
            onSuggest={
              session.mode === 'track' || session.mode === 'lesson'
                ? (track) => openSuggest(screen, track)
                : undefined
            }
            canRepeat={session.mode === 'track'}
            starting={starting}
            warmup={
              next === undefined
                ? undefined
                : {
                    track: next,
                    onTrack: (track) => start({ mode: 'track', track }),
                    onTracks: () => {
                      setTab('tracks');
                      goHome();
                    },
                  }
            }
            lessonActions={
              session.mode === 'lesson'
                ? {
                    onNext: openLesson,
                    onTrack: (track) => start({ mode: 'track', track }),
                    onLessons: openLearnTrack,
                  }
                : undefined
            }
          />
        );
      }
      case 'learn-track':
        return profile && <LearnTrack track={screen.track} profile={profile} onBack={goHome} onLesson={openLesson} />;
      case 'calendar':
        return profile && <Calendar profile={profile} onBack={goHome} onSettings={() => setScreen({ name: 'settings' })} />;
      case 'suggest':
        return <Suggest track={screen.track} onBack={() => setScreen(screen.back)} />;
      case 'support':
        return <Support profile={profile} onBack={goHome} onProfile={setProfile} />;
      case 'pro':
        return (
          profile && (
            <Pro
              profile={profile}
              onBack={goHome}
              onProfileUpdate={setProfile}
              onRefresh={refresh}
            />
          )
        );
      case 'settings':
        return (
          profile && (
            <Settings
              profile={profile}
              onBack={goHome}
              onChange={setProfile}
              onOpenPro={openPro}
              onSupport={openSupport}
            />
          )
        );
      case 'profile':
        return (
          profile && (
            <ProfileScreen
              profile={profile}
              onBack={goHome}
              onCalendar={() => {
                setScreen({ name: 'calendar' });
                window.scrollTo({ top: 0 });
              }}
              onSettings={() => {
                setScreen({ name: 'settings' });
                window.scrollTo({ top: 0 });
              }}
              onBooklet={() => {
                setScreen({ name: 'booklet' });
                window.scrollTo({ top: 0 });
              }}
              onClaimStamp={handleClaimStamp}
              onProfessionChanged={handleProfessionChanged}
            />
          )
        );
      case 'booklet':
        return (
          profile && (
            <StampBooklet
              profile={profile}
              onBack={() => {
                setScreen({ name: 'profile' });
                window.scrollTo({ top: 0 });
              }}
              onClaimStamp={handleClaimStamp}
            />
          )
        );
      default:
        return (
          <Home
            profile={profile}
            starting={starting}
            tab={tab}
            onTab={setTab}
            section={section}
            onSection={(s) => {
              setSection(s);
              savePref(SECTION_KEY, s);
            }}
            learnSection={learnSection}
            onLearnSection={(s) => {
              setLearnSection(s);
              savePref(LEARN_KEY, s);
            }}
            learnQuery={learnQuery}
            onLearnQuery={setLearnQuery}
            focusStageId={focusStageId}
            onClearFocusStage={() => setFocusStageId(null)}
            onLearnTrack={openLearnTrack}
            onStart={start}
            onLesson={openLesson}
            onSettings={() => {
              setScreen({ name: 'settings' });
              window.scrollTo({ top: 0 });
            }}
            onProfile={() => {
              setScreen({ name: 'profile' });
              window.scrollTo({ top: 0 });
            }}
            onSuggest={() => openSuggest({ name: 'home' })}
            onSupport={openSupport}
            onCalendar={() => {
              setScreen({ name: 'calendar' });
              window.scrollTo({ top: 0 });
            }}
            onOpenEnergy={() => setEnergySheet({ open: true, mode: 'info' })}
          />
        );
    }
  }
}
