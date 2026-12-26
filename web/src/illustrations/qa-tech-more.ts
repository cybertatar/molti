import { card, ill, path, rect, screen, text, title, type Illustration } from './kit';

function pill(x: number, y: number, label: string, cls: string) {
  const w = Math.max(34, label.length * 5.6 + 14);
  const tCls = cls === 'block' ? 'ink' : 'on-accent';
  return rect(x, y, w, 16, cls, 5) + text(x + w / 2, y + 11.2, label, { size: 8.3, weight: 700, cls: tCls, anchor: 'middle' });
}

/**
 * Дополнительные иллюстрации для треков Web/HTTP, DevTools, REST API и SQL (Pack 2).
 * Все зоны в spot-вопросах разнесены с запасом > 20px.
 */
export const qaTechMoreArt: Record<string, Illustration> = {
  // === Web и HTTP ===
  'qa-http-cache-headers': ill(
    320,
    152,
    'Ответ профиля /api/me с опасным заголовком Cache-Control: public, max-age=86400',
    screen(10, 10, 300, 132, 12) +
      pill(20, 22, '200 OK · GET /api/me', 'accent') +
      text(22, 54, 'Content-Type: application/json', { size: 8.6, cls: 'muted' }) +
      rect(20, 62, 280, 28, 'field-error', 6) +
      text(28, 80, 'Cache-Control: public, max-age=86400', { size: 8.8, weight: 700, cls: 'danger' }) +
      rect(20, 98, 280, 28, 'block', 6) +
      text(28, 116, '{ "email": "anna@bank.com", "balance": 94200 }', { size: 8.1, cls: 'ink' }),
    {
      badCache: [20, 62, 280, 28],
    },
  ),

  'qa-http-redirect-loop': ill(
    320,
    156,
    'Бесконечный цикл редиректов ERR_TOO_MANY_REDIRECTS: 302 между /profile и /login',
    card(10, 10, 300, 136, 12) +
      title(22, 30, 'ERR_TOO_MANY_REDIRECTS', 10) +
      pill(24, 44, '/profile', 'accent') +
      pill(224, 44, '/login', 'warning') +
      path('M82 52h136m-5-4 5 4-5 4', 'stroke-accent') +
      text(152, 47, '302 → /login', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(62, 74, 196, 30, 'field-error', 6) +
      path('M244 89H76m5-4-5 4 5 4', 'stroke-danger') +
      text(160, 86, '302 → /profile (цикл!)', { size: 8.3, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 128, 'Браузер прерывает цепочку после ~20 редиректов', { size: 8, cls: 'muted', anchor: 'middle' }),
    {
      loopEdge: [62, 74, 196, 30],
    },
  ),

  'qa-http-cors-creds': ill(
    320,
    168,
    'Несовместимые заголовки CORS: Access-Control-Allow-Origin: * вместе с Access-Control-Allow-Credentials: true',
    screen(10, 10, 300, 148, 12) +
      text(22, 30, 'Response Headers (с cookie / credentials)', { size: 8.8, weight: 700, cls: 'ink' }) +
      rect(22, 48, 276, 26, 'field-error', 5) +
      text(30, 65, 'Access-Control-Allow-Origin: *', { size: 8.6, weight: 700, cls: 'danger' }) +
      rect(22, 98, 276, 26, 'field-error', 5) +
      text(30, 115, 'Access-Control-Allow-Credentials: true', { size: 8.6, weight: 700, cls: 'danger' }) +
      text(160, 144, 'Браузер запрещает * при передаче cookie', { size: 8.1, cls: 'muted', anchor: 'middle' }),
    {
      wildOrigin: [22, 48, 276, 26],
      credsTrue: [22, 98, 276, 26],
    },
  ),

  // === Chrome DevTools ===
  'qa-dt-console-errors': ill(
    320,
    166,
    'Вкладка Console с двумя ошибками: 404 на JS-чанк и CORS блокировка API',
    screen(10, 8, 300, 150, 12) +
      rect(10, 8, 300, 24, 'block', 10) +
      text(20, 24, 'Console · 2 errors', { size: 8.8, weight: 700, cls: 'danger' }) +
      rect(18, 42, 284, 28, 'field-error', 5) +
      text(26, 60, 'GET /app.a92f.js 404 (Not Found)', { size: 8.4, weight: 700, cls: 'danger' }) +
      rect(18, 96, 284, 28, 'field-error', 5) +
      text(26, 114, 'Blocked by CORS policy: /api/cart', { size: 8.4, weight: 700, cls: 'danger' }) +
      text(20, 144, 'Обе ошибки ломают работу страницы до клика юзера', { size: 7.9, cls: 'muted' }),
    {
      chunk404: [18, 42, 284, 28],
      corsErr: [18, 96, 284, 28],
    },
  ),

  'qa-dt-network-payload': ill(
    320,
    148,
    'Вкладка Payload в DevTools с ошибкой сериализации: поле qty отправлено строкой NaN',
    screen(10, 10, 300, 128, 12) +
      rect(10, 10, 300, 24, 'block', 10) +
      text(20, 26, 'Headers   [Payload]   Response   Timing', { size: 8.4, weight: 700, cls: 'ink' }) +
      text(26, 52, 'POST /api/cart/items', { size: 8.4, cls: 'muted' }) +
      text(26, 68, '{ "productId": 408,', { size: 8.8, cls: 'ink' }) +
      rect(26, 78, 268, 28, 'field-error', 5) +
      text(34, 96, '  "qty": "NaN"   // ожидалось integer', { size: 8.8, weight: 700, cls: 'danger' }) +
      text(26, 124, '}', { size: 8.8, cls: 'ink' }),
    {
      badPayload: [26, 78, 268, 28],
    },
  ),

  'qa-dt-long-task': ill(
    320,
    150,
    'Вкладка Performance в DevTools: Long Task на главном потоке длительностью 420 ms блокирует отклик интерфейса',
    screen(10, 10, 300, 130, 12) +
      rect(10, 10, 300, 24, 'block', 10) +
      text(20, 26, 'Performance · Main Thread (CPU 4x)', { size: 8.6, weight: 700, cls: 'ink' }) +
      text(20, 54, 'Frames', { size: 8, cls: 'muted' }) +
      rect(98, 44, 24, 14, 'success', 3) +
      rect(126, 44, 24, 14, 'success', 3) +
      rect(154, 44, 118, 14, 'danger', 3) +
      text(213, 54, 'dropped frames', { size: 7.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(20, 90, 'Main', { size: 8, weight: 700, cls: 'ink' }) +
      rect(98, 72, 174, 28, 'danger', 5) +
      text(185, 90, 'Long Task · 420 ms', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 124, 'Задачи > 50 ms ощущаются пользователем как лаг', { size: 8, cls: 'muted', anchor: 'middle' }),
    {
      longTask: [98, 72, 174, 28],
    },
  ),

  // === Тестирование API ===
  'qa-api-patch-wipe': ill(
    320,
    166,
    'Баг частичного обновления PATCH: передано только name, но сервер затёр поле phone значением null',
    screen(10, 10, 300, 146, 12) +
      pill(20, 22, 'PATCH /users/7', 'accent') +
      text(122, 34, '{ "name": "Max" }', { size: 8.8, weight: 700, cls: 'ink' }) +
      text(24, 62, 'Ответ сервера (200 OK):', { size: 8.4, cls: 'muted' }) +
      text(28, 80, '{ "id": 7, "name": "Max",', { size: 8.8, cls: 'ink' }) +
      text(28, 96, '  "email": "max@site.com",', { size: 8.8, cls: 'ink' }) +
      rect(28, 108, 264, 26, 'field-error', 5) +
      text(36, 125, '  "phone": null   // было +7 999 123-45-67', { size: 8.4, weight: 700, cls: 'danger' }) +
      text(28, 148, '}', { size: 8.8, cls: 'ink' }),
    {
      wipedPhone: [28, 108, 264, 26],
    },
  ),

  'qa-api-error-200': ill(
    320,
    144,
    'Антипаттерн API: статус 200 OK, но внутри JSON лежит текст ошибки валидации',
    screen(10, 10, 300, 124, 12) +
      pill(20, 22, '200 OK', 'warning') +
      text(82, 34, 'POST /api/register', { size: 8.8, weight: 700, cls: 'ink' }) +
      rect(20, 48, 280, 62, 'field-error', 6) +
      text(30, 68, '{', { size: 8.8, cls: 'muted' }) +
      text(42, 84, '"ok": false,', { size: 8.8, weight: 700, cls: 'danger' }) +
      text(42, 100, '"error": "Invalid email"', { size: 8.8, weight: 700, cls: 'danger' }) +
      text(30, 122, '}', { size: 8.8, cls: 'muted' }),
  ),

  'qa-api-error-422': ill(
    320,
    144,
    'Корректный ответ ошибки валидации API: статус 422 и структурированный массив errors',
    screen(10, 10, 300, 124, 12) +
      pill(20, 22, '422 Unprocessable', 'success') +
      text(146, 34, 'POST /api/register', { size: 8.6, weight: 700, cls: 'ink' }) +
      rect(20, 48, 280, 62, 'field-success', 6) +
      text(30, 68, '{ "code": "VALIDATION_ERROR",', { size: 8.4, cls: 'ink' }) +
      text(30, 84, '  "errors": [{ "field": "email",', { size: 8.4, weight: 700, cls: 'success' }) +
      text(30, 100, '    "message": "Invalid format" }] }', { size: 8.4, weight: 700, cls: 'success' }),
  ),

  // === Базы данных и SQL ===
  'qa-sql-join-dupes': ill(
    320,
    160,
    'Результат ошибочного JOIN: заказ 101 продублировался три раза, сумма отчёта завышена',
    screen(10, 10, 300, 140, 12) +
      text(22, 30, 'order_id  |  total  |  item_name', { size: 8.4, weight: 700, cls: 'muted' }) +
      path('M20 38h280', 'stroke-muted') +
      text(22, 56, '100       |  500    |  Футболка', { size: 8.6, cls: 'ink' }) +
      text(22, 74, '101       |  1200   |  Кружка', { size: 8.6, weight: 700, cls: 'ink' }) +
      rect(20, 86, 280, 48, 'field-error', 6) +
      text(26, 106, '101       |  1200   |  Стикеры  (дубль!)', { size: 8.5, weight: 700, cls: 'danger' }) +
      text(26, 124, '101       |  1200   |  Брелок   (дубль!)', { size: 8.5, weight: 700, cls: 'danger' }),
    {
      dupRows: [20, 86, 280, 48],
    },
  ),

  'qa-sql-where-agg': ill(
    320,
    146,
    'Ошибочный SQL-запрос с агрегатной функцией COUNT(*) внутри блока WHERE вместо HAVING',
    screen(10, 10, 300, 126, 12) +
      text(22, 32, 'SELECT user_id, COUNT(*) FROM orders', { size: 8.8, cls: 'ink' }) +
      text(22, 52, 'GROUP BY user_id', { size: 8.8, cls: 'ink' }) +
      rect(20, 68, 280, 28, 'field-error', 6) +
      text(28, 86, 'WHERE COUNT(*) > 3;', { size: 9.2, weight: 700, cls: 'danger' }) +
      text(22, 118, 'ERROR: aggregate functions are not allowed in WHERE', { size: 7.9, weight: 600, cls: 'muted' }),
    {
      badWhere: [20, 68, 280, 28],
    },
  ),

  'qa-sql-sqli-query': ill(
    320,
    146,
    'Уязвимый SQL-запрос со склейкой строк без параметризации (SQL Injection)',
    screen(10, 10, 300, 126, 12) +
      pill(22, 22, 'SQL Injection Risk', 'danger') +
      rect(20, 56, 280, 34, 'field-error', 6) +
      text(26, 77, '"SELECT * FROM users WHERE name = \'" + input + "\'"', { size: 7.7, weight: 700, cls: 'danger' }) +
      text(22, 116, 'Ввод \' OR \'1\'=\'1 ломает условие и отдаёт всю таблицу', { size: 8, cls: 'muted' }),
    {
      concatSql: [20, 56, 280, 34],
    },
  ),
};
