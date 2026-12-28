import { useEffect, useLayoutEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import type { HistoryDay, HistoryResponse, Profile } from '../../../src/api-types';
import { addMonths, dayLevel, monthGrid, monthOf, summarize, yearWeeks, type YearMonth } from '../../../src/calendar';
import { FREEZE_EARN_EVERY, MAX_FREEZES } from '../../../src/streak';
import { addDays } from '../../../src/time';
import { api } from '../api';
import { BackButton } from '../buttons';
import { days, plural, shortDate, WEEKDAYS } from '../format';
import { useLanguage } from '../i18n';
import { notificationsOff, notificationsSummary } from '../notify';
import { share, ShareIcon } from '../share';
import { haptic } from '../tg';

const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const MONTHS_SHORT_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const monthTitle = (ym: YearMonth, isEn: boolean) => `${(isEn ? MONTHS_EN : MONTHS)[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;
const longDate = (d: string, isEn: boolean) =>
  isEn ? `${MONTHS_SHORT_EN[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8))}` : `${Number(d.slice(8))} ${MONTHS_GEN[Number(d.slice(5, 7)) - 1]}`;
const answersWord = (n: number, isEn: boolean) => (isEn ? (n === 1 ? 'answer' : 'answers') : plural(n, 'ответ', 'ответа', 'ответов'));
const percent = (x: number) => `${Math.round(x * 100)}%`;

function CalFlameIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.6 2.3a.8.8 0 0 0-1.2 0c-1.8 2.2-2.6 4.4-2.8 6-.6-.5-1.1-1.3-1.4-2.2a.8.8 0 0 0-1.4-.2C4.2 8.2 3.5 10.9 3.5 13.5a8.5 8.5 0 0 0 17 0c0-4.7-3.4-7.9-7.9-11.2ZM12 19.5a3.5 3.5 0 0 1-3.5-3.5c0-1.5.9-2.8 2.3-3.9.4-.3 1-.1 1.1.4.2.9.7 1.6 1.3 2 .9.6 1.8 1.4 1.8 2.5A2.5 2.5 0 0 1 12 19.5Z" />
    </svg>
  );
}

function CalStarIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="m12 2.5 2.8 5.9 6.5.9-4.7 4.5 1.1 6.5L12 17.2l-5.7 3.1 1.1-6.5-4.7-4.5 6.5-.9L12 2.5Z" />
    </svg>
  );
}

function CalDaysIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7.5 2a1 1 0 0 1 1 1v1h7V3a1 1 0 1 1 2 0v1H19a3 3 0 0 1 3 3v1.5H2V7a3 3 0 0 1 3-3h1.5V3a1 1 0 0 1 1-1ZM2 10.5h20V19a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8.5Z" />
    </svg>
  );
}

function CalSnowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
      <path d="m9.5 4.5 2.5 2.5 2.5-2.5M9.5 19.5l2.5-2.5 2.5 2.5M4.5 9.5 7 12l-2.5 2.5M19.5 9.5 17 12l2.5 2.5" />
    </svg>
  );
}

function CalBellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
      <path d="M10 21h4" />
    </svg>
  );
}

interface Props {
  profile: Profile;
  onBack: () => void;
  onSettings: () => void;
}

/** Календарь занятий: месяц с днями стрика, итоги и карта за год */
export function Calendar({ profile, onBack, onSettings }: Props) {
  const { lang, tr } = useLanguage();
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [error, setError] = useState(false);
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    api
      .history()
      .then(setData)
      .catch(() => setError(true));
  }, []);

  const weekdays = lang === 'en' ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] : WEEKDAYS;

  const handleShareStreak = async () => {
    if (sharing) return;
    haptic.tap();
    setSharing(true);
    try {
      await share(
        { kind: 'streak' },
        {
          kind: 'streak',
          current: profile.streak.current,
          best: profile.streak.best,
          week: profile.streak.week.map((d, i) => ({ label: weekdays[i], active: d.active, isToday: d.isToday })),
        },
      );
    } catch {
      haptic.error();
    } finally {
      setSharing(false);
    }
  };

  const showYearMap = !!data && (profile.streak.activeDays >= 5 || data.days.length >= 5);
  const pausedUntil = profile.settings.pausedUntil;
  const notifyOff = notificationsOff(profile.settings) || !!pausedUntil;
  const notifySub = pausedUntil
    ? tr(`На паузе до ${shortDate(pausedUntil)}`, `Paused until ${shortDate(pausedUntil)}`)
    : notifyOff
      ? tr('Выключены · включить', 'Off · tap to enable')
      : lang === 'en'
        ? tr('Включены', 'Enabled')
        : notificationsSummary(profile.settings);

  return (
    <main className="screen calendar">
      <BackButton onClick={onBack} />
      <header className="cal-header">
        <h1 className="page-title" style={{ margin: 0 }}>
          {tr('Календарь', 'Calendar')}
        </h1>
        {profile.streak.current > 0 && (
          <button
            type="button"
            className="cal-share-btn"
            aria-label={tr('Поделиться стриком', 'Share streak')}
            disabled={sharing}
            aria-busy={sharing}
            onClick={handleShareStreak}
          >
            <ShareIcon />
          </button>
        )}
      </header>

      <StreakTiles profile={profile} />

      {data ? (
        <>
          <MonthCard data={data} />
          {showYearMap && (
            <>
              <h2 className="section-title">{tr('За год', 'This year')}</h2>
              <YearCard data={data} />
            </>
          )}
        </>
      ) : error ? (
        <p className="hint calendar__error">
          {tr('Не получилось загрузить историю. Проверь интернет и открой календарь ещё раз.', 'Could not load history. Check your connection and try again.')}
        </p>
      ) : (
        <div className="card skeleton" style={{ height: 330 }} />
      )}

      <div className="card home-list">
        <button type="button" className="home-list__row" onClick={onSettings}>
          <span className="home-list__icon home-list__icon--muted">
            <CalBellIcon />
          </span>
          <span className="home-list__body">
            <span className="home-list__title">{tr('Уведомления', 'Notifications')}</span>
            <span className="home-list__sub">{notifySub}</span>
          </span>
          <span className="chevron" aria-hidden>
            ›
          </span>
        </button>
      </div>
    </main>
  );
}

function StreakTiles({ profile }: { profile: Profile }) {
  const { tr } = useLanguage();
  const { current, best, activeDays, freezes, freezePending } = profile.streak;

  return (
    <>
      <section className="profile-stats" aria-label={tr('Сводка стрика', 'Streak summary')}>
        <div className="card profile-stat">
          <div className="profile-stat__head">
            <span className="profile-stat__label">{tr('Подряд', 'Streak')}</span>
            <span className="profile-stat__icon profile-stat__icon--streak">
              <CalFlameIcon />
            </span>
          </div>
          <span className="profile-stat__value">
            {current} <span className="profile-stat__unit">{tr(days(current), 'd')}</span>
          </span>
        </div>

        <div className="card profile-stat">
          <div className="profile-stat__head">
            <span className="profile-stat__label">{tr('Рекорд', 'Best')}</span>
            <span className="profile-stat__icon profile-stat__icon--streak">
              <CalStarIcon />
            </span>
          </div>
          <span className="profile-stat__value">
            {best} <span className="profile-stat__unit">{tr(days(best), 'd')}</span>
          </span>
        </div>

        <div className="card profile-stat">
          <div className="profile-stat__head">
            <span className="profile-stat__label">{tr('Всего', 'Total')}</span>
            <span className="profile-stat__icon profile-stat__icon--book">
              <CalDaysIcon />
            </span>
          </div>
          <span className="profile-stat__value">
            {activeDays} <span className="profile-stat__unit">{tr(days(activeDays), 'd')}</span>
          </span>
        </div>
      </section>

      <div className="card cal-freeze">
        <div className="cal-freeze__left">
          <span className="home-list__icon home-list__icon--accent">
            <CalSnowIcon />
          </span>
          <div className="cal-freeze__body">
            <div className="cal-freeze__title">{tr('Заморозки стрика', 'Streak freezes')}</div>
            <div className="cal-freeze__sub">
              {freezePending
                ? tr('Заморозка держит стрик сегодня', 'Freeze is holding your streak today')
                : tr(`+1 за каждые ${FREEZE_EARN_EVERY} дн. подряд`, `+1 every ${FREEZE_EARN_EVERY} days in a row`)}
            </div>
          </div>
        </div>
        <div className="cal-freeze__right" aria-label={tr(`${freezes} из ${MAX_FREEZES}`, `${freezes} of ${MAX_FREEZES}`)}>
          <div className="cal-freeze__slots" aria-hidden>
            {Array.from({ length: MAX_FREEZES }, (_, idx) => (
              <span key={idx} className={`cal-freeze__slot${idx < freezes ? ' is-filled' : ''}`} />
            ))}
          </div>
          <span className="cal-freeze__count">
            {freezes}/{MAX_FREEZES}
          </span>
        </div>
      </div>
    </>
  );
}

function MonthCard({ data }: { data: HistoryResponse }) {
  const { lang, tr } = useLanguage();
  const isEn = lang === 'en';
  const weekdays = isEn ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] : WEEKDAYS;
  const byDate = useMemo(() => new Map(data.days.map((d) => [d.date, d])), [data]);
  const thisMonth = monthOf(data.today);
  const firstMonth = data.days.length ? monthOf(data.days[0].date) : thisMonth;
  const [month, setMonth] = useState(thisMonth);
  const [selected, setSelected] = useState<string | null>(null);
  const touchX = useRef<number | null>(null);

  const canPrev = month > firstMonth;
  const canNext = month < thisMonth;
  const go = (n: number) => {
    setMonth((m) => addMonths(m, n));
    setSelected(null);
  };

  // Свайп по месяцу листает его, как в системном календаре
  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (dx > 50 && canPrev) go(-1);
    if (dx < -50 && canNext) go(1);
  };

  const grid = monthGrid(month);
  const monthDays = grid.flat().filter((d): d is string => !!d).map((d) => byDate.get(d)).filter((d): d is HistoryDay => !!d);
  const total = summarize(monthDays);
  const pick = selected ? byDate.get(selected) : undefined;
  const inStreak = (d: string | null) => {
    const info = d ? byDate.get(d) : undefined;
    return !!(info?.active || info?.frozen);
  };

  return (
    <section className="card month" aria-label={tr('Месяц', 'Month')} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="month__head">
        <button className="month__nav" onClick={() => go(-1)} disabled={!canPrev} aria-label={tr('Предыдущий месяц', 'Previous month')}>
          ‹
        </button>
        <h2 className="month__title" aria-live="polite">
          {monthTitle(month, isEn)}
        </h2>
        <button className="month__nav" onClick={() => go(1)} disabled={!canNext} aria-label={tr('Следующий месяц', 'Next month')}>
          ›
        </button>
      </div>
      <div className="month__weekdays" aria-hidden>
        {weekdays.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div className="month__grid" role="grid">
        {grid.map((week, i) => (
          <div key={i} className="month__week" role="row">
            {week.map((d, j) => {
              if (!d) return <span key={j} className="day day--empty" role="gridcell" />;
              const info = byDate.get(d);
              const level = dayLevel(info);
              // Дни стрика подряд соединены полосой, как цепочка (включая замороженные)
              const linked = !!(info?.active || info?.frozen);
              const chainPrev = linked && inStreak(addDays(d, -1)) && j > 0;
              const chainNext = linked && inStreak(addDays(d, 1)) && j < 6;
              const statusLabel = info?.active
                ? tr('день засчитан', 'completed')
                : info?.frozen
                  ? tr('заморозка стрика', 'streak freeze')
                  : tr('не засчитан', 'not completed');
              const label = `${longDate(d, isEn)}: ${statusLabel}${info?.answers ? `, ${info.answers} ${answersWord(info.answers, isEn)}` : ''}`;
              return (
                <span key={d} role="gridcell" className={`day ${chainPrev ? 'chain-prev' : ''} ${chainNext ? 'chain-next' : ''}`}>
                  <button
                    className={`day__dot ${info?.frozen && !info?.active ? 'is-frozen' : `level-${level}`} ${d === data.today ? 'is-today' : ''} ${d === selected ? 'is-selected' : ''} ${d > data.today ? 'is-future' : ''}`}
                    disabled={d > data.today}
                    aria-label={label}
                    aria-pressed={d === selected}
                    onClick={() => setSelected(d === selected ? null : d)}
                  >
                    {Number(d.slice(8))}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="month__summary" aria-live="polite">
        {selected ? (
          <>
            <b>{longDate(selected, isEn)}</b>
            {pick?.active ? tr(', в зачёте', ', completed') : pick?.frozen ? tr(', заморозка', ', freeze') : tr(', без занятий', ', no activity')}
            {pick?.answers ? `, ${pick.answers} ${answersWord(pick.answers, isEn)}, ${percent(pick.correct / pick.answers)} ${tr('верных', 'correct')}` : ''}
          </>
        ) : total.activeDays === 0 && total.answers === 0 ? (
          tr('В этом месяце пока тихо', 'Quiet month so far')
        ) : (
          <>
            <b>
              {total.activeDays} {isEn ? (total.activeDays === 1 ? 'day' : 'days') : plural(total.activeDays, 'день', 'дня', 'дней')}
            </b>
            {total.answers > 0 && `, ${total.answers} ${answersWord(total.answers, isEn)}`}
            {total.accuracy !== null && `, ${percent(total.accuracy)} ${tr('верных', 'correct')}`}
          </>
        )}
      </p>
      <div className="month__legend" aria-hidden>
        <span className="month__legend-item">
          <span className="month__legend-dot is-active" />
          <span>{tr('В зачёте', 'Completed')}</span>
        </span>
        <span className="month__legend-item">
          <span className="month__legend-dot is-frozen" />
          <span>{tr('Заморозка', 'Freeze')}</span>
        </span>
      </div>
    </section>
  );
}

/** Карта за год: столбец — неделя, клетка — день, ярче — больше ответов. Прокручена к текущей неделе. */
function YearCard({ data }: { data: HistoryResponse }) {
  const { lang, tr } = useLanguage();
  const isEn = lang === 'en';
  const monthsShort = isEn ? MONTHS_SHORT_EN : MONTHS_SHORT;
  const byDate = useMemo(() => new Map(data.days.map((d) => [d.date, d])), [data]);
  const weeks = useMemo(() => yearWeeks(data.today), [data.today]);
  const scroller = useRef<HTMLDivElement>(null);
  const yearAgo = addDays(data.today, -364);
  const year = summarize(data.days.filter((d) => d.date >= yearAgo));

  useLayoutEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  return (
    <section className="card year">
      <p className="hint">
        {year.activeDays} {isEn ? (year.activeDays === 1 ? 'active day' : 'active days') : `${plural(year.activeDays, 'день', 'дня', 'дней')} с занятиями`}
        {year.answers > 0 && `, ${year.answers} ${answersWord(year.answers, isEn)}`}
      </p>
      <div className="year__scroll" ref={scroller}>
        <div className="year__months" aria-hidden>
          {weeks.map((w, i) => {
            // Подпись месяца — над неделей, в которую попало его первое число
            const first = w.find((d) => d?.endsWith('-01'));
            return <span key={i}>{first ? monthsShort[Number(first.slice(5, 7)) - 1] : ''}</span>;
          })}
        </div>
        <div className="year__grid" role="img" aria-label={tr(`Карта занятий за год: ${year.activeDays} дн.`, `Year activity map: ${year.activeDays} active days`)}>
          {weeks.map((w, i) => (
            <div key={i} className="year__week">
              {w.map((d, j) => {
                const info = d ? byDate.get(d) : undefined;
                const tone = !d ? 'is-empty' : info?.frozen && !info?.active ? 'is-frozen' : `level-${dayLevel(info)}`;
                return <span key={j} className={`year__cell ${tone} ${d === data.today ? 'is-today' : ''}`} />;
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="year__legend" aria-hidden>
        <span>{tr('Меньше', 'Less')}</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`year__cell level-${l}`} />
        ))}
        <span>{tr('Больше', 'More')}</span>
      </div>
    </section>
  );
}
