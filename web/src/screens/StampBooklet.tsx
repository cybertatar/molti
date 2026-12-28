import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { Profile } from '../../../src/api-types';
import { BackButton } from '../buttons';
import { BookletItemModal, PatchRitualModal, StampRitualModal } from '../components/StampBookletModals';
import { useEnContent } from '../enContent';
import { useLanguage } from '../i18n';
import { buildBookletData, formatStampDate, type BookletData, type BookletItem } from '../stamps';
import { haptic } from '../tg';

interface Props {
  profile: Profile;
  onBack: () => void;
  onClaimStamp: (stampId: string, tilt: number) => void;
}

function findInitialTarget(data: BookletData): { tab: 'topics' | 'awards'; stampId: string | null } {
  const readyTopic = data.allTopics.find((i) => i.status === 'ready');
  if (readyTopic) return { tab: 'topics', stampId: readyTopic.stampId };

  const readyAward = data.allAwards.find((i) => i.status === 'ready');
  if (readyAward) return { tab: 'awards', stampId: readyAward.stampId };

  const claimed = [
    ...data.allTopics.filter((i) => i.status === 'claimed').map((i) => ({ tab: 'topics' as const, item: i })),
    ...data.allAwards.filter((i) => i.status === 'claimed').map((i) => ({ tab: 'awards' as const, item: i })),
  ].sort((a, b) => (b.item.stampedAt ?? 0) - (a.item.stampedAt ?? 0));

  if (claimed.length > 0) return { tab: claimed[0].tab, stampId: claimed[0].item.stampId };

  return { tab: 'topics', stampId: null };
}

