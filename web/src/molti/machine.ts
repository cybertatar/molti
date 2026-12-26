/**
 * Pure Molti cel-animation state machine and anime exposure timing engine.
 * Zero React/DOM imports so server tests and tooling can import directly.
 */
export type MoltiMood =
  | 'idle'
  | 'happy'
  | 'celebrate'
  | 'fire'
  | 'oops'
  | 'angry'
  | 'sad'
  | 'sleep'
  | 'thinking'
  | 'love'
  | 'ux'
  | 'qa';

export type MoltiRole = 'default' | 'ux' | 'qa';
export type FrameStep = readonly [frameId: string, durationMs: number];
export type AssetFormat = 'png' | 'webp';

export const MOLTI_NAME = 'Мольти';
export const MOLTI_NAME_EN = 'Molti';

export const MOLTI_ALL_MOODS: readonly MoltiMood[] = [
  'idle',
  'happy',
  'celebrate',
  'fire',
  'oops',
  'angry',
  'sad',
  'sleep',
  'thinking',
  'love',
  'ux',
  'qa',
];

/** All 12 moods have full 9-frame cel-animation sheets ready on disk. */
export const MOLTI_ANIMATED_MOODS: ReadonlySet<MoltiMood> = new Set<MoltiMood>([
  'idle',
  'happy',
  'celebrate',
  'fire',
  'oops',
  'angry',
  'sad',
  'sleep',
  'thinking',
  'love',
  'ux',
  'qa',
]);

const STATIC_FRAMES: Record<MoltiMood, string> = {
  idle: 'idle_01',
  happy: 'happy_03',
  celebrate: 'happy_08',
  fire: 'fire_05',
  oops: 'oops_03',
  angry: 'angry_05',
  sad: 'sad_05',
  sleep: 'sleep_05',
  thinking: 'thinking_03',
  love: 'love_05',
  ux: 'ux_01',
  qa: 'qa_01',
};

export function staticFrameFor(mood: MoltiMood): string {
  return STATIC_FRAMES[mood];
}

export function frameUrl(frameId: string, format: AssetFormat = 'png'): string {
  return format === 'webp' ? `/molti/webp/${frameId}.webp` : `/molti/${frameId}.png`;
}

/** One-shot transition played when entering `to` from `from`. */
export function transitionSequence(from: MoltiMood | null, to: MoltiMood): readonly FrameStep[] {
  if (from === to) return [];
  if (!MOLTI_ANIMATED_MOODS.has(to)) return [];

  if (to === 'idle') {
    if (from === 'fire') {
      return [
        ['ib_b_03', 140],
        ['fire_06', 150],
        ['ib_b_05', 170],
        ['fire_09', 340],
        ['fire_03', 170],
        ['ib_b_01', 130],
        ['fire_02', 140],
        ['fire_01', 220],
      ];
    }
    if (from === 'sleep') {
      return [
        ['sleep_07', 130],
        ['ib_b_08', 200],
        ['sleep_08', 360],
        ['ib_b_09', 180],
        ['sleep_09', 420],
        ['idle_01', 220],
      ];
    }
    if (from === 'oops') {
      return [
        ['oops_08', 280],
        ['oops_09', 260],
      ];
    }
    if (from === 'angry') {
      return [
        ['angry_07', 260],
        ['angry_08', 320],
        ['angry_09', 260],
      ];
    }
    if (from === 'sad') {
      return [
        ['sad_07', 260],
        ['sad_08', 340],
        ['sad_09', 280],
      ];
    }
    if (from === 'thinking') {
      return [
        ['thinking_08', 240],
        ['thinking_09', 240],
      ];
    }
    if (from === 'love') {
      return [
        ['love_08', 240],
        ['love_09', 240],
      ];
    }
    if (from === 'ux') {
      return [['ux_09', 220]];
    }
    if (from === 'qa') {
      return [['qa_09', 220]];
    }
    return [];
  }

  if (to === 'happy') {
    const enter: FrameStep[] = [
      ['happy_01', 120],
      ['ib_a_04', 95],
      ['happy_02', 110],
    ];
    if (from === 'sleep') {
      return [['sleep_08', 260], ['ib_b_09', 150], ['sleep_09', 280], ...enter];
    }
    if (from === 'sad') {
      return [['sad_08', 260], ['sad_09', 200], ...enter];
    }
    return enter;
  }

  if (to === 'celebrate') {
    const burst: FrameStep[] = [
      ['happy_06', 210],
      ['ib_a_08', 115],
      ['happy_07', 195],
      ['happy_08', 195],
      ['happy_07', 195],
      ['happy_08', 220],
      ['ib_a_09', 150],
      ['happy_09', 500],
    ];
    return from === 'happy' ? burst : [['happy_01', 120], ...burst];
  }

  if (to === 'fire') {
    const ignite: FrameStep[] = [
      ['fire_03', 140],
      ['ib_b_02', 120],
      ['fire_04', 135],
      ['fire_06', 140],
      ['ib_b_03', 140],
    ];
    return from === 'happy'
      ? ignite
      : [['fire_01', 150], ['fire_02', 135], ['ib_b_01', 125], ...ignite];
  }

  if (to === 'oops') {
    return from === 'fire'
      ? [
          ['oops_01', 260],
          ['oops_03', 320],
        ]
      : [
          ['oops_02', 140],
          ['oops_03', 300],
        ];
  }

  if (to === 'angry') {
    const boil: FrameStep[] = [
      ['angry_02', 160],
      ['angry_03', 180],
    ];
    return from === 'oops' ? boil : [['angry_01', 180], ...boil];
  }

  if (to === 'sad') {
    return [
      ['sad_01', 240],
      ['sad_02', 280],
      ['sad_03', 360],
    ];
  }

  if (to === 'sleep') {
    return [
      ['sleep_01', 420],
      ['sleep_02', 440],
      ['ib_b_06', 190],
      ['sleep_03', 280],
    ];
  }

  if (to === 'thinking') {
    return [
      ['thinking_01', 160],
      ['thinking_02', 180],
    ];
  }

  if (to === 'love') {
    return [
      ['love_01', 160],
      ['love_02', 180],
      ['love_03', 200],
    ];
  }

  if (to === 'ux') {
    return [['ux_01', 180]];
  }

  if (to === 'qa') {
    return [['qa_01', 180]];
  }

  return [];
}

