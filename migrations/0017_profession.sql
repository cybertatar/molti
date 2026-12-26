-- Выбор профессии (ux | qa) и флаг прохождения онбординга
ALTER TABLE users ADD COLUMN profession TEXT NOT NULL DEFAULT 'ux';
ALTER TABLE users ADD COLUMN onboarding_done INTEGER NOT NULL DEFAULT 0;
