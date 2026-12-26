// Снимает превью для профиля бота с dev-страницы /previews.html в brand/telegram/previews/*.png (1170×2532).
// Нужны запущенный `npm run dev:web` и Playwright, как для render-carousel.mjs.
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';

const url = process.env.PREVIEWS_URL ?? 'http://localhost:5173/previews.html';
const outDir = 'brand/telegram/previews';
mkdirSync(outDir, { recursive: true });
for (const file of readdirSync(outDir)) {
  if (file.endsWith('.png')) rmSync(join(outDir, file));
}

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({
  viewport: { width: 1800, height: 1000 },
  deviceScaleFactor: 3,
  locale: 'ru-RU',
  reducedMotion: 'reduce',
});

// Подменяем /api/complete, чтобы на экране результата стабильно отображалась карточка стрика
await page.route('**/api/complete', (route) =>
  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      current: 7,
      best: 12,
      extended: true,
      freezes: 2,
      freezeUsed: false,
      freezeEarned: false,
      offerSupport: null,
    }),
  }),
);
await page.route('**/api/me', (route) => route.fulfill({ status: 401, contentType: 'application/json', body: '{}' }));

await page.goto(url);
await page.waitForSelector('.preview');
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => Promise.all(Array.from(document.images).map((img) => img.decode().catch(() => {}))));
await page.waitForTimeout(300);

const previews = await page.locator('.preview').all();
for (const [i, el] of previews.entries()) {
  const name = await el.getAttribute('data-name');
  await el.locator('.mock__screen').screenshot({ path: join(outDir, `${i + 1}-${name}.png`) });
}
console.log(`Готово: ${previews.length} превью в ${outDir}/`);
await browser.close();
