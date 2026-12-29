import { useEffect, useMemo, useState } from 'react';
import { questionById } from '../../../content';
import { PROFESSIONS_CATALOG, type CatalogProfessionId, type ProfessionId } from '../../../content/meta';
import type { ChoiceQuestion } from '../../../content/types';
import { useEnContent } from '../enContent';
import { useLanguage } from '../i18n';
import { Molti } from '../molti';
import { haptic } from '../tg';
import { Wireframe } from '../Wireframe';

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21.94 4.33a1 1 0 0 0-1.08-.17L2.63 11.42a.95.95 0 0 0 .06 1.78l4.53 1.48 1.74 5.29a.8.8 0 0 0 1.32.33l2.58-2.43 4.74 3.49a1 1 0 0 0 1.56-.6l2.99-15.42a1 1 0 0 0-.21-1.01zm-4.13 3.63-7.82 7.02a.5.5 0 0 0-.16.3l-.3 2.53-.98-2.97 9.01-5.68a.25.25 0 0 1 .25.43z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

interface GridProps {
  selected: ProfessionId;
  onSelect: (p: ProfessionId) => void;
  disabled?: boolean;
  compact?: boolean;
}

/** Переиспользуемая сетка 2×4 из 8 профессий (для онбординга и переключателя в профиле). */
export function ProfessionGrid({ selected, onSelect, disabled, compact }: GridProps) {
  const { lang, tr } = useLanguage();
  const [soonNotice, setSoonNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!soonNotice) return;
    const t = setTimeout(() => setSoonNotice(null), 2400);
    return () => clearTimeout(t);
  }, [soonNotice]);

  const handleTap = (id: CatalogProfessionId, available: boolean, title: string) => {
    haptic.tap();
    if (!available) {
      setSoonNotice(
        tr(
          `«${title}» скоро откроем! Сейчас доступны UX/UI, QA и PM.`,
          `"${title}" is coming soon! UX/UI, QA, and PM are open now.`,
        ),
      );
      return;
    }
    if (disabled) return;
    onSelect(id as ProfessionId);
  };

  return (
    <div className={`prof-grid-wrap ${compact ? 'is-compact' : ''}`}>
      <div className="prof-grid" role="radiogroup" aria-label={tr('Направление обучения', 'Learning track')}>
        {PROFESSIONS_CATALOG.map((item) => {
          const title = lang === 'en' ? item.titleEn : item.titleRu;
          const subtitle = lang === 'en' ? item.subtitleEn : item.subtitleRu;
          const active = item.available && selected === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              aria-disabled={!item.available}
              className={`prof-card ${active ? 'is-active' : ''} ${!item.available ? 'is-soon' : ''}`}
              onClick={() => handleTap(item.id, item.available, title)}
            >
              <div className="prof-card__top">
                <span className="prof-card__emoji" aria-hidden>
                  {item.emoji}
                </span>
                {item.available ? (
                  active ? (
                    <span className="prof-card__check" aria-hidden>
                      ✓
                    </span>
                  ) : null
                ) : (
                  <span className="prof-card__badge">{tr('Скоро', 'Soon')}</span>
                )}
              </div>
              <div className="prof-card__title">{title}</div>
              <div className="prof-card__sub">{subtitle}</div>
            </button>
          );
        })}
      </div>

      {soonNotice && (
        <div className="prof-soon-toast" role="status" aria-live="polite">
          {soonNotice}
        </div>
      )}
    </div>
  );
}

type Step = 'profession' | 'level' | 'trial' | 'auth';
type Level = 'beginner' | 'pro';

const TRIAL_QUESTIONS: Record<ProfessionId, readonly string[]> = {
  ux: ['h-003', 'h-004', 'l-001'],
  qa: ['qaf-029', 'qat-024', 'qab-040'],
  pm: ['pmf-001', 'pmp-001', 'pmmet-001'],
  analytics: ['daf-001', 'dasq-001', 'dapm-001'],
};

