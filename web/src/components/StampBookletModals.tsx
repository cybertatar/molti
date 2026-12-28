import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  formatStampDate,
  playFabricPress,
  playPatchFinish,
  playStampLift,
  playStampThud,
  playStitchPull,
  randomStampTilt,
  type BookletItem,
} from '../stamps';
import { haptic } from '../tg';

const HOLD_MS = 360;

interface RitualProps {
  item: BookletItem;
  tr: (ru: string, en: string) => string;
  onClaim: (stampId: string, tilt: number) => void;
  onClose: () => void;
}

export function StampRitualModal({ item, tr, onClaim, onClose }: RitualProps) {
  const [phase, setPhase] = useState<'idle' | 'holding' | 'pressing' | 'inked' | 'lifted'>('idle');
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState(item.tilt);
  const [dots, setDots] = useState<{ sx: number; sy: number; dx: number; dy: number; size: number }[]>([]);

  const holdRaf = useRef(0);
  const holdStart = useRef(0);
  const committed = useRef(false);
  const holding = useRef(false);
  const timers = useRef<number[]>([]);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(holdRaf.current);
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const commit = () => {
    if (committed.current) return;
    committed.current = true;
    holding.current = false;
    cancelAnimationFrame(holdRaf.current);
    setProgress(100);
    setPhase('pressing');

    const finalTilt = randomStampTilt();
    setTilt(finalTilt);

    timers.current.push(
      window.setTimeout(() => {
        playStampThud();
        haptic.success();
        setDots(
          Array.from({ length: 12 }, (_, i) => {
            const a = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.45;
            const s = 42 + Math.random() * 14;
            const e = s + 10 + Math.random() * 20;
            return {
              sx: Math.cos(a) * s,
              sy: Math.sin(a) * s,
              dx: Math.cos(a) * e,
              dy: Math.sin(a) * e,
              size: 1.8 + Math.random() * 2.6,
            };
          }),
        );
        setPhase('inked');
        onClaim(item.stampId, finalTilt);
      }, 65),
    );

    timers.current.push(
      window.setTimeout(() => {
        playStampLift();
        setPhase('lifted');
      }, 210),
    );
  };

  const tick = (now: number) => {
    if (!holding.current || committed.current) return;
    const pct = Math.min(100, ((now - holdStart.current) / HOLD_MS) * 100);
    setProgress(pct);
    if (pct >= 100) {
      commit();
      return;
    }
    holdRaf.current = requestAnimationFrame(tick);
  };

  const stageClass = [
    'bk-ritual-stage',
    phase === 'holding' ? 'is-holding' : '',
    phase === 'pressing' ? 'is-pressing' : '',
    phase === 'inked' || phase === 'lifted' ? 'is-inked is-impact' : '',
    phase === 'lifted' ? 'is-lifted' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const hint =
    phase === 'lifted'
      ? tr('Оттиск поставлен', 'Stamp placed')
      : phase === 'pressing' || phase === 'inked'
        ? tr('Прижимаю…', 'Stamping…')
        : phase === 'holding'
          ? tr('Держи…', 'Holding…')
          : tr('Нажми и удерживай на бумаге', 'Tap and hold on the paper');

  return (
    <div
      className="bk-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="bk-modal"
        role="dialog"
        aria-modal="true"
        style={{ '--bk-stamp-color': item.colorVar, '--bk-mask-url': `url("${item.assetUrl}")` } as CSSProperties}
      >
        <button type="button" className="bk-modal-close" onClick={onClose} aria-label={tr('Закрыть', 'Close')}>
          ×
        </button>
        <h2>{item.title}</h2>
        <p className="bk-modal-hint">{hint}</p>

        <button
          type="button"
          className={stageClass}
          style={{ '--bk-ritual-tilt': `${tilt}deg` } as CSSProperties}
          onPointerDown={(e) => {
            if (e.button !== 0 || committed.current) return;
            holding.current = true;
            holdStart.current = performance.now();
            setPhase('holding');
            holdRaf.current = requestAnimationFrame(tick);
          }}
          onPointerUp={() => {
            if (holding.current && !committed.current) commit();
          }}
          onPointerCancel={() => {
            holding.current = false;
            cancelAnimationFrame(holdRaf.current);
            setProgress(0);
            if (!committed.current) setPhase('idle');
          }}
        >
          <div className="bk-ritual-paper">
            <div className="bk-target-ring" />
            <div className="bk-ink-halo" aria-hidden="true" />
            <div className="bk-ritual-imprint">
              <span className="bk-stamp-ink" />
            </div>
            <div className="bk-splatter-layer" aria-hidden="true">
              {dots.map((d, idx) => (
                <span
                  key={idx}
                  className="bk-splatter-dot"
                  style={
                    {
                      width: d.size,
                      height: d.size,
                      '--sx': `${d.sx.toFixed(1)}px`,
                      '--sy': `${d.sy.toFixed(1)}px`,
                      '--dx': `${d.dx.toFixed(1)}px`,
                      '--dy': `${d.dy.toFixed(1)}px`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <div className="bk-ground-shadow" aria-hidden="true" />
          </div>

          <div className="bk-wooden-stamp" aria-hidden="true">
            <svg className="bk-stamp-svg" viewBox="0 0 180 180" fill="none">
              <defs>
                <linearGradient id="bkWoodTop" x1="28" y1="22" x2="152" y2="146" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E5BE8E" />
                  <stop offset="52%" stopColor="#C9925A" />
                  <stop offset="100%" stopColor="#A66F3B" />
                </linearGradient>
                <linearGradient id="bkWoodEdge" x1="28" y1="140" x2="152" y2="156" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8F5B2C" />
                  <stop offset="50%" stopColor="#7B4B22" />
                  <stop offset="100%" stopColor="#613918" />
                </linearGradient>
                <linearGradient id="bkCollar" x1="68" y1="88" x2="112" y2="88" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#754720" />
                  <stop offset="35%" stopColor="#C99056" />
                  <stop offset="58%" stopColor="#DEB27E" />
                  <stop offset="100%" stopColor="#6D411B" />
                </linearGradient>
                <radialGradient id="bkCrown" cx="38%" cy="34%" r="68%">
                  <stop offset="0%" stopColor="#F2D2AA" />
                  <stop offset="44%" stopColor="#D29A61" />
                  <stop offset="82%" stopColor="#9A6432" />
                  <stop offset="100%" stopColor="#75471F" />
                </radialGradient>
                <radialGradient id="bkShadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#3E220C" stopOpacity="0.46" />
                  <stop offset="65%" stopColor="#3E220C" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#3E220C" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect className="bk-stamp-svg-rubber" x="31" y="34" width="118" height="124" rx="14" />
              <rect x="28" y="30" width="124" height="124" rx="14" fill="url(#bkWoodEdge)" />
              <rect x="28" y="21" width="124" height="124" rx="14" fill="url(#bkWoodTop)" />
              <rect x="29" y="22" width="122" height="122" rx="13" stroke="#FFF4E0" strokeOpacity="0.38" strokeWidth="1.5" />
              <ellipse cx="96" cy="96" rx="34" ry="28" fill="url(#bkShadow)" />
              <circle cx="90" cy="88" r="22" fill="url(#bkCollar)" />
              <path d="M75 86 L72 74 L108 74 L105 86 Z" fill="url(#bkCollar)" />
              <circle cx="90" cy="74" r="28" fill="url(#bkCrown)" />
              <circle cx="90" cy="74" r="27.2" stroke="#FFF2DC" strokeOpacity="0.28" strokeWidth="1.2" />
            </svg>
          </div>
          {phase === 'idle' && (
            <span className="bk-stage-cue" aria-hidden="true">
              {tr('Зажми, чтобы поставить', 'Hold to stamp')}
            </span>
          )}
        </button>

        {phase !== 'lifted' ? (
          <div className="bk-hold-track" aria-hidden="true">
            <div className="bk-hold-progress" style={{ width: `${progress}%` }} />
          </div>
        ) : (
          <button type="button" className="bk-btn-primary" onClick={onClose}>
            {tr('Готово', 'Done')}
          </button>
        )}
      </div>
    </div>
  );
}

interface StitchPoint {
  x: number;
  y: number;
  nx: number;
  ny: number;
  angleDeg: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function PatchRitualModal({ item, tr, onClaim, onClose }: RitualProps) {
  const [phase, setPhase] = useState<'idle' | 'holding' | 'pressing' | 'stitching' | 'sewn'>('idle');
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState(item.tilt);
  const [guideD, setGuideD] = useState('');
  const [stitches, setStitches] = useState<StitchPoint[]>([]);
  const [doneCount, setDoneCount] = useState(0);
  const [needle, setNeedle] = useState<{ visible: boolean; x: number; y: number; deg: number }>({
    visible: false,
    x: 90,
    y: 16,
    deg: -90,
  });
  const [tug, setTug] = useState({ x: 0, y: 0 });
  const [sparks, setSparks] = useState<{ sx: number; sy: number; dx: number; dy: number }[]>([]);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const stitchesRef = useRef<StitchPoint[]>([]);
  const holdRaf = useRef(0);
  const sewRaf = useRef(0);
  const holdStart = useRef(0);
  const holding = useRef(false);
  const committed = useRef(false);
  const timers = useRef<number[]>([]);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      cancelAnimationFrame(holdRaf.current);
      cancelAnimationFrame(sewRaf.current);
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const computeContour = () => {
    const img = imgRef.current;
    if (!img || !img.naturalWidth) return;
    const size = 180;
    const box = 148;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const scale = Math.min(box / img.naturalWidth, box / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
    const { data } = ctx.getImageData(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const N = 72;
    const radii = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = -Math.PI / 2 + (Math.PI * 2 * i) / N;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      let found = box / 2 - 4;
      for (let r = size / 2 - 2; r >= 10; r -= 1) {
        const x = Math.round(cx + cos * r);
        const y = Math.round(cy + sin * r);
        if (x < 0 || y < 0 || x >= size || y >= size) continue;
        if (data[(y * size + x) * 4 + 3] > 120) {
          found = r - 1.5;
          break;
        }
      }
      radii[i] = found;
    }

    const smoothR = new Float32Array(N);
    let d = '';
    for (let i = 0; i < N; i++) {
      smoothR[i] = (radii[(i - 1 + N) % N] + radii[i] * 2 + radii[(i + 1) % N]) / 4;
      const a = -Math.PI / 2 + (Math.PI * 2 * i) / N;
      d += `${i === 0 ? 'M' : 'L'}${(cx + Math.cos(a) * smoothR[i]).toFixed(1)} ${(cy + Math.sin(a) * smoothR[i]).toFixed(1)}`;
    }
    setGuideD(`${d}Z`);

    const count = 24;
    const pts: StitchPoint[] = [];
    for (let k = 0; k < count; k++) {
      const idx = Math.floor((k * N) / count);
      const a = -Math.PI / 2 + (Math.PI * 2 * idx) / N;
      const nx = Math.cos(a);
      const ny = Math.sin(a);
      const r = smoothR[idx];
      pts.push({
        x: cx + nx * r,
        y: cy + ny * r,
        nx,
        ny,
        angleDeg: (a * 180) / Math.PI,
        x1: cx + nx * (r - 4.2),
        y1: cy + ny * (r - 4.2),
        x2: cx + nx * (r + 3.2),
        y2: cy + ny * (r + 3.2),
      });
    }
    stitchesRef.current = pts;
    setStitches(pts);
  };

  const commit = () => {
    if (committed.current) return;
    committed.current = true;
    holding.current = false;
    cancelAnimationFrame(holdRaf.current);
    setProgress(100);
    setPhase('pressing');
    const finalTilt = randomStampTilt();
    setTilt(finalTilt);

    timers.current.push(
      window.setTimeout(() => {
        playFabricPress();
        haptic.tap();
        setPhase('stitching');

        const total = Math.max(1, stitchesRef.current.length);
        const duration = 760;
        const start = performance.now();
        let lastSound = -1;

        const step = (now: number) => {
          const rawT = Math.min(1, (now - start) / duration);
          const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
          const floatIdx = t * total;
          const idx = Math.min(total - 1, Math.floor(floatIdx));
          const pt = stitchesRef.current[idx];
          if (pt) {
            const dip = Math.sin(floatIdx * Math.PI * 2) * 3.5;
            setNeedle({
              visible: true,
              x: pt.x + pt.nx * (dip + 2.5),
              y: pt.y + pt.ny * (dip + 2.5),
              deg: pt.angleDeg,
            });
            setTug({ x: pt.nx * 0.9, y: pt.ny * 0.9 });
          }
          setDoneCount(idx + 1);
          if (Math.floor(idx / 3) !== lastSound) {
            lastSound = Math.floor(idx / 3);
            playStitchPull(rawT);
          }

          if (rawT < 1) {
            sewRaf.current = requestAnimationFrame(step);
          } else {
            setNeedle((n) => ({ ...n, visible: false }));
            setTug({ x: 0, y: 0 });
            setSparks(
              Array.from({ length: 10 }, (_, i) => {
                const a = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.3;
                const s = 66 + Math.random() * 10;
                const e = s + 14 + Math.random() * 16;
                return { sx: Math.cos(a) * s, sy: Math.sin(a) * s, dx: Math.cos(a) * e, dy: Math.sin(a) * e };
              }),
            );
            playPatchFinish();
            haptic.success();
            setPhase('sewn');
            onClaim(item.stampId, finalTilt);
          }
        };

        sewRaf.current = requestAnimationFrame(step);
      }, 90),
    );
  };

  const tick = (now: number) => {
    if (!holding.current || committed.current) return;
    const pct = Math.min(100, ((now - holdStart.current) / HOLD_MS) * 100);
    setProgress(pct);
    if (pct >= 100) {
      commit();
      return;
    }
    holdRaf.current = requestAnimationFrame(tick);
  };

  const stageClass = [
    'bk-patch-stage',
    phase === 'holding' ? 'is-holding' : '',
    phase === 'pressing' ? 'is-pressing' : '',
    phase === 'stitching' ? 'is-stitching' : '',
    phase === 'sewn' ? 'is-sewn' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const hint =
    phase === 'sewn'
      ? tr('Патч пришит', 'Patch sewn')
      : phase === 'pressing' || phase === 'stitching'
        ? tr('Пришиваю...', 'Sewing...')
        : tr('Зажми на 360 мс или нажми, чтобы пришить', 'Hold 360 ms or tap to sew');

  return (
    <div
      className="bk-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bk-modal" role="dialog" aria-modal="true">
        <button type="button" className="bk-modal-close" onClick={onClose} aria-label={tr('Закрыть', 'Close')}>
          ×
        </button>
        <h2>{item.title}</h2>
        <p className="bk-modal-hint">{hint}</p>

        <button
          type="button"
          className={stageClass}
          style={
            {
              '--bk-ritual-tilt': `${tilt}deg`,
              '--bk-tug-x': `${tug.x.toFixed(2)}px`,
              '--bk-tug-y': `${tug.y.toFixed(2)}px`,
            } as CSSProperties
          }
          onPointerDown={(e) => {
            if (e.button !== 0 || committed.current) return;
            holding.current = true;
            holdStart.current = performance.now();
            setPhase('holding');
            holdRaf.current = requestAnimationFrame(tick);
          }}
          onPointerUp={() => {
            if (holding.current && !committed.current) commit();
          }}
          onPointerCancel={() => {
            holding.current = false;
            cancelAnimationFrame(holdRaf.current);
            setProgress(0);
            if (!committed.current) setPhase('idle');
          }}
        >
          <div className="bk-patch-fabric">
            <div className="bk-patch-shadow" aria-hidden="true" />
            <div className="bk-patch-floater">
              <img ref={imgRef} src={item.assetUrl} alt={item.title} onLoad={computeContour} />
              <div
                className="bk-patch-sheen"
                style={{ '--bk-patch-mask': `url("${item.assetUrl}")` } as CSSProperties}
                aria-hidden="true"
              />
              <svg className="bk-stitch-ring" viewBox="0 0 180 180" fill="none" aria-hidden="true">
                <path className="bk-stitch-guide" d={guideD} />
                <g>
                  {stitches.map((pt, i) => (
                    <line
                      key={i}
                      className={`bk-whip-stitch${i < doneCount ? ' is-done' : ''}`}
                      x1={pt.x1}
                      y1={pt.y1}
                      x2={pt.x2}
                      y2={pt.y2}
                    />
                  ))}
                </g>
                <g
                  className="bk-needle"
                  opacity={needle.visible ? 1 : 0}
                  transform={`translate(${needle.x.toFixed(1)}, ${needle.y.toFixed(1)}) rotate(${needle.deg.toFixed(1)})`}
                >
                  <path className="bk-needle-thread" d="M 18 0 Q 28 -7 38 -2" />
                  <path className="bk-needle-body" d="M -2 0 L 22 -2.1 L 22 2.1 Z" />
                  <ellipse cx="17" cy="0" rx="2.6" ry="0.9" fill="#2b3340" />
                </g>
              </svg>
            </div>
            <div className="bk-patch-sparks" aria-hidden="true">
              {sparks.map((s, idx) => (
                <span
                  key={idx}
                  className="bk-patch-spark"
                  style={
                    {
                      '--sx': `${s.sx.toFixed(1)}px`,
                      '--sy': `${s.sy.toFixed(1)}px`,
                      '--dx': `${s.dx.toFixed(1)}px`,
                      '--dy': `${s.dy.toFixed(1)}px`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>
          {phase === 'idle' && (
            <span className="bk-stage-cue" aria-hidden="true">
              {tr('Зажми, чтобы пришить', 'Hold to stitch')}
            </span>
          )}
        </button>

        {phase !== 'sewn' ? (
          <div className="bk-hold-track" aria-hidden="true">
            <div className="bk-hold-progress" style={{ width: `${progress}%` }} />
          </div>
        ) : (
          <button type="button" className="bk-btn-primary" onClick={onClose}>
            {tr('Готово', 'Done')}
          </button>
        )}
      </div>
    </div>
  );
}

interface DetailProps {
  item: BookletItem;
  lang: 'ru' | 'en';
  tr: (ru: string, en: string) => string;
  onClose: () => void;
}

export function BookletItemModal({ item, lang, tr, onClose }: DetailProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const isPatch = item.kind === 'patch';
  const pct = Math.min(100, Math.round((item.current / Math.max(1, item.target)) * 100));

  return (
    <div
      className="bk-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bk-modal" role="dialog" aria-modal="true">
        <button type="button" className="bk-modal-close" onClick={onClose} aria-label={tr('Закрыть', 'Close')}>
          ×
        </button>

        <div
          className={`bk-detail-preview${isPatch ? ' bk-detail-preview--fabric' : ''}`}
          style={{ '--bk-stamp-color': item.colorVar, '--bk-mask-url': `url("${item.assetUrl}")` } as CSSProperties}
        >
          {isPatch ? (
            <img
              className={`bk-patch-img${item.status === 'locked' ? ' bk-patch-img--ghost' : ''}`}
              src={item.assetUrl}
              alt={item.title}
            />
          ) : (
            <span className={`bk-stamp-ink${item.status === 'locked' ? ' bk-stamp-ink--ghost' : ''}`} />
          )}
          {item.status === 'claimed' && item.master && (
            <span className="bk-master-star" aria-label={tr('Мастер', 'Master')}>
              ★
            </span>
          )}
        </div>

        <h2 style={{ textAlign: 'center', marginRight: 0 }}>{item.title}</h2>
        {item.description && <p className="bk-modal-hint" style={{ textAlign: 'center' }}>{item.description}</p>}

        {item.status === 'claimed' ? (
          <dl className="bk-detail-meta">
            <div>
              <dt>{tr('Дата', 'Date')}</dt>
              <dd>{item.stampedAt ? formatStampDate(item.stampedAt, lang) : '—'}</dd>
            </div>
            <div>
              <dt>{isPatch ? tr('Прогресс', 'Progress') : tr('Точность', 'Accuracy')}</dt>
              <dd>{isPatch ? `${item.target}/${item.target}` : `${item.accuracy}%`}</dd>
            </div>
          </dl>
        ) : (
          <div className="bk-locked-row">
            <span>
              {item.current} / {item.target}
            </span>
            <div className="bk-locked-bar">
              <div className="bk-locked-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
