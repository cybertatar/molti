#!/usr/bin/env node
/**
 * Unified local sync script exporting RU + EN content (UX + QA),
 * SVG illustrations (712), and Molti cel-animation frames (126) + manifest
 * into both sibling native repos (`ux-trainer-ios` and `ux-trainer-android`).
 *
 * Usage:
 *   node scripts/sync-native.mjs
 */
import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const scratchRoot = resolve(repoRoot, '..');
const iosRoot = resolve(scratchRoot, 'ux-trainer-ios');
const androidRoot = resolve(scratchRoot, 'ux-trainer-android');

const esbuildBin = join(repoRoot, 'node_modules', '.bin', 'esbuild');
if (!existsSync(esbuildBin)) {
  console.error(`esbuild not found at ${esbuildBin}. Run npm install first.`);
  process.exit(1);
}

const QA_AXES_EN = {
  'qa-basics': { label: 'Basics & Process', shortLabel: 'ISTQB' },
  'qa-bva': { label: 'Design & Bugs', shortLabel: 'Design' },
  'qa-web': { label: 'Web & DevTools', shortLabel: 'Web' },
  'qa-api-sql': { label: 'API & SQL', shortLabel: 'API/SQL' },
  'qa-mobile-sec': { label: 'Mobile & Security', shortLabel: 'Sec/Mob' },
  'qa-perf-aqa': { label: 'Perf & AQA', shortLabel: 'AQA' },
};

const tmpDir = join(repoRoot, '.tmp-native-sync');
mkdirSync(tmpDir, { recursive: true });

const entryFile = join(tmpDir, 'entry.ts');
const bundleFile = join(tmpDir, 'bundle.mjs');

writeFileSync(
  entryFile,
  `
export { tracks, sections, lessons, questions, PROFESSIONS_CATALOG, trackProfession } from ${JSON.stringify(join(repoRoot, 'content', 'index.ts'))};
export { ROADMAP_STAGES, QA_ROADMAP_STAGES } from ${JSON.stringify(join(repoRoot, 'src', 'roadmap.ts'))};
export { DIAGNOSTIC_AXES, DIAGNOSTIC_BUCKETS, QA_DIAGNOSTIC_AXES, QA_DIAGNOSTIC_BUCKETS } from ${JSON.stringify(join(repoRoot, 'src', 'diagnostic.ts'))};
export { illustrations } from ${JSON.stringify(join(repoRoot, 'web', 'src', 'illustrations', 'index.ts'))};
export {
  MOLTI_ALL_MOODS,
  MOLTI_ANIMATED_MOODS,
  staticFrameFor,
  transitionSequence,
  loopSequence,
} from ${JSON.stringify(join(repoRoot, 'web', 'src', 'molti', 'machine.ts'))};
`,
);

function buildMoltiManifest(mod) {
  const moods = Array.from(mod.MOLTI_ALL_MOODS);
  const staticFrames = {};
  const loops = {};
  const transitions = {};

  for (const mood of moods) {
    staticFrames[mood] = mod.staticFrameFor(mood);
    loops[mood] = [1, 2, 3].map((tick) =>
      mod.loopSequence(mood, tick).map(([id, ms]) => ({ id, ms })),
    );
  }

  for (const from of ['_none', ...moods]) {
    const fromVal = from === '_none' ? null : from;
    const map = {};
    for (const to of moods) {
      const steps = mod.transitionSequence(fromVal, to);
      if (steps.length > 0) {
        map[to] = steps.map(([id, ms]) => ({ id, ms }));
      }
    }
    if (Object.keys(map).length > 0) {
      transitions[from] = map;
    }
  }

  return {
    version: 1,
    canvasSize: 384,
    moods,
    animatedMoods: Array.from(mod.MOLTI_ANIMATED_MOODS),
    staticFrames,
    loops,
    transitions,
  };
}

