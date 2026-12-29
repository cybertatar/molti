import type { AnswerState } from './review';
import type { HardestRow } from './hardest';
import type { QuestionStats, ReportRow } from './reports';
import type { SuggestionRow, SuggestionStatus } from './suggestions';
import type { EnergyInfo, PremiumInfo, PromoRedeemError } from './api-types';
import { computeEnergy, computeExtendedPremiumUntil, isPremiumActive, normalizePromoCode } from './energy';

export interface UserRow {
  id: number;
  first_name: string | null;
  username: string | null;
  tz: string;
  created_at: number;
  can_message: number;
  daily_enabled: number;
  daily_time: string;
  reminder_enabled: number;
  reminder_time: string;
  paused_until: string | null;
  next_daily_at: number | null;
  next_reminder_at: number | null;
  streak_current: number;
  streak_best: number;
  streak_freezes: number;
  last_active_date: string | null;
  /** Предложение вопроса дня уже отправлено */
  daily_offered: number;
  /** Метка из ссылки, по которой пользователь пришёл впервые */
  source: string | null;
  /** Тема последнего теста — для «Продолжить» на главной */
  last_track: string | null;
  /** Сколько сессий человек довёл до экрана итогов */
  sessions_done: number;
  /** Когда последний раз показывали предложение поддержать проект, unix ms */
  support_offered_at: number | null;
  /** id закреплённого сообщения «Поддержать проект»; 0 — не получилось, null — ещё не закрепляли */
  support_pin_id: number | null;
  /** Активное направление обучения: 'ux' | 'qa' | 'pm' | 'analytics' */
  profession: string;
  /** 1 — пользователь прошёл выбор направления при первом входе */
  onboarding_done: number;
  /** Заряды энергии (0..5) */
  energy?: number;
  /** Когда в последний раз обновлялась энергия (unix ms) */
  energy_updated_at?: number | null;
  /** Тариф премиума: 'none' | 'promo' | 'founder' */
  premium_tier?: string;
  /** До какого момента действует промо-премиум (unix ms), NULL — бессрочно */
  premium_until?: number | null;
}

/** Поля, которые можно менять через updateUser. */
type Writable = Partial<Omit<UserRow, 'id' | 'created_at' | 'source'>>;

/** Метка источника из ссылки: Telegram пропускает только A-Z, a-z, 0-9, _ и -, не длиннее 64 символов. */
export function parseSource(raw: string | null | undefined): string | null {
  const s = raw?.trim().toLowerCase() ?? '';
  return /^[a-z0-9_-]{1,64}$/.test(s) ? s : null;
}

export async function getUser(db: D1Database, id: number): Promise<UserRow | null> {
  return db.prepare('SELECT * FROM users WHERE id = ?').bind(id).first<UserRow>();
}

export async function upsertUser(
  db: D1Database,
  u: { id: number; first_name?: string; username?: string },
  now: number,
  source: string | null = null,
): Promise<UserRow> {
  // Источник пишется только при создании: считаем первое касание, а не последнюю ссылку
  const row = await db
    .prepare(
      `INSERT INTO users (id, first_name, username, created_at, source) VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT(id) DO UPDATE SET first_name = ?2, username = ?3
       RETURNING *`,
    )
    .bind(u.id, u.first_name ?? null, u.username ?? null, now, source)
    .first<UserRow>();
  if (row && (row.premium_tier ?? 'none') === 'none') {
    const legacy = await db
      .prepare('SELECT telegram_id FROM legacy_founders WHERE telegram_id = ?')
      .bind(u.id)
      .first<{ telegram_id: number }>();
    if (legacy) {
      await db
        .prepare("UPDATE users SET premium_tier = 'founder', premium_until = NULL WHERE id = ?")
        .bind(u.id)
        .run();
      row.premium_tier = 'founder';
      row.premium_until = null;
    }
  }
  return row!;
}

export async function updateUser(db: D1Database, id: number, fields: Writable): Promise<void> {
  const keys = Object.keys(fields) as (keyof Writable)[];
  if (keys.length === 0) return;
  const set = keys.map((k, i) => `${k} = ?${i + 2}`).join(', ');
  await db
    .prepare(`UPDATE users SET ${set} WHERE id = ?1`)
    .bind(id, ...keys.map((k) => fields[k] ?? null))
    .run();
}

interface AnswerRow {
  question_id: string;
  attempts: number;
  correct_total: number;
  last_correct: number;
  box: number;
  due_date: string | null;
}

export async function getAnswers(db: D1Database, userId: number): Promise<Map<string, AnswerState>> {
  const { results } = await db
    .prepare('SELECT question_id, attempts, correct_total, last_correct, box, due_date FROM answers WHERE user_id = ?')
    .bind(userId)
    .all<AnswerRow>();
  return new Map(
    results.map((r) => [
      r.question_id,
      {
        attempts: r.attempts,
        correctTotal: r.correct_total,
        lastCorrect: r.last_correct === 1,
        box: r.box,
        dueDate: r.due_date,
      },
    ]),
  );
}

