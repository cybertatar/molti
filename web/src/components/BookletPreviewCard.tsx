import { useMemo, useState, type CSSProperties } from 'react';
import type { Profile } from '../../../src/api-types';
import { useEnContent } from '../enContent';
import { useLanguage } from '../i18n';
import { buildBookletData, type BookletItem } from '../stamps';
import { haptic } from '../tg';
import { BookletItemModal, PatchRitualModal, StampRitualModal } from './StampBookletModals';

interface Props {
  profile: Profile;
  onOpenBooklet: () => void;
  onClaimStamp: (stampId: string, tilt: number) => void;
}

export function BookletPreviewCard({ profile, onOpenBooklet, onClaimStamp }: Props) {
  const { lang, tr } = useLanguage();
  const enContent = useEnContent(lang);
  const data = useMemo(() => buildBookletData(profile, lang, enContent), [profile, lang, enContent]);
  const [ritualItem, setRitualItem] = useState<BookletItem | null>(null);
  const [detailItem, setDetailItem] = useState<BookletItem | null>(null);

  const readyAll = useMemo(
    () => [...data.allTopics, ...data.allAwards].filter((i) => i.status === 'ready'),
    [data],
  );

  const peekItems = useMemo(() => {
    const claimed = [...data.allTopics, ...data.allAwards]
      .filter((i) => i.status === 'claimed')
      .sort((a, b) => (b.stampedAt ?? 0) - (a.stampedAt ?? 0));
    const combined = [...readyAll, ...claimed];
    if (combined.length >= 3) return combined.slice(0, 3);
    const locked = data.allTopics.filter((i) => i.status === 'locked');
    return [...combined, ...locked].slice(0, 3);
  }, [data, readyAll]);

  const openSlot = (item: BookletItem) => {
    haptic.tap();
    if (item.status === 'ready') setRitualItem(item);
    else setDetailItem(item);
  };

  return (
    <>
      <section className="card bk-preview-card">
        <div className="bk-preview-head">
          <div className="bk-preview-title-wrap">
            <h2 className="profile-card-title">{tr('Книжечка штампов', 'Stamp Booklet')}</h2>
            <span className="bk-pill-count">
              {data.claimedTotal}/{data.totalCount}
            </span>
          </div>
          <button
            type="button"
            className="profile-awards__all"
            onClick={() => {
              haptic.tap();
              onOpenBooklet();
            }}
          >
            {tr('Открыть ›', 'Open ›')}
          </button>
        </div>

        <div className="bk-half-open">
          <button
            type="button"
            className="bk-spine"
            style={{ '--bk-prof-accent': data.accent } as CSSProperties}
            onClick={() => {
              haptic.tap();
              onOpenBooklet();
            }}
            aria-label={tr('Открыть книжечку штампов', 'Open stamp booklet')}
          >
            <span className="bk-spine-code">{data.code}</span>
          </button>

          <div className="bk-peek-paper">
            <div className="bk-peek-grid">
              {peekItems.map((item) => {
                const isPatch = item.kind === 'patch';
                return (
                  <button
                    key={item.stampId}
                    type="button"
                    className={`bk-slot bk-slot--peek bk-slot--${item.status}`}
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
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {readyAll.length > 0 && (
          <button type="button" className="bk-ready-note" onClick={() => openSlot(readyAll[0])}>
            {tr(`Ждут оформления: ${readyAll.length} →`, `Ready to claim: ${readyAll.length} →`)}
          </button>
        )}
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
    </>
  );
}