function copyMoltiFrames(destDir, manifestJson) {
  const srcDir = join(repoRoot, 'web', 'public', 'molti');
  rmSync(destDir, { recursive: true, force: true });
  mkdirSync(destDir, { recursive: true });

  const animatedPngs = readdirSync(srcDir)
    .filter((f) => /^[a-z]+(?:_[a-z])?_\d{2}\.png$/.test(f))
    .sort();

  for (const file of animatedPngs) {
    copyFileSync(join(srcDir, file), join(destDir, file));
  }
  writeFileSync(join(destDir, 'molti_manifest.json'), manifestJson);
  return animatedPngs.length;
}

function copyWebpDir(srcDir, destDir) {
  if (!existsSync(srcDir)) return 0;
  rmSync(destDir, { recursive: true, force: true });
  mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const file of readdirSync(srcDir)) {
    if (!file.endsWith('.webp')) continue;
    copyFileSync(join(srcDir, file), join(destDir, file));
    count += 1;
  }
  return count;
}

try {
  execFileSync(
    esbuildBin,
    [entryFile, '--bundle', '--format=esm', '--platform=node', `--outfile=${bundleFile}`],
    { stdio: 'inherit' },
  );

  const mod = await import(pathToFileURL(bundleFile).href);
  const exportedAt = new Date().toISOString();

  const normalizeSections = (arr) =>
    arr.map((s) => ({
      ...s,
      profession: s.profession ?? 'ux',
    }));

  const normalizeTracks = (arr) =>
    arr.map((t) => ({
      ...t,
      profession: t.profession ?? mod.trackProfession(t.id),
    }));

  const normalizeQuestions = (arr) =>
    arr.map((q) => ({
      ...q,
      kind: q.kind ?? 'choice',
    }));

  const ruPayload = {
    version: 2,
    exportedAt,
    professions: mod.PROFESSIONS_CATALOG,
    sections: normalizeSections(mod.sections),
    tracks: normalizeTracks(mod.tracks),
    roadmapStages: mod.ROADMAP_STAGES,
    roadmapStagesByProfession: {
      ux: mod.ROADMAP_STAGES,
      qa: mod.QA_ROADMAP_STAGES,
    },
    diagnosticAxes: mod.DIAGNOSTIC_AXES,
    diagnosticAxesByProfession: {
      ux: mod.DIAGNOSTIC_AXES,
      qa: mod.QA_DIAGNOSTIC_AXES,
    },
    diagnosticBuckets: mod.DIAGNOSTIC_BUCKETS,
    diagnosticBucketsByProfession: {
      ux: mod.DIAGNOSTIC_BUCKETS,
      qa: mod.QA_DIAGNOSTIC_BUCKETS,
    },
    lessons: mod.lessons,
    questions: normalizeQuestions(mod.questions),
  };

  // Build clean EN v2 payload from web/public/i18n/content.en.json
  const enRawPath = join(repoRoot, 'web', 'public', 'i18n', 'content.en.json');
  const enIllPath = join(repoRoot, 'web', 'public', 'i18n', 'illustrations.en.json');
  const enRaw = JSON.parse(readFileSync(enRawPath, 'utf8'));
  const enIllRaw = readFileSync(enIllPath, 'utf8');

  const enStageById = new Map(enRaw.roadmapStages.map((s) => [s.id, s]));
  const uxStagesEn = mod.ROADMAP_STAGES.map((ruStage) => {
    const enS = enStageById.get(ruStage.id);
    return {
      code: ruStage.code,
      id: ruStage.id,
      title: enS?.title ?? ruStage.title,
      subtitle: enS?.subtitle ?? ruStage.subtitle,
      tracks: ruStage.tracks,
    };
  });
  const qaStagesEn = mod.QA_ROADMAP_STAGES.map((ruStage) => {
    const enS = enStageById.get(ruStage.id);
    return {
      code: ruStage.code,
      id: ruStage.id,
      title: enS?.title ?? ruStage.title,
      subtitle: enS?.subtitle ?? ruStage.subtitle,
      tracks: ruStage.tracks,
    };
  });
  const qaAxesEn = mod.QA_DIAGNOSTIC_AXES.map((a) => ({
    ...a,
    label: QA_AXES_EN[a.id]?.label ?? a.label,
    shortLabel: QA_AXES_EN[a.id]?.shortLabel ?? a.shortLabel,
  }));

  const enPayload = {
    version: 2,
    exportedAt,
    professions: mod.PROFESSIONS_CATALOG,
    sections: normalizeSections(enRaw.sections),
    tracks: normalizeTracks(enRaw.tracks),
    roadmapStages: uxStagesEn,
    roadmapStagesByProfession: {
      ux: uxStagesEn,
      qa: qaStagesEn,
    },
    diagnosticAxes: enRaw.diagnosticAxes,
    diagnosticAxesByProfession: {
      ux: enRaw.diagnosticAxes,
      qa: qaAxesEn,
    },
    diagnosticBuckets: enRaw.diagnosticBuckets,
    diagnosticBucketsByProfession: {
      ux: enRaw.diagnosticBuckets,
      qa: mod.QA_DIAGNOSTIC_BUCKETS,
    },
    lessons: enRaw.lessons,
    questions: normalizeQuestions(enRaw.questions),
  };

  const ruContentJson = JSON.stringify(ruPayload);
  const enContentJson = JSON.stringify(enPayload);
  const ruIllJson = JSON.stringify(mod.illustrations);
  const manifestJson = JSON.stringify(buildMoltiManifest(mod));

  const stampsSrc = join(repoRoot, 'web', 'public', 'stamps');
  const patchesSrc = join(repoRoot, 'web', 'public', 'patches');

  // Sync to iOS
  const iosRes = join(iosRoot, 'UXTrainer', 'Resources');
  if (existsSync(iosRes)) {
    writeFileSync(join(iosRes, 'content.json'), ruContentJson);
    writeFileSync(join(iosRes, 'content.en.json'), enContentJson);
    writeFileSync(join(iosRes, 'illustrations.json'), ruIllJson);
    writeFileSync(join(iosRes, 'illustrations.en.json'), enIllRaw);
    const iosFrames = copyMoltiFrames(join(iosRes, 'molti'), manifestJson);
    const iosStamps = copyWebpDir(stampsSrc, join(iosRes, 'stamps'));
    const iosPatches = copyWebpDir(patchesSrc, join(iosRes, 'patches'));
    console.log(`iOS synced -> ${iosRes} (${iosFrames} Molti frames, ${iosStamps} stamps, ${iosPatches} patches)`);
  } else {
    console.warn(`Skipped iOS (not found): ${iosRes}`);
  }

  // Sync to Android
  const androidAssets = join(androidRoot, 'app', 'src', 'main', 'assets');
  if (existsSync(androidAssets)) {
    writeFileSync(join(androidAssets, 'content.ru.json'), ruContentJson);
    writeFileSync(join(androidAssets, 'content.en.json'), enContentJson);
    writeFileSync(join(androidAssets, 'illustrations.ru.json'), ruIllJson);
    writeFileSync(join(androidAssets, 'illustrations.en.json'), enIllRaw);
    const androidFrames = copyMoltiFrames(join(androidAssets, 'molti'), manifestJson);
    const androidStamps = copyWebpDir(stampsSrc, join(androidAssets, 'stamps'));
    const androidPatches = copyWebpDir(patchesSrc, join(androidAssets, 'patches'));
    console.log(`Android synced -> ${androidAssets} (${androidFrames} Molti frames, ${androidStamps} stamps, ${androidPatches} patches)`);
  } else {
    console.warn(`Skipped Android (not found): ${androidAssets}`);
  }

  console.log(
    `Summary: ${ruPayload.professions.length} catalog professions, ${ruPayload.tracks.length} tracks (${ruPayload.tracks.filter((t) => t.profession === 'qa').length} QA), ${ruPayload.lessons.length} lessons (${ruPayload.lessons.filter((l) => l.id.startsWith('qa')).length} QA), ${ruPayload.questions.length} questions, ${Object.keys(mod.illustrations).length} illustrations.`,
  );
} finally {
  rmSync(tmpDir, { recursive: true, force: true });
}
