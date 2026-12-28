import { useState, type FormEvent } from 'react';
import { PRO_PLANS, type ProPlanId, type Profile, type PromoRedeemError } from '../../../src/api-types';
import { api, ApiError } from '../api';
import { BackButton } from '../buttons';
import { BoltIcon } from '../components/EnergySheet';
import { useLanguage } from '../i18n';
import { Molti } from '../molti';
import { Confetti } from '../quiz/Confetti';
import { haptic, inTelegram, openLink, tg } from '../tg';

interface Props {
  profile: Profile;
  onBack: () => void;
  onProfileUpdate: (p: Profile) => void;
  onRefresh: () => void;
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 20.6 4.4 13a5.2 5.2 0 0 1 7.35-7.35L12 5.9l.25-.25A5.2 5.2 0 0 1 19.6 13L12 20.6Z" />
    </svg>
  );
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
      return tr('Проверь формат кода: от 3 до 32 латинских букв, цифр, «-» или «_».', 'Check code format: 3 to 32 letters, digits, "-" or "_".');
    case 'not_found':
      return tr('Такой промокод не найден.', 'Promo code not found.');
    case 'expired':
      return tr('Срок действия промокода истёк.', 'This promo code has expired.');
    case 'exhausted':
      return tr('Лимит активаций промокода закончился.', 'This promo code has reached its limit.');
    case 'already_used':
      return tr('Ты уже активировал этот промокод.', 'You have already redeemed this code.');
    case 'already_lifetime':
      return tr('У тебя уже пожизненный Molti Pro.', 'You already have lifetime Molti Pro.');
    default:
      return tr('Не удалось активировать код. Попробуй ещё раз.', 'Could not redeem code. Please try again.');
  }
}

