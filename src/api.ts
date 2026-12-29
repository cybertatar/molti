import { Api, InlineKeyboard, InputFile } from 'grammy';
import type { InlineQueryResult } from 'grammy/types';
import { Hono } from 'hono';
import { lessonById, lessonProfession, questionById, questions, questionsByTrack, trackById, trackProfession, tracksForProfession, type ProfessionId, type TrackId } from '../content';
import { diagnosticAxesForProfession, matchesAxis } from './diagnostic';
import { DONATE_AMOUNTS, PRO_PLANS, type CompleteResponse, type DonateResponse, type HistoryResponse, type ProInvoiceResponse, type ProPlanId, type Profile, type ReportRequest, type SessionRequest, type SettingsPatch, type ShareRequest, type ShareResponse, type SuggestRequest } from './api-types';
import { validateInitData, type TelegramUser } from './auth';
import { donationInvoice, notifyOwnerAboutReport, notifyOwnerAboutSuggestion, offerDailyQuestion, proInvoice } from './bot';
import {
  activityCount,
  activityDates,
  addReport,
  addSuggestion,
  answerLogTimestamps,
  claimStamp,
  consumeIosLinkCode,
  createPromoCode,
  deleteUserAccount,
  donatedTotal,
  findOrCreateOAuthUser,
  findUserByIosToken,
  findUserByUsername,
  frozenDates,
  getAnswers,
  grantProPlan,
  history,
  lastDonationAt,
  lessonsRead,
  lessonsReadWithDates,
  getConfig,
  markLessonRead,
  mergeIosProgress,
  parseSource,
  redeemPromoCode,
  revokeIosToken,
  updateUser,
  reportsSince,
  saveShareImage,
  suggestionsSince,
  upsertUser,
  userStamps,
  type StampRecord,
  type UserRow,
} from './db';
import { computeEnergy, consumeEnergy, generatePromoCode, isPremiumActive, sessionCostsEnergy } from './energy';
import type { Env } from './env';
import { parseClientIds, verifyProviderJwt } from './oauth';
import { parseReport, REPORTS_PER_DAY } from './reports';
import { isDue } from './review';
import { parseSuggestion, SUGGESTIONS_PER_DAY } from './suggestions';
import { shouldOfferSupport } from './support';
import { pickDiagnosticSession, pickReviewSession, pickTrackSession, pickWarmupSession } from './select';
import { decodeShareImage, shareCaption, shareContent, sharePlainText } from './share';
import { weakTopics } from './stats';
import { pauseUntil, recordActivity, recordAnswer, today, updateSettings } from './service';
import { activitySummaryFromDates, streakFreezePending, visibleStreak } from './streak';
import { addDays, isValidTime, isValidTimeZone, localDate } from './time';

type Ctx = { Bindings: Env; Variables: { user: UserRow } };

export const api = new Hono<Ctx>().basePath('/api');

/** Публичный редирект из кнопки бота в iOS-приложение (Telegram не разрешает кастомные схемы в URL-кнопках). */
api.get('/ios/open', (c) => {
  const code = (c.req.query('code') ?? '').replace(/\D/g, '').slice(0, 6);
  const deepLink = `molti://link?code=${code}`;
  return c.html(`<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Molti</title>
  <meta http-equiv="refresh" content="0;url=${deepLink}">
  <style>
    body{font-family:-apple-system,sans-serif;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center}
    .card{max-width:340px;background:#1c1c1e;border-radius:20px;padding:24px}
    .code{font-size:32px;font-weight:700;letter-spacing:4px;margin:16px 0;color:#5c9cff}
    a{display:inline-block;background:#2563eb;color:#fff;text-decoration:none;padding:12px 20px;border-radius:12px;font-weight:600}
  </style>
</head>
<body>
  <div class="card">
    <h2>Открываем Molti…</h2>
    <div class="code">${code}</div>
    <p><a href="${deepLink}">Открыть приложение</a></p>
  </div>
  <script>location.href=${JSON.stringify(deepLink)};</script>
</body>
</html>`);
});

/** Обмен 6-значного кода из бота на Bearer-токен iOS-клиента. */
api.post('/ios/exchange', async (c) => {
  const body = await c.req.json<{ code?: string }>().catch(() => ({} as { code?: string }));
  const result = await consumeIosLinkCode(c.env.DB, body.code ?? '', Date.now());
  if (!result) return c.json({ error: 'invalid_or_expired_code' }, 400);
  return c.json({
    token: result.token,
    firstName: result.user.first_name ?? null,
    username: result.user.username ?? null,
  });
});

/** Доступные способы входа для нативных приложений и Web. */
api.get('/auth/providers', (c) => {
  return c.json({
    apple: c.env.APPLE_AUTH_ENABLED === '1',
    google: parseClientIds(c.env.GOOGLE_CLIENT_IDS).length > 0,
    telegram: true,
    guest: true,
  });
});

