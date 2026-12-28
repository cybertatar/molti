-- Поставленные пользователем чернильные штампы тем и пришитые вышитые патчи наград
CREATE TABLE IF NOT EXISTS user_stamps (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stamp_id TEXT NOT NULL,
  stamped_at INTEGER NOT NULL,
  tilt REAL NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, stamp_id)
);
