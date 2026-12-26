import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'web', 'public', 'molti');
const outDir = path.join(srcDir, 'webp');

const pngFiles = fs.existsSync(srcDir)
  ? fs.readdirSync(srcDir).filter((f) => f.endsWith('.png')).sort()
  : [];

const totalPngBytes = pngFiles.reduce(
  (sum, file) => sum + fs.statSync(path.join(srcDir, file)).size,
  0,
);
const mb = (bytes) => (bytes / (1024 * 1024)).toFixed(2);

console.log(`Found ${pngFiles.length} PNG sprites in web/public/molti (${mb(totalPngBytes)} MB).`);

if (pngFiles.length === 0) {
  console.log('Nothing to optimize.');
  process.exit(0);
}

let cwebpPath = null;
try {
  cwebpPath = execFileSync('which', ['cwebp'], { encoding: 'utf8' }).trim();
} catch {
  cwebpPath = null;
}

if (!cwebpPath) {
  console.log(
    [
      'cwebp is not installed on this machine.',
      `Current PNG bundle: ${mb(totalPngBytes)} MB across ${pngFiles.length} files.`,
      'Expected WebP bundle (q=82, alpha_q=95): roughly 1.1 to 1.5 MB (~85-90% smaller).',
      'To convert, run:',
      '  brew install webp && node scripts/optimize-molti-webp.mjs',
    ].join('\n'),
  );
  process.exit(0);
}

fs.mkdirSync(outDir, { recursive: true });
let totalWebpBytes = 0;

for (const file of pngFiles) {
  const input = path.join(srcDir, file);
  const output = path.join(outDir, file.replace(/\.png$/i, '.webp'));
  execFileSync(cwebpPath, ['-quiet', '-q', '82', '-m', '6', '-alpha_q', '95', input, '-o', output]);
  totalWebpBytes += fs.statSync(output).size;
}

const savedPct = (((totalPngBytes - totalWebpBytes) / totalPngBytes) * 100).toFixed(1);
console.log(
  `Converted ${pngFiles.length} sprites to WebP in web/public/molti/webp: ${mb(totalPngBytes)} MB -> ${mb(totalWebpBytes)} MB (${savedPct}% smaller).`,
);