const BEGINNER_MICRO: Record<
  ProfessionId,
  {
    titleRu: string;
    titleEn: string;
    cueType: 'pay' | 'chat';
    optionsRu: [string, string];
    optionsEn: [string, string];
    correct: number;
    fbRightTitleRu: string;
    fbRightTitleEn: string;
    fbRightRu: string;
    fbRightEn: string;
    fbOtherTitleRu: string;
    fbOtherTitleEn: string;
    fbOtherRu: string;
    fbOtherEn: string;
  }
> = {
  ux: {
    titleRu: 'Что сделает обычный человек?',
    titleEn: 'What does a regular person do?',
    cueType: 'pay',
    optionsRu: [
      'Подумает, что зависло, и нажмёт ещё раз',
      'Спокойно подождёт пару минут без кликов',
    ],
    optionsEn: [
      'Thinks it froze and taps again',
      'Calmly waits a couple minutes without tapping',
    ],
    correct: 0,
    fbRightTitleRu: 'Ты уже думаешь как UX-дизайнер!',
    fbRightTitleEn: 'You already think like a UX designer!',
    fbRightRu: 'Хороший интерфейс всегда подаёт сигнал, что всё идёт по плану, чтобы человеку не приходилось гадать.',
    fbRightEn: 'A good interface always signals that things are working, so people never have to guess.',
    fbOtherTitleRu: 'В жизни мало кто ждёт в тишине!',
    fbOtherTitleEn: 'Few people wait in silence!',
    fbOtherRu: 'Обычно люди жмут повторно и рискуют оплатить дважды. Хороший UX как раз убирает эту тревогу.',
    fbOtherEn: 'Most people tap again and risk paying twice. Good UX removes that anxiety.',
  },
  qa: {
    titleRu: 'Как лучше ответить коллеге?',
    titleEn: 'How would you reply first?',
    cueType: 'chat',
    optionsRu: [
      'На каком экране и после какого клика это случилось?',
      'Попробуй перезагрузить роутер и зайти позже',
    ],
    optionsEn: [
      'Which screen was it, and what did you tap before it broke?',
      'Try rebooting your router and check again later',
    ],
    correct: 0,
    fbRightTitleRu: 'Ты уже думаешь как QA-инженер!',
    fbRightTitleEn: 'You already think like a QA engineer!',
    fbRightRu: 'Тестирование начинается не со сложных программ, а с умения спокойно уточнить факты.',
    fbRightEn: 'Testing starts not with complex tools, but with calmly gathering the facts.',
    fbOtherTitleRu: 'Иногда спасает, но баг так не найти!',
    fbOtherTitleEn: 'Sometimes it helps, but it won’t find the bug!',
    fbOtherRu: 'QA всегда начинает с простого: где нажали и что произошло. Именно с этого и начнём.',
    fbOtherEn: 'QA always starts simple: what was tapped and what happened. That is where we will start.',
  },
  pm: {
    titleRu: 'С чего лучше начать новую фичу?',
    titleEn: 'Where should a new feature start?',
    cueType: 'chat',
    optionsRu: [
      'Уточнить, какую боль клиента она решает и как измерим эффект',
      'Сразу поставить задачу в разработку на ближайший спринт',
    ],
    optionsEn: [
      'Clarify which user problem it solves and how to measure impact',
      'Send it straight to engineering for the next sprint',
    ],
    correct: 0,
    fbRightTitleRu: 'Ты уже думаешь как продакт!',
    fbRightTitleEn: 'You already think like a PM!',
    fbRightRu: 'Сильный продакт сначала понимает ценность и метрику успеха, а потом выбирает решение.',
    fbRightEn: 'Great PMs validate the problem and success metric before building a solution.',
    fbOtherTitleRu: 'Так легко потратить спринт впустую!',
    fbOtherTitleEn: 'Easy way to waste a sprint!',
    fbOtherRu: 'Без проверки боли и метрики фича может не сдвинуть продукт. Начнём с того, как отбирать важное.',
    fbOtherEn: 'Without a clear problem and metric, features miss the mark. We will start with finding what matters.',
  },
  analytics: {
    titleRu: 'В кофейне 9 гостей взяли эспрессо за 150 ₽, а 1 заказал торт на 15 000 ₽. Как честно описать обычный чек?',
    titleEn: 'At a cafe, 9 guests spend $3 and 1 orders a $300 cake. Which number best describes a typical bill?',
    cueType: 'chat',
    optionsRu: [
      'Медиана (150 ₽): один огромный заказ не искажает картину',
      'Среднее (1 635 ₽): просто сложить всё и поделить на 10',
    ],
    optionsEn: [
      'Median ($3): one huge order does not distort the typical bill',
      'Average ($32.7): add everything up and divide by 10',
    ],
    correct: 0,
    fbRightTitleRu: 'Отличное чутьё на данные!',
    fbRightTitleEn: 'Great data instinct!',
    fbRightRu: 'Среднее легко «утащить» одним выбросом, как зарплату отдела одним директором. Медиана показывает типичного гостя.',
    fbRightEn: 'Averages get pulled by outliers. The median shows what a typical guest actually spends.',
    fbOtherTitleRu: 'Вот тут выброс всех и путает!',
    fbOtherTitleEn: 'That is the classic outlier trap!',
    fbOtherRu: 'Почти все гости потратили 150 ₽, но один торт раздул среднее в 10 раз. С таких жизненных примеров и начнём.',
    fbOtherEn: 'Almost everyone spent $3, yet one cake inflated the mean 10x. We will start with simple, real examples like this.',
  },
};