export async function getAnswer(db: D1Database, userId: number, questionId: string): Promise<AnswerState | null> {
  const r = await db
    .prepare('SELECT question_id, attempts, correct_total, last_correct, box, due_date FROM answers WHERE user_id = ? AND question_id = ?')
    .bind(userId, questionId)
    .first<AnswerRow>();
  if (!r) return null;
  return { attempts: r.attempts, correctTotal: r.correct_total, lastCorrect: r.last_correct === 1, box: r.box, dueDate: r.due_date };
}

export async function saveAnswer(db: D1Database, userId: number, questionId: string, a: AnswerState, now: number) {
  await db
    .prepare(
      `INSERT INTO answers (user_id, question_id, attempts, correct_total, last_correct, box, due_date, updated_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
       ON CONFLICT(user_id, question_id) DO UPDATE SET
         attempts = ?3, correct_total = ?4, last_correct = ?5, box = ?6, due_date = ?7, updated_at = ?8`,
    )
    .bind(userId, questionId, a.attempts, a.correctTotal, a.lastCorrect ? 1 : 0, a.box, a.dueDate, now)
    .run();
}

export async function logAnswer(
  db: D1Database,
  userId: number,
  questionId: string,
  option: number,
  correct: boolean,
  via: 'app' | 'chat',
  now: number,
) {
  await db
    .prepare('INSERT INTO answer_log (user_id, question_id, option, correct, via, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(userId, questionId, option, correct ? 1 : 0, via, now)
    .run();
}

export async function addActivity(db: D1Database, userId: number, date: string) {
  await db.prepare('INSERT OR IGNORE INTO activity (user_id, date) VALUES (?, ?)').bind(userId, date).run();
}

export async function addFreezeDates(db: D1Database, userId: number, dates: string[]) {
  if (dates.length === 0) return;
  await Promise.all(
    dates.map((d) => db.prepare('INSERT OR IGNORE INTO streak_freezes (user_id, date) VALUES (?, ?)').bind(userId, d).run()),
  );
}

export async function frozenDates(db: D1Database, userId: number, fromDate: string): Promise<Set<string>> {
  const { results } = await db
    .prepare('SELECT date FROM streak_freezes WHERE user_id = ? AND date >= ?')
    .bind(userId, fromDate)
    .all<{ date: string }>();
  return new Set(results.map((r) => r.date));
}

export async function addDailyAnswer(db: D1Database, userId: number, date: string, correct: boolean) {
  await db
    .prepare(
      `INSERT INTO daily_stats (user_id, date, answers, correct) VALUES (?1, ?2, 1, ?3)
       ON CONFLICT(user_id, date) DO UPDATE SET answers = answers + 1, correct = correct + ?3`,
    )
    .bind(userId, date, correct ? 1 : 0)
    .run();
}

/** Все дни с занятиями, заморозками или ответами начиная с fromDate */
export async function history(db: D1Database, userId: number, fromDate: string) {
  const [active, freezes, stats] = await Promise.all([
    db.prepare('SELECT date FROM activity WHERE user_id = ? AND date >= ?').bind(userId, fromDate).all<{ date: string }>(),
    db.prepare('SELECT date FROM streak_freezes WHERE user_id = ? AND date >= ?').bind(userId, fromDate).all<{ date: string }>(),
    db
      .prepare('SELECT date, answers, correct FROM daily_stats WHERE user_id = ? AND date >= ?')
      .bind(userId, fromDate)
      .all<{ date: string; answers: number; correct: number }>(),
  ]);
  const days = new Map<string, { date: string; active: boolean; frozen?: boolean; answers: number; correct: number }>();
  for (const r of stats.results) days.set(r.date, { date: r.date, active: false, answers: r.answers, correct: r.correct });
  for (const r of active.results) {
    const d = days.get(r.date);
    if (d) d.active = true;
    else days.set(r.date, { date: r.date, active: true, answers: 0, correct: 0 });
  }
  for (const r of freezes.results) {
    const d = days.get(r.date);
    if (d) d.frozen = true;
    else days.set(r.date, { date: r.date, active: false, frozen: true, answers: 0, correct: 0 });
  }
  return [...days.values()].sort((a, b) => a.date.localeCompare(b.date));
}

export async function activityCount(db: D1Database, userId: number): Promise<number> {
  const row = await db.prepare('SELECT COUNT(*) AS n FROM activity WHERE user_id = ?').bind(userId).first<{ n: number }>();
  return row?.n ?? 0;
}

export async function activityDates(db: D1Database, userId: number, fromDate: string): Promise<Set<string>> {
  const { results } = await db
    .prepare('SELECT date FROM activity WHERE user_id = ? AND date >= ?')
    .bind(userId, fromDate)
    .all<{ date: string }>();
  return new Set(results.map((r) => r.date));
}

export async function usersDue(
  db: D1Database,
  column: 'next_daily_at' | 'next_reminder_at',
  now: number,
  limit = 100,
): Promise<UserRow[]> {
  const { results } = await db
    .prepare(`SELECT * FROM users WHERE ${column} IS NOT NULL AND ${column} <= ? LIMIT ?`)
    .bind(now, limit)
    .all<UserRow>();
  return results;
}

/** Кому ещё не закрепили «Поддержать проект»: бот может писать, а пришёл человек не позже before */
export async function usersWithoutSupportPin(db: D1Database, before: number, limit: number): Promise<UserRow[]> {
  const { results } = await db
    .prepare('SELECT * FROM users WHERE can_message = 1 AND support_pin_id IS NULL AND created_at <= ? LIMIT ?')
    .bind(before, limit)
    .all<UserRow>();
  return results;
}

/** Сколько закрепов уже раздано и сколько ещё ждут — для /pinsupport status */
export async function supportPinCounts(db: D1Database): Promise<{ pinned: number; failed: number; waiting: number }> {
  const row = await db
    .prepare(
      `SELECT SUM(support_pin_id > 0) AS pinned, SUM(support_pin_id = 0) AS failed,
              SUM(support_pin_id IS NULL AND can_message = 1) AS waiting FROM users`,
    )
    .first<{ pinned: number | null; failed: number | null; waiting: number | null }>();
  return { pinned: row?.pinned ?? 0, failed: row?.failed ?? 0, waiting: row?.waiting ?? 0 };
}

export async function lessonsRead(db: D1Database, userId: number): Promise<string[]> {
  const { results } = await db.prepare('SELECT lesson_id FROM lesson_reads WHERE user_id = ?').bind(userId).all<{ lesson_id: string }>();
  return results.map((r) => r.lesson_id);
}

export async function lessonsReadWithDates(db: D1Database, userId: number): Promise<{ lessonId: string; readAt: number }[]> {
  const { results } = await db
    .prepare('SELECT lesson_id, read_at FROM lesson_reads WHERE user_id = ?')
    .bind(userId)
    .all<{ lesson_id: string; read_at: number }>();
  return results.map((r) => ({ lessonId: r.lesson_id, readAt: r.read_at }));
}

export async function answerLogTimestamps(db: D1Database, userId: number): Promise<{ questionId: string; createdAt: number }[]> {
  const { results } = await db
    .prepare('SELECT question_id, created_at FROM answer_log WHERE user_id = ?')
    .bind(userId)
    .all<{ question_id: string; created_at: number }>();
  return results.map((r) => ({ questionId: r.question_id, createdAt: r.created_at }));
}

export interface StampRecord {
  stampedAt: number;
  tilt: number;
}

export async function userStamps(db: D1Database, userId: number): Promise<Record<string, StampRecord>> {
  const { results } = await db
    .prepare('SELECT stamp_id, stamped_at, tilt FROM user_stamps WHERE user_id = ?')
    .bind(userId)
    .all<{ stamp_id: string; stamped_at: number; tilt: number }>();
  const out: Record<string, StampRecord> = {};
  for (const r of results) {
    out[r.stamp_id] = { stampedAt: r.stamped_at, tilt: r.tilt };
  }
  return out;
}

/** Идемпотентно сохраняет поставленный штамп/патч: повторные запросы не перезаписывают дату и угол */
export async function claimStamp(db: D1Database, userId: number, stampId: string, tilt: number, now: number): Promise<StampRecord> {
  const safeTilt = Math.max(-4, Math.min(4, Number.isFinite(tilt) ? tilt : 0));
  await db
    .prepare('INSERT OR IGNORE INTO user_stamps (user_id, stamp_id, stamped_at, tilt) VALUES (?, ?, ?, ?)')
    .bind(userId, stampId, now, safeTilt)
    .run();
  const row = await db
    .prepare('SELECT stamped_at, tilt FROM user_stamps WHERE user_id = ? AND stamp_id = ?')
    .bind(userId, stampId)
    .first<{ stamped_at: number; tilt: number }>();
  return { stampedAt: row?.stamped_at ?? now, tilt: row?.tilt ?? safeTilt };
}

/** Запоминает только первое прочтение: повторные не перезаписывают дату */
export async function markLessonRead(db: D1Database, userId: number, lessonId: string, now: number) {
  await db.prepare('INSERT OR IGNORE INTO lesson_reads (user_id, lesson_id, read_at) VALUES (?, ?, ?)').bind(userId, lessonId, now).run();
}

/** Сохраняет оплату звёздами. false — этот платёж уже записан: Telegram мог прислать обновление повторно */
export async function addDonation(db: D1Database, userId: number, amount: number, chargeId: string, now: number): Promise<boolean> {
  const res = await db
    .prepare('INSERT OR IGNORE INTO donations (user_id, amount, charge_id, created_at) VALUES (?, ?, ?, ?)')
    .bind(userId, amount, chargeId, now)
    .run();
  return res.meta.changes > 0;
}

/** Когда человек последний раз поддерживал проект, unix ms; null — не поддерживал */
export async function lastDonationAt(db: D1Database, userId: number): Promise<number | null> {
  const row = await db.prepare('SELECT MAX(created_at) AS at FROM donations WHERE user_id = ?').bind(userId).first<{ at: number | null }>();
  return row?.at ?? null;
}

/** Сколько звёзд человек отправил всего: 0 — ещё не поддерживал */
export async function donatedTotal(db: D1Database, userId: number): Promise<number> {
  const row = await db.prepare('SELECT COALESCE(SUM(amount), 0) AS total FROM donations WHERE user_id = ?').bind(userId).first<{ total: number }>();
  return row?.total ?? 0;
}

export async function saveShareImage(db: D1Database, id: string, data: Uint8Array, now: number, client: string | null = null): Promise<void> {
  await db.prepare('INSERT INTO share_images (id, data, created_at, client) VALUES (?, ?, ?, ?)').bind(id, data, now, client).run();
}

export async function getShareImage(db: D1Database, id: string): Promise<Uint8Array | null> {
  const row = await db.prepare('SELECT data FROM share_images WHERE id = ?').bind(id).first<{ data: ArrayBuffer | number[] }>();
  // D1 отдаёт BLOB массивом чисел или ArrayBuffer — Uint8Array понимает оба
  return row ? new Uint8Array(row.data) : null;
}

export async function deleteShareImagesBefore(db: D1Database, before: number): Promise<void> {
  await db.prepare('DELETE FROM share_images WHERE created_at < ?').bind(before).run();
}

export async function getConfig(db: D1Database, key: string): Promise<string | null> {
  const row = await db.prepare('SELECT value FROM config WHERE key = ?').bind(key).first<{ value: string }>();
  return row?.value ?? null;
}

export async function setConfig(db: D1Database, key: string, value: string | null): Promise<void> {
  if (value === null) await db.prepare('DELETE FROM config WHERE key = ?').bind(key).run();
  else await db.prepare('INSERT INTO config (key, value) VALUES (?1, ?2) ON CONFLICT(key) DO UPDATE SET value = ?2').bind(key, value).run();
}

export async function addReport(
  db: D1Database,
  userId: number,
  r: { questionId: string; reason: string; comment: string | null; answer: object | null; context: object | null },
  now: number,
): Promise<ReportRow> {
  const row = await db
    .prepare('INSERT INTO reports (user_id, question_id, reason, comment, answer, context, created_at) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *')
    .bind(userId, r.questionId, r.reason, r.comment, r.answer && JSON.stringify(r.answer), r.context && JSON.stringify(r.context), now)
    .first<ReportRow>();
  return row!;
}

/** Как на вопрос отвечают все по журналу ответов: для сообщения автору о проблеме с вопросом */
export async function questionStats(db: D1Database, questionId: string): Promise<QuestionStats> {
  const { results } = await db
    .prepare('SELECT option, correct, COUNT(*) AS n FROM answer_log WHERE question_id = ? GROUP BY option, correct')
    .bind(questionId)
    .all<{ option: number; correct: number; n: number }>();
  const wrong = results.filter((r) => !r.correct).sort((a, b) => b.n - a.n)[0];
  return {
    answers: results.reduce((n, r) => n + r.n, 0),
    correct: results.filter((r) => r.correct).reduce((n, r) => n + r.n, 0),
    topWrong: wrong ? { option: wrong.option, n: wrong.n } : null,
  };
}

/** Вопросы с самой низкой точностью и числом открытых жалоб: для команды автора /hardest */
export async function hardestQuestions(db: D1Database, minAttempts: number, limit: number): Promise<HardestRow[]> {
  const { results } = await db
    .prepare(
      `SELECT a.question_id,
              SUM(a.attempts) AS attempts,
              SUM(a.correct_total) AS correct,
              COALESCE(r.open_reports, 0) AS reports
       FROM answers a
       LEFT JOIN (
         SELECT question_id, COUNT(*) AS open_reports
         FROM reports
         WHERE status = 'new'
         GROUP BY question_id
       ) r ON r.question_id = a.question_id
       GROUP BY a.question_id
       HAVING SUM(a.attempts) >= ?
       ORDER BY (1.0 * SUM(a.correct_total) / SUM(a.attempts)) ASC, SUM(a.attempts) DESC
       LIMIT ?`,
    )
    .bind(minAttempts, limit)
    .all<HardestRow>();
  return results;
}

export async function getReport(db: D1Database, id: number): Promise<ReportRow | null> {
  return db.prepare('SELECT * FROM reports WHERE id = ?').bind(id).first<ReportRow>();
}

export async function reportsSince(db: D1Database, userId: number, since: number): Promise<number> {
  const row = await db.prepare('SELECT COUNT(*) AS n FROM reports WHERE user_id = ? AND created_at >= ?').bind(userId, since).first<{ n: number }>();
  return row?.n ?? 0;
}

export async function reportsForQuestion(db: D1Database, questionId: string): Promise<number> {
  const row = await db.prepare('SELECT COUNT(*) AS n FROM reports WHERE question_id = ?').bind(questionId).first<{ n: number }>();
  return row?.n ?? 0;
}

/** Меняет статус, только пока сообщение новое: повторное нажатие кнопки ничего не делает. false — уже разобрано. */
export async function resolveReport(db: D1Database, id: number, status: 'fixed' | 'rejected', now: number): Promise<boolean> {
  const res = await db.prepare("UPDATE reports SET status = ?, resolved_at = ? WHERE id = ? AND status = 'new'").bind(status, now, id).run();
  return res.meta.changes > 0;
}

/** Автор бота по нику: ему уходят сообщения о проблемах в вопросах. null — автор ещё не писал боту или заблокировал его. */
export async function findMessageableUser(db: D1Database, username: string): Promise<UserRow | null> {
  return db.prepare('SELECT * FROM users WHERE lower(username) = ? AND can_message = 1').bind(username.toLowerCase()).first<UserRow>();
}

export async function addSuggestion(
  db: D1Database,
  userId: number,
  s: { track: string; text: string; correct: string; wrong: string[]; explanation: string; source: string | null; screen: string | null },
  now: number,
): Promise<SuggestionRow> {
  const row = await db
    .prepare(
      `INSERT INTO suggestions (user_id, track, text, correct, wrong, explanation, source, screen, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`,
    )
    .bind(userId, s.track, s.text, s.correct, JSON.stringify(s.wrong), s.explanation, s.source, s.screen, now)
    .first<SuggestionRow>();
  return row!;
}

export async function getSuggestion(db: D1Database, id: number): Promise<SuggestionRow | null> {
  return db.prepare('SELECT * FROM suggestions WHERE id = ?').bind(id).first<SuggestionRow>();
}

export async function suggestionsSince(db: D1Database, userId: number, since: number): Promise<number> {
  const row = await db.prepare('SELECT COUNT(*) AS n FROM suggestions WHERE user_id = ? AND created_at >= ?').bind(userId, since).first<{ n: number }>();
  return row?.n ?? 0;
}

/** Сколько вопросов человек предложил и сколько из них принято или уже опубликовано */
export async function suggestionCounts(db: D1Database, userId: number): Promise<{ suggested: number; accepted: number }> {
  const row = await db
    .prepare("SELECT COUNT(*) AS suggested, COALESCE(SUM(status IN ('accepted', 'published')), 0) AS accepted FROM suggestions WHERE user_id = ?")
    .bind(userId)
    .first<{ suggested: number; accepted: number }>();
  return row ?? { suggested: 0, accepted: 0 };
}

/** Переводит предложение в новый статус, только если оно сейчас в from: повторное нажатие кнопки ничего не делает */
export async function moveSuggestion(db: D1Database, id: number, from: SuggestionStatus, to: SuggestionStatus, now: number): Promise<boolean> {
  const res = await db.prepare('UPDATE suggestions SET status = ?, resolved_at = ? WHERE id = ? AND status = ?').bind(to, now, id, from).run();
  return res.meta.changes > 0;
}

// MARK: - iOS Client Sync

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function randomHex(bytes: number): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return [...buf].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Создаёт одноразовый 6-значный код для привязки iOS-клиента (действует 10 минут). */
export async function createIosLinkCode(db: D1Database, userId: number, now: number): Promise<string> {
  await db.prepare('DELETE FROM ios_link_codes WHERE expires_at <= ? OR user_id = ?').bind(now, userId).run();
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const code = String(100_000 + (buf[0] % 900_000));
  const expiresAt = now + 10 * 60_000;
  await db.prepare('INSERT OR REPLACE INTO ios_link_codes (code, user_id, expires_at) VALUES (?, ?, ?)').bind(code, userId, expiresAt).run();
  return code;
}

/** Обменивает 6-значный код на долгоживущий Bearer-токен для iOS. Код удаляется сразу после использования. */
export async function consumeIosLinkCode(
  db: D1Database,
  code: string,
  now: number,
): Promise<{ token: string; user: UserRow } | null> {
  const clean = code.replace(/\D/g, '');
  if (clean.length !== 6) return null;
  const row = await db
    .prepare('SELECT user_id, expires_at FROM ios_link_codes WHERE code = ?')
    .bind(clean)
    .first<{ user_id: number; expires_at: number }>();
  if (!row || row.expires_at <= now) return null;

  await db.prepare('DELETE FROM ios_link_codes WHERE code = ?').bind(clean).run();
  const user = await db.prepare('SELECT * FROM users WHERE id = ?').bind(row.user_id).first<UserRow>();
  if (!user) return null;

  const token = randomHex(32);
  const tokenHash = await sha256Hex(token);
  await db
    .prepare('INSERT INTO ios_tokens (token_hash, user_id, created_at, last_used_at) VALUES (?, ?, ?, ?)')
    .bind(tokenHash, user.id, now, now)
    .run();

  return { token, user };
}

/** Находит пользователя по Bearer-токену iOS-клиента. */
export async function findUserByIosToken(db: D1Database, token: string, now: number): Promise<UserRow | null> {
  if (!token || token.length < 32) return null;
  const tokenHash = await sha256Hex(token);
  const row = await db
    .prepare('SELECT user_id FROM ios_tokens WHERE token_hash = ?')
    .bind(tokenHash)
    .first<{ user_id: number }>();
  if (!row) return null;
  await db.prepare('UPDATE ios_tokens SET last_used_at = ? WHERE token_hash = ?').bind(now, tokenHash).run();
  return db.prepare('SELECT * FROM users WHERE id = ?').bind(row.user_id).first<UserRow>();
}

export async function revokeIosToken(db: D1Database, token: string): Promise<void> {
  if (!token) return;
  const tokenHash = await sha256Hex(token);
  await db.prepare('DELETE FROM ios_tokens WHERE token_hash = ?').bind(tokenHash).run();
}

export interface IosSyncAnswerPayload {
  attempts: number;
  correctTotal: number;
  lastCorrect: boolean;
  box: number;
  dueDate: string | null;
}

export interface IosSyncDayPayload {
  date: string;
  answers: number;
  correct: number;
  active: boolean;
  frozen: boolean;
}

/** Мержит локальный прогресс iOS-клиента в D1 без потери данных мини-аппа. */
export async function mergeIosProgress(
  db: D1Database,
  user: UserRow,
  payload: {
    answers: Record<string, IosSyncAnswerPayload>;
    readLessons: string[];
    dailyHistory: Record<string, IosSyncDayPayload>;
    streakCurrent?: number;
    streakBest?: number;
    lastActiveDate?: string | null;
    profession?: 'ux' | 'qa' | 'pm' | 'analytics';
    stamps?: Record<string, StampRecord>;
  },
  now: number,
): Promise<UserRow> {
  const existingAnswers = await getAnswers(db, user.id);
  const stmts: D1PreparedStatement[] = [];

  for (const [qid, incoming] of Object.entries(payload.answers ?? {})) {
    const prev = existingAnswers.get(qid);
    const incomingAttempts = incoming.attempts ?? 0;
    const attempts = Math.max(prev?.attempts ?? 0, incomingAttempts);
    const correctTotal = Math.max(prev?.correctTotal ?? 0, incoming.correctTotal ?? 0);
    const useIncoming = !prev || incomingAttempts > prev.attempts;
    const lastCorrect = (useIncoming ? incoming.lastCorrect : prev.lastCorrect) ? 1 : 0;
    const box = (useIncoming ? incoming.box : prev.box) ?? 0;
    const dueDate = (useIncoming ? incoming.dueDate : prev.dueDate) ?? null;

    stmts.push(
      db
        .prepare(
          `INSERT INTO answers (user_id, question_id, attempts, correct_total, last_correct, box, due_date, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(user_id, question_id) DO UPDATE SET
             attempts = excluded.attempts,
             correct_total = excluded.correct_total,
             last_correct = excluded.last_correct,
             box = excluded.box,
             due_date = excluded.due_date,
             updated_at = excluded.updated_at`,
        )
        .bind(user.id, qid, attempts, correctTotal, lastCorrect, box, dueDate, now),
    );
  }

  for (const lessonId of payload.readLessons ?? []) {
    if (!lessonId) continue;
    stmts.push(
      db
        .prepare('INSERT OR IGNORE INTO lesson_reads (user_id, lesson_id, read_at) VALUES (?, ?, ?)')
        .bind(user.id, lessonId, now),
    );
  }

  for (const [stampId, stamp] of Object.entries(payload.stamps ?? {})) {
    if (!stampId || !/^[a-z0-9:_-]{1,64}$/i.test(stampId)) continue;
    const stampedAt = Number.isFinite(stamp?.stampedAt) ? stamp.stampedAt : now;
    const safeTilt = Math.max(-4, Math.min(4, Number.isFinite(stamp?.tilt) ? stamp.tilt : 0));
    stmts.push(
      db
        .prepare('INSERT OR IGNORE INTO user_stamps (user_id, stamp_id, stamped_at, tilt) VALUES (?, ?, ?, ?)')
        .bind(user.id, stampId, stampedAt, safeTilt),
    );
  }

  for (const day of Object.values(payload.dailyHistory ?? {})) {
    if (!day?.date || !/^\d{4}-\d{2}-\d{2}$/.test(day.date)) continue;
    if (day.active) {
      stmts.push(db.prepare('INSERT OR IGNORE INTO activity (user_id, date) VALUES (?, ?)').bind(user.id, day.date));
    }
    const dayAnswers = day.answers ?? 0;
    const dayCorrect = day.correct ?? 0;
    if (dayAnswers > 0) {
      stmts.push(
        db
          .prepare(
            `INSERT INTO daily_stats (user_id, date, answers, correct) VALUES (?, ?, ?, ?)
             ON CONFLICT(user_id, date) DO UPDATE SET
               answers = MAX(answers, excluded.answers),
               correct = MAX(correct, excluded.correct)`,
          )
          .bind(user.id, day.date, dayAnswers, dayCorrect),
      );
    }
  }

  // Merge streak optimistically (keep highest active streak & most recent date)
  const mergedBest = Math.max(user.streak_best ?? 0, payload.streakBest ?? 0, payload.streakCurrent ?? 0);
  const incomingDate = payload.lastActiveDate ?? null;
  const useIncomingStreak =
    incomingDate && (!user.last_active_date || incomingDate > user.last_active_date);
  const mergedCurrent = useIncomingStreak
    ? Math.max(user.streak_current ?? 0, payload.streakCurrent ?? 0)
    : user.last_active_date === incomingDate
      ? Math.max(user.streak_current ?? 0, payload.streakCurrent ?? 0)
      : (user.streak_current ?? 0);
  const mergedLastDate = (useIncomingStreak ? incomingDate : user.last_active_date) ?? null;

  if (!user.onboarding_done && (payload.profession === 'ux' || payload.profession === 'qa' || payload.profession === 'pm' || payload.profession === 'analytics')) {
    stmts.push(
      db
        .prepare('UPDATE users SET streak_current = ?, streak_best = ?, last_active_date = ?, profession = ?, onboarding_done = 1 WHERE id = ?')
        .bind(mergedCurrent, mergedBest, mergedLastDate, payload.profession, user.id),
    );
  } else {
    stmts.push(
      db
        .prepare('UPDATE users SET streak_current = ?, streak_best = ?, last_active_date = ? WHERE id = ?')
        .bind(mergedCurrent, mergedBest, mergedLastDate, user.id),
    );
  }

  // Execute in chunks of 50 statements for D1 batch limits
  for (let i = 0; i < stmts.length; i += 50) {
    await db.batch(stmts.slice(i, i + 50));
  }

  const refreshed = await db.prepare('SELECT * FROM users WHERE id = ?').bind(user.id).first<UserRow>();
  return refreshed ?? user;
}

/**
 * Находит или создаёт аккаунт для внешнего входа (Google / Apple).
 * Пользователям без Telegram выделяется отрицательный users.id, чтобы не пересекаться с Telegram ID.
 */
export async function findOrCreateOAuthUser(
  db: D1Database,
  identity: { provider: 'google' | 'apple'; sub: string; firstName: string | null; email: string | null },
  now: number,
): Promise<{ user: UserRow; token: string; isNew: boolean }> {
  const existing = await db
    .prepare('SELECT user_id FROM auth_identities WHERE provider = ? AND provider_sub = ?')
    .bind(identity.provider, identity.sub)
    .first<{ user_id: number }>();

  let user: UserRow | null = null;
  let isNew = false;

  if (existing) {
    user = await db.prepare('SELECT * FROM users WHERE id = ?').bind(existing.user_id).first<UserRow>();
  }

  if (!user) {
    const minRow = await db.prepare('SELECT MIN(id) AS min_id FROM users').first<{ min_id: number | null }>();
    const newId = Math.min(-1, (minRow?.min_id ?? 0) - 1);
    const displayName = identity.firstName?.trim() || 'Гость';
    user = await db
      .prepare('INSERT INTO users (id, first_name, username, created_at, source) VALUES (?, ?, NULL, ?, ?) RETURNING *')
      .bind(newId, displayName, now, identity.provider)
      .first<UserRow>();
    await db
      .prepare(
        'INSERT OR REPLACE INTO auth_identities (provider, provider_sub, user_id, email, created_at) VALUES (?, ?, ?, ?, ?)',
      )
      .bind(identity.provider, identity.sub, newId, identity.email, now)
      .run();
    isNew = true;
  }

  const token = randomHex(32);
  const tokenHash = await sha256Hex(token);
  await db
    .prepare('INSERT INTO ios_tokens (token_hash, user_id, created_at, last_used_at) VALUES (?, ?, ?, ?)')
    .bind(tokenHash, user!.id, now, now)
    .run();

  return { user: user!, token, isNew };
}

/** Полное удаление аккаунта и пользовательских данных (требование App Store Guideline 5.1.1(v)). */
export async function deleteUserAccount(db: D1Database, userId: number): Promise<void> {
  await db.batch([
    db.prepare('DELETE FROM ios_link_codes WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM ios_tokens WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM auth_identities WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM answers WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM answer_log WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM activity WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM daily_stats WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM lesson_reads WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM streak_freezes WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM reports WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM suggestions WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM donations WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM promo_redemptions WHERE user_id = ?').bind(userId),
    db.prepare('DELETE FROM users WHERE id = ?').bind(userId),
  ]);
}

export interface PromoCodeRow {
  code: string;
  duration_days: number | null;
  max_uses: number;
  uses_count: number;
  expires_at: number | null;
  note: string | null;
  created_at: number;
}

export async function createPromoCode(
  db: D1Database,
  input: { code: string; durationDays: number | null; maxUses: number; expiresAt?: number | null; note?: string | null },
  now: number,
): Promise<PromoCodeRow> {
  const code = normalizePromoCode(input.code);
  if (!code) throw new Error('invalid_code');
  const row = await db
    .prepare(
      `INSERT INTO promo_codes (code, duration_days, max_uses, uses_count, expires_at, note, created_at)
       VALUES (?1, ?2, ?3, 0, ?4, ?5, ?6)
       RETURNING *`,
    )
    .bind(code, input.durationDays, input.maxUses, input.expiresAt ?? null, input.note ?? null, now)
    .first<PromoCodeRow>();
  return row!;
}

export async function listPromoCodes(db: D1Database, limit = 20): Promise<PromoCodeRow[]> {
  const { results } = await db
    .prepare('SELECT * FROM promo_codes ORDER BY created_at DESC LIMIT ?')
    .bind(limit)
    .all<PromoCodeRow>();
  return results;
}

export type RedeemPromoResult =
  | { ok: true; code: string; durationDays: number | null; premium: PremiumInfo; energy: EnergyInfo }
  | { ok: false; error: PromoRedeemError };

export async function redeemPromoCode(
  db: D1Database,
  user: UserRow,
  rawCode: string,
  now: number,
): Promise<RedeemPromoResult> {
  const code = normalizePromoCode(rawCode);
  if (!code) return { ok: false, error: 'invalid_code' };

  const promo = await db.prepare('SELECT * FROM promo_codes WHERE code = ?').bind(code).first<PromoCodeRow>();
  if (!promo) return { ok: false, error: 'not_found' };
  if (promo.expires_at !== null && promo.expires_at <= now) return { ok: false, error: 'expired' };
  if (promo.uses_count >= promo.max_uses) return { ok: false, error: 'exhausted' };

  const already = await db
    .prepare('SELECT code FROM promo_redemptions WHERE code = ? AND user_id = ?')
    .bind(code, user.id)
    .first<{ code: string }>();
  if (already) return { ok: false, error: 'already_used' };

  const nextUntil = computeExtendedPremiumUntil(user.premium_tier, user.premium_until, promo.duration_days, now);
  if (nextUntil === 'already_lifetime') return { ok: false, error: 'already_lifetime' };

  const claim = await db
    .prepare('UPDATE promo_codes SET uses_count = uses_count + 1 WHERE code = ? AND uses_count < max_uses')
    .bind(code)
    .run();
  if (!claim.meta.changes) return { ok: false, error: 'exhausted' };

  try {
    await db
      .prepare('INSERT INTO promo_redemptions (code, user_id, redeemed_at) VALUES (?, ?, ?)')
      .bind(code, user.id, now)
      .run();
  } catch {
    await db.prepare('UPDATE promo_codes SET uses_count = MAX(0, uses_count - 1) WHERE code = ?').bind(code).run();
    return { ok: false, error: 'already_used' };
  }

  await db
    .prepare("UPDATE users SET premium_tier = 'promo', premium_until = ? WHERE id = ?")
    .bind(nextUntil, user.id)
    .run();

  const updated: UserRow = {
    ...user,
    premium_tier: 'promo',
    premium_until: nextUntil,
  };
  return {
    ok: true,
    code,
    durationDays: promo.duration_days,
    premium: isPremiumActive(updated, now),
    energy: computeEnergy(updated, now).state,
  };
}

export async function findUserByUsername(db: D1Database, rawUsername: string): Promise<UserRow | null> {
  const clean = rawUsername.trim().replace(/^@+/, '').toLowerCase();
  if (!/^[a-z0-9_]{3,32}$/.test(clean)) return null;
  return db.prepare('SELECT * FROM users WHERE LOWER(username) = ? LIMIT 1').bind(clean).first<UserRow>();
}

export interface GrantProPlanInput {
  userId: number;
  planId: 'month' | 'halfyear';
  days: number;
  paymentId: string;
  provider: 'stars' | 'yookassa';
  amount: number;
  currency: 'XTR' | 'RUB';
}

export interface GrantProPlanResult {
  premium: PremiumInfo;
  energy: EnergyInfo;
  until: number | null;
}

/** Идемпотентно записывает платёж и продлевает Molti Pro (не понижая статус Первопроходца). */
export async function grantProPlan(
  db: D1Database,
  input: GrantProPlanInput,
  now: number,
): Promise<GrantProPlanResult | null> {
  const ins = await db
    .prepare(
      `INSERT OR IGNORE INTO pro_payments (id, user_id, provider, plan_id, amount, currency, status, created_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, 'paid', ?7)`,
    )
    .bind(input.paymentId, input.userId, input.provider, input.planId, input.amount, input.currency, now)
    .run();
  if (!ins.meta.changes) return null;

  const user = await getUser(db, input.userId);
  if (!user) return null;

  if (user.premium_tier === 'founder') {
    return {
      premium: isPremiumActive(user, now),
      energy: computeEnergy(user, now).state,
      until: null,
    };
  }

  const nextUntil = computeExtendedPremiumUntil(user.premium_tier, user.premium_until, input.days, now);
  if (nextUntil === 'already_lifetime') {
    return {
      premium: isPremiumActive(user, now),
      energy: computeEnergy(user, now).state,
      until: null,
    };
  }

  await db
    .prepare("UPDATE users SET premium_tier = 'pro', premium_until = ? WHERE id = ?")
    .bind(nextUntil, input.userId)
    .run();

  const updated: UserRow = { ...user, premium_tier: 'pro', premium_until: nextUntil };
  return {
    premium: isPremiumActive(updated, now),
    energy: computeEnergy(updated, now).state,
    until: nextUntil,
  };
}
