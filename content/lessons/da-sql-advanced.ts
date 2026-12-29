import type { Lesson } from '../types';

export const daSqlAdvancedLessons: Lesson[] = [
  {
    id: 'daadv-over',
    track: 'da-sql-advanced',
    title: 'Оконные функции: OVER и PARTITION BY',
    description: 'Как считать итоги и доли группы, не схлопывая исходные строки таблицы.',
    topics: ['Основы оконных функций'],
    blocks: [
      {
        type: 'p',
        text: 'Обычный **GROUP BY** сжимает 100 заказов в 1 строчку на город. Оконная функция с **OVER (...)** оставляет все 100 строк на месте и просто дописывает итог города в соседний столбец.',
      },
      {
        type: 'life',
        text: 'Как в очереди в кассу с друзьями: ты стоишь на своём месте, но уже видишь общую сумму всей вашей компании и можешь сразу понять свою долю.',
      },
      {
        type: 'compare',
        bad: 'da-win-vs-group-bad',
        good: 'da-win-vs-group-good',
        caption: 'Оконное выражение считает долю каждого заказа внутри города без лишнего JOIN.',
      },
      {
        type: 'list',
        items: [
          '`PARTITION BY city` задаёт «окно» (группу строк), не схлопывая таблицу.',
          'Пустой `OVER ()` считает метрику сразу по всему результату запроса.',
          'Оконные функции выполняются **после WHERE, GROUP BY и HAVING**.',
        ],
      },
      {
        type: 'term',
        term: 'Фильтрация по окну',
        text: 'Нельзя написать `WHERE ROW_NUMBER() OVER (...) = 1`. Оберни запрос в CTE и отфильтруй готовый столбец во внешнем `SELECT`.',
      },
      {
        type: 'think',
        question: 'Как одним простым выражением посчитать долю каждого заказа в выручке его города?',
        answer: '`amount / SUM(amount) OVER (PARTITION BY city)`: числитель — сама строка, знаменатель — сумма всего окна города.',
      },
    ],
    takeaways: [
      'Используй окна, когда нужны и детали строки, и агрегат её группы рядом.',
      'Чтобы фильтровать по результату оконной функции, выноси расчёт в CTE.',
      'В `OVER ()` без `PARTITION BY` окном становится вся таблица целиком.',
    ],
    sources: [
      { title: 'PostgreSQL: Window Functions', url: 'https://www.postgresql.org/docs/current/tutorial-window.html' },
      { title: 'Mode: SQL Window Functions', url: 'https://mode.com/sql-tutorial/sql-window-functions/' },
    ],
    practice: ['daadv-001', 'daadv-002', 'daadv-003'],
  },
  {
    id: 'daadv-rank',
    track: 'da-sql-advanced',
    title: 'Ранжирование: ROW_NUMBER, RANK, DENSE_RANK',
    description: 'Как нумеровать топ-N товаров, удалять дубли и честно делить ничьи.',
    topics: ['Ранжирование и топ-N'],
    blocks: [
      {
        type: 'p',
        text: 'Три главные функции нумерации выглядят похоже, но ведут себя по-разному, **когда встречаются одинаковые значения (ничьи)**.',
      },
      {
        type: 'life',
        text: 'На олимпиаде двое разделили серебро (90 баллов): **RANK** пропустит бронзу (1, 2, 2, 4), **DENSE_RANK** оставит её (1, 2, 2, 3), а **ROW_NUMBER** даст 1, 2, 3, 4.',
      },
      { type: 'image', image: 'da-rank-trio', caption: 'Разница между функциями видна только при совпадении значений в ORDER BY.' },
      {
        type: 'list',
        items: [
          '**`ROW_NUMBER()`:** строго уникальные номера — идеален для дедупликации.',
          '**`RANK()`:** пропускает номера после ничьей.',
          '**`DENSE_RANK()`:** без дыр в нумерации — удобен для «топ-3 уровня зарплат».',
        ],
      },
      {
        type: 'term',
        term: 'Top-N на группу',
        text: 'Самый частый паттерн собеседований: `ROW_NUMBER() OVER (PARTITION BY city ORDER BY rev DESC)` в CTE и `WHERE rn <= 3` снаружи.',
      },
      {
        type: 'think',
        question: 'Нужно оставить ровно одну самую свежую версию каждого заказа при дубликатах. Какую функцию выбрать?',
        answer: '`ROW_NUMBER()` с `ORDER BY updated_at DESC, id DESC`: она гарантирует ровно одну строку с номером `1` на каждый `order_id`.',
      },
    ],
    takeaways: [
      'Для дедупликации всегда бери `ROW_NUMBER()` и добавляй стабильный tie-breaker.',
      'Для честного топа при равных баллах выбирай `RANK()` или `DENSE_RANK()`.',
      'Не забывай `ORDER BY` внутри `OVER (...)` — без него ранжирование бессмысленно.',
    ],
    sources: [
      { title: 'PostgreSQL: Window Function Reference', url: 'https://www.postgresql.org/docs/current/functions-window.html' },
      { title: 'Mode: SQL Ranking', url: 'https://mode.com/sql-tutorial/sql-window-functions/' },
    ],
    practice: ['daadv-013', 'daadv-014', 'daadv-015'],
  },
  {
    id: 'daadv-lag-lead',
    track: 'da-sql-advanced',
    title: 'Сдвиги во времени: LAG, LEAD и FIRST_VALUE',
    description: 'Как сравнивать текущий день с прошлым и считать паузу между покупками.',
    topics: ['Смещения LAG и LEAD'],
    blocks: [
      {
        type: 'p',
        text: 'Чтобы посчитать рост продаж к прошлому месяцу или время до повторного заказа, нужно **заглянуть в соседнюю строку**. Для этого есть `LAG` и `LEAD`.',
      },
      {
        type: 'life',
        text: 'Как на лестнице: **`LAG`** смотрит на ступеньку позади тебя, а **`LEAD`** — на ступеньку впереди.',
      },
      { type: 'image', image: 'da-lag-lead', caption: 'Вычитая `LAG(val)` из текущего значения, ты мгновенно получаешь динамику.' },
      {
        type: 'list',
        items: [
          '`LAG(val, 1, 0)` берёт прошлую строку (а для самой первой вернёт `0`).',
          '`LEAD(val, 1)` заглядывает в следующую строку (у последней вернёт `NULL`).',
          '`FIRST_VALUE(dt)` вытаскивает дату первого действия прямо в каждую строку.',
        ],
      },
      {
        type: 'term',
        term: 'Дельта и темп роста',
        text: 'Формула `MoM% = (cur - LAG(cur)) * 100.0 / NULLIF(LAG(cur), 0)` сразу даёт рост месяц к месяцу без self-join.',
      },
      {
        type: 'think',
        question: 'Почему в расчёте паузы между заказами пользователя обязательно нужен `PARTITION BY user_id`?',
        answer: 'Без него `LAG(order_date)` для первого заказа нового клиента захватит дату покупки совсем другого человека.',
      },
    ],
    takeaways: [
      'Всегда указывай `PARTITION BY` (клиент, город) и `ORDER BY` (дата) для сдвигов.',
      'Передавай 3-й аргумент по умолчанию (`LAG(x, 1, 0)`), если не хочешь `NULL` на старте.',
      'Для `LAST_VALUE` не забывай расширять фрейм до конца окна, иначе он вернёт текущую строку.',
    ],
    sources: [
      { title: 'PostgreSQL: LAG & LEAD', url: 'https://www.postgresql.org/docs/current/functions-window.html' },
      { title: 'Mode: SQL LAG/LEAD', url: 'https://mode.com/sql-tutorial/sql-window-functions/' },
    ],
    practice: ['daadv-025', 'daadv-026', 'daadv-027'],
  },
  {
    id: 'daadv-frames',
    track: 'da-sql-advanced',
    title: 'Фреймы окна: накопительный итог и скользящая',
    description: 'Как сглаживать шумные графики скользящим средним и считать сумму нарастающим итогом.',
    topics: ['Фреймы и скользящие расчёты'],
    blocks: [
      {
        type: 'p',
        text: 'Помимо разбиения на разделы (`PARTITION BY`), внутри окна можно задать **рамку (фрейм)** — то есть какие именно соседние строки попадут в сумму или среднее.',
      },
      {
        type: 'life',
        text: 'Представь прозрачное окошко на линейке длиной в 7 дней: ты двигаешь его вправо по графику, и оно каждый день показывает среднее за последнюю неделю.',
      },
      { type: 'image', image: 'da-window-frame', caption: 'Скользящее среднее убирает шум выходных дней и проявляет настоящий тренд.' },
      {
        type: 'list',
        items: [
          '**Накопительный итог:** `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.',
          '**7-дневное скользящее:** `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`.',
          '`ROWS` считает ровно строки, а `RANGE` объединяет одинаковые значения сортировки.',
        ],
      },
      {
        type: 'term',
        term: 'Дефолтный фрейм при ORDER BY',
        text: 'Как только ты пишешь `ORDER BY` внутри `SUM() OVER (...)`, окно автоматически становится накопительным от начала раздела до текущей строки.',
      },
      {
        type: 'think',
        question: 'Почему `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` даёт именно 7 дней, а не 6?',
        answer: 'Шесть предыдущих строк плюс одна текущая (`CURRENT ROW`) в сумме составляют ровно 7 дней.',
      },
    ],
    takeaways: [
      'Явно прописывай `ROWS BETWEEN ...`, чтобы поведение окна было предсказуемым при ничьих.',
      'Используй 7-дневное скользящее среднее для графиков с сильной недельной сезонностью.',
      'Для `SUM` с `ORDER BY` проверяй, не пропущены ли пустые дни без продаж.',
    ],
    sources: [
      { title: 'PostgreSQL: Window Frames', url: 'https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-WINDOW-FUNCTIONS' },
      { title: 'Mode: Rolling Averages', url: 'https://mode.com/sql-tutorial/sql-window-functions/' },
    ],
    practice: ['daadv-037', 'daadv-038', 'daadv-039'],
  },
  {
    id: 'daadv-opt',
    track: 'da-sql-advanced',
    title: 'Индексы, партиции и чтение EXPLAIN',
    description: 'Почему один SQL летит за миллисекунды, а другой вешает базу на пять минут.',
    topics: ['Оптимизация SQL и EXPLAIN'],
    blocks: [
      {
        type: 'p',
        text: 'Когда таблица вырастает до десятков миллионов строк, **скорость запроса зависит от того, сколько данных база прочитает с диска**. Поможет пара простых правил и команда `EXPLAIN`.',
      },
      {
        type: 'life',
        text: 'Индекс это оглавление книги: можно сразу открыть нужную главу вместо перелистывания всех 500 страниц подряд (**Seq Scan**).',
      },
      {
        type: 'compare',
        bad: 'da-index-bad',
        good: 'da-index-good',
        caption: 'Не оборачивай индексированную колонку в функцию внутри WHERE, иначе индекс не сработает.',
      },
      {
        type: 'list',
        items: [
          'Фильтруй по **ключу партиции** (обычно дате), чтобы база не читала архивные месяцы.',
          'Убирай `SELECT *` и фильтруй лишние строки **до JOIN и GROUP BY**.',
          '`EXPLAIN ANALYZE` показывает реальный план, время и число прочитанных строк.',
        ],
      },
      {
        type: 'term',
        term: 'SARGable условие',
        text: 'Условие поиска, где колонка стоит «голой» слева от оператора (`dt >= \'2026-01-01\'`), чтобы база могла воспользоваться индексом.',
      },
      {
        type: 'think',
        question: 'Аналитик добавил фильтр `WHERE LOWER(email) = \'a@b.com\'`, но запрос всё равно делает полный перебор таблицы. Почему?',
        answer: 'Обычный индекс построен по исходному `email`, а не по `LOWER(email)`. Нужен функциональный индекс либо прямое сравнение.',
      },
    ],
    takeaways: [
      'Избегай функций вокруг колонки даты или ключа внутри `WHERE`.',
      'Всегда проверяй медленный запрос через `EXPLAIN ANALYZE` вместо догадок.',
      'Сначала фильтруй строки и выбирай только нужные колонки — это главный буст скорости.',
    ],
    sources: [
      { title: 'PostgreSQL: Using EXPLAIN', url: 'https://www.postgresql.org/docs/current/using-explain.html' },
      { title: 'PostgreSQL: Partitioning', url: 'https://www.postgresql.org/docs/current/ddl-partitioning.html' },
    ],
    practice: ['daadv-049', 'daadv-050', 'daadv-051'],
  },
];