const LEVEL_CARDS: {
  id: Level;
  emoji: string;
  titleRu: string;
  titleEn: string;
  tagRu: string;
  tagEn: string;
  descRu: string;
  descEn: string;
  chipsRu: [string, string, string];
  chipsEn: [string, string, string];
}[] = [
  {
    id: 'beginner',
    emoji: '🌱',
    titleRu: 'Начинаю с нуля',
    titleEn: 'Starting from scratch',
    tagRu: 'Для старта',
    tagEn: 'For starters',
    descRu: 'Разберём базу без сложных терминов: от первых схем до уверенной практики.',
    descEn: 'Learn the fundamentals without jargon: from first diagrams to confident practice.',
    chipsRu: ['🖼 Наглядные схемы', '💡 Примеры из жизни', '🌱 Мягкий старт'],
    chipsEn: ['🖼 Visual diagrams', '💡 Real-life examples', '🌱 Gentle start'],
  },
  {
    id: 'pro',
    emoji: '🔥',
    titleRu: 'Уже в теме',
    titleEn: 'Already in the field',
    tagRu: 'Для практики',
    tagEn: 'For practice',
    descRu: 'Подсветим слепые зоны на радаре и потренируемся на реальных рабочих кейсах.',
    descEn: 'Spot blind spots on your radar and sharpen up on real workplace cases.',
    chipsRu: ['⚡ 3 рабочих кейса', '🕸️ Радар навыков', '🎯 Фокус на пробелах'],
    chipsEn: ['⚡ 3 real cases', '🕸️ Skill radar', '🎯 Gap focus'],
  },
];

interface OnboardingProps {
  initialProfession: ProfessionId;
  saving: boolean;
  /** Внутри Telegram Mini App шаг входа не показывается: профиль уже привязан через initData. */
  isTelegram?: boolean;
  onConfirm: (profession: ProfessionId) => void;
}

/**
 * Пошаговый онбординг по лучшим практикам (NN/g, Apple HIG, Duolingo):
 * 1) Выбор направления 2) Уровень 3) Мини-проба на 3 вопроса (можно пропустить)
 * 4) Мягкий экран входа (только вне Telegram; вход через Apple пока с модалкой «Скоро в App Store»).
 */
