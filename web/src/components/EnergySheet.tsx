import { useEffect, useState, type FormEvent } from 'react';
import type { Profile, PromoRedeemError } from '../../../src/api-types';
import { api, ApiError } from '../api';
import { useLanguage } from '../i18n';
import { Molti } from '../molti';
import { haptic } from '../tg';

interface Props {
  profile: Profile;
  mode: 'info' | 'empty';
  initialMessage?: string | null;
  onProfileUpdate: (p: Profile) => void;
  onOpenLearn: () => void;
  onOpenPro: () => void;
  onClose: () => void;
}

export function BoltIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.5 2.2a.8.8 0 0 0-1.4-.5L4.8 12.1a.8.8 0 0 0 .65 1.25h4.8l-1.35 8.45a.8.8 0 0 0 1.4.65l8.9-10.7a.8.8 0 0 0-.6-1.3h-5.1V2.2Z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function formatCountdown(targetMs: number, nowMs: number, tr: (ru: string, en: string) => string): string {
  const diffSec = Math.max(0, Math.ceil((targetMs - nowMs) / 1000));
  if (diffSec <= 0) return tr('меньше минуты', 'under a minute');
  const h = Math.floor(diffSec / 3600);
  const m = Math.floor((diffSec % 3600) / 60);
  const s = diffSec % 60;
  if (h > 0) return tr(`${h} ч ${m} мин`, `${h}h ${m}m`);
  if (m > 0) return tr(`${m} мин`, `${m}m`);
  return tr(`${s} сек`, `${s}s`);
}