export function StampBooklet({ profile, onBack, onClaimStamp }: Props) {
  const { lang, tr } = useLanguage();
  const enContent = useEnContent(lang);

  const data = useMemo(() => buildBookletData(profile, lang, enContent), [profile, lang, enContent]);
  const initialTargetRef = useRef<{ tab: 'topics' | 'awards'; stampId: string | null } | null>(null);
  if (!initialTargetRef.current) {
    initialTargetRef.current = findInitialTarget(data);
  }

  const [tab, setTab] = useState<'topics' | 'awards'>(initialTargetRef.current.tab);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [ritualItem, setRitualItem] = useState<BookletItem | null>(null);
  const [detailItem, setDetailItem] = useState<BookletItem | null>(null);

  const slotRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const groups = tab === 'topics' ? data.topicGroups : data.awardGroups;
  const activeList = tab === 'topics' ? data.allTopics : data.allAwards;
  const doneCount = activeList.filter((i) => i.status === 'claimed').length;
  const topicsDone = data.allTopics.filter((i) => i.status === 'claimed').length;
  const awardsDone = data.allAwards.filter((i) => i.status === 'claimed').length;

  useEffect(() => {
    const targetId = initialTargetRef.current?.stampId;
    if (!targetId) return;

    let focusTimer: number | null = null;
    const rafId = window.requestAnimationFrame(() => {
      const el = slotRefs.current[targetId];
      if (!el) return;
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      setFocusedId(targetId);
      focusTimer = window.setTimeout(() => setFocusedId(null), 1200);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (focusTimer !== null) window.clearTimeout(focusTimer);
    };
  }, []);

  const openSlot = (item: BookletItem) => {
    haptic.tap();
    if (item.status === 'ready') setRitualItem(item);
    else setDetailItem(item);
  };

  return (
    <main className="screen">
      <BackButton onClick={onBack} />
      <header className="bk-header">
        <h1 className="page-title" style={{ margin: 0 }}>
          {tr(`Книжечка · ${data.code}`, `Booklet · ${data.code}`)}
        </h1>
        <span className="bk-pill-count">
          {doneCount}/{activeList.length}
        </span>
      </header>

      <div className="bk-sticky-nav">
        <div className="bk-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            className={`bk-tab${tab === 'topics' ? ' is-active' : ''}`}
            onClick={() => {
              if (tab === 'topics') return;
              haptic.tap();
              setTab('topics');
            }}
          >
            <span>{tr('Темы', 'Topics')}</span>
            <span className="bk-tab-count">
              {topicsDone}/{data.allTopics.length}
            </span>
            {data.readyTopicsCount > 0 && <span className="bk-tab-dot" aria-hidden />}
          </button>
          <button
            type="button"
            role="tab"
            className={`bk-tab${tab === 'awards' ? ' is-active' : ''}`}
            onClick={() => {
              if (tab === 'awards') return;
              haptic.tap();
              setTab('awards');
            }}
          >
            <span>{tr('Награды', 'Awards')}</span>
            <span className="bk-tab-count">
              {awardsDone}/{data.allAwards.length}
            </span>
            {data.readyAwardsCount > 0 && <span className="bk-tab-dot" aria-hidden />}
          </button>
        </div>
      </div>

      <section className={`bk-notebook${tab === 'awards' ? ' bk-notebook--fabric' : ''}`}>
        {groups.map((group) => {
          const groupDone = group.items.filter((i) => i.status === 'claimed').length;
          return (
            <div
              key={`${tab}-${group.code}`}
              className="bk-stage"
              style={{ '--bk-stage-color': group.colorVar } as CSSProperties}
            >
              <div className="bk-stage-head">
                <h3>
                  {tab === 'topics' && <span className="bk-stage-code">{group.code}</span>}
                  {group.title}
                </h3>
                <span className="bk-stage-count">
                  {groupDone}/{group.items.length}
                </span>
              </div>

              <div className="bk-grid">
                {group.items.map((item) => {
                  const isPatch = item.kind === 'patch';
                  return (
                    <button
                      key={item.stampId}
                      ref={(el) => {
                        slotRefs.current[item.stampId] = el;
                      }}
                      type="button"
                      className={`bk-slot bk-slot--${item.status}${focusedId === item.stampId ? ' bk-slot--focus' : ''}`}
                      style={
                        {
                          '--bk-stamp-color': item.colorVar,
                          '--bk-mask-url': `url("${item.assetUrl}")`,
                          '--bk-tilt': `${item.tilt}deg`,
                        } as CSSProperties
                      }
                      onClick={() => openSlot(item)}
                    >
                      {isPatch ? (
                        <span className="bk-patch-visual">
                          <img
                            className={`bk-patch-img${item.status === 'claimed' ? '' : ' bk-patch-img--ghost'}`}
                            src={item.assetUrl}
                            alt={item.title}
                          />
                        </span>
                      ) : (
                        <span className="bk-stamp-visual">
                          <span className={`bk-stamp-ink${item.status === 'claimed' ? '' : ' bk-stamp-ink--ghost'}`} />
                          {item.status === 'claimed' && item.master && <span className="bk-master-star">★</span>}
                        </span>
                      )}
                      <span className="bk-slot-label">{item.title}</span>
                      <span className="bk-slot-meta">
                        {item.status === 'claimed'
                          ? item.stampedAt
                            ? formatStampDate(item.stampedAt, lang)
                            : tr('сегодня', 'today')
                          : item.status === 'ready'
                            ? isPatch
                              ? tr('Пришить', 'Sew on')
                              : tr('Поставить', 'Stamp')
                            : `${item.current}/${item.target}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {ritualItem &&
        (ritualItem.kind === 'patch' ? (
          <PatchRitualModal
            item={ritualItem}
            tr={tr}
            onClaim={onClaimStamp}
            onClose={() => setRitualItem(null)}
          />
        ) : (
          <StampRitualModal
            item={ritualItem}
            tr={tr}
            onClaim={onClaimStamp}
            onClose={() => setRitualItem(null)}
          />
        ))}

      {detailItem && (
        <BookletItemModal item={detailItem} lang={lang} tr={tr} onClose={() => setDetailItem(null)} />
      )}
    </main>
  );
}
