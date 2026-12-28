// Сжимает PNG-маски штампов (web/public/stamps) и цветные вышитые патчи (web/public/patches)
// в лёгкий WebP (максимальная сторона 256 px, сохраняет альфа-канал) через Playwright <canvas>.
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';

const MAX_SIDE = 256;
const QUALITY = 0.88;
const DIRS = ['web/public/stamps', 'web/public/patches'];

const targets = [];
for (const dir of DIRS) {
  for (const file of readdirSync(dir).sort()) {
    if (file.endsWith('.png')) targets.push(join(dir, file));
  }
}

if (targets.length === 0) {
  console.log('Нет PNG-файлов для сжатия.');
  process.exit(0);
}

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
let beforeBytes = 0;
let afterBytes = 0;

try {
  const page = await browser.newPage();
  for (const filePath of targets) {
    const raw = readFileSync(filePath);
    beforeBytes += raw.byteLength;
    const dataUrl = `data:image/png;base64,${raw.toString('base64')}`;

    const out = await page.evaluate(
      async ({ src, maxSide, quality }) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        return { w, h, webp: c.toDataURL('image/webp', quality) };
      },
      { src: dataUrl, maxSide: MAX_SIDE, quality: QUALITY },
    );

    const webpPath = filePath.replace(/\.png$/i, '.webp');
    const buf = Buffer.from(out.webp.slice('data:image/webp;base64,'.length), 'base64');
    writeFileSync(webpPath, buf);
    rmSync(filePath);
    afterBytes += statSync(webpPath).size;
  }
} finally {
  await browser.close();
}

const kb = (b) => (b / 1024).toFixed(0);
const saved = (((beforeBytes - afterBytes) / Math.max(1, beforeBytes)) * 100).toFixed(1);
console.log(`Сжато ${targets.length} файлов: ${kb(beforeBytes)} KB -> ${kb(afterBytes)} KB (-${saved}%)`);