/** Looping frame sequence for `mood` using anime exposure timing (holds + snappy motion). */
export function loopSequence(mood: MoltiMood, tick: number): readonly FrameStep[] {
  if (!MOLTI_ANIMATED_MOODS.has(mood)) {
    return [[staticFrameFor(mood), 1000]];
  }

  switch (mood) {
    case 'idle': {
      if (tick % 3 === 0) {
        return [
          ['idle_01', 420],
          ['ib_a_02', 130],
          ['idle_07', 580],
          ['ib_a_02', 110],
          ['idle_01', 130],
          ['ib_a_03', 130],
          ['idle_08', 580],
          ['idle_09', 500],
          ['idle_01', 420],
        ];
      }
      if (tick % 2 === 0) {
        return [
          ['idle_01', 460],
          ['idle_05', 75],
          ['idle_06', 105],
          ['idle_05', 75],
          ['idle_01', 620],
          ['ib_a_01', 150],
          ['idle_02', 180],
          ['idle_03', 360],
          ['idle_02', 160],
        ];
      }
      return [
        ['idle_01', 560],
        ['ib_a_01', 150],
        ['idle_02', 180],
        ['idle_03', 380],
        ['idle_02', 160],
        ['ib_a_01', 140],
        ['idle_01', 500],
        ['idle_04', 280],
        ['idle_01', 360],
      ];
    }
    case 'happy':
      return [
        ['happy_03', 190],
        ['ib_a_05', 110],
        ['happy_04', 150],
        ['ib_a_06', 110],
        ['happy_05', 210],
        ['ib_a_06', 100],
        ['happy_04', 140],
        ['ib_a_07', 210],
        ['happy_04', 140],
        ['ib_a_05', 110],
      ];
    case 'celebrate':
      return [
        ['happy_09', 500],
        ['happy_06', 210],
        ['ib_a_08', 115],
        ['happy_07', 195],
        ['happy_08', 220],
        ['happy_07', 195],
        ['ib_a_09', 150],
      ];
    case 'fire':
      return [
        ['fire_05', 165],
        ['ib_b_03', 155],
        ['ib_b_04', 165],
        ['ib_b_03', 155],
      ];
    case 'oops':
      return [
        ['oops_04', 280],
        ['oops_05', 300],
        ['oops_04', 260],
        ['oops_06', 320],
        ['oops_07', 420],
        ['oops_06', 280],
      ];
    case 'angry':
      return [
        ['angry_03', 180],
        ['angry_b_01', 140],
        ['angry_04', 160],
        ['angry_b_02', 140],
        ['angry_05', 190],
        ['angry_b_03', 150],
        ['angry_b_04', 150],
        ['angry_05', 180],
        ['angry_b_05', 170],
        ['angry_06', 220],
        ['angry_b_06', 190],
        ['angry_07', 340],
        ['angry_b_07', 300],
        ['angry_b_08', 200],
        ['angry_b_09', 180],
      ];
    case 'sad':
      return [
        ['sad_03', 360],
        ['sad_04', 320],
        ['sad_05', 320],
        ['sad_06', 340],
        ['sad_07', 380],
        ['sad_03', 360],
      ];
    case 'sleep':
      return [
        ['sleep_04', 460],
        ['sleep_05', 360],
        ['ib_b_07', 240],
        ['sleep_06', 580],
        ['ib_b_07', 240],
        ['sleep_05', 360],
      ];
    case 'thinking':
      if (tick % 2 === 0) {
        return [
          ['thinking_03', 380],
          ['thinking_04', 340],
          ['thinking_06', 340],
          ['thinking_07', 520],
          ['thinking_08', 360],
          ['thinking_09', 260],
          ['thinking_01', 220],
          ['thinking_02', 220],
        ];
      }
      return [
        ['thinking_03', 420],
        ['thinking_04', 360],
        ['thinking_05', 420],
        ['thinking_06', 380],
        ['thinking_05', 360],
        ['thinking_04', 320],
      ];
    case 'love':
      return [
        ['love_03', 300],
        ['love_04', 280],
        ['love_05', 340],
        ['love_06', 300],
        ['love_07', 340],
        ['love_06', 280],
        ['love_05', 320],
        ['love_04', 260],
      ];
    case 'ux':
      if (tick % 3 === 0) {
        return [
          ['ux_01', 460],
          ['ux_06', 240],
          ['ux_07', 480],
          ['ux_08', 380],
          ['ux_09', 360],
        ];
      }
      if (tick % 2 === 0) {
        return [
          ['ux_01', 480],
          ['ux_04', 75],
          ['ux_05', 105],
          ['ux_04', 75],
          ['ux_01', 560],
          ['ux_02', 260],
          ['ux_01', 240],
          ['ux_03', 300],
        ];
      }
      return [
        ['ux_01', 520],
        ['ux_02', 280],
        ['ux_01', 260],
        ['ux_03', 320],
      ];
    case 'qa':
      if (tick % 3 === 0) {
        return [
          ['qa_01', 460],
          ['qa_06', 260],
          ['qa_07', 480],
          ['qa_08', 400],
          ['qa_09', 360],
        ];
      }
      if (tick % 2 === 0) {
        return [
          ['qa_01', 480],
          ['qa_04', 75],
          ['qa_05', 105],
          ['qa_04', 75],
          ['qa_01', 560],
          ['qa_02', 260],
          ['qa_01', 240],
          ['qa_03', 300],
        ];
      }
      return [
        ['qa_01', 520],
        ['qa_02', 280],
        ['qa_01', 260],
        ['qa_03', 320],
      ];
    default:
      return [[staticFrameFor(mood), 1000]];
  }
}

