// Вырезает 4 цветных вышитых патча (сетка 2×2) из исходного изображения на ровном
// светлом фоне, используя BFS flood-fill от внешних границ каждого квадранта,
// чтобы все белые/кремовые/золотые нитки внутри оверлочного канта остались непрозрачными.
//
// Использование:
//   node scripts/extract-patches.mjs <inputPath> <outDir> <tl,tr,bl,br>
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const [, , inputPath, outDir, argNames] = process.argv;
if (!inputPath || !outDir || !argNames) {
  console.error('Использование: node scripts/extract-patches.mjs <inputPath> <outDir> <tl,tr,bl,br>');
  process.exit(1);
}

const names = argNames.split(',').map((s) => s.trim()).filter(Boolean);
if (names.length !== 4) {
  console.error('Ожидалось ровно 4 имени патчей через запятую (tl,tr,bl,br)');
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
    async ({ src, patchNames }) => {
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

      // Средний цвет фона по 4 углам (блоки 12x12)
      let bgR = 0;
      let bgG = 0;
      let bgB = 0;
      let bgCount = 0;
      const sampleCorners = [
        [0, 0],
        [width - 12, 0],
        [0, height - 12],
        [width - 12, height - 12],
      ];
      for (const [cx, cy] of sampleCorners) {
        for (let y = Math.max(0, cy); y < Math.min(height, cy + 12); y++) {
          for (let x = Math.max(0, cx); x < Math.min(width, cx + 12); x++) {
            const i = (y * width + x) * 4;
            bgR += data[i];
            bgG += data[i + 1];
            bgB += data[i + 2];
            bgCount++;
          }
        }
      }
      bgR /= bgCount;
      bgG /= bgCount;
      bgB /= bgCount;

      const distAt = (x, y) => {
        const i = (y * width + x) * 4;
        const dr = data[i] - bgR;
        const dg = data[i + 1] - bgG;
        const db = data[i + 2] - bgB;
        return Math.sqrt(dr * dr + dg * dg + db * db);
      };

      const SPLIT_DIST = 28;
      const colCnt = new Int32Array(width);
      const rowCnt = new Int32Array(height);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (distAt(x, y) > SPLIT_DIST) {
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
      for (let y = Math.floor(height * 0.4); y <= Math.floor(height * 0.6); y++) {
        if (rowCnt[y] < minRow) {
          minRow = rowCnt[y];
          splitY = y;
        }
      }

      const quads = [
        [patchNames[0], 0, 0, splitX, splitY],
        [patchNames[1], splitX, 0, width, splitY],
        [patchNames[2], 0, splitY, splitX, height],
        [patchNames[3], splitX, splitY, width, height],
      ];

      const BG_THRESH = 44;
      const PAD = 6;
      const patches = [];

      const isBgPixel = (x, y) => {
        const i = (y * width + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        if (distAt(x, y) < BG_THRESH) return true;
        const chroma = Math.max(r, g, b) - Math.min(r, g, b);
        const luma = 0.299 * r + 0.587 * g + 0.114 * b;
        return chroma < 24 && luma > 130;
      };

      for (const [name, x0, y0, x1, y1] of quads) {
        const qw = x1 - x0;
        const qh = y1 - y0;
        const isBg = new Uint8Array(qw * qh);
        const queue = new Int32Array(qw * qh);
        let head = 0;
        let tail = 0;

        const tryPush = (lx, ly) => {
          if (lx < 0 || ly < 0 || lx >= qw || ly >= qh) return;
          const idx = ly * qw + lx;
          if (isBg[idx]) return;
          if (isBgPixel(x0 + lx, y0 + ly)) {
            isBg[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let lx = 0; lx < qw; lx++) {
          tryPush(lx, 0);
          tryPush(lx, qh - 1);
        }
        for (let ly = 0; ly < qh; ly++) {
          tryPush(0, ly);
          tryPush(qw - 1, ly);
        }

        while (head < tail) {
          const idx = queue[head++];
          const lx = idx % qw;
          const ly = (idx - lx) / qw;
          tryPush(lx - 1, ly);
          tryPush(lx + 1, ly);
          tryPush(lx, ly - 1);
          tryPush(lx, ly + 1);
        }

        // 1px морфологическая эрозия внешней границы: срезает светлый JPEG-ореол
        const erodedBg = new Uint8Array(isBg);
        for (let ly = 0; ly < qh; ly++) {
          for (let lx = 0; lx < qw; lx++) {
            const idx = ly * qw + lx;
            if (isBg[idx]) continue;
            if (
              (lx > 0 && isBg[idx - 1]) ||
              (lx < qw - 1 && isBg[idx + 1]) ||
              (ly > 0 && isBg[idx - qw]) ||
              (ly < qh - 1 && isBg[idx + qw])
            ) {
              erodedBg[idx] = 1;
            }
          }
        }

        let bx0 = qw;
        let by0 = qh;
        let bx1 = -1;
        let by1 = -1;
        for (let ly = 0; ly < qh; ly++) {
          for (let lx = 0; lx < qw; lx++) {
            if (!erodedBg[ly * qw + lx]) {
              if (lx < bx0) bx0 = lx;
              if (lx > bx1) bx1 = lx;
              if (ly < by0) by0 = ly;
              if (ly > by1) by1 = ly;
            }
          }
        }

        if (bx1 < bx0 || by1 < by0) {
          throw new Error(`Пустой bbox для патча ${name}`);
        }

        const outW = bx1 - bx0 + 1 + PAD * 2;
        const outH = by1 - by0 + 1 + PAD * 2;
        const outCanvas = document.createElement('canvas');
        outCanvas.width = outW;
        outCanvas.height = outH;
        const outCtx = outCanvas.getContext('2d');
        const outImg = outCtx.createImageData(outW, outH);
        const out = outImg.data;

        for (let ly = by0; ly <= by1; ly++) {
          for (let lx = bx0; lx <= bx1; lx++) {
            const idx = ly * qw + lx;
            if (erodedBg[idx]) continue;

            const touchesBg =
              (lx > 0 && erodedBg[idx - 1]) ||
              (lx < qw - 1 && erodedBg[idx + 1]) ||
              (ly > 0 && erodedBg[idx - qw]) ||
              (ly < qh - 1 && erodedBg[idx + qw]);

            const si = ((y0 + ly) * width + (x0 + lx)) * 4;
            const oi = ((ly - by0 + PAD) * outW + (lx - bx0 + PAD)) * 4;

            if (touchesBg) {
              // Деконтаминация цвета кромки: берём RGB из внутренних соседей без примеси фона
              let rSum = 0;
              let gSum = 0;
              let bSum = 0;
              let cnt = 0;
              for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
                const nx = lx + dx;
                const ny = ly + dy;
                if (nx < 0 || ny < 0 || nx >= qw || ny >= qh) continue;
                const nIdx = ny * qw + nx;
                if (erodedBg[nIdx]) continue;
                const nTouches =
                  (nx > 0 && erodedBg[nIdx - 1]) ||
                  (nx < qw - 1 && erodedBg[nIdx + 1]) ||
                  (ny > 0 && erodedBg[nIdx - qw]) ||
                  (ny < qh - 1 && erodedBg[nIdx + qw]);
                if (!nTouches) {
                  const nsi = ((y0 + ny) * width + (x0 + nx)) * 4;
                  rSum += data[nsi];
                  gSum += data[nsi + 1];
                  bSum += data[nsi + 2];
                  cnt++;
                }
              }
              if (cnt > 0) {
                out[oi] = Math.round(rSum / cnt);
                out[oi + 1] = Math.round(gSum / cnt);
                out[oi + 2] = Math.round(bSum / cnt);
              } else {
                out[oi] = data[si];
                out[oi + 1] = data[si + 1];
                out[oi + 2] = data[si + 2];
              }
              out[oi + 3] = 210;
            } else {
              out[oi] = data[si];
              out[oi + 1] = data[si + 1];
              out[oi + 2] = data[si + 2];
              out[oi + 3] = 255;
            }
          }
        }

        outCtx.putImageData(outImg, 0, 0);
        patches.push({
          name,
          width: outW,
          height: outH,
          dataUrl: outCanvas.toDataURL('image/png'),
        });
      }

      return {
        bg: [Math.round(bgR), Math.round(bgG), Math.round(bgB)],
        splitX,
        splitY,
        minCol,
        minRow,
        patches,
      };
    },
    { src: dataUrl, patchNames: names },
  );

  console.log(`Фон: rgb(${result.bg.join(', ')}) | Разделение: splitX=${result.splitX} (minCol=${result.minCol}), splitY=${result.splitY} (minRow=${result.minRow})`);
  for (const patch of result.patches) {
    const outPath = join(outDir, `${patch.name}.png`);
    const pngBase64 = patch.dataUrl.slice('data:image/png;base64,'.length);
    writeFileSync(outPath, Buffer.from(pngBase64, 'base64'));
    console.log(`Готово: ${outPath} (${patch.width}×${patch.height})`);
  }
} finally {
  await browser.close();
}