export function Pro({ profile, onBack, onProfileUpdate, onRefresh }: Props) {
  const { lang, tr } = useLanguage();
  const [selectedId, setSelectedId] = useState<ProPlanId>('halfyear');
  const [busyMethod, setBusyMethod] = useState<'yookassa' | 'stars' | null>(null);
  const [paid, setPaid] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);

  const [showPromo, setShowPromo] = useState(false);
  const [code, setCode] = useState('');
  const [promoBusy, setPromoBusy] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  const selected = PRO_PLANS.find((p) => p.id === selectedId) ?? PRO_PLANS[0];
  const { premium } = profile;

  const payYookassa = async () => {
    if (busyMethod) return;
    setBusyMethod('yookassa');
    setPayError(null);
    try {
      const { confirmationUrl } = await api.proYookassa(selected.id);
      openLink(confirmationUrl);
    } catch (err) {
      haptic.error();
      const apiErr = err instanceof ApiError ? err : null;
      if (apiErr?.status === 503 && apiErr.data?.error === 'yookassa_not_configured') {
        setPayError(
          tr(
            'ЮKassa заработает после подключения ключей магазина. Сейчас доступны звёзды Telegram и промокоды.',
            'YooKassa will be available once store keys are configured. Telegram Stars and promo codes work right now.',
          ),
        );
      } else {
        setPayError(tr('Не получилось создать платёж. Попробуй ещё раз.', 'Could not create payment. Please try again.'));
      }
    } finally {
      setBusyMethod(null);
    }
  };

  const payStars = async () => {
    if (busyMethod) return;
    setBusyMethod('stars');
    setPayError(null);
    try {
      const { url } = await api.proInvoice(selected.id);
      if (!inTelegram || !tg?.isVersionAtLeast('6.1')) {
        openLink(url);
        setBusyMethod(null);
        return;
      }
      tg.openInvoice(url, (result) => {
        setBusyMethod(null);
        if (result === 'paid' || result === 'pending') {
          haptic.success();
          setPaid(true);
          onRefresh();
          window.scrollTo({ top: 0 });
        } else if (result === 'failed') {
          haptic.error();
          setPayError(tr('Оплата не прошла. Звёзды не списаны, можно попробовать ещё раз.', 'Payment failed. Stars were not charged, please try again.'));
        }
      });
    } catch {
      haptic.error();
      setPayError(tr('Не получилось открыть оплату. Проверь интернет и попробуй ещё раз.', 'Could not open payment. Check your connection and try again.'));
      setBusyMethod(null);
    }
  };

  const redeem = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed || promoBusy) return;
    setPromoBusy(true);
    setPromoError(null);
    setPromoSuccess(null);
    try {
      const res = await api.redeemPromo(trimmed);
      haptic.success();
      onProfileUpdate({ ...profile, premium: res.premium, energy: res.energy });
      setCode('');
      setShowPromo(false);
      setPromoSuccess(
        res.durationDays === null
          ? tr('Molti Pro активирован навсегда!', 'Molti Pro unlocked forever!')
          : tr(`Molti Pro активирован на ${res.durationDays} дн.`, `Molti Pro unlocked for ${res.durationDays} days.`),
      );
    } catch (err) {
      haptic.error();
      const apiErr = err instanceof ApiError ? err : null;
      const errCode = typeof apiErr?.data?.error === 'string' ? apiErr.data.error : undefined;
      setPromoError(promoErrorMessage(errCode, tr));
    } finally {
      setPromoBusy(false);
    }
  };

  if (paid) {
    return (
      <main className="screen screen--center support-done">
        <BackButton onClick={onBack} />
        <div className="support-done__cat">
          <Molti mood="celebrate" size={96} interactive />
          <Confetti count={26} />
        </div>
        <h1 className="support-done__title">{tr('Molti Pro подключён!', 'Molti Pro is active!')}</h1>
        <p className="hint support-done__text">
          {tr(
            'Безлимитная энергия уже работает. Спасибо за поддержку проекта!',
            'Unlimited energy is active now. Thank you for supporting the project!',
          )}
        </p>
        <button type="button" className="button button--primary pro-cta" onClick={onBack}>
          {tr('Готово', 'Done')}
        </button>
      </main>
    );
  }

  return (
    <main className="screen pro-screen">
      <BackButton onClick={onBack} />

      <section className="pro-hero">
        <div className="pro-hero__glow">
          <img
            className="pro-hero__mascot"
            src="/molti/celebrate.png"
            width={88}
            height={88}
            alt={tr('Мольти Pro', 'Molti Pro')}
            draggable={false}
          />
        </div>
        <span className="pro-hero__eyebrow">
          {premium.tier === 'founder' ? tr('ПЕРВОПРОХОДЕЦ', 'FOUNDER') : 'MOLTI PRO'}
        </span>
        <h1 className="pro-hero__title">
          {premium.active
            ? premium.tier === 'founder'
              ? tr('Безлимит навсегда', 'Unlimited forever')
              : tr('Подписка активна', 'Subscription active')
            : tr('Учись без пауз', 'Learn without pauses')}
        </h1>
        {premium.active && (
          <p className="pro-hero__sub">
            {premium.lifetime
              ? tr('Спасибо, что ты с нами с первых версий UX-тренажёра.', 'Thank you for being with us from the early versions.')
              : premium.until
                ? tr(`Действует до ${formatUntilDate(premium.until, lang)}.`, `Active until ${formatUntilDate(premium.until, lang)}.`)
                : tr('Безлимитная энергия уже работает.', 'Unlimited energy is active.')}
          </p>
        )}
      </section>

      <div className="pro-perks">
        <div className="pro-perk">
          <span className="pro-perk__icon" aria-hidden>
            <BoltIcon size={14} />
          </span>
          <div className="pro-perk__body">
            <div className="pro-perk__title">{tr('Бесконечная энергия', 'Unlimited energy')}</div>
            <div className="hint pro-perk__text">
              {tr('Сколько угодно тренировок подряд без пауз', 'As many sessions in a row as you want')}
            </div>
          </div>
        </div>

        <div className="pro-perk">
          <span className="pro-perk__icon" aria-hidden>
            <HeartIcon />
          </span>
          <div className="pro-perk__body">
            <div className="pro-perk__title">{tr('Поддержка проекта', 'Support the project')}</div>
            <div className="hint pro-perk__text">
              {tr('Без рекламы, все профессии остаются бесплатными', 'Ad-free, all professions stay free')}
            </div>
          </div>
        </div>
      </div>

      {promoSuccess && (
        <p className="energy-sheet__success" style={{ textAlign: 'center' }} role="status">
          {promoSuccess}
        </p>
      )}

      {!premium.lifetime && (
        <>
          <div className="pro-radio-list" role="radiogroup" aria-label={tr('Срок подписки', 'Subscription term')}>
            {PRO_PLANS.map((plan) => {
              const active = plan.id === selectedId;
              const isHalf = plan.id === 'halfyear';
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`pro-radio${active ? ' is-active' : ''}`}
                  onClick={() => {
                    haptic.tap();
                    setSelectedId(plan.id);
                    setPayError(null);
                  }}
                >
                  <span className={`pro-radio__dot${active ? ' is-active' : ''}`} aria-hidden>
                    {active && <CheckIcon />}
                  </span>
                  <span className="pro-radio__info">
                    <span className="pro-radio__title">
                      {isHalf ? tr('6 месяцев', '6 months') : tr('1 месяц', '1 month')}
                      {plan.discountPct && <span className="pro-radio__badge">-{plan.discountPct}%</span>}
                    </span>
                    <span className="hint pro-radio__sub">
                      {isHalf
                        ? tr(`≈ ${Math.round(plan.rub / 6)} ₽ в месяц`, `≈ ${Math.round(plan.rub / 6)} ₽ per month`)
                        : tr('30 дней без лимита', '30 days unlimited')}
                    </span>
                  </span>
                  <span className="pro-radio__prices">
                    <span className="pro-radio__price">{plan.rub} ₽</span>
                    <span className="hint pro-radio__stars">{plan.stars} ⭐</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pro-actions">
            <button
              type="button"
              className="button button--primary pro-cta"
              onClick={payYookassa}
              disabled={busyMethod !== null}
            >
              {busyMethod === 'yookassa'
                ? tr('Открываем ЮKassa…', 'Opening YooKassa…')
                : tr(`Оплатить СБП или картой · ${selected.rub} ₽`, `Pay by SBP or Card · ${selected.rub} ₽`)}
            </button>

            <button
              type="button"
              className="pro-cta-stars"
              onClick={payStars}
              disabled={busyMethod !== null}
            >
              {busyMethod === 'stars'
                ? tr('Открываем счёт…', 'Opening invoice…')
                : tr(`Оплатить звёздами · ${selected.stars} ⭐`, `Pay with Stars · ${selected.stars} ⭐`)}
            </button>
          </div>

          {payError && (
            <p className="pro-error" role="alert">
              {payError}
            </p>
          )}

          <div className="pro-footer">
            <span className="hint pro-note">
              {tr('Разовая оплата без автопродления', 'One-time payment, no auto-renewal')}
            </span>

            {!showPromo ? (
              <button
                type="button"
                className="energy-sheet__link"
                onClick={() => {
                  haptic.tap();
                  setShowPromo(true);
                }}
              >
                {tr('Есть промокод?', 'Have a promo code?')}
              </button>
            ) : (
              <form className="promo-form pro-promo" onSubmit={redeem}>
                <div className="promo-form__row">
                  <input
                    type="text"
                    className="promo-form__input"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value.toUpperCase());
                      if (promoError) setPromoError(null);
                    }}
                    placeholder={tr('Промокод', 'Promo code')}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    maxLength={32}
                    autoFocus
                  />
                  <button type="submit" className="button button--primary promo-form__btn" disabled={!code.trim() || promoBusy}>
                    {promoBusy ? '…' : tr('Ок', 'Apply')}
                  </button>
                </div>
                {promoError && (
                  <p className="promo-form__error" role="alert">
                    {promoError}
                  </p>
                )}
              </form>
            )}
          </div>
        </>
      )}
    </main>
  );
}
