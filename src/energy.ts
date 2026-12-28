import type { EnergyInfo, PremiumInfo, PremiumTier, SessionRequest } from './api-types';

export const ENERGY_MAX = 5;
export const ENERGY_REGEN_MS = 3_600_000; // 1 заряд в час (полное восстановление за 5 часов)
const DAY_MS = 86_400_000;

export interface EnergyUserFields {
  energy?: number | null;
  energy_updated_at?: number | null;
  premium_tier?: string | null;
  premium_until?: number | null;
}

export function isPremiumActive(user: EnergyUserFields, now: number): PremiumInfo {
  const tier = user.premium_tier;
  if (tier === 'founder') {
    return { active: true, tier: 'founder', until: null, lifetime: true };
  }
  if (tier === 'pro' || tier === 'promo') {
    const until = user.premium_until ?? null;
    if (until === null || until > now) {
      return { active: true, tier, until, lifetime: until === null };
    }
  }
  return { active: false, tier: 'none', until: null, lifetime: false };
}

export interface ComputedEnergy {
  state: EnergyInfo;
  persistedEnergy: number;
  persistedUpdatedAt: number | null;
}

export function computeEnergy(user: EnergyUserFields, now: number): ComputedEnergy {
  const premium = isPremiumActive(user, now);
  if (premium.active) {
    return {
      state: {
        current: ENERGY_MAX,
        max: ENERGY_MAX,
        nextAt: null,
        fullAt: null,
        unlimited: true,
      },
      persistedEnergy: Math.max(0, Math.min(ENERGY_MAX, user.energy ?? ENERGY_MAX)),
      persistedUpdatedAt: user.energy_updated_at ?? null,
    };
  }

  let current = user.energy ?? ENERGY_MAX;
  if (!Number.isFinite(current)) current = ENERGY_MAX;
  current = Math.max(0, Math.min(ENERGY_MAX, Math.floor(current)));

  let updatedAt = user.energy_updated_at ?? null;
  if (current >= ENERGY_MAX) {
    return {
      state: { current: ENERGY_MAX, max: ENERGY_MAX, nextAt: null, fullAt: null, unlimited: false },
      persistedEnergy: ENERGY_MAX,
      persistedUpdatedAt: null,
    };
  }

  if (updatedAt === null || !Number.isFinite(updatedAt)) {
    updatedAt = now;
  }

  const elapsed = Math.max(0, now - updatedAt);
  const gained = Math.floor(elapsed / ENERGY_REGEN_MS);
  if (gained > 0) {
    current = Math.min(ENERGY_MAX, current + gained);
    updatedAt = current >= ENERGY_MAX ? null : updatedAt + gained * ENERGY_REGEN_MS;
  }

  if (current >= ENERGY_MAX || updatedAt === null) {
    return {
      state: { current: ENERGY_MAX, max: ENERGY_MAX, nextAt: null, fullAt: null, unlimited: false },
      persistedEnergy: ENERGY_MAX,
      persistedUpdatedAt: null,
    };
  }

  const missing = ENERGY_MAX - current;
  return {
    state: {
      current,
      max: ENERGY_MAX,
      nextAt: updatedAt + ENERGY_REGEN_MS,
      fullAt: updatedAt + missing * ENERGY_REGEN_MS,
      unlimited: false,
    },
    persistedEnergy: current,
    persistedUpdatedAt: updatedAt,
  };
}

export type ConsumeEnergyResult =
  | { ok: true; state: EnergyInfo; nextEnergy: number; nextUpdatedAt: number | null; changed: boolean }
  | { ok: false; state: EnergyInfo };

export function consumeEnergy(user: EnergyUserFields, now: number): ConsumeEnergyResult {
  const premium = isPremiumActive(user, now);
  if (premium.active) {
    return {
      ok: true,
      state: { current: ENERGY_MAX, max: ENERGY_MAX, nextAt: null, fullAt: null, unlimited: true },
      nextEnergy: Math.max(0, Math.min(ENERGY_MAX, user.energy ?? ENERGY_MAX)),
      nextUpdatedAt: user.energy_updated_at ?? null,
      changed: false,
    };
  }

  const before = computeEnergy(user, now);
  if (before.state.current <= 0) {
    return { ok: false, state: before.state };
  }

  const nextEnergy = before.state.current - 1;
  const nextUpdatedAt = before.state.current === ENERGY_MAX ? now : (before.persistedUpdatedAt ?? now);
  const after = computeEnergy({ energy: nextEnergy, energy_updated_at: nextUpdatedAt, premium_tier: 'none' }, now);

  return {
    ok: true,
    state: after.state,
    nextEnergy,
    nextUpdatedAt,
    changed: true,
  };
}

/** Какие режимы тренировок расходуют 1 заряд энергии. Разбор ошибок и диагностика всегда бесплатны. */
export function sessionCostsEnergy(mode: SessionRequest['mode']): boolean {
  return mode === 'track' || mode === 'warmup' || mode === 'lesson';
}

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function normalizePromoCode(raw: string): string | null {
  const s = raw.trim().toUpperCase();
  return /^[A-Z0-9_-]{3,32}$/.test(s) ? s : null;
}

export function generatePromoCode(prefix = 'PRO'): string {
  const pick = () => CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  const part = () => Array.from({ length: 4 }, pick).join('');
  return `${prefix.toUpperCase()}-${part()}-${part()}`;
}

export function computeExtendedPremiumUntil(
  currentTier: PremiumTier | string | null | undefined,
  currentUntil: number | null | undefined,
  durationDays: number | null,
  now: number,
): number | null | 'already_lifetime' {
  if (currentTier === 'founder') return 'already_lifetime';
  if ((currentTier === 'promo' || currentTier === 'pro') && currentUntil == null) return 'already_lifetime';
  if (durationDays === null) return null;
  const base = (currentTier === 'promo' || currentTier === 'pro') && currentUntil && currentUntil > now ? currentUntil : now;
  return base + durationDays * DAY_MS;
}

export interface ParsedPromoArgs {
  code: string;
  durationDays: number | null;
  maxUses: number;
}

function parseDurationToken(token: string): number | null | undefined {
  const low = token.toLowerCase();
  if (low === 'lifetime' || low === 'forever' || low === 'life' || low === 'навсегда') return null;
  if (/^\d+$/.test(low)) {
    const n = Number(low);
    if (n >= 1 && n <= 3650) return n;
  }
  return undefined;
}

/**
 * Разбор аргументов команды /promo для владельца бота:
 *   /promo 30
 *   /promo 14 50
 *   /promo lifetime
 *   /promo lifetime 10
 *   /promo MOLTI2026 30 50
 *   /promo VIP lifetime 5
 */
export function parsePromoCommandArgs(raw: string | undefined): ParsedPromoArgs | null {
  const tokens = (raw ?? '').trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return null;

  const firstDuration = parseDurationToken(tokens[0]);
  if (firstDuration !== undefined) {
    const maxUses = tokens[1] ? Number(tokens[1]) : 1;
    if (!Number.isInteger(maxUses) || maxUses < 1 || maxUses > 100_000) return null;
    return {
      code: generatePromoCode('PRO'),
      durationDays: firstDuration,
      maxUses,
    };
  }

  const code = normalizePromoCode(tokens[0]);
  if (!code || !tokens[1]) return null;
  const durationDays = parseDurationToken(tokens[1]);
  if (durationDays === undefined) return null;
  const maxUses = tokens[2] ? Number(tokens[2]) : 1;
  if (!Number.isInteger(maxUses) || maxUses < 1 || maxUses > 100_000) return null;
  return { code, durationDays, maxUses };
}
