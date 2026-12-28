// Превью для профиля бота (Main Mini App → media previews). Dev-страница /previews.html, экраны 390×844.
// PNG 1170×2532 снимаются скриптом scripts/render-previews.mjs в brand/telegram/previews/.
import { createRoot } from 'react-dom/client';
import { questions } from '../../../content';
import { trackById } from '../../../content/meta';
import type { Profile } from '../../../src/api-types';
import '../styles.css';
import { Home } from '../screens/Home';
import { Lesson } from '../screens/Lesson';
import { Result } from '../screens/Result';
import { Phone } from './Phone';

const baseTracks = (active: boolean) =>
  [...trackById.keys()].map((id, i) => ({
    id,
    total: 40,
    answered: active && i < 6 ? 18 - i * 2 : 0,
    mastered: active && i < 6 ? Math.max(4, 14 - i * 2) : 0,
    attempts: active && i < 6 ? 24 - i * 2 : 0,
    correct: active && i < 6 ? 20 - i * 2 : 0,
  }));

const week = ['21', '22', '23', '24', '25', '26', '27'].map((d, i) => ({
  date: `2026-12-${d}`,
  active: i < 5 || i === 5,
  isToday: d === '26',
}));

const uxProfile: Profile = {
  firstName: 'Аня',
  profession: 'ux',
  onboardingDone: true,
  streak: {
    current: 7,
    best: 12,
    todayDone: true,
    activeDays: 14,
    freezes: 2,
    freezePending: false,
    week,
  },
  tracks: baseTracks(true),
  reviewDue: 4,
  weakTopics: [],
  lessonsRead: ['l-wcag-focus'],
  lastTrack: 'wcag',
  supporter: false,
  energy: { current: 5, max: 5, nextAt: null, fullAt: null, unlimited: false },
  premium: { active: false, tier: 'none', until: null, lifetime: false },
  settings: {
    dailyEnabled: true,
    dailyTime: '10:00',
    reminderEnabled: true,
    reminderTime: '20:00',
    tz: 'Europe/Moscow',
    pausedUntil: null,
    canMessage: true,
  },
};

const qaProfile: Profile = {
  ...uxProfile,
  profession: 'qa',
  lastTrack: 'qa-fundamentals',
  tracks: baseTracks(false).map((t, i) =>
    t.id.startsWith('qa-')
      ? { ...t, answered: i % 3 === 0 ? 12 : 4, mastered: i % 3 === 0 ? 9 : 2, attempts: 14, correct: 11 }
      : t,
  ),
};

const sampleMistakes = questions.filter((q) => q.track === 'material' && q.explanation).slice(0, 2);
const fallbackMistakes = sampleMistakes.length >= 2 ? sampleMistakes : questions.filter((q) => q.explanation).slice(0, 2);

const noop = () => {};

function Previews() {
  return (
    <div style={{ display: 'flex', gap: 24, padding: 24, width: 1720 }}>
      <div className="preview" data-name="home">
        <Phone bare>
          <Home
            profile={uxProfile}
            starting={false}
            tab="progress"
            onTab={noop}
            section="all"
            onSection={noop}
            onStart={noop}
            learnSection="ux"
            onLearnSection={noop}
            learnQuery=""
            onLearnQuery={noop}
            onLearnTrack={noop}
            onLesson={noop}
            onSettings={noop}
            onCalendar={noop}
            onSuggest={noop}
            onSupport={noop}
          />
        </Phone>
      </div>

      <div className="preview" data-name="lesson">
        <Phone back bare>
          <Lesson
            lessonId="l-wcag-focus"
            read={false}
            starting={false}
            onBack={noop}
            onRead={noop}
            onPractice={noop}
          />
        </Phone>
      </div>

      <div className="preview" data-name="qa">
        <Phone bare>
          <Home
            profile={qaProfile}
            starting={false}
            tab="tracks"
            onTab={noop}
            section="all"
            onSection={noop}
            onStart={noop}
            learnSection="qa-base"
            onLearnSection={noop}
            learnQuery=""
            onLearnQuery={noop}
            onLearnTrack={noop}
            onLesson={noop}
            onSettings={noop}
            onCalendar={noop}
            onSuggest={noop}
            onSupport={noop}
          />
        </Phone>
      </div>

      <div className="preview" data-name="result">
        <Phone back bare>
          <Result
            result={{
              total: 10,
              correct: 8,
              answers: [true, true, false, true, true, true, false, true, true, true],
              tracks: Array(10).fill('material'),
              mistakes: fallbackMistakes,
            }}
            session={{ mode: 'track', track: 'material' }}
            profile={uxProfile}
            onProfile={noop}
            onOfferSupport={noop}
            onSettings={noop}
            canRepeat
            starting={false}
            onHome={noop}
            onAgain={noop}
            onOpenStage={noop}
            onOpenTracks={noop}
            onLesson={noop}
          />
        </Phone>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<Previews />);
