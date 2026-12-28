import { useEffect, useRef } from 'react';
import { useLanguage } from './i18n';
import { haptic } from './tg';

const HANG_DELAY = 44;
const TOUCH_DEADZONE = 36;
const MAX_PULL = 120;
const MOLTI_SIZE = 82;
const CANVAS_W = 64;
const CX = CANVAS_W / 2;

const PHRASES_RU = [
  'ой, тянусь!',
  'держись!',
  'не отклеюсь!',
  'бульк!',
  'я же желешка!',
  'ай, щекотно!',
  'выше уже потолок!',
  'сейчас чпокну!',
  'скольжу вниз!',
  'отпусти, я в космос!',
  'тянусь как сыр!',
  'ну всё, я жвачка...',
];

const PHRASES_EN = [
  'stretchy!',
  'holding on!',
  "won't unstick!",
  'bloop!',
  "i'm pure jelly!",
  'hey, that tickles!',
  'ceiling ahead!',
  'about to pop!',
  'slipping down!',
  'launch me to space!',
  'melted cheese mode!',
  "i'm gum now...",
];

const HANG_FRAMES = ['/molti/hang_01.png', '/molti/hang_02.png', '/molti/hang_03.png'] as const;

function buildTetherPaths(length: number, tension: number, collarScale: number) {
  const clampedLen = Math.max(0, length);
  const topHalfW = (24 - tension * 5) * collarScale;
  const waistHalfW = Math.max(3.5, (13.5 - tension * 8.2) * collarScale);
  const bottomHalfW = (6.8 - tension * 1.1) * collarScale;
  const f = (n: number) => n.toFixed(2);

  const left = [
    `M ${f(CX - topHalfW)} 0`,
    `C ${f(CX - topHalfW * 0.85)} ${f(clampedLen * 0.22)}, ${f(CX - waistHalfW * 1.15)} ${f(clampedLen * 0.36)}, ${f(CX - waistHalfW)} ${f(clampedLen * 0.56)}`,
    `C ${f(CX - waistHalfW * 0.92)} ${f(clampedLen * 0.78)}, ${f(CX - bottomHalfW * 1.05)} ${f(clampedLen * 0.94)}, ${f(CX - bottomHalfW)} ${f(clampedLen + 12)}`,
  ].join(' ');

  const right = [
    `M ${f(CX + topHalfW)} 0`,
    `C ${f(CX + topHalfW * 0.85)} ${f(clampedLen * 0.22)}, ${f(CX + waistHalfW * 1.15)} ${f(clampedLen * 0.36)}, ${f(CX + waistHalfW)} ${f(clampedLen * 0.56)}`,
    `C ${f(CX + waistHalfW * 0.92)} ${f(clampedLen * 0.78)}, ${f(CX + bottomHalfW * 1.05)} ${f(clampedLen * 0.94)}, ${f(CX + bottomHalfW)} ${f(clampedLen + 12)}`,
  ].join(' ');

  const body = [
    `M ${f(CX - topHalfW)} 0`,
    `C ${f(CX - topHalfW * 0.85)} ${f(clampedLen * 0.22)}, ${f(CX - waistHalfW * 1.15)} ${f(clampedLen * 0.36)}, ${f(CX - waistHalfW)} ${f(clampedLen * 0.56)}`,
    `C ${f(CX - waistHalfW * 0.92)} ${f(clampedLen * 0.78)}, ${f(CX - bottomHalfW * 1.05)} ${f(clampedLen * 0.94)}, ${f(CX - bottomHalfW)} ${f(clampedLen + 14)}`,
    `L ${f(CX + bottomHalfW)} ${f(clampedLen + 14)}`,
    `C ${f(CX + bottomHalfW * 1.05)} ${f(clampedLen * 0.94)}, ${f(CX + waistHalfW * 0.92)} ${f(clampedLen * 0.78)}, ${f(CX + waistHalfW)} ${f(clampedLen * 0.56)}`,
    `C ${f(CX + waistHalfW * 1.15)} ${f(clampedLen * 0.36)}, ${f(CX + topHalfW * 0.85)} ${f(clampedLen * 0.22)}, ${f(CX + topHalfW)} 0`,
    'Z',
  ].join(' ');

  const shineX = CX - waistHalfW * 0.48;
  const shine = `M ${f(CX - topHalfW * 0.48)} 4 Q ${f(shineX - 1.5)} ${f(clampedLen * 0.42)} ${f(shineX)} ${f(clampedLen * 0.78)}`;

  return { body, left, right, shine, height: clampedLen + 14 };
}

