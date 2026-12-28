export interface Env {
  DB: D1Database;
  BOT_TOKEN: string;
  WEBHOOK_SECRET: string;
  WEBAPP_URL: string;
  DEV_AUTH?: string;
  /** Список разрешённых OAuth Client ID для Google (через запятую). */
  GOOGLE_CLIENT_IDS?: string;
  /** Список разрешённых Bundle ID / Service ID для Sign in with Apple (через запятую). */
  APPLE_CLIENT_IDS?: string;
  /** '1' — включить вход через Apple (после релиза в App Store). */
  APPLE_AUTH_ENABLED?: string;
  /** Секреты ЮKassa для внешней оплаты по СБП / картам РФ. */
  YOOKASSA_SHOP_ID?: string;
  YOOKASSA_SECRET_KEY?: string;
}