/** Вход через Sign in with Apple (включается после публикации в App Store). */
api.post('/auth/apple', async (c) => {
  if (c.env.APPLE_AUTH_ENABLED !== '1') {
    return c.json({ error: 'apple_auth_coming_soon' }, 503);
  }
  const audiences = parseClientIds(c.env.APPLE_CLIENT_IDS);
  if (audiences.length === 0) {
    return c.json({ error: 'apple_auth_not_configured' }, 503);
  }
  const body = await c.req
    .json<{ identityToken?: string; firstName?: string }>()
    .catch(() => ({} as { identityToken?: string; firstName?: string }));
  if (!body.identityToken) return c.json({ error: 'missing_token' }, 400);

  const verified = await verifyProviderJwt(body.identityToken, {
    jwksUrl: 'https://appleid.apple.com/auth/keys',
    issuers: ['https://appleid.apple.com'],
    audiences,
  });
  if (!verified) return c.json({ error: 'invalid_token' }, 401);

  const result = await findOrCreateOAuthUser(
    c.env.DB,
    {
      provider: 'apple',
      sub: verified.sub,
      firstName: body.firstName ?? verified.name,
      email: verified.email,
    },
    Date.now(),
  );
  return c.json({
    token: result.token,
    firstName: result.user.first_name ?? null,
    isNew: result.isNew,
  });
});

/** Вход через Sign in with Google (Android Credential Manager / iOS GoogleSignIn). */
api.post('/auth/google', async (c) => {
  const audiences = parseClientIds(c.env.GOOGLE_CLIENT_IDS);
  if (audiences.length === 0) {
    return c.json({ error: 'google_auth_not_configured' }, 503);
  }
  const body = await c.req
    .json<{ idToken?: string }>()
    .catch(() => ({} as { idToken?: string }));
  if (!body.idToken) return c.json({ error: 'missing_token' }, 400);

  const verified = await verifyProviderJwt(body.idToken, {
    jwksUrl: 'https://www.googleapis.com/oauth2/v3/certs',
    issuers: ['accounts.google.com', 'https://accounts.google.com'],
    audiences,
  });
  if (!verified) return c.json({ error: 'invalid_token' }, 401);

  const result = await findOrCreateOAuthUser(
    c.env.DB,
    {
      provider: 'google',
      sub: verified.sub,
      firstName: verified.name,
      email: verified.email,
    },
    Date.now(),
  );
  return c.json({
    token: result.token,
    firstName: result.user.first_name ?? null,
    isNew: result.isNew,
  });
});

/** Внешняя страница оплаты Molti Pro по СБП и карте РФ (ЮKassa). Открывается вне Telegram Mini App. */
api.get('/pro/checkout', (c) => {
  const halfyear = PRO_PLANS.find((p) => p.id === 'halfyear')!;
  const month = PRO_PLANS.find((p) => p.id === 'month')!;
  const ykReady = Boolean(c.env.YOOKASSA_SHOP_ID && c.env.YOOKASSA_SECRET_KEY);
  return c.html(`<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Molti Pro · Оплата СБП и картой</title>
  <style>
    :root{color-scheme:dark light}
    *{box-sizing:border-box}
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:#0e0f12;color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}
    .card{width:100%;max-width:400px;background:#181a20;border:1px solid rgba(255,255,255,.08);border-radius:24px;padding:24px}
    .badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:linear-gradient(135deg,#fcd34d,#f59e0b);color:#111318;font-size:12px;font-weight:800;letter-spacing:.04em}
    h1{margin:12px 0 6px;font-size:26px}
    p{margin:0;color:rgba(245,245,247,.72);font-size:14.5px;line-height:1.45}
    .plans{display:flex;flex-direction:column;gap:10px;margin:20px 0 16px}
    .plan{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-radius:16px;border:1.5px solid rgba(255,255,255,.1);background:#20232b;cursor:pointer;text-align:left;color:inherit;font:inherit}
    .plan.active{border-color:#f59e0b;background:rgba(245,158,11,.12)}
    .plan-title{font-weight:700;font-size:15.5px}
    .plan-sub{font-size:12.5px;color:rgba(245,245,247,.62);margin-top:2px}
    .plan-price{font-weight:800;font-size:18px;font-variant-numeric:tabular-nums}
    .save{font-size:11px;font-weight:700;color:#111318;background:#fcd34d;padding:2px 6px;border-radius:6px;margin-left:6px}
    label{display:block;font-size:13px;color:rgba(245,245,247,.72);margin:0 0 6px}
    input{width:100%;height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:#101216;color:#f5f5f7;padding:0 14px;font:inherit;font-size:15px}
    button.cta{width:100%;height:50px;margin-top:16px;border:0;border-radius:14px;background:#f59e0b;color:#111318;font:inherit;font-size:16px;font-weight:700;cursor:pointer}
    button.cta:disabled{opacity:.55;cursor:not-allowed}
    .note{margin-top:12px;font-size:12.5px;color:rgba(245,245,247,.52);text-align:center}
    .err{margin-top:10px;font-size:13px;color:#f87171;min-height:18px;text-align:center}
  </style>
</head>
<body>
  <main class="card">
    <span class="badge">MOLTI PRO</span>
    <h1>Оплата по СБП или картой</h1>
    <p>Безлимитная энергия и поддержка проекта. Разовая оплата через ЮKassa, без автопродления.</p>
    <div class="plans" role="radiogroup" aria-label="Тариф">
      <button type="button" class="plan active" data-plan="halfyear" data-rub="${halfyear.rub}">
        <div>
          <div class="plan-title">6 месяцев <span class="save">-${halfyear.discountPct}%</span></div>
          <div class="plan-sub">Около ${Math.round(halfyear.rub / 6)} ₽ в месяц</div>
        </div>
        <div class="plan-price">${halfyear.rub} ₽</div>
      </button>
      <button type="button" class="plan" data-plan="month" data-rub="${month.rub}">
        <div>
          <div class="plan-title">1 месяц</div>
          <div class="plan-sub">Разовый доступ на 30 дней</div>
        </div>
        <div class="plan-price">${month.rub} ₽</div>
      </button>
    </div>
    <label for="tg-user">Твой @username в Telegram</label>
    <input id="tg-user" type="text" placeholder="@username" autocomplete="username" />
    <button id="pay-btn" class="cta" ${ykReady ? '' : 'disabled'}>${ykReady ? `Оплатить ${halfyear.rub} ₽` : 'ЮKassa скоро подключится'}</button>
    <div id="err" class="err" role="alert"></div>
    <p class="note">После оплаты подписка активируется на твоём аккаунте автоматически (Telegram, iOS и Android).</p>
  </main>
  <script>
    let planId = 'halfyear';
    let rub = ${halfyear.rub};
    const btn = document.getElementById('pay-btn');
    const err = document.getElementById('err');
    const ykReady = ${ykReady ? 'true' : 'false'};
    document.querySelectorAll('.plan').forEach((el) => {
      el.addEventListener('click', () => {
        document.querySelectorAll('.plan').forEach((x) => x.classList.remove('active'));
        el.classList.add('active');
        planId = el.dataset.plan;
        rub = el.dataset.rub;
        if (ykReady) btn.textContent = 'Оплатить ' + rub + ' ₽';
      });
    });
    btn.addEventListener('click', async () => {
      if (!ykReady) return;
      err.textContent = '';
      const username = document.getElementById('tg-user').value.trim();
      if (!username) { err.textContent = 'Укажи свой @username в Telegram'; return; }
      btn.disabled = true;
      btn.textContent = 'Создаём платёж…';
      try {
        const res = await fetch('/api/pro/yookassa/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ planId, username })
        });
        const data = await res.json();
        if (!res.ok || !data.confirmationUrl) {
          err.textContent = data.error === 'user_not_found'
            ? 'Не нашли такой @username. Сначала открой бота в Telegram.'
            : 'Не получилось создать платёж. Попробуй ещё раз.';
          btn.disabled = false;
          btn.textContent = 'Оплатить ' + rub + ' ₽';
          return;
        }
        location.href = data.confirmationUrl;
      } catch {
        err.textContent = 'Ошибка сети. Попробуй ещё раз.';
        btn.disabled = false;
        btn.textContent = 'Оплатить ' + rub + ' ₽';
      }
    });
  </script>
</body>
</html>`);
});