/**
 * Пасхалка «тянучка»: если потянуть экран вниз у самого верха страницы,
 * из-под верхней кромки вытягивается Мольти на полупрозрачной слизистой нити.
 * Работает и с пружинкой iOS (scrollY < 0), и через passive touch-драг на Android Telegram.
 */
export function OverscrollCat() {
  const { lang } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const bodyPathRef = useRef<SVGPathElement>(null);
  const leftPathRef = useRef<SVGPathElement>(null);
  const rightPathRef = useRef<SVGPathElement>(null);
  const shinePathRef = useRef<SVGPathElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const phrasesRef = useRef(lang === 'en' ? PHRASES_EN : PHRASES_RU);

  phrasesRef.current = lang === 'en' ? PHRASES_EN : PHRASES_RU;

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    // Предзагрузка кадров, чтобы на первом рывке не было мигания
    HANG_FRAMES.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    let rafId = 0;
    let springVel = 0;
    let touchOver = 0;
    let currentOver = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragEligible = false;
    let didFireHaptic = false;
    let phraseIndex = 0;
    let lastFrameSrc = '';
    let lastTime = performance.now();

    const applyVisuals = (over: number, now: number) => {
      const root = rootRef.current;
      const rig = rigRef.current;
      const svg = svgRef.current;
      const img = imgRef.current;
      const bubble = bubbleRef.current;
      if (!root || !rig || !svg || !img || !bubble) return;

      const raw = Math.max(0, over - HANG_DELAY);
      if (raw <= 0.5) {
        root.classList.remove('is-out');
        bubble.classList.remove('is-visible');
        if (didFireHaptic) didFireHaptic = false;
        return;
      }

      root.classList.add('is-out');
      const extra = Math.max(0, raw - MAX_PULL);
      const p = Math.min(1, raw / MAX_PULL);
      const emerge = Math.min(1, p / 0.42);
      const e = emerge * emerge * (3 - 2 * emerge);
      const stretch = Math.max(0, (p - 0.42) / 0.58);
      const tension = Math.min(1, stretch + extra / 140);
      const tetherLen = 12 * e + stretch * 44 + Math.min(26, extra * 0.35);
      const collarScale = 0.4 + 0.6 * e;
      const oozeOpacity = Math.min(1, raw / 14);

      const t = now / 1000;
      const frameSrc =
        p < 0.55
          ? HANG_FRAMES[0]
          : p < 0.85
            ? HANG_FRAMES[1]
            : reduceMotion
              ? HANG_FRAMES[2]
              : Math.floor(t * 4.5) % 2 === 0
                ? HANG_FRAMES[2]
                : HANG_FRAMES[1];

      if (frameSrc !== lastFrameSrc) {
        lastFrameSrc = frameSrc;
        img.src = frameSrc;
      }

      const swayAngle = reduceMotion ? 0 : Math.sin(t * 6.0) * 4.5 * e * p;
      const elasticY = reduceMotion ? 0 : Math.sin(t * 9.0) * 1.4 * p;
      const moltiY = (-MOLTI_SIZE + 4) * (1 - e) + (tetherLen - 15) * e + elasticY;

      const paths = buildTetherPaths(tetherLen, tension, collarScale);
      svg.setAttribute('height', String(Math.ceil(paths.height)));
      svg.setAttribute('viewBox', `0 0 ${CANVAS_W} ${Math.max(1, paths.height).toFixed(2)}`);
      bodyPathRef.current?.setAttribute('d', paths.body);
      leftPathRef.current?.setAttribute('d', paths.left);
      rightPathRef.current?.setAttribute('d', paths.right);
      shinePathRef.current?.setAttribute('d', paths.shine);

      rig.style.height = '240px';
      rig.style.opacity = oozeOpacity.toFixed(3);
      rig.style.transform = `translateX(-50%) rotate(${swayAngle.toFixed(2)}deg)`;

      const scaleX = ((0.52 + 0.48 * e) * (1 - tension * 0.06)).toFixed(3);
      const scaleY = ((0.68 + 0.32 * e) * (1 + tension * 0.08)).toFixed(3);
      img.style.transform = `translateY(${moltiY.toFixed(2)}px) scale(${scaleX}, ${scaleY})`;

      const isFull = p >= 0.94;
      if (isFull && !didFireHaptic) {
        didFireHaptic = true;
        const list = phrasesRef.current;
        phraseIndex = (phraseIndex + 1) % list.length;
        bubble.textContent = list[phraseIndex];
        haptic.tap();
      } else if (!isFull) {
        didFireHaptic = false;
      }

      bubble.style.transform = `translate(36px, ${(tetherLen + 18).toFixed(1)}px)`;
      bubble.classList.toggle('is-visible', p > 0.82);
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const scrollOver = Math.max(0, -window.scrollY);
      const targetOver = Math.max(scrollOver, isDragging ? touchOver : 0);

      if (!isDragging && scrollOver <= 0 && currentOver > 0.5) {
        // Пружинный возврат после отпускания на Android
        const k = 180;
        const d = 16;
        const acc = -k * currentOver - d * springVel;
        springVel += acc * dt;
        currentOver += springVel * dt;
        if (Math.abs(currentOver) < 0.8 && Math.abs(springVel) < 8) {
          currentOver = 0;
          springVel = 0;
        }
      } else {
        currentOver = targetOver;
        springVel = 0;
      }

      applyVisuals(currentOver, now);

      const keepAnimating =
        currentOver > HANG_DELAY + 1 ||
        (!isDragging && scrollOver <= 0 && currentOver > 0.5) ||
        scrollOver > 0;
      if (keepAnimating) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (window.scrollY < 0) scheduleTick();
      else if (!isDragging && currentOver > 0) scheduleTick();
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        dragEligible = false;
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"], [role="dialog"], .sheet-backdrop, .bk-backdrop')) {
        dragEligible = false;
        return;
      }
      dragEligible = window.scrollY <= 1;
      dragStartX = e.touches[0].clientX;
      dragStartY = e.touches[0].clientY;
      isDragging = false;
      touchOver = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!dragEligible || e.touches.length !== 1) return;
      if (window.scrollY > 1) {
        dragEligible = false;
        isDragging = false;
        touchOver = 0;
        scheduleTick();
        return;
      }
      const dx = e.touches[0].clientX - dragStartX;
      const dy = e.touches[0].clientY - dragStartY;
      if (!isDragging && Math.abs(dx) > dy * 0.8) {
        dragEligible = false;
        return;
      }
      if (dy > TOUCH_DEADZONE) {
        isDragging = true;
        // Мягкое сопротивление при оттягивании, как у реального оверскролла
        touchOver = Math.min(185, (dy - TOUCH_DEADZONE) * 0.55);
        scheduleTick();
      } else if (isDragging) {
        touchOver = 0;
        scheduleTick();
      }
    };

    const endTouch = () => {
      if (!isDragging && !dragEligible) return;
      dragEligible = false;
      isDragging = false;
      touchOver = 0;
      scheduleTick();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', endTouch, { passive: true });
    window.addEventListener('touchcancel', endTouch, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', endTouch);
      window.removeEventListener('touchcancel', endTouch);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={rootRef} className="overscroll-molti" aria-hidden="true">
      <div ref={rigRef} className="overscroll-molti__rig">
        <svg ref={svgRef} className="overscroll-molti__tether" width={CANVAS_W} height={14} viewBox={`0 0 ${CANVAS_W} 14`}>
          <defs>
            <linearGradient id="molti-tether-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b0e3ff" />
              <stop offset="50%" stopColor="#7dc9fa" />
              <stop offset="100%" stopColor="#9edbff" />
            </linearGradient>
          </defs>
          <path ref={bodyPathRef} fill="url(#molti-tether-grad)" />
          <path ref={shinePathRef} fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="2.2" strokeLinecap="round" />
          <path ref={leftPathRef} fill="none" stroke="#2b4561" strokeWidth="2.2" strokeLinecap="round" />
          <path ref={rightPathRef} fill="none" stroke="#2b4561" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <img
          ref={imgRef}
          className="overscroll-molti__sprite"
          src={HANG_FRAMES[0]}
          width={MOLTI_SIZE}
          height={MOLTI_SIZE}
          alt=""
          draggable={false}
        />
        <div ref={bubbleRef} className="overscroll-molti__bubble">
          {lang === 'en' ? PHRASES_EN[0] : PHRASES_RU[0]}
        </div>
      </div>
    </div>
  );
}
