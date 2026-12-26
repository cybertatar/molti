# Molti (Telegram Mini App + Worker API)

**Molti** is a free, ad-free learning app and trainer for **UX/UI Design** and **QA Engineering**, available in Russian and English across Telegram Mini App, iOS, and Android.

## What's Inside
- **2 active professions** (catalog ready for 8): UX/UI Design and QA Engineering.
- **37 topics** (25 UX/UI + 12 QA).
- **226 lessons** (174 UX/UI + 52 QA) with concise explanations, everyday analogies, before/after examples, and interactive "Pause & think" blocks.
- **2,322 questions** (1,586 UX/UI + 736 QA) across 8 mechanics (choice, multi, image-choice, hotspot, spot, order, match, slider).
- **Psychometric length balance:** RU and EN answer options are balanced across all 37 tracks (`~23-25%` longest-option share, `~1.00x` mean length ratio, `0%` extreme outliers). Protected by automated tests in `tests/content.test.ts`.
- **712 vector SVG illustrations** adapting cleanly to light and dark themes.
- **Molti mascot:** 12 cel-animated moods (126 normalized PNG frames + 3 hanging frames) with elastic overscroll animation and smooth state transitions.
- **Spaced repetition, streaks, freeze days, 6-axis skill radar, theory exam (50 questions), and smart search.**

## Tech Stack
- **Frontend:** React + Vite + TypeScript (Telegram Mini App).
- **Backend:** Cloudflare Worker (Hono, grammY, D1 SQLite, Cron) with zero server cost.
- **Shared sync script:** `scripts/sync-native.mjs` exports RU + EN content bundles, illustrations, and Molti frames into both sibling native repos (`ux-trainer-ios` and `ux-trainer-android`).

## Local Development
```bash
npm install
npm run dev           # Vite :5173 + Wrangler :8787
npm run typecheck     # TypeScript check (worker + web)
npm test              # Vitest suite (5,215+ checks)
npm run build         # Production Vite bundle
```

### Syncing Content & Assets to Native Apps
```bash
node scripts/sync-native.mjs
```

### D1 Migrations (Before Worker Deploy)
Migrations `0017_profession.sql` and `0018_auth_identities.sql` must be applied to local/remote D1 before deploying the updated worker:
```bash
npm run db:migrate:local
```

## Notes
- Telegram bot: `@moltiapp_bot`.
- Worker / Mini App URL: `https://molti.tyncherov.workers.dev`.
- D1 database: `molti-db` (`ffebe6b1-9658-4fb1-886b-ac7c733accb8`).
- Deep link scheme: `molti://link?code=...` (legacy `uxtrainer://` still accepted by native clients).
- Author: Daniil Tyncherov (`tyncherov.design`).