export function ProfessionOnboarding({ initialProfession, saving, isTelegram = true, onConfirm }: OnboardingProps) {
  const { lang, tr } = useLanguage();
  const en = useEnContent(lang);

  const [step, setStep] = useState<Step>('profession');
  const [selected, setSelected] = useState<ProfessionId>(initialProfession);
  const [level, setLevel] = useState<Level>('beginner');

  const [trialIndex, setTrialIndex] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);
  const [trialCorrect, setTrialCorrect] = useState(0);
  const [trialDone, setTrialDone] = useState(false);
  const [microOpt, setMicroOpt] = useState<number | null>(null);

  const [appleModalOpen, setAppleModalOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const totalSteps = isTelegram ? 3 : 4;
  const stepOrder: Step[] = isTelegram ? ['profession', 'level', 'trial'] : ['profession', 'level', 'trial', 'auth'];
  const activeStepNum = stepOrder.indexOf(step) + 1;
  const micro = BEGINNER_MICRO[selected];
  const microAnswered = microOpt !== null;
  const microRight = microOpt === micro.correct;

  const trialQuestions = useMemo(() => {
    return TRIAL_QUESTIONS[selected]
      .map((id) => (en?.questions.get(id) ?? questionById.get(id)) as ChoiceQuestion | undefined)
      .filter((q): q is ChoiceQuestion => Boolean(q && Array.isArray(q.options)));
  }, [selected, en]);

  const currentQ = trialQuestions[trialIndex];
  const isAnswered = chosenOpt !== null;
  const isCorrect = currentQ && chosenOpt !== null ? chosenOpt === currentQ.correct : false;

  useEffect(() => {
    if (!authNotice) return;
    const t = setTimeout(() => setAuthNotice(null), 3200);
    return () => clearTimeout(t);
  }, [authNotice]);

  const finishOnboarding = () => {
    haptic.success();
    onConfirm(selected);
  };

  const advanceAfterTrial = () => {
    if (isTelegram) finishOnboarding();
    else {
      setStep('auth');
      window.scrollTo({ top: 0 });
    }
  };

  const handleBack = () => {
    haptic.tap();
    if (step === 'level') setStep('profession');
    else if (step === 'trial') {
      setTrialDone(false);
      setChosenOpt(null);
      setMicroOpt(null);
      setTrialIndex(0);
      setStep('level');
    } else if (step === 'auth') setStep('trial');
  };

  const handleNextTrial = () => {
    haptic.tap();
    if (trialIndex + 1 < trialQuestions.length) {
      setTrialIndex((i) => i + 1);
      setChosenOpt(null);
    } else {
      setTrialDone(true);
      haptic.success();
    }
  };

  return (
    <main className="screen prof-onboard onboard-flow">
      <div className="onboard-top">
        <div className="onboard-top__left">
          {step !== 'profession' && (
            <button type="button" className="onboard-icon-btn" onClick={handleBack} aria-label={tr('Назад', 'Back')}>
              ←
            </button>
          )}
        </div>

        <ol className="onboard-progress" aria-label={tr(`Шаг ${activeStepNum} из ${totalSteps}`, `Step ${activeStepNum} of ${totalSteps}`)}>
          {stepOrder.map((s, idx) => (
            <li key={s} className={`onboard-progress__dot ${idx < activeStepNum ? 'is-filled' : ''}`} />
          ))}
        </ol>

        <div className="onboard-top__right">
          {step === 'profession' && !isTelegram && (
            <button
              type="button"
              className="onboard-signin-btn"
              onClick={() => {
                haptic.tap();
                setStep('auth');
                window.scrollTo({ top: 0 });
              }}
            >
              {tr('Войти', 'Sign in')}
            </button>
          )}
          {step === 'trial' && (
            <button type="button" className="onboard-skip-btn" onClick={advanceAfterTrial}>
              {tr('Пропустить', 'Skip')}
            </button>
          )}
        </div>
      </div>

      {step === 'profession' && (
        <section className="onboard-step">
          <header className="prof-onboard__hero">
            <Molti mood="happy" size={92} interactive />
            <h1 className="prof-onboard__title">
              {tr('Привет! Я Мольти. Что будем качать?', 'Hi! I’m Molti. What will you master?')}
            </h1>
            <p className="hint prof-onboard__sub">
              {tr(
                'Подстроим уроки, тесты и радар навыков. Направление можно сменить в профиле в любой момент.',
                'We will tailor lessons, quizzes, and your skill radar. Switch anytime in your profile.',
              )}
            </p>
          </header>

          <ProfessionGrid selected={selected} onSelect={setSelected} disabled={saving} />

          <div className="prof-onboard__footer">
            <button
              type="button"
              className="button button--primary"
              disabled={saving}
              onClick={() => {
                haptic.tap();
                setStep('level');
                window.scrollTo({ top: 0 });
              }}
            >
              {tr('Дальше', 'Continue')}
            </button>
          </div>
        </section>
      )}

      {step === 'level' && (
        <section className="onboard-step">
          <header className="prof-onboard__hero">
            <Molti mood={level === 'pro' ? 'fire' : 'idle'} size={92} interactive />
            <div className="onboard-bubble" role="status" aria-live="polite">
              {level === 'beginner'
                ? tr(
                    'Без стресса! Покажу одну жизненную задачку без сложных слов.',
                    'No stress! I’ll show one everyday puzzle with zero jargon.',
                  )
                : tr(
                    'Класс! Проверим глаз на 3 коротких рабочих кейсах.',
                    'Nice! Let’s test your eye on 3 short real-world cases.',
                  )}
            </div>
            <h1 className="prof-onboard__title">
              {tr('С чего удобнее начать?', 'Where should we start?')}
            </h1>
            <p className="hint prof-onboard__sub">
              {tr(
                'Выбери темп: подстроим старт и маршрут под твой опыт.',
                'Pick your pace: we will tailor the intro and route to your experience.',
              )}
            </p>
          </header>

          <div className="onboard-levels" role="radiogroup" aria-label={tr('Уровень опыта', 'Experience level')}>
            {LEVEL_CARDS.map((card) => {
              const active = level === card.id;
              const chips = lang === 'en' ? card.chipsEn : card.chipsRu;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`onboard-level-card ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    haptic.tap();
                    setLevel(card.id);
                  }}
                >
                  <div className="onboard-level-card__head">
                    <span className="onboard-level-card__badge-icon" aria-hidden>
                      {card.emoji}
                    </span>
                    <strong className="onboard-level-card__title">
                      {lang === 'en' ? card.titleEn : card.titleRu}
                    </strong>
                    <span className="onboard-level-card__tag">
                      {lang === 'en' ? card.tagEn : card.tagRu}
                    </span>
                    {active && (
                      <span className="onboard-level-card__check" aria-hidden>
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="onboard-level-card__desc">
                    {lang === 'en' ? card.descEn : card.descRu}
                  </p>
                  <ul className="onboard-level-card__chips" aria-hidden>
                    {chips.map((chip) => (
                      <li key={chip}>{chip}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          <div className="prof-onboard__footer">
            <button
              type="button"
              className="button button--primary"
              onClick={() => {
                haptic.tap();
                setTrialIndex(0);
                setChosenOpt(null);
                setMicroOpt(null);
                setTrialCorrect(0);
                setTrialDone(false);
                setStep('trial');
                window.scrollTo({ top: 0 });
              }}
            >
              {level === 'beginner'
                ? tr('Попробовать за 10 секунд', 'Try a 10-sec puzzle')
                : tr('Попробовать 3 вопроса', 'Try 3 quick questions')}
            </button>
          </div>
        </section>
      )}

      {step === 'trial' && level === 'beginner' && (
        <section className="onboard-step onboard-micro">
          <div className="onboard-micro__top">
            <header className="prof-onboard__hero">
              <Molti mood={microAnswered ? 'celebrate' : 'happy'} size={84} interactive />
              <h1 className="prof-onboard__title">
                {lang === 'en' ? micro.titleEn : micro.titleRu}
              </h1>
            </header>

            <div className="onboard-stage" aria-hidden>
              {micro.cueType === 'chat' ? (
                <>
                  <div className="onboard-stage__bar">
                    <span>{tr('Рабочий чат', 'Team chat')}</span>
                    <span>14:02</span>
                  </div>
                  <div className="onboard-stage__chat">
                    <span className="onboard-stage__avatar">{tr('А', 'A')}</span>
                    <div className="onboard-stage__msg">
                      <span className="onboard-stage__sender">{tr('Артём', 'Alex')}</span>
                      <p>
                        {tr(
                          'Слушай, у меня сайт вообще не работает!!',
                          'Hey, the site is completely broken for me!!',
                        )}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="onboard-stage__bar">
                    <span>{tr('Заказ · 490 ₽', 'Order · $19')}</span>
                    <span>{tr('Оплата', 'Checkout')}</span>
                  </div>
                  <div className="onboard-stage__pay">
                    <div className="onboard-stage__pay-btn">
                      {tr('Оплатить', 'Pay now')}
                    </div>
                    <span className="onboard-stage__pay-status">
                      {tr('Нажато 5 сек назад · экран замер', 'Tapped 5 sec ago · screen froze')}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="onboard-micro__bottom">
            <div className="onboard-trial__opts">
              {(lang === 'en' ? micro.optionsEn : micro.optionsRu).map((opt, idx) => {
                const picked = microOpt === idx;
                const right = idx === micro.correct;
                let cls = 'onboard-opt';
                let keyLabel = idx === 0 ? 'A' : 'B';
                if (microAnswered) {
                  if (right) {
                    cls += ' is-correct';
                    keyLabel = '✓';
                  } else if (picked) {
                    cls += ' is-wrong';
                    keyLabel = '✕';
                  } else {
                    cls += ' is-dimmed';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    disabled={microAnswered}
                    onClick={() => {
                      setMicroOpt(idx);
                      if (idx === micro.correct) haptic.success();
                      else haptic.tap();
                    }}
                  >
                    <span className="onboard-opt__key" aria-hidden>{keyLabel}</span>
                    <span className="onboard-opt__text">{opt}</span>
                  </button>
                );
              })}
            </div>

            {microAnswered ? (
              <>
                <div className={`onboard-micro__reveal ${microRight ? 'is-correct' : 'is-warm'}`} role="status">
                  <span className="onboard-micro__reveal-ico" aria-hidden>
                    {microRight ? '✨' : '💡'}
                  </span>
                  <div>
                    <strong>
                      {microRight
                        ? lang === 'en'
                          ? micro.fbRightTitleEn
                          : micro.fbRightTitleRu
                        : lang === 'en'
                          ? micro.fbOtherTitleEn
                          : micro.fbOtherTitleRu}
                    </strong>
                    <p>
                      {microRight
                        ? lang === 'en'
                          ? micro.fbRightEn
                          : micro.fbRightRu
                        : lang === 'en'
                          ? micro.fbOtherEn
                          : micro.fbOtherRu}
                    </p>
                  </div>
                </div>
                <button type="button" className="button button--primary" disabled={saving} onClick={advanceAfterTrial}>
                  {saving
                    ? tr('Сохраняем…', 'Saving…')
                    : isTelegram
                      ? tr('Открыть тренажёр', 'Open trainer')
                      : tr('Сохранить прогресс', 'Save my progress')}
                </button>
              </>
            ) : (
              <p className="onboard-micro__hint">
                {tr('Выбери один из вариантов', 'Pick one of the options')}
              </p>
            )}
          </div>
        </section>
      )}

      {step === 'trial' && level === 'pro' && !trialDone && currentQ && (
        <section className="onboard-step onboard-trial">
          <div className="onboard-trial__meta">
            <span className="chip">
              {tr(`Проба ${trialIndex + 1} из ${trialQuestions.length}`, `Warm-up ${trialIndex + 1} of ${trialQuestions.length}`)}
            </span>
            <Molti mood={isAnswered ? (isCorrect ? 'happy' : 'oops') : 'idle'} size={56} />
          </div>

          <div className="card onboard-trial__card">
            {currentQ.image && (
              <div className="onboard-trial__img">
                <Wireframe name={currentQ.image} />
              </div>
            )}
            <h2 className="onboard-trial__q">{currentQ.text}</h2>

            <div className="onboard-trial__opts">
              {currentQ.options.map((opt, idx) => {
                const picked = chosenOpt === idx;
                const right = idx === currentQ.correct;
                let cls = 'onboard-opt';
                if (isAnswered) {
                  if (right) cls += ' is-correct';
                  else if (picked) cls += ' is-wrong';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    disabled={isAnswered}
                    onClick={() => {
                      setChosenOpt(idx);
                      if (idx === currentQ.correct) {
                        setTrialCorrect((n) => n + 1);
                        haptic.success();
                      } else {
                        haptic.error();
                      }
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className={`onboard-trial__fb ${isCorrect ? 'is-correct' : 'is-wrong'}`} role="status">
                <strong>{isCorrect ? tr('Верно!', 'Nice!') : tr('Хорошая попытка!', 'Good try!')}</strong>
                <p>{currentQ.summary}</p>
              </div>
            )}
          </div>

          {isAnswered && (
            <div className="prof-onboard__footer">
              <button type="button" className="button button--primary" disabled={saving} onClick={handleNextTrial}>
                {trialIndex + 1 < trialQuestions.length
                  ? tr('Следующий вопрос', 'Next question')
                  : tr('Посмотреть итог', 'See result')}
              </button>
            </div>
          )}
        </section>
      )}

      {step === 'trial' && level === 'pro' && trialDone && (
        <section className="onboard-step onboard-done">
          <header className="prof-onboard__hero">
            <Molti mood="celebrate" size={112} interactive />
            <h1 className="prof-onboard__title">
              {tr(`Отлично! ${trialCorrect} из ${trialQuestions.length}`, `Awesome! ${trialCorrect} of ${trialQuestions.length}`)}
            </h1>
            <p className="hint prof-onboard__sub">
              {tr(
                'Вот так просто всё и работает: короткие разборы, визуальные схемы и живая практика по 5 минут в день.',
                'That is the whole rhythm: crisp explanations, visual diagrams, and 5 minutes of practice a day.',
              )}
            </p>
          </header>

          <div className="prof-onboard__footer">
            <button type="button" className="button button--primary" disabled={saving} onClick={advanceAfterTrial}>
              {saving
                ? tr('Сохраняем…', 'Saving…')
                : isTelegram
                  ? tr('Открыть тренажёр', 'Open trainer')
                  : tr('Сохранить прогресс', 'Save my progress')}
            </button>
          </div>
        </section>
      )}

      {step === 'auth' && !isTelegram && (
        <section className="onboard-step onboard-auth">
          <header className="prof-onboard__hero">
            <Molti mood="celebrate" size={92} interactive />
            <h1 className="prof-onboard__title">
              {tr('Сохрани свой прогресс', 'Save your progress')}
            </h1>
            <p className="hint prof-onboard__sub">
              {tr(
                'Вход занимает 5 секунд. Никакого спама и лишних паролей.',
                'Sign in takes 5 seconds. No spam, no extra passwords.',
              )}
            </p>
          </header>

          <ul className="onboard-auth__perks" aria-label={tr('Что сохранится', 'What gets saved')}>
            <li className="onboard-auth__perk">
              <span className="onboard-auth__perk-ico" aria-hidden>🔥</span>
              <span>{tr('Серия дней и заморозки не сгорят', 'Keep your streak and freezes safe')}</span>
            </li>
            <li className="onboard-auth__perk">
              <span className="onboard-auth__perk-ico" aria-hidden>🕸️</span>
              <span>{tr('Радар навыков и пройденные уроки', 'Skill radar and completed lessons')}</span>
            </li>
            <li className="onboard-auth__perk">
              <span className="onboard-auth__perk-ico" aria-hidden>📱</span>
              <span>{tr('Перенос прогресса из Telegram и обратно', 'Sync progress with Telegram anytime')}</span>
            </li>
          </ul>

          <div className="onboard-auth__actions">
            <button
              type="button"
              className="onboard-auth-btn onboard-auth-btn--google"
              onClick={() => {
                haptic.tap();
                setAuthNotice(
                  tr(
                    'Вход через Google подключится в нативной сборке Android / iOS (OAuth Client ID).',
                    'Google Sign-In activates in the native Android / iOS build once OAuth Client IDs are set.',
                  ),
                );
              }}
            >
              <GoogleIcon />
              <span>{tr('Войти через Google', 'Continue with Google')}</span>
            </button>

            <button
              type="button"
              className="onboard-auth-btn onboard-auth-btn--tg"
              onClick={() => {
                haptic.tap();
                setAuthNotice(
                  tr(
                    'Привязку через Telegram-бота (6-значный код) можно включить в нативном приложении iOS / Android.',
                    'Telegram bot linking (6-digit code) connects your progress in the native iOS / Android app.',
                  ),
                );
              }}
            >
              <TelegramIcon />
              <span>{tr('Войти через Telegram', 'Continue with Telegram')}</span>
            </button>

            <button
              type="button"
              className="onboard-auth-btn onboard-auth-btn--apple is-disabled-preview"
              aria-disabled="true"
              onClick={() => {
                haptic.tap();
                setAppleModalOpen(true);
              }}
            >
              <AppleIcon />
              <span>{tr('Войти через Apple', 'Continue with Apple')}</span>
              <span className="onboard-auth-btn__badge">{tr('Скоро', 'Soon')}</span>
            </button>

            <div className="onboard-auth__divider" aria-hidden>
              <span>{tr('или', 'or')}</span>
            </div>

            <button
              type="button"
              className="onboard-auth-btn onboard-auth-btn--guest"
              disabled={saving}
              onClick={finishOnboarding}
            >
              {saving ? tr('Сохраняем…', 'Saving…') : tr('Продолжить как Гость', 'Continue as Guest')}
            </button>

            <p className="hint onboard-auth__note">
              {tr(
                'В гостевом режиме прогресс хранится только на этом устройстве. Войти можно позже в профиле.',
                'Guest progress is saved on this device only. You can sign in later in your profile.',
              )}
            </p>
          </div>

          {authNotice && (
            <div className="prof-soon-toast" role="status" aria-live="polite">
              {authNotice}
            </div>
          )}
        </section>
      )}

      {appleModalOpen && (
        <div
          className="onboard-modal-backdrop"
          role="presentation"
          onClick={() => setAppleModalOpen(false)}
        >
          <div
            className="card onboard-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="apple-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <Molti mood="oops" size={76} />
            <h2 id="apple-modal-title">
              {tr('Sign in with Apple появится позже', 'Sign in with Apple is coming soon')}
            </h2>
            <p className="hint">
              {tr(
                'Этот способ входа включится сразу после выхода приложения в App Store. Сейчас можно войти через Google, связать Telegram или продолжить как Гость: прогресс сохранится.',
                'This option unlocks once the app launches on the App Store. Right now you can use Google, link Telegram, or continue as Guest and keep your progress.',
              )}
            </p>
            <button
              type="button"
              className="button button--primary"
              onClick={() => setAppleModalOpen(false)}
            >
              {tr('Понятно', 'Got it')}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
