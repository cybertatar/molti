import { describe, expect, it } from 'vitest';
import {
  computeEnergy,
  computeExtendedPremiumUntil,
  consumeEnergy,
  ENERGY_MAX,
  ENERGY_REGEN_MS,
  isPremiumActive,
  normalizePromoCode,
  parsePromoCommandArgs,
  sessionCostsEnergy,
} from '../src/energy';

describe('energy and Molti Pro', () => {
  const T0 = 1_700_000_000_000;

  it('recognizes founder and active/expired promo tiers', () => {
    expect(isPremiumActive({ premium_tier: 'none' }, T0)).toEqual({
      active: false,
      tier: 'none',
      until: null,
      lifetime: false,
    });
    expect(isPremiumActive({ premium_tier: 'founder', premium_until: null }, T0)).toEqual({
      active: true,
      tier: 'founder',
      until: null,
      lifetime: true,
    });
    expect(isPremiumActive({ premium_tier: 'promo', premium_until: null }, T0)).toEqual({
      active: true,
      tier: 'promo',
      until: null,
      lifetime: true,
    });
    expect(isPremiumActive({ premium_tier: 'promo', premium_until: T0 + 10_000 }, T0).active).toBe(true);
    expect(isPremiumActive({ premium_tier: 'promo', premium_until: T0 - 1 }, T0)).toEqual({
      active: false,
      tier: 'none',
      until: null,
      lifetime: false,
    });
    expect(isPremiumActive({ premium_tier: 'pro', premium_until: T0 + 10_000 }, T0)).toEqual({
      active: true,
      tier: 'pro',
      until: T0 + 10_000,
      lifetime: false,
    });
    expect(isPremiumActive({ premium_tier: 'pro', premium_until: T0 - 1 }, T0).active).toBe(false);
  });

  it('lazily regenerates 1 charge per hour up to ENERGY_MAX while preserving remainder', () => {
    const user = { energy: 2, energy_updated_at: T0, premium_tier: 'none' };
    // +90 min => +1 charge, 30 min remaining until next charge
    const after90m = computeEnergy(user, T0 + ENERGY_REGEN_MS * 1.5);
    expect(after90m.state.current).toBe(3);
    expect(after90m.persistedEnergy).toBe(3);
    expect(after90m.persistedUpdatedAt).toBe(T0 + ENERGY_REGEN_MS);
    expect(after90m.state.nextAt).toBe(T0 + ENERGY_REGEN_MS * 2);
    expect(after90m.state.fullAt).toBe(T0 + ENERGY_REGEN_MS * 3);

    // +10 hours => capped at ENERGY_MAX
    const full = computeEnergy(user, T0 + ENERGY_REGEN_MS * 10);
    expect(full.state.current).toBe(ENERGY_MAX);
    expect(full.state.nextAt).toBeNull();
    expect(full.persistedUpdatedAt).toBeNull();
  });

  it('consumes 1 charge for free users and blocks at 0, unlimited for Molti Pro', () => {
    const full = consumeEnergy({ energy: ENERGY_MAX, energy_updated_at: null, premium_tier: 'none' }, T0);
    expect(full.ok).toBe(true);
    if (full.ok) {
      expect(full.changed).toBe(true);
      expect(full.nextEnergy).toBe(ENERGY_MAX - 1);
      expect(full.nextUpdatedAt).toBe(T0);
      expect(full.state.nextAt).toBe(T0 + ENERGY_REGEN_MS);
    }

    const empty = consumeEnergy({ energy: 0, energy_updated_at: T0, premium_tier: 'none' }, T0 + 10_000);
    expect(empty.ok).toBe(false);
    expect(empty.state.current).toBe(0);

    const pro = consumeEnergy({ energy: 0, energy_updated_at: T0, premium_tier: 'founder' }, T0);
    expect(pro.ok).toBe(true);
    if (pro.ok) {
      expect(pro.changed).toBe(false);
      expect(pro.state.unlimited).toBe(true);
    }
  });

  it('only charges energy for track, warmup, and lesson sessions', () => {
    expect(sessionCostsEnergy('track')).toBe(true);
    expect(sessionCostsEnergy('warmup')).toBe(true);
    expect(sessionCostsEnergy('lesson')).toBe(true);
    expect(sessionCostsEnergy('review')).toBe(false);
    expect(sessionCostsEnergy('diagnostic')).toBe(false);
  });

  it('normalizes promo codes and extends active promo durations', () => {
    expect(normalizePromoCode(' molti2026 ')).toBe('MOLTI2026');
    expect(normalizePromoCode('ab')).toBeNull();
    expect(normalizePromoCode('BAD CODE!')).toBeNull();

    const day = 86_400_000;
    expect(computeExtendedPremiumUntil('founder', null, 30, T0)).toBe('already_lifetime');
    expect(computeExtendedPremiumUntil('promo', null, 30, T0)).toBe('already_lifetime');
    expect(computeExtendedPremiumUntil('none', null, 30, T0)).toBe(T0 + 30 * day);
    expect(computeExtendedPremiumUntil('promo', T0 + 10 * day, 14, T0)).toBe(T0 + 24 * day);
    expect(computeExtendedPremiumUntil('promo', T0 + 10 * day, null, T0)).toBeNull();
  });

  it('parses /promo command arguments', () => {
    const a = parsePromoCommandArgs('30');
    expect(a?.durationDays).toBe(30);
    expect(a?.maxUses).toBe(1);
    expect(a?.code).toMatch(/^PRO-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

    const b = parsePromoCommandArgs('14 50');
    expect(b?.durationDays).toBe(14);
    expect(b?.maxUses).toBe(50);

    const c = parsePromoCommandArgs('MOLTI2026 lifetime 10');
    expect(c).toEqual({ code: 'MOLTI2026', durationDays: null, maxUses: 10 });

    expect(parsePromoCommandArgs('')).toBeNull();
    expect(parsePromoCommandArgs('BADCODE invalid')).toBeNull();
  });
});