/** Deduplicated set of frame IDs needed to mount/transition into `mood`. */
export function framesNeededForMood(mood: MoltiMood, from: MoltiMood | null = null): readonly string[] {
  const seen = new Set<string>();
  seen.add(staticFrameFor(mood));
  for (const [id] of transitionSequence(from, mood)) seen.add(id);
  for (const tick of [1, 2, 3]) {
    for (const [id] of loopSequence(mood, tick)) seen.add(id);
  }
  return Array.from(seen);
}

/** Deterministic frame lookup at timeline timestamp `timeMs` (for frame-by-frame video renders). */
export function frameAtTime(mood: MoltiMood, timeMs: number, speed = 1): string {
  if (!MOLTI_ANIMATED_MOODS.has(mood)) return staticFrameFor(mood);
  const safeSpeed = speed > 0 ? speed : 1;
  const steps = loopSequence(mood, 1).map(
    ([id, ms]) => [id, Math.max(40, Math.round(ms / safeSpeed))] as const,
  );
  const total = steps.reduce((sum, [, ms]) => sum + ms, 0);
  if (total <= 0) return staticFrameFor(mood);
  let pos = ((timeMs % total) + total) % total;
  for (const [id, ms] of steps) {
    if (pos < ms) return id;
    pos -= ms;
  }
  return steps[steps.length - 1][0];
}

/** Interactive tap state transition helper. */
export function nextInteractiveMood(current: MoltiMood, recentTapCount: number): MoltiMood {
  if (current === 'sleep' || current === 'fire') return 'idle';
  if (recentTapCount >= 3) return 'fire';
  if (current === 'idle') return 'happy';
  if (current === 'happy') return 'celebrate';
  return 'idle';
}
