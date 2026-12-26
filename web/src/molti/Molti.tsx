import { useEffect, useMemo, useRef, useState } from 'react';
import {
  frameAtTime,
  framesNeededForMood,
  frameUrl,
  loopSequence,
  MOLTI_ANIMATED_MOODS,
  MOLTI_NAME,
  nextInteractiveMood,
  staticFrameFor,
  transitionSequence,
  type AssetFormat,
  type FrameStep,
  type MoltiMood,
} from './machine';
import './molti.css';

const preloadedUrls = new Set<string>();

function preloadFrame(url: string) {
  if (typeof Image === 'undefined' || preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

export interface MoltiProps {
  mood?: MoltiMood;
  size?: number;
  speed?: number;
  timeMs?: number;
  animated?: boolean;
  interactive?: boolean;
  format?: AssetFormat;
  onMoodChange?: (mood: MoltiMood) => void;
  className?: string;
  label?: string;
}

/**
 * Molti cel-animated mascot using stacked frames with GPU opacity swaps.
 * Respects `prefers-reduced-motion` and pauses timers when the tab is hidden.
 */
export function Molti({
  mood = 'idle',
  size = 64,
  speed = 1,
  timeMs,
  animated = true,
  interactive = false,
  format = 'png',
  onMoodChange,
  className = '',
  label = `${MOLTI_NAME}, маскот`,
}: MoltiProps) {
  const reducedMotion = useReducedMotion();
  const [activeMood, setActiveMood] = useState<MoltiMood>(mood);
  const [prevMood, setPrevMood] = useState<MoltiMood | null>(null);
  const [shownFrame, setShownFrame] = useState<string>(() => staticFrameFor(mood));
  const [pageHidden, setPageHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false,
  );

  const tapTimesRef = useRef<number[]>([]);
  const mountedMoodRef = useRef<MoltiMood>(mood);

  useEffect(() => {
    if (mood === mountedMoodRef.current) return;
    setPrevMood(mountedMoodRef.current);
    mountedMoodRef.current = mood;
    setActiveMood(mood);
  }, [mood]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVis = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const frameIds = useMemo(() => framesNeededForMood(activeMood, prevMood), [activeMood, prevMood]);

  useEffect(() => {
    for (const id of frameIds) preloadFrame(frameUrl(id, format));
  }, [frameIds, format]);

  const shouldAnimate =
    timeMs === undefined && animated && !reducedMotion && !pageHidden && MOLTI_ANIMATED_MOODS.has(activeMood);

  useEffect(() => {
    if (!shouldAnimate) {
      setShownFrame(staticFrameFor(activeMood));
      return;
    }

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let tick = 0;

    const safeSpeed = speed > 0 ? speed : 1;

    const play = (steps: readonly FrameStep[], onDone: () => void) => {
      let i = 0;
      const run = () => {
        if (cancelled) return;
        if (i >= steps.length) {
          onDone();
          return;
        }
        const [id, ms] = steps[i];
        setShownFrame(id);
        i += 1;
        timer = setTimeout(run, Math.max(40, Math.round(ms / safeSpeed)));
      };
      run();
    };

    const runLoop = () => {
      if (cancelled) return;
      tick += 1;
      play(loopSequence(activeMood, tick), runLoop);
    };

    const intro = transitionSequence(prevMood, activeMood);
    if (intro.length > 0) {
      play(intro, runLoop);
    } else {
      runLoop();
    }

    return () => {
      cancelled = true;
      if (timer !== null) clearTimeout(timer);
    };
  }, [activeMood, prevMood, shouldAnimate, speed]);

  const handleClick = () => {
    if (!interactive) return;
    const now = Date.now();
    const recent = tapTimesRef.current.filter((t) => now - t < 1500);
    recent.push(now);
    tapTimesRef.current = recent;

    const next = nextInteractiveMood(activeMood, recent.length);
    if (next === 'fire' || next === 'idle') tapTimesRef.current = [];
    if (next !== activeMood) {
      setPrevMood(activeMood);
      mountedMoodRef.current = next;
      setActiveMood(next);
      onMoodChange?.(next);
    }
  };

  const effectiveFrame = timeMs !== undefined ? frameAtTime(activeMood, timeMs, speed) : shownFrame;
  const renderedFrames = frameIds.includes(effectiveFrame) ? frameIds : [effectiveFrame, ...frameIds];

  return (
    <span
      className={`molti${interactive ? ' molti--interactive' : ''}${className ? ` ${className}` : ''}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label}
      onClick={interactive ? handleClick : undefined}
    >
      {renderedFrames.map((id) => (
        <img
          key={id}
          src={frameUrl(id, format)}
          alt=""
          aria-hidden="true"
          decoding="async"
          draggable={false}
          className={`molti__frame${id === effectiveFrame ? ' is-visible' : ''}`}
        />
      ))}
    </span>
  );
}