/** Создание платежа в ЮKassa (СБП / карты РФ) для внешней веб-страницы оплаты. */
api.post('/pro/yookassa/create', async (c) => {
  const shopId = c.env.YOOKASSA_SHOP_ID;
  const secretKey = c.env.YOOKASSA_SECRET_KEY;
  if (!shopId || !secretKey) {
    return c.json({ error: 'yookassa_not_configured' }, 503);
  }
  const body = await c.req
    .json<{ planId?: string; username?: string }>()
    .catch(() => ({} as { planId?: string; username?: string }));
  const plan = PRO_PLANS.find((p) => p.id === (body.planId as ProPlanId));
  if (!plan) return c.json({ error: 'invalid_plan' }, 400);

  const rawUser = (body.username ?? '').trim().replace(/^@+/, '');
  if (!/^[a-zA-Z0-9_]{3,32}$/.test(rawUser)) return c.json({ error: 'invalid_username' }, 400);

  const user = await findUserByUsername(c.env.DB, rawUser);
  if (!user) return c.json({ error: 'user_not_found' }, 404);

  const idempotenceKey = crypto.randomUUID();
  const auth = btoa(`${shopId}:${secretKey}`);
  const periodLabel = plan.id === 'halfyear' ? '6 месяцев' : '1 месяц';

  const res = await fetch('https://api.yookassa.ru/v3/payments', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Idempotence-Key': idempotenceKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: { value: `${plan.rub}.00`, currency: 'RUB' },
      capture: true,
      confirmation: {
        type: 'redirect',
        return_url: `${c.env.WEBAPP_URL}/api/pro/checkout?paid=1`,
      },
      description: `Molti Pro (${periodLabel}) для @${rawUser}`,
      metadata: {
        planId: plan.id,
        userId: String(user.id),
        username: rawUser,
      },
    }),
  });

  if (!res.ok) {
    console.error('yookassa create failed', res.status, await res.text().catch(() => ''));
    return c.json({ error: 'yookassa_error' }, 502);
  }

  const data = (await res.json()) as { confirmation?: { confirmation_url?: string } };
  const confirmationUrl = data.confirmation?.confirmation_url;
  if (!confirmationUrl) return c.json({ error: 'yookassa_error' }, 502);
  return c.json({ confirmationUrl });
});