function formatUntilDate(untilMs: number, lang: string): string {
  return new Date(untilMs).toLocaleDateString(lang === 'en' ? 'en-US' : 'ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function promoErrorMessage(code: string | undefined, tr: (ru: string, en: string) => string): string {
  const err = code as PromoRedeemError | undefined;
  switch (err) {
    case 'invalid_code':
      return tr('Проверь формат кода: от 3 до 32 латинских букв, цифр, «-» или «_».', 'Check the code format: 3 to 32 letters, digits, "-" or "_".');
    case 'not_found':
      return tr('Такой промокод не найден.', 'Promo code not found.');
    case 'expired':
      return tr('Срок действия этого промокода истёк.', 'This promo code has expired.');
    case 'exhausted':
      return tr('Лимит активаций этого промокода уже закончился.', 'This promo code has reached its usage limit.');
    case 'already_used':
      return tr('Ты уже активировал этот промокод.', 'You have already redeemed this promo code.');
    case 'already_lifetime':
      return tr('У тебя уже пожизненный Molti Pro.', 'You already have lifetime Molti Pro.');
    default:
      return tr('Не удалось активировать код. Попробуй ещё раз.', 'Could not redeem code. Please try again.');
  }
}

export function EnergySheet({ profile, mode: _mode, initialMessage, onProfileUpdate, onOpenLearn, onOpenPro, onClose }: Props) {
  const { lang, tr } = useLanguage();
  const [now, setNow] = useState(() => Date.now());
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(initialMessage ?? null);
  const [showPromo, setShowPromo] = useState(false);

  const { energy, premium } = profile;
  const isEmpty = !premium.active && energy.current <= 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (premium.active || energy.nextAt === null) return;
    const msLeft = energy.nextAt - Date.now();
    const interval = msLeft < 120_000 ? 1000 : 15_000;
    const id = window.setInterval(() => setNow(Date.now()), interval);
    return () => window.clearInterval(id);
  }, [premium.active, energy.nextAt, now]);

  const submitPromo = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed || submitting) return;
    setSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await api.redeemPromo(trimmed);
      haptic.success();
      onProfileUpdate({ ...profile, premium: res.premium, energy: res.energy });
      setCode('');
      setShowPromo(false);
      setSuccess(
        res.durationDays === null
          ? tr('Molti Pro активирован навсегда!', 'Molti Pro unlocked forever!')
          : tr(`Molti Pro активирован на ${res.durationDays} дн.`, `Molti Pro unlocked for ${res.durationDays} days.`),
      );
    } catch (err) {
      haptic.error();
      const apiErr = err instanceof ApiError ? err : null;
      const errCode = typeof apiErr?.data?.error === 'string' ? apiErr.data.error : undefined;
      setError(promoErrorMessage(errCode, tr));
    } finally {
      setSubmitting(false);
    }
  };

  const title = premium.active
    ? premium.tier === 'founder'
      ? tr('Первопроходец', 'Founder')
      : 'Molti Pro'
    : isEmpty
      ? tr('Заряды закончились', 'Out of charges')
      : energy.current >= energy.max
        ? tr(`${energy.max} из ${energy.max} зарядов`, `${energy.max} of ${energy.max} charges`)
        : tr(`Энергия · ${energy.current} из ${energy.max}`, `Energy · ${energy.current} of ${energy.max}`);

  const mood = premium.active ? (success ? 'celebrate' : 'happy') : isEmpty ? 'sleep' : 'idle';

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className="sheet energy-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="energy-sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="energy-sheet__grabber" aria-hidden />
        <button
          type="button"
          className="energy-sheet__close"
          onClick={onClose}
          aria-label={tr('Закрыть', 'Close')}
        >
          <CloseIcon />
        </button>

        <div className="energy-sheet__mascot">
          <Molti mood={mood} size={72} animated />
        </div>

        <h2 id="energy-sheet-title" className="energy-sheet__title">
          {title}
        </h2>

        {premium.active ? (
          <>
            <span className="energy-pro-pill">
              <BoltIcon size={13} />
              <span>Molti Pro</span>
            </span>
            <p className="hint energy-sheet__rules">
              {premium.lifetime
                ? premium.tier === 'founder'
                  ? tr(
                      'Безлимитные тренировки навсегда. Спасибо, что был с нами с первых версий UX-тренажёра.',
                      'Unlimited practice forever. Thank you for being here from the early versions of UX Trainer.',
                    )
                  : tr('Безлимитные тренировки навсегда.', 'Unlimited practice forever.')
                : premium.until
                  ? tr(
                      `Безлимитные тренировки активны до ${formatUntilDate(premium.until, lang)}.`,
                      `Unlimited practice is active until ${formatUntilDate(premium.until, lang)}.`,
                    )
                  : tr('Безлимитные тренировки активны.', 'Unlimited practice is active.')}
            </p>
          </>
        ) : (
          <>
            <div
              className="energy-meter"
              role="meter"
              aria-valuemin={0}
              aria-valuemax={energy.max}
              aria-valuenow={energy.current}
              aria-label={tr(`${energy.current} из ${energy.max} зарядов`, `${energy.current} of ${energy.max} charges`)}
            >
              {Array.from({ length: energy.max }, (_, i) => (
                <span key={i} className={`energy-meter__seg${i < energy.current ? ' is-filled' : ''}`} />
              ))}
            </div>

            {energy.nextAt !== null && (
              <p className="energy-sheet__timer">
                {tr(
                  `+1 заряд через ${formatCountdown(energy.nextAt, now, tr)}`,
                  `+1 charge in ${formatCountdown(energy.nextAt, now, tr)}`,
                )}
              </p>
            )}

            <p className="hint energy-sheet__rules">
              {tr(
                '1 тренировка = 1 заряд, +1 каждый час. Ошибки, учебник и разбор ошибок бесплатны.',
                '1 session = 1 charge, +1 every hour. Mistakes, handbook, and review are always free.',
              )}
            </p>
          </>
        )}

        {success && (
          <p className="energy-sheet__success" role="status">
            {success}
          </p>
        )}

        {!premium.lifetime && showPromo && (
          <form className="promo-form" onSubmit={submitPromo}>
            <div className="promo-form__row">
              <input
                type="text"
                className="promo-form__input"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.toUpperCase());
                  if (error) setError(null);
                }}
                placeholder={tr('Промокод', 'Promo code')}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={32}
                autoFocus
              />
              <button
                type="submit"
                className="button button--primary promo-form__btn"
                disabled={!code.trim() || submitting}
              >
                {submitting ? '…' : tr('Ок', 'Apply')}
              </button>
            </div>
            {error && (
              <p className="promo-form__error" role="alert">
                {error}
              </p>
            )}
          </form>
        )}

        <div className="energy-sheet__actions">
          {!premium.active ? (
            <button
              type="button"
              className="button button--primary energy-sheet__cta"
              onClick={() => {
                haptic.tap();
                onClose();
                onOpenPro();
              }}
            >
              <BoltIcon size={16} />
              <span>{isEmpty ? tr('Открыть Molti Pro', 'Open Molti Pro') : tr('Безлимит с Molti Pro', 'Unlimited with Molti Pro')}</span>
            </button>
          ) : (
            <button type="button" className="button button--primary energy-sheet__cta" onClick={onClose}>
              {tr('Готово', 'Done')}
            </button>
          )}

          {isEmpty && (
            <button
              type="button"
              className="energy-sheet__secondary"
              onClick={() => {
                onClose();
                onOpenLearn();
              }}
            >
              {tr('Почитать учебник пока ждёшь', 'Read Handbook while waiting')}
            </button>
          )}

          {!premium.lifetime && !showPromo && (
            <button
              type="button"
              className="energy-sheet__link"
              onClick={() => {
                haptic.tap();
                setShowPromo(true);
              }}
            >
              {premium.active ? tr('Продлить промокодом', 'Extend with promo code') : tr('Есть промокод?', 'Have a promo code?')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
