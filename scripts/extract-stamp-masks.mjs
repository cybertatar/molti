// Вырезает 4 штампа (сетка 2×2) из исходного изображения, удаляет фон сетки по
// цветности (chroma = max(r,g,b) - min(r,g,b)) и сохраняет прозрачные белые
// альфа-маски PNG.
//
// Использование:
//   node scripts/extract-stamp-masks.mjs [inputPath] [outDir] [tl,tr,bl,br]
// По умолчанию:
//   node scripts/extract-stamp-masks.mjs brand/stamps-concept-hobonichi.jpg web/public/stamps-proto ux,figma,qa,api
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const [, , argInput, argOutDir, argNames] = process.argv;
const inputPath = argInput || 'brand/stamps-concept-hobonichi.jpg';
const outDir = argOutDir || 'web/public/stamps-proto';
const names = (argNames || 'ux,figma,qa,api').split(',').map((s) => s.trim()).filter(Boolean);

if (names.length !== 4) {
  console.error('Ожидалось ровно 4 имени штампов через запятую (tl,tr,bl,br)');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const ext = extname(inputPath).toLowerCase();
const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
const base64 = readFileSync(inputPath).toString('base64');
const dataUrl = `data:${mime};base64,${base64}`;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
  const page = await browser.newPage();
  const result = await page.evaluate(
    async ({ src, stampNames }) => {
      const img = new Image();
      img.src = src;
      await img.decode();

      const width = img.naturalWidth;
      const height = img.naturalHeight;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, width, height);

      const chromaAt = (x, y) => {
        const i = (y * width + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        return Math.max(r, g, b) - Math.min(r, g, b);
      };

      const SPLIT_CHROMA = 30;
      const colCnt = new Int32Array(width);
      const rowCnt = new Int32Array(height);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (chromaAt(x, y) > SPLIT_CHROMA) {
            colCnt[x]++;
            rowCnt[y]++;
          }
        }
      }

      let splitX = Math.floor(width * 0.5);
      let minCol = Infinity;
      for (let x = Math.floor(width * 0.4); x <= Math.floor(width * 0.6); x++) {
        if (colCnt[x] < minCol) {
          minCol = colCnt[x];
          splitX = x;
        }
      }

      let splitY = Math.floor(height * 0.5);
      let minRow = Infinity;
      for (let y = Math.floor(height * 0.4); y <= Math.floor(height * 0.65); y++) {
        if (rowCnt[y] < minRow) {
          minRow = rowCnt[y];
          splitY = y;
        }
      }

      const quads = [
        [stampNames[0], 0, 0, splitX, splitY],
        [stampNames[1], splitX, 0, width, splitY],
        [stampNames[2], 0, splitY, splitX, height],
        [stampNames[3], splitX, splitY, width, height],
      ];

      const LOW = 26;
      const PAD = 4;
      const stamps = [];

      for (const [name, x0, y0, x1, y1] of quads) {
        let bx0 = x1;
        let by0 = y1;
        let bx1 = x0;
        let by1 = y0;
        const chromas = [];

        for (let y = y0; y < y1; y++) {
          for (let x = x0; x < x1; x++) {
            const c = chromaAt(x, y);
            if (c > LOW) {
              if (x < bx0) bx0 = x;
              if (x > bx1) bx1 = x;
              if (y < by0) by0 = y;
              if (y > by1) by1 = y;
              chromas.push(c);
            }
          }
        }

        if (chromas.length === 0) {
          throw new Error(`Пустой bbox для штампа ${name}`);
        }

        chromas.sort((a, b) => a - b);
        const high = chromas[Math.floor(chromas.length * 0.75)];
        const span = Math.max(1, high - LOW);

        const outW = bx1 - bx0 + 1 + PAD * 2;
        const outH = by1 - by0 + 1 + PAD * 2;
        const outCanvas = document.createElement('canvas');
        outCanvas.width = outW;
        outCanvas.height = outH;
        const outCtx = outCanvas.getContext('2d');
        const outImg = outCtx.createImageData(outW, outH);
        const out = outImg.data;

        for (let y = by0; y <= by1; y++) {
          for (let x = bx0; x <= bx1; x++) {
            const c = chromaAt(x, y);
            if (c <= LOW) continue;
            const alpha = Math.round(Math.min(1, (c - LOW) / span) * 255);
            const oi = ((y - by0 + PAD) * outW + (x - bx0 + PAD)) * 4;
            out[oi] = 255;
            out[oi + 1] = 255;
            out[oi + 2] = 255;
            out[oi + 3] = alpha;
          }
        }

        outCtx.putImageData(outImg, 0, 0);
        stamps.push({
          name,
          width: outW,
          height: outH,
          high,
          dataUrl: outCanvas.toDataURL('image/png'),
        });
      }

      return { splitX, splitY, minCol, minRow, stamps };
    },
    { src: dataUrl, stampNames: names },
  );

  console.log(`Разделение: splitX=${result.splitX} (minCol=${result.minCol}), splitY=${result.splitY} (minRow=${result.minRow})`);
  for (const stamp of result.stamps) {
    const outPath = join(outDir, `${stamp.name}.png`);
    const pngBase64 = stamp.dataUrl.slice('data:image/png;base64,'.length);
    writeFileSync(outPath, Buffer.from(pngBase64, 'base64'));
    console.log(`Готово: ${outPath} (${stamp.width}×${stamp.height}, p75 chroma=${stamp.high})`);
  }
} finally {
  await browser.close();
}
