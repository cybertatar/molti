import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  frameAtTime,
  framesNeededForMood,
  frameUrl,
  loopSequence,
  MOLTI_ALL_MOODS,
  MOLTI_ANIMATED_MOODS,
  nextInteractiveMood,
  staticFrameFor,
  transitionSequence,
} from '../web/src/molti/machine';

const MOLTI_DIR = path.resolve(process.cwd(), 'web', 'public', 'molti');

function assertFrameExists(id: string) {
  const full = path.join(MOLTI_DIR, `${id}.png`);
  expect(fs.existsSync(full), `Missing Molti frame: ${full}`).toBe(true);
}

function assertValidTiming(ms: number, context: string) {
  expect(Number.isInteger(ms), `Non-integer duration in ${context}: ${ms}`).toBe(true);
  expect(Number.isFinite(ms), `Non-finite duration in ${context}: ${ms}`).toBe(true);
  expect(ms, `Duration too short in ${context}`).toBeGreaterThanOrEqual(40);
  expect(ms, `Duration too long in ${context}`).toBeLessThanOrEqual(1200);
}

describe('Molti state machine', () => {
  it('has an existing static PNG for every mood', () => {
    for (const mood of MOLTI_ALL_MOODS) {
      assertFrameExists(staticFrameFor(mood));
    }
  });

  it('references only existing PNGs and valid timings across all transitions', () => {
    for (const from of [null, ...MOLTI_ALL_MOODS]) {
      for (const to of MOLTI_ALL_MOODS) {
        const steps = transitionSequence(from, to);
        for (const [id, ms] of steps) {
          assertFrameExists(id);
          assertValidTiming(ms, `transition ${String(from)} -> ${to}`);
        }
      }
    }
  });

  it('references only existing PNGs and valid timings across all loops (ticks 1..6)', () => {
    for (const mood of MOLTI_ALL_MOODS) {
      for (let tick = 1; tick <= 6; tick += 1) {
        const steps = loopSequence(mood, tick);
        expect(steps.length).toBeGreaterThan(0);
        for (const [id, ms] of steps) {
          assertFrameExists(id);
          assertValidTiming(ms, `loop ${mood} tick ${tick}`);
        }
      }
    }
  });

  it('uses dedicated cross-transitions for key mood pairs', () => {
    expect(transitionSequence('fire', 'oops')[0]?.[0]).toBe('oops_01');
    expect(transitionSequence('oops', 'angry')[0]?.[0]).toBe('angry_02');
    expect(transitionSequence('sad', 'happy')[0]?.[0]).toBe('sad_08');
    expect(transitionSequence('happy', 'celebrate')[0]?.[0]).toBe('happy_06');
    expect(transitionSequence('fire', 'idle')[0]?.[0]).toBe('ib_b_03');
    expect(transitionSequence('sleep', 'idle')[0]?.[0]).toBe('sleep_07');
    expect(transitionSequence('thinking', 'idle')[0]?.[0]).toBe('thinking_08');
    expect(transitionSequence('love', 'idle')[0]?.[0]).toBe('love_08');
    expect(transitionSequence('ux', 'idle')[0]?.[0]).toBe('ux_09');
    expect(transitionSequence('qa', 'idle')[0]?.[0]).toBe('qa_09');
    expect(transitionSequence('idle', 'idle')).toEqual([]);
    expect(transitionSequence(null, 'idle')).toEqual([]);
  });

  it('keeps per-mood preload sets compact and marks all 12 moods animated', () => {
    const idleFrames = framesNeededForMood('idle');
    expect(idleFrames.length).toBeLessThanOrEqual(15);
    expect(idleFrames).toContain('idle_01');
    expect(idleFrames).toContain('ib_a_01');

    for (const mood of MOLTI_ALL_MOODS) {
      expect(MOLTI_ANIMATED_MOODS.has(mood), `${mood} should be animated`).toBe(true);
      const frames = framesNeededForMood(mood);
      expect(frames.length).toBeGreaterThanOrEqual(3);
      for (const id of frames) assertFrameExists(id);
    }
  });

  it('builds png and webp frame URLs cleanly', () => {
    expect(frameUrl('idle_01', 'png')).toBe('/molti/idle_01.png');
    expect(frameUrl('idle_01', 'webp')).toBe('/molti/webp/idle_01.webp');
  });

  it('handles interactive tap mood progression', () => {
    expect(nextInteractiveMood('sleep', 1)).toBe('idle');
    expect(nextInteractiveMood('fire', 1)).toBe('idle');
    expect(nextInteractiveMood('idle', 3)).toBe('fire');
    expect(nextInteractiveMood('idle', 1)).toBe('happy');
    expect(nextInteractiveMood('happy', 1)).toBe('celebrate');
    expect(nextInteractiveMood('oops', 1)).toBe('idle');
  });

  it('resolves frames deterministically by timeline timestamp', () => {
    const steps = loopSequence('idle', 1);
    const total = steps.reduce((sum, [, ms]) => sum + ms, 0);
    expect(frameAtTime('idle', 0)).toBe(steps[0][0]);
    expect(frameAtTime('idle', 33)).toBe(steps[0][0]);
    expect(frameAtTime('idle', total)).toBe(steps[0][0]);
    expect(frameAtTime('idle', total + 33)).toBe(steps[0][0]);
    expect(frameAtTime('idle', steps[0][1] + 5)).toBe(steps[1][0]);
    expect(frameAtTime('idle', -10)).toBe(steps[steps.length - 1][0]);
  });
});