/** Вебхук ЮKassa: перепроверяет статус платежа через API ЮKassa перед выдачей подписки. */
api.post('/pro/yookassa/webhook', async (c) => {
  const shopId = c.env.YOOKASSA_SHOP_ID;
  const secretKey = c.env.YOOKASSA_SECRET_KEY;
  if (!shopId || !secretKey) return c.json({ ok: true });

  const event = await c.req
    .json<{ event?: string; object?: { id?: string } }>()
    .catch(() => ({} as { event?: string; object?: { id?: string } }));
  if (event.event !== 'payment.succeeded' || !event.object?.id) {
    return c.json({ ok: true });
  }

  const paymentId = event.object.id;
  const auth = btoa(`${shopId}:${secretKey}`);
  const verifyRes = await fetch(`https://api.yookassa.ru/v3/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  if (!verifyRes.ok) return c.json({ error: 'verify_failed' }, 502);

  const payment = (await verifyRes.json()) as {
    id: string;
    status: string;
    amount?: { value?: string; currency?: string };
    metadata?: { planId?: string; userId?: string; username?: string };
  };
  if (payment.status !== 'succeeded') return c.json({ ok: true });

  const plan = PRO_PLANS.find((p) => p.id === (payment.metadata?.planId as ProPlanId));
  if (!plan) return c.json({ ok: true });

  let userId = payment.metadata?.userId ? Number(payment.metadata.userId) : NaN;
  if (!Number.isFinite(userId) && payment.metadata?.username) {
    const found = await findUserByUsername(c.env.DB, payment.metadata.username);
    if (found) userId = found.id;
  }

  if (!Number.isFinite(userId)) {
    const fallbackCode = generatePromoCode('YK');
    await createPromoCode(c.env.DB, { code: fallbackCode, durationDays: plan.days, maxUses: 1, note: payment.id }, Date.now());
    return c.json({ ok: true, fallbackCode });
  }

  const granted = await grantProPlan(
    c.env.DB,
    {
      userId,
      planId: plan.id,
      days: plan.days,
      paymentId: `yk:${payment.id}`,
      provider: 'yookassa',
      amount: plan.rub,
      currency: 'RUB',
    },
    Date.now(),
  );

  if (granted) {
    const periodLabel = plan.id === 'halfyear' ? '6 месяцев' : '1 месяц';
    const tg = new Api(c.env.BOT_TOKEN);
    c.executionCtx.waitUntil(
      tg
        .sendMessage(userId, `Оплата прошла! Molti Pro активирован на ${periodLabel}. Безлимитная энергия уже работает ✨`)
        .catch(() => {}),
    );
  }
  return c.json({ ok: true });
});

api.use('*', async (c, next) => {
  const auth = c.req.header('Authorization') ?? '';
  const now = Date.now();
  let user: UserRow | null = null;

  if (auth.startsWith('Bearer ')) {
    user = await findUserByIosToken(c.env.DB, auth.slice(7).trim(), now);
    if (!user) return c.json({ error: 'unauthorized' }, 401);
  } else {
    const initData = auth.startsWith('tma ') ? auth.slice(4) : '';
    let tgUser: TelegramUser | null = null;
    if (initData === 'dev' && c.env.DEV_AUTH === '1') {
      tgUser = { id: 1, first_name: 'Гость' };
    } else if (initData) {
      tgUser = await validateInitData(initData, c.env.BOT_TOKEN);
    }
    if (!tgUser) return c.json({ error: 'unauthorized' }, 401);

    // start_param из ссылки t.me/<бот>?startapp=<метка> входит в подписанный initData
    const source = parseSource(new URLSearchParams(initData).get('start_param'));
    user = await upsertUser(c.env.DB, tgUser, now, source);
  }

  // Часовой пояс берём с устройства: так стрик и напоминания совпадают с реальными сутками пользователя.
  const tz = c.req.header('X-Timezone');
  if (tz && tz !== user.tz && isValidTimeZone(tz)) {
    await updateSettings(c.env.DB, user, { tz }, now);
  }

  c.set('user', user);
  await next();
});

/** Двусторонняя синхронизация прогресса и стрика между iOS-клиентом и Telegram Mini App. */
api.post('/ios/sync', async (c) => {
  const user = c.get('user');
  const now = Date.now();
  const body = await c.req
    .json<{
      answers?: Record<string, { attempts: number; correctTotal: number; lastCorrect: boolean; box: number; dueDate: string | null }>;
      readLessons?: string[];
      dailyHistory?: Record<string, { date: string; answers: number; correct: number; active: boolean; frozen: boolean }>;
      streakCurrent?: number;
      streakBest?: number;
      lastActiveDate?: string | null;
      profession?: string;
      stamps?: Record<string, StampRecord>;
    }>()
    .catch(() => ({} as Record<string, never>));

  const incomingProfession: ProfessionId | undefined =
    body.profession === 'ux' || body.profession === 'qa' || body.profession === 'pm' || body.profession === 'analytics'
      ? body.profession
      : undefined;

  const updated = await mergeIosProgress(
    c.env.DB,
    user,
    {
      answers: body.answers ?? {},
      readLessons: body.readLessons ?? [],
      dailyHistory: body.dailyHistory ?? {},
      streakCurrent: body.streakCurrent,
      streakBest: body.streakBest,
      lastActiveDate: body.lastActiveDate,
      profession: incomingProfession,
      stamps: body.stamps,
    },
    now,
  );

  const [answersMap, readList, histDays, stampsMap] = await Promise.all([
    getAnswers(c.env.DB, updated.id),
    lessonsRead(c.env.DB, updated.id),
    history(c.env.DB, updated.id, '2020-01-01'),
    userStamps(c.env.DB, updated.id),
  ]);

  const answers: Record<string, { attempts: number; correctTotal: number; lastCorrect: boolean; box: number; dueDate: string | null }> = {};
  for (const [qid, a] of answersMap.entries()) {
    answers[qid] = {
      attempts: a.attempts ?? 0,
      correctTotal: a.correctTotal ?? 0,
      lastCorrect: Boolean(a.lastCorrect),
      box: a.box ?? 0,
      dueDate: a.dueDate ?? null,
    };
  }

  const dailyHistory: Record<string, { date: string; answers: number; correct: number; active: boolean; frozen: boolean }> = {};
  for (const d of histDays) {
    dailyHistory[d.date] = {
      date: d.date,
      answers: d.answers ?? 0,
      correct: d.correct ?? 0,
      active: Boolean(d.active),
      frozen: d.frozen === true,
    };
  }

  return c.json({
    firstName: updated.first_name ?? null,
    username: updated.username ?? null,
    profession:
      updated.profession === 'analytics'
        ? 'analytics'
        : updated.profession === 'pm'
          ? 'pm'
          : updated.profession === 'qa'
            ? 'qa'
            : 'ux',
    streak: {
      current: updated.streak_current ?? 0,
      best: updated.streak_best ?? 0,
      lastActiveDate: updated.last_active_date ?? null,
      freezesAvailable: updated.streak_freezes ?? 0,
    },
    answers,
    readLessons: readList,
    dailyHistory,
    stamps: stampsMap,
  });
});

api.post('/ios/logout', async (c) => {
  const auth = c.req.header('Authorization') ?? '';
  if (auth.startsWith('Bearer ')) {
    await revokeIosToken(c.env.DB, auth.slice(7).trim());
  }
  return c.json({ ok: true });
});

api.post('/profession', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ profession?: string; completeOnboarding?: boolean }>().catch(() => ({} as { profession?: string; completeOnboarding?: boolean }));
  if (body.profession !== 'ux' && body.profession !== 'qa' && body.profession !== 'pm' && body.profession !== 'analytics') {
    return c.json({ error: 'invalid_profession' }, 400);
  }
  const fields: Partial<UserRow> = { profession: body.profession };
  if (body.completeOnboarding !== false) fields.onboarding_done = 1;
  await updateUser(c.env.DB, user.id, fields);
  return c.json({ ok: true });
});

api.post('/stamps/claim', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ stampId?: string; tilt?: number }>().catch(() => ({} as { stampId?: string; tilt?: number }));
  const stampId = typeof body.stampId === 'string' ? body.stampId.trim() : '';
  if (!/^[a-z0-9:_-]{1,64}$/i.test(stampId)) {
    return c.json({ error: 'invalid_stamp_id' }, 400);
  }
  const tilt = typeof body.tilt === 'number' && Number.isFinite(body.tilt) ? Math.max(-4, Math.min(4, body.tilt)) : 0;
  const stamp = await claimStamp(c.env.DB, user.id, stampId, tilt, Date.now());
  return c.json({ ok: true, stamp });
});

api.get('/me', async (c) => {
  const user = c.get('user');
  const profession: ProfessionId =
    user.profession === 'analytics' ? 'analytics' : user.profession === 'pm' ? 'pm' : user.profession === 'qa' ? 'qa' : 'ux';
  const profTracks = tracksForProfession(profession);
  const profTrackIds = new Set(profTracks.map((t) => t.id));
  const profQuestions = questions.filter((q) => profTrackIds.has(q.track));

  const now = Date.now();
  const date = today(user, now);
  const answers = await getAnswers(c.env.DB, user.id);

  // Неделя с понедельника, как в календаре
  const weekday = (new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7;
  const monday = addDays(date, -weekday);
  const [active, frozen, activeDays, readEntries, answerLogs, donated, stampsMap] = await Promise.all([
    activityDates(c.env.DB, user.id, monday),
    frozenDates(c.env.DB, user.id, monday),
    activityCount(c.env.DB, user.id),
    lessonsReadWithDates(c.env.DB, user.id),
    answerLogTimestamps(c.env.DB, user.id),
    donatedTotal(c.env.DB, user.id),
    userStamps(c.env.DB, user.id),
  ]);
  const read = readEntries.map((r) => r.lessonId);
  const profDates = new Set<string>();
  for (const entry of answerLogs) {
    const q = questionById.get(entry.questionId);
    if (q && profTrackIds.has(q.track)) {
      profDates.add(localDate(user.tz, entry.createdAt));
    }
  }
  for (const entry of readEntries) {
    if (lessonById.has(entry.lessonId) && lessonProfession(entry.lessonId) === profession) {
      profDates.add(localDate(user.tz, entry.readAt));
    }
  }
  const professionActivity = activitySummaryFromDates(profDates);
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(monday, i);
    return { date: d, active: active.has(d), frozen: frozen.has(d) || undefined, isToday: d === date };
  });

  const streakState = {
    current: user.streak_current,
    best: user.streak_best,
    lastActiveDate: user.last_active_date,
    freezes: user.streak_freezes,
  };

  const axisStats: Record<string, { attempts: number; correct: number }> = {};
  for (const axis of diagnosticAxesForProfession(profession)) {
    let attempts = 0;
    let correct = 0;
    for (const q of profQuestions) {
      if (!matchesAxis(axis, q.track, q.topic)) continue;
      const a = answers.get(q.id);
      if (!a) continue;
      attempts += a.attempts;
      correct += a.correctTotal;
    }
    axisStats[axis.id] = { attempts, correct };
  }

  const profile: Profile = {
    firstName: user.first_name,
    profession,
    onboardingDone: user.onboarding_done === 1,
    streak: {
      current: visibleStreak(streakState, date),
      best: user.streak_best,
      todayDone: user.last_active_date === date,
      week,
      activeDays,
      freezes: user.streak_freezes,
      freezePending: streakFreezePending(streakState, date),
    },
    professionActivity,
    tracks: profTracks.map((tr) => {
      const pool = questionsByTrack(tr.id);
      const states = pool.map((q) => answers.get(q.id)).filter((a) => a !== undefined);
      return {
        id: tr.id,
        total: pool.length,
        answered: states.length,
        mastered: states.filter((a) => a.lastCorrect).length,
        attempts: states.reduce((n, a) => n + a.attempts, 0),
        correct: states.reduce((n, a) => n + a.correctTotal, 0),
      };
    }),
    axisStats,
    reviewDue: profQuestions.filter((q) => isDue(answers.get(q.id), date)).length,
    weakTopics: weakTopics(profQuestions, answers),
    // Урок могли убрать из учебника — такие отметки не показываем
    lessonsRead: read.filter((id) => lessonById.has(id)),
    stamps: stampsMap,
    // Тему могли убрать из тренажёра или она из другой профессии — тогда не показываем в «Продолжить»
    lastTrack:
      user.last_track && trackById.has(user.last_track as TrackId) && trackProfession(user.last_track as TrackId) === profession
        ? (user.last_track as TrackId)
        : null,
    supporter: donated > 0,
    energy: computeEnergy(user, now).state,
    premium: isPremiumActive(user, now),
    settings: {
      dailyEnabled: user.daily_enabled === 1,
      dailyTime: user.daily_time,
      reminderEnabled: user.reminder_enabled === 1,
      reminderTime: user.reminder_time,
      tz: user.tz,
      pausedUntil: user.paused_until && user.paused_until > date ? user.paused_until : null,
      canMessage: user.can_message === 1,
    },
  };
  return c.json(profile);
});

api.post('/session', async (c) => {
  const user = c.get('user');
  const profession: ProfessionId =
    user.profession === 'analytics' ? 'analytics' : user.profession === 'pm' ? 'pm' : user.profession === 'qa' ? 'qa' : 'ux';
  const profTrackIds = new Set(tracksForProfession(profession).map((t) => t.id));
  const profQuestions = questions.filter((q) => profTrackIds.has(q.track));
  const body = await c.req.json<SessionRequest>();
  const answers = await getAnswers(c.env.DB, user.id);
  const now = Date.now();
  const date = today(user, now);

  let questionIds: string[];
  if (body.mode === 'review') {
    questionIds = pickReviewSession(profQuestions, answers, date);
  } else if (body.mode === 'warmup') {
    questionIds = pickWarmupSession(questionById, answers, Math.random, profession);
  } else if (body.mode === 'diagnostic') {
    questionIds = pickDiagnosticSession(profQuestions, answers, Math.random, profession);
  } else if (body.mode === 'lesson') {
    const lesson = lessonById.get(body.lesson);
    if (!lesson) return c.json({ error: 'unknown lesson' }, 400);
    questionIds = lesson.practice;
  } else {
    if (!trackById.has(body.track)) return c.json({ error: 'unknown track' }, 400);
    questionIds = pickTrackSession(questionsByTrack(body.track as TrackId), answers, date);
  }

  let energy = computeEnergy(user, now).state;
  if (questionIds.length > 0 && sessionCostsEnergy(body.mode)) {
    const consumed = consumeEnergy(user, now);
    if (!consumed.ok) {
      return c.json({ error: 'no_energy', energy: consumed.state }, 429);
    }
    energy = consumed.state;
    if (consumed.changed) {
      await updateUser(c.env.DB, user.id, {
        energy: consumed.nextEnergy,
        energy_updated_at: consumed.nextUpdatedAt,
      });
    }
  }

  if (body.mode === 'track' && user.last_track !== body.track) {
    await updateUser(c.env.DB, user.id, { last_track: body.track });
  }

  return c.json({ questionIds, energy });
});

/** Активация промокода для Molti Pro */
api.post('/promo/redeem', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ code?: string }>().catch(() => ({} as { code?: string }));
  const res = await redeemPromoCode(c.env.DB, user, typeof body.code === 'string' ? body.code : '', Date.now());
  if (!res.ok) {
    const status = res.error === 'already_used' || res.error === 'already_lifetime' ? 409 : 400;
    return c.json({ error: res.error }, status);
  }
  return c.json(res);
});

/** Календарь занятий: история за последние два года */
api.get('/history', async (c) => {
  const user = c.get('user');
  const date = today(user, Date.now());
  const res: HistoryResponse = { today: date, days: await history(c.env.DB, user.id, addDays(date, -730)) };
  return c.json(res);
});

api.post('/answer', async (c) => {
  const { questionId, option } = await c.req.json<{ questionId: string; option: number }>();
  const result = await recordAnswer(c.env.DB, c.get('user'), questionId, option, Date.now(), 'app');
  if (!result) return c.json({ error: 'bad answer' }, 400);
  return c.json({ correct: result.correct });
});

/** Урок прочитан: человек долистал до «Запомни главное» */
api.post('/lessons/read', async (c) => {
  const { lessonId } = await c.req.json<{ lessonId: string }>();
  if (!lessonById.has(lessonId)) return c.json({ error: 'unknown lesson' }, 400);
  await markLessonRead(c.env.DB, c.get('user').id, lessonId, Date.now());
  return c.json({ ok: true });
});

/** «Сообщить о проблеме» с экрана вопроса: сохраняем и в фоне пересылаем автору вместе с данными об ответе */
api.post('/report', async (c) => {
  const user = c.get('user');
  const report = parseReport(await c.req.json<Partial<ReportRequest>>(), questionById);
  if (!report) return c.json({ error: 'bad report' }, 400);
  const now = Date.now();
  if ((await reportsSince(c.env.DB, user.id, now - 86_400_000)) >= REPORTS_PER_DAY) return c.json({ error: 'too many reports' }, 429);
  const row = await addReport(c.env.DB, user.id, report, now);
  c.executionCtx.waitUntil(notifyOwnerAboutReport(c.env.DB, new Api(c.env.BOT_TOKEN), row, user));
  return c.json({ ok: true });
});

/** «Предложить вопрос»: сохраняем и в фоне пересылаем автору */
api.post('/suggest', async (c) => {
  const user = c.get('user');
  const suggestion = parseSuggestion(await c.req.json<Partial<SuggestRequest>>());
  if (!suggestion) return c.json({ error: 'bad suggestion' }, 400);
  const now = Date.now();
  if ((await suggestionsSince(c.env.DB, user.id, now - 86_400_000)) >= SUGGESTIONS_PER_DAY) return c.json({ error: 'too many suggestions' }, 429);
  const row = await addSuggestion(c.env.DB, user.id, suggestion, now);
  c.executionCtx.waitUntil(notifyOwnerAboutSuggestion(c.env.DB, new Api(c.env.BOT_TOKEN), row, user));
  return c.json({ ok: true });
});

/** Счёт на Molti Pro в звёздах Telegram для Mini App (WebApp.openInvoice) */
api.post('/pro/invoice', async (c) => {
  const { planId } = await c.req.json<{ planId?: string }>().catch(() => ({} as { planId?: string }));
  const plan = PRO_PLANS.find((p) => p.id === (planId as ProPlanId));
  if (!plan) return c.json({ error: 'invalid_plan' }, 400);
  const res: ProInvoiceResponse = { url: await proInvoice(new Api(c.env.BOT_TOKEN), c.get('user').id, plan) };
  return c.json(res);
});

/** Создание платежа в ЮKassa (СБП / карты РФ) для авторизованного пользователя */
api.post('/pro/yookassa', async (c) => {
  const shopId = c.env.YOOKASSA_SHOP_ID;
  const secretKey = c.env.YOOKASSA_SECRET_KEY;
  if (!shopId || !secretKey) {
    return c.json({ error: 'yookassa_not_configured' }, 503);
  }
  const user = c.get('user');
  const { planId } = await c.req.json<{ planId?: string }>().catch(() => ({} as { planId?: string }));
  const plan = PRO_PLANS.find((p) => p.id === (planId as ProPlanId));
  if (!plan) return c.json({ error: 'invalid_plan' }, 400);

  const idempotenceKey = crypto.randomUUID();
  const auth = btoa(`${shopId}:${secretKey}`);
  const periodLabel = plan.id === 'halfyear' ? '6 месяцев' : '1 месяц';

  const res = await fetch('https://api.yookassa.ru/v3/payments', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Idempotence-Key': idempotenceKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: { value: `${plan.rub}.00`, currency: 'RUB' },
      capture: true,
      confirmation: {
        type: 'redirect',
        return_url: `${c.env.WEBAPP_URL}/api/pro/checkout?paid=1`,
      },
      description: `Molti Pro (${periodLabel})`,
      metadata: {
        planId: plan.id,
        userId: String(user.id),
      },
    }),
  });

  if (!res.ok) {
    console.error('yookassa create failed', res.status, await res.text().catch(() => ''));
    return c.json({ error: 'yookassa_error' }, 502);
  }

  const data = (await res.json()) as { confirmation?: { confirmation_url?: string } };
  const confirmationUrl = data.confirmation?.confirmation_url;
  if (!confirmationUrl) return c.json({ error: 'yookassa_error' }, 502);
  return c.json({ confirmationUrl });
});

/** «Поддержать проект»: счёт в звёздах Telegram, Mini App открывает его через WebApp.openInvoice */
api.post('/donate', async (c) => {
  const { amount } = await c.req.json<{ amount: number }>();
  if (!(DONATE_AMOUNTS as readonly number[]).includes(amount)) return c.json({ error: 'bad amount' }, 400);
  const res: DonateResponse = { url: await donationInvoice(new Api(c.env.BOT_TOKEN), c.get('user').id, amount) };
  return c.json(res);
});

/** Предложение поддержать показано: больше не показываем */
api.post('/support/offered', async (c) => {
  await updateUser(c.env.DB, c.get('user').id, { support_offered_at: Date.now() });
  return c.json({ ok: true });
});

api.post('/session/complete', async (c) => {
  const user = c.get('user');
  const now = Date.now();
  const s = await recordActivity(c.env.DB, user, now);
  const sessionsDone = user.sessions_done + 1;
  const [donatedAt] = await Promise.all([lastDonationAt(c.env.DB, user.id), updateUser(c.env.DB, user.id, { sessions_done: sessionsDone })]);
  const offerSupport = shouldOfferSupport({ sessionsDone, offeredAt: user.support_offered_at, donatedAt }, now);
  // После первой сессии бот предлагает вопрос дня в чате — в фоне, чтобы не задерживать экран результатов
  c.executionCtx.waitUntil(offerDailyQuestion(c.env.DB, new Api(c.env.BOT_TOKEN), user));
  const res: CompleteResponse = {
    current: s.current,
    best: s.best,
    extended: s.extended,
    freezes: s.freezes,
    freezeUsed: s.frozenDates.length > 0,
    freezeEarned: s.freezeEarned,
    offerSupport,
  };
  return c.json(res);
});

let botUsername: string | null = null;

/** Имя бота для ссылок t.me/<бот>?startapp=…: спрашиваем у Telegram один раз на жизнь воркера */
async function getBotUsername(env: Env): Promise<string> {
  botUsername ??= (await new Api(env.BOT_TOKEN).getMe()).username;
  return botUsername;
}

type PhotoCommon = Pick<Extract<InlineQueryResult, { type: 'photo' }>, 'caption' | 'parse_mode' | 'reply_markup'>;

/**
 * Карточка обычным фото Telegram: бот кладёт её в закрытый канал автора и берёт file_id.
 * Фото по ссылке Telegram на iPhone у отправителя сохранял обрезанным, а с file_id такого нет.
 * null — канал не подключён или отправка не удалась; тогда фото по ссылке.
 */
async function cachedPhoto(env: Env, tg: Api, image: Uint8Array, common: PhotoCommon): Promise<InlineQueryResult | null> {
  const chat = await getConfig(env.DB, 'share_chat');
  if (!chat) return null;
  try {
    const msg = await tg.sendPhoto(chat, new InputFile(image, 'card.jpg'), { disable_notification: true });
    const photo = msg.photo.at(-1)!;
    return { type: 'photo', id: `card-${msg.message_id}`, photo_file_id: photo.file_id, ...common };
  } catch (err) {
    console.error('share chat upload failed', err);
    return null;
  }
}

/** Фото по ссылке: своя карточка из share_images или общая картинка без цифр */
async function photoByUrl(env: Env, image: Uint8Array | null, fallback: string, common: PhotoCommon, client?: string): Promise<InlineQueryResult> {
  let url = `${env.WEBAPP_URL}/share/${fallback}.jpg`;
  if (image) {
    const id = crypto.randomUUID().replaceAll('-', '');
    await saveShareImage(env.DB, id, image, Date.now(), client ?? null);
    url = `${env.WEBAPP_URL}/share-img/${id}.jpg`;
  }
  return { type: 'photo', id: `url-${Date.now()}`, photo_url: url, thumbnail_url: url, ...common };
}

/**
 * Поделиться: карточка с картинкой и кнопкой, которую Mini App отправит через WebApp.shareMessage.
 * Если Telegram не сохранил сообщение (старый клиент, локальная разработка), отдаём текст и ссылку для t.me/share.
 */
api.post('/share', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<ShareRequest>();
  const date = today(user, Date.now());
  const streak = {
    current: visibleStreak({ current: user.streak_current, best: user.streak_best, lastActiveDate: user.last_active_date }, date),
    best: user.streak_best,
  };
  const content = shareContent(body, streak);
  if (!content) return c.json({ error: 'nothing to share' }, 400);

  let username = 'moltiapp_bot';
  try {
    username = await getBotUsername(c.env);
  } catch (err) {
    console.error('getMe failed', err);
  }
  const url = `https://t.me/${username}?startapp=${content.startParam}`;
  const res: ShareResponse = { id: null, text: sharePlainText(content), url };
  const custom = decodeShareImage(body.image);
  const common = { caption: shareCaption(content), parse_mode: 'HTML' as const, reply_markup: new InlineKeyboard().url(content.button, url) };
  try {
    const tg = new Api(c.env.BOT_TOKEN);
    const result = (custom && (await cachedPhoto(c.env, tg, custom, common))) || (await photoByUrl(c.env, custom, content.image, common, c.req.header('User-Agent')));
    const prepared = await tg.savePreparedInlineMessage(user.id, result, { allow_user_chats: true, allow_group_chats: true, allow_channel_chats: true });
    res.id = prepared.id;
  } catch (err) {
    console.error('savePreparedInlineMessage failed', err);
  }
  return c.json(res);
});

api.patch('/settings', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<SettingsPatch>();
  const now = Date.now();
  const fields: Partial<UserRow> = {};
  if (typeof body.dailyEnabled === 'boolean') fields.daily_enabled = body.dailyEnabled ? 1 : 0;
  if (typeof body.reminderEnabled === 'boolean') fields.reminder_enabled = body.reminderEnabled ? 1 : 0;
  if (body.dailyTime && isValidTime(body.dailyTime)) fields.daily_time = body.dailyTime;
  if (body.reminderTime && isValidTime(body.reminderTime)) fields.reminder_time = body.reminderTime;
  if (body.allowMessages === true) fields.can_message = 1;
  if (typeof body.pause === 'boolean') fields.paused_until = body.pause ? pauseUntil(user, now) : null;
  await updateSettings(c.env.DB, user, fields, now);
  return c.json({ ok: true });
});

/** Полное удаление аккаунта пользователя (требование App Store / Google Play). */
api.delete('/account', async (c) => {
  const user = c.get('user');
  await deleteUserAccount(c.env.DB, user.id);
  return c.json({ ok: true });
});
