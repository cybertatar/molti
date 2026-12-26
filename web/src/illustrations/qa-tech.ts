import { card, circle, ill, lines, path, rect, screen, text, title, type Illustration } from './kit';

function pill(x: number, y: number, label: string, cls: string) {
  const w = Math.max(34, label.length * 5.6 + 14);
  const tCls = cls === 'block' ? 'ink' : 'on-accent';
  return rect(x, y, w, 16, cls, 5) + text(x + w / 2, y + 11.2, label, { size: 8.3, weight: 700, cls: tCls, anchor: 'middle' });
}

/**
 * Иллюстрации для треков Web/HTTP, Chrome DevTools, REST API и SQL.
 * Все зоны в spot-вопросах разнесены с запасом > 20px.
 */
export const qaTechArt: Record<string, Illustration> = {
  // === Web и HTTP ===
  'qa-http-anatomy': ill(
    320,
    170,
    'Анатомия HTTP-запроса: стартовая строка (метод и путь), заголовки и тело JSON',
    screen(10, 8, 300, 154, 12) +
      rect(20, 18, 280, 28, 'accent', 6) +
      text(28, 36, 'POST /api/orders HTTP/1.1', { size: 9.8, weight: 700, cls: 'on-accent' }) +
      rect(20, 56, 280, 46, 'field', 6) +
      text(28, 72, 'Host: shop.example.com', { size: 8.8, cls: 'ink' }) +
      text(28, 84, 'Content-Type: application/json', { size: 8.8, cls: 'ink' }) +
      text(28, 96, 'Authorization: Bearer eyJhbG...', { size: 8.8, cls: 'muted' }) +
      rect(20, 112, 280, 40, 'block', 6) +
      text(28, 128, '{ "itemId": 42, "qty": 2 }', { size: 9.2, weight: 600, cls: 'ink' }) +
      text(28, 144, 'Body (полезная нагрузка)', { size: 8, cls: 'muted' }),
    {
      startLine: [20, 18, 280, 28],
      headers: [20, 56, 280, 46],
      body: [20, 112, 280, 40],
    },
  ),

  'qa-cors-error': ill(
    320,
    162,
    'Схема CORS: браузер шлёт OPTIONS preflight, сервер отвечает без Access-Control-Allow-Origin',
    card(10, 10, 300, 142, 12) +
      pill(22, 22, 'app.site.com', 'accent') +
      pill(210, 22, 'api.site.com', 'block') +
      path('M64 56h192m-5-4 5 4-5 4', 'stroke-accent') +
      text(160, 50, '1. OPTIONS (preflight)', { size: 8.6, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M256 84H64m5-4-5 4 5 4', 'stroke-danger') +
      rect(64, 92, 192, 28, 'field-error', 6) +
      text(160, 110, 'Нет Access-Control-Allow-Origin', { size: 8.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 140, 'Браузер блокирует ответ от чужого origin', { size: 8.4, cls: 'muted', anchor: 'middle' }),
    {
      missingHeader: [64, 92, 192, 28],
    },
  ),

  'qa-cookie-flags': ill(
    320,
    152,
    'Сравнение защищённой и уязвимой cookie сессии по флагам HttpOnly, Secure и SameSite',
    card(10, 12, 144, 128, 10) +
      pill(20, 22, 'Безопасная Cookie', 'success') +
      text(22, 58, 'HttpOnly: ✓', { size: 9.5, weight: 700, cls: 'success' }) +
      text(22, 74, 'недоступна JS (XSS)', { size: 8, cls: 'muted' }) +
      text(22, 94, 'Secure: ✓', { size: 9.5, weight: 700, cls: 'success' }) +
      text(22, 110, 'SameSite: Lax', { size: 9.5, weight: 700, cls: 'success' }) +
      card(166, 12, 144, 128, 10) +
      pill(176, 22, 'Опасная Cookie', 'danger') +
      text(178, 58, 'HttpOnly: ✕', { size: 9.5, weight: 700, cls: 'danger' }) +
      text(178, 74, 'читается скриптами', { size: 8, cls: 'muted' }) +
      text(178, 94, 'Secure: ✕ (HTTP)', { size: 9.5, weight: 700, cls: 'danger' }) +
      text(178, 110, 'SameSite: None', { size: 9.5, weight: 700, cls: 'danger' }),
  ),

  'qa-jwt-parts': ill(
    320,
    144,
    'Три части JWT-токена: Header, Payload и Signature',
    card(10, 14, 300, 116, 12) +
      title(22, 34, 'Структура JWT (Header.Payload.Signature)', 10.5) +
      rect(20, 50, 82, 46, 'warning', 8) +
      text(61, 69, 'Header', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(61, 83, 'alg: HS256', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      text(111, 77, '.', { size: 18, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(119, 50, 86, 46, 'accent', 8) +
      text(162, 69, 'Payload', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(162, 83, 'sub, role, exp', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      text(213, 77, '.', { size: 18, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(222, 50, 78, 46, 'success', 8) +
      text(261, 69, 'Signature', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(261, 83, 'HMAC ключ', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 116, 'Payload только кодируется в Base64, не шифруется!', { size: 8.5, weight: 600, cls: 'danger', anchor: 'middle' }),
    {
      payload: [119, 50, 86, 46],
    },
  ),

  // === Chrome DevTools ===
  'qa-dt-waterfall': ill(
    320,
    188,
    'Network Waterfall в DevTools: медленный TTFB у API и тяжёлый несжатый баннер',
    screen(10, 8, 300, 172, 12) +
      rect(10, 8, 300, 24, 'block', 10) +
      text(20, 24, 'Network · Waterfall (timeline ms)', { size: 9, weight: 700, cls: 'ink' }) +
      // Row 1: fast HTML
      text(20, 52, 'index.html', { size: 8.5, cls: 'ink' }) +
      rect(112, 42, 26, 12, 'success', 3) +
      text(146, 51, '45 ms', { size: 7.8, cls: 'muted' }) +
      // Row 2: slow TTFB (zone 1)
      text(20, 94, '/api/search', { size: 8.5, weight: 700, cls: 'danger' }) +
      rect(112, 82, 124, 16, 'danger', 3) +
      text(174, 93, 'TTFB 2.4 s', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Row 3: heavy image (zone 2)
      text(20, 146, 'hero.png', { size: 8.5, weight: 700, cls: 'warning' }) +
      rect(112, 134, 166, 16, 'warning', 3) +
      text(195, 145, '8.6 MB download', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }),
    {
      slowTtfb: [108, 76, 138, 28],
      heavyAsset: [108, 128, 178, 28],
    },
  ),

  'qa-dt-storage': ill(
    320,
    144,
    'Вкладка Application в DevTools: сравнение LocalStorage, SessionStorage и Cookies',
    screen(10, 10, 300, 124, 12) +
      rect(10, 10, 300, 24, 'block', 10) +
      text(20, 26, 'Elements  Console  Network  [Application]', { size: 8.5, weight: 700, cls: 'ink' }) +
      rect(18, 42, 88, 36, 'block', 6) +
      text(62, 57, 'LocalStorage', { size: 8.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(62, 70, '~5 MB · навечно', { size: 7.4, cls: 'muted', anchor: 'middle' }) +
      rect(116, 42, 88, 36, 'block', 6) +
      text(160, 57, 'SessionStorage', { size: 7.9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 70, 'до закрытия таба', { size: 7.2, cls: 'muted', anchor: 'middle' }) +
      rect(214, 42, 88, 36, 'accent', 6) +
      text(258, 57, 'Cookies', { size: 8.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(258, 70, 'идут с запросом', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 104, 'Очистив Cookies, разлогинишься; LocalStorage хранит тему и черновик', { size: 7.9, cls: 'muted', anchor: 'middle' }),
  ),

  'qa-dt-boxmodel': ill(
    320,
    158,
    'Блочная модель CSS во вкладке Elements: margin, border, padding и content',
    card(10, 10, 300, 138, 12) +
      rect(34, 22, 252, 114, 'warning', 8) +
      text(44, 35, 'margin: 16', { size: 8.3, weight: 700, cls: 'on-accent' }) +
      rect(60, 42, 200, 78, 'block', 6) +
      text(68, 54, 'border: 1', { size: 8, weight: 700, cls: 'ink' }) +
      rect(84, 60, 152, 46, 'success', 5) +
      text(92, 72, 'padding: 12', { size: 8, weight: 700, cls: 'on-accent' }) +
      rect(112, 78, 96, 20, 'accent', 4) +
      text(160, 91, 'content 120×32', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),

  'qa-dt-mobile-emul': ill(
    320,
    144,
    'Панель эмуляции устройств в Chrome DevTools: размер 390×844, DPR 3 и сеть Slow 3G',
    screen(10, 10, 300, 124, 12) +
      rect(10, 10, 300, 30, 'block', 10) +
      pill(20, 17, 'iPhone 390×844', 'accent') +
      pill(128, 17, 'DPR: 3', 'block') +
      pill(194, 17, 'Slow 3G', 'warning') +
      rect(110, 50, 100, 74, 'card', 10) +
      lines(122, 62, [76, 62, 70], 10, 5) +
      text(160, 108, 'Не заменяет реальный', { size: 7.4, cls: 'muted', anchor: 'middle' }) +
      text(160, 117, 'iOS Safari и Android!', { size: 7.4, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),

  // === Тестирование API ===
  'qa-api-json-bug': ill(
    320,
    188,
    'JSON-ответ заказа с двумя ошибками контракта: цена строкой и обязательное поле currency равно null',
    screen(10, 8, 300, 172, 12) +
      text(22, 26, 'GET /api/orders/105 → 200 OK', { size: 9, weight: 700, cls: 'ink' }) +
      text(22, 42, '{', { size: 9.5, cls: 'muted' }) +
      text(34, 56, '"id": 105,', { size: 9, cls: 'ink' }) +
      rect(28, 66, 264, 28, 'field-error', 5) +
      text(36, 84, '"price": "199.90",   // ожидалось number', { size: 8.8, weight: 700, cls: 'danger' }) +
      rect(28, 120, 264, 28, 'field-error', 5) +
      text(36, 138, '"currency": null     // required string', { size: 8.8, weight: 700, cls: 'danger' }) +
      text(22, 166, '}', { size: 9.5, cls: 'muted' }),
    {
      wrongType: [28, 66, 264, 28],
      nullField: [28, 120, 264, 28],
    },
  ),

  'qa-api-json-good': ill(
    320,
    158,
    'Корректный JSON-ответ, полностью соответствующий OpenAPI-схеме',
    screen(10, 10, 300, 138, 12) +
      text(22, 28, 'GET /api/orders/105 → 200 OK', { size: 9, weight: 700, cls: 'success' }) +
      rect(20, 40, 280, 96, 'field-success', 8) +
      text(30, 58, '{', { size: 9, cls: 'muted' }) +
      text(42, 74, '"id": 105,', { size: 9, cls: 'ink' }) +
      text(42, 90, '"price": 199.9,', { size: 9, weight: 700, cls: 'success' }) +
      text(42, 106, '"currency": "USD"', { size: 9, weight: 700, cls: 'success' }) +
      text(30, 122, '}', { size: 9, cls: 'muted' }),
  ),

  'qa-api-pagination': ill(
    320,
    144,
    'Сравнение пагинации offset/limit (могут дублироваться записи) и cursor-пагинации',
    card(10, 12, 144, 120, 10) +
      pill(20, 22, 'Offset / Limit', 'warning') +
      text(20, 58, '?limit=20&offset=40', { size: 8.2, weight: 700, cls: 'ink' }) +
      text(20, 78, 'При новой вставке', { size: 8.2, cls: 'muted' }) +
      text(20, 92, 'записи съезжают', { size: 8.2, cls: 'muted' }) +
      text(20, 106, 'и дублируются', { size: 8.2, cls: 'danger', weight: 600 }) +
      card(166, 12, 144, 120, 10) +
      pill(176, 22, 'Cursor-based', 'success') +
      text(176, 58, '?limit=20&after=id89', { size: 8.2, weight: 700, cls: 'ink' }) +
      text(176, 78, 'Стабильна в живых', { size: 8.2, cls: 'muted' }) +
      text(176, 92, 'лентах и быстрая', { size: 8.2, cls: 'muted' }) +
      text(176, 106, 'на больших БД ✓', { size: 8.2, cls: 'success', weight: 600 }),
  ),

  'qa-api-ratelimit': ill(
    320,
    136,
    'Ответ сервера при превышении лимита запросов: 429 Too Many Requests и заголовок Retry-After',
    screen(10, 12, 300, 112, 12) +
      pill(22, 24, '429 Too Many Requests', 'danger') +
      rect(22, 50, 276, 40, 'field', 6) +
      text(30, 66, 'X-RateLimit-Remaining: 0', { size: 8.8, weight: 600, cls: 'ink' }) +
      text(30, 82, 'Retry-After: 30', { size: 8.8, weight: 700, cls: 'accent' }) +
      text(22, 108, 'Клиент должен подождать 30 сек, не спамить ретраями', { size: 8.2, cls: 'muted' }),
  ),

  // === Базы данных и SQL ===
  'qa-sql-tables': ill(
    320,
    152,
    'Две связанные таблицы users и orders по внешнему ключу user_id',
    card(12, 14, 134, 124, 10) +
      pill(22, 24, 'users', 'accent') +
      text(22, 58, 'PK  id: 1, 2, 3', { size: 8.8, weight: 700, cls: 'ink' }) +
      text(22, 76, 'name: Anna, Max…', { size: 8.4, cls: 'muted' }) +
      text(22, 94, 'email: text', { size: 8.4, cls: 'muted' }) +
      text(22, 112, 'deleted_at: null', { size: 8.4, cls: 'muted' }) +
      path('M146 54h28', 'stroke-accent') +
      text(160, 46, '1:N', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(174, 14, 134, 124, 10) +
      pill(184, 24, 'orders', 'success') +
      text(184, 58, 'PK  id: 101, 102', { size: 8.8, weight: 700, cls: 'ink' }) +
      text(184, 76, 'FK  user_id → users', { size: 8.4, weight: 700, cls: 'accent' }) +
      text(184, 94, 'total: numeric', { size: 8.4, cls: 'muted' }) +
      text(184, 112, 'status: paid', { size: 8.4, cls: 'muted' }),
  ),

  'qa-sql-joins': ill(
    320,
    144,
    'Визуальное сравнение INNER JOIN (только совпадения) и LEFT JOIN (все строки слева)',
    card(10, 12, 144, 120, 10) +
      text(82, 32, 'INNER JOIN', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      circle(66, 74, 28, 'block') +
      circle(98, 74, 28, 'block') +
      `<ellipse cx="82" cy="74" rx="12" ry="23" class="wf-accent"/>` +
      text(82, 118, 'Только совпавшие пары', { size: 8, cls: 'muted', anchor: 'middle' }) +
      card(166, 12, 144, 120, 10) +
      text(238, 32, 'LEFT JOIN', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      circle(222, 74, 28, 'accent') +
      circle(254, 74, 28, 'block') +
      text(238, 118, 'Все слева + NULL справа', { size: 8, cls: 'muted', anchor: 'middle' }),
  ),

  'qa-sql-null-trap': ill(
    320,
    136,
    'Ошибочный SQL-запрос со сравнением = NULL вместо IS NULL',
    screen(10, 12, 300, 112, 12) +
      text(22, 34, 'SELECT id, email FROM users', { size: 9.2, cls: 'ink' }) +
      rect(18, 48, 284, 34, 'field-error', 6) +
      text(26, 69, 'WHERE deleted_at = NULL;', { size: 9.5, weight: 700, cls: 'danger' }) +
      text(22, 104, 'Результат всегда пуст! Правильно: IS NULL', { size: 8.6, weight: 600, cls: 'muted' }),
    {
      badNull: [18, 48, 284, 34],
    },
  ),

  'qa-sql-no-where': ill(
    320,
    136,
    'Опасный запрос DELETE FROM orders без условия WHERE — сотрёт всю таблицу',
    screen(10, 12, 300, 112, 12) +
      pill(22, 22, 'Опасно на проде!', 'danger') +
      rect(18, 48, 284, 36, 'field-error', 6) +
      text(26, 70, 'DELETE FROM orders;  -- нет WHERE', { size: 9.2, weight: 700, cls: 'danger' }) +
      text(22, 104, 'Всегда оборачивай правки в транзакцию + SELECT', { size: 8.4, cls: 'muted' }),
    {
      noWhere: [18, 48, 284, 36],
    },
  ),
};
