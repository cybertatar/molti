-- Платёжная история Molti Pro (Telegram Stars и внешняя оплата через ЮKassa).

CREATE TABLE pro_payments (
  id TEXT PRIMARY KEY,
  user_id INTEGER,
  provider TEXT NOT NULL,             -- 'stars' | 'yookassa'
  plan_id TEXT NOT NULL,              -- 'month' | 'halfyear'
  amount INTEGER NOT NULL,            -- количество звёзд или сумма в рублях
  currency TEXT NOT NULL,             -- 'XTR' | 'RUB'
  status TEXT NOT NULL DEFAULT 'paid',
  created_at INTEGER NOT NULL
);

CREATE INDEX pro_payments_user ON pro_payments(user_id, created_at);
