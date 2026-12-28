-- Энергия (5 зарядов, +1 в час), Molti Pro, пожизненные первопроходцы и промокоды.

ALTER TABLE users ADD COLUMN energy INTEGER NOT NULL DEFAULT 5;
ALTER TABLE users ADD COLUMN energy_updated_at INTEGER;
ALTER TABLE users ADD COLUMN premium_tier TEXT NOT NULL DEFAULT 'none';
ALTER TABLE users ADD COLUMN premium_until INTEGER;

-- Существующим реальным пользователям UX-тренажёра выдаём пожизненный статус «Первопроходец».
-- Тестового гостя (id = 1) не трогаем, чтобы локально можно было проверять и бесплатный режим (5/5), и Molti Pro.
UPDATE users
SET premium_tier = 'founder', premium_until = NULL
WHERE id > 1000 AND premium_tier = 'none';

-- Таблица для импорта Telegram ID из старой базы, если Molti запускается на новой D1.
CREATE TABLE legacy_founders (
  telegram_id INTEGER PRIMARY KEY,
  granted_at INTEGER NOT NULL
);

CREATE TABLE promo_codes (
  code TEXT PRIMARY KEY,
  duration_days INTEGER,              -- NULL = навсегда (lifetime)
  max_uses INTEGER NOT NULL DEFAULT 1,
  uses_count INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER,                 -- необязательный срок жизни самого кода (unix ms)
  note TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE promo_redemptions (
  code TEXT NOT NULL,
  user_id INTEGER NOT NULL,
  redeemed_at INTEGER NOT NULL,
  PRIMARY KEY (code, user_id)
);
