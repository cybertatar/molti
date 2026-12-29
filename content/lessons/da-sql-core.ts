import type { Lesson } from '../types';

export const daSqlCoreLessons: Lesson[] = [
  {
    id: 'dasq-order',
    track: 'da-sql-core',
    title: 'Порядок выполнения SQL',
    description: 'Почему база читает запрос не сверху вниз и чем WHERE отличается от HAVING.',
    topics: ['Порядок выполнения SQL'],
    blocks: [
      {
        type: 'p',
        text: 'Мы пишем запрос начиная со слова **SELECT**, но база данных выполняет его иначе. Из-за этого новички часто ловят непонятную ошибку с алиасами в **WHERE**.',
      },
      {
        type: 'life',
        text: 'Представь готовку салата: сначала достаёшь продукты (FROM), выкидываешь побитые помидоры (WHERE), раскладываешь по мискам (GROUP BY) и лишь потом подаёшь на стол (SELECT).',
      },
      { type: 'image', image: 'da-sql-exec-order', caption: 'Реальная очередь шагов базы данных объясняет почти все правила SQL.' },
      {
        type: 'term',
        term: 'HAVING',
        text: 'Фильтр для уже сгруппированных строк. В нём можно писать условия с агрегатами вроде COUNT(*) > 5 или SUM(amount) > 1000.',
      },
      {
        type: 'list',
        items: [
          '1. **FROM / JOIN** собирает исходные строки.',
          '2. **WHERE** отсекает лишние строки до группировки.',
          '3. **GROUP BY** схлопывает строки в группы.',
          '4. **HAVING** убирает ненужные группы.',
          '5. **SELECT / ORDER BY** выводит и сортирует итог.',
        ],
      },
      {
        type: 'think',
        question: 'Почему запрос `SELECT price * 2 AS p FROM items WHERE p > 100` падает с ошибкой?',
        answer: 'Потому что WHERE выполняется раньше SELECT: в момент фильтрации имя `p` ещё не существует.',
      },
    ],
    takeaways: [
      'WHERE фильтрует отдельные строки до группировки, HAVING отсекает готовые группы.',
      'Алиас из SELECT нельзя использовать в WHERE, но можно в ORDER BY.',
      'Зная очередь шагов SQL, проще отлаживать сложные запросы.',
    ],
    sources: [
      { title: 'PostgreSQL: Queries', url: 'https://www.postgresql.org/docs/current/queries.html' },
      { title: 'PostgreSQL: Table Expressions', url: 'https://www.postgresql.org/docs/current/queries-table-expressions.html' },
    ],
    practice: ['dasq-001', 'dasq-002', 'dasq-003'],
  },
  {
    id: 'dasq-filter',
    track: 'da-sql-core',
    title: 'Фильтрация: WHERE, IN, LIKE и скобки',
    description: 'Как отбирать нужные строки без ловушек с приоритетом AND и OR.',
    topics: ['Фильтрация и логика WHERE'],
    blocks: [
      {
        type: 'p',
        text: 'Оператор **WHERE** отбрасывает лишние строки до всех группировок. Главная тихая ошибка здесь возникает, когда смешивают **AND** и **OR** без круглых скобок.',
      },
      {
        type: 'life',
        text: 'Представь фейс-контроль: «пускаем гостей из Москвы или Питера, только старше 18». Без скобок охрана пустит вообще всех из Москвы, даже детей.',
      },
      { type: 'image', image: 'da-sql-where-logic', caption: 'AND всегда связывается сильнее OR, поэтому группируй альтернативы в скобки.' },
      {
        type: 'list',
        items: [
          '**`IN (\'SPb\', \'MSK\')`:** короче и чище, чем длинная цепочка `OR`.',
          '**`LIKE \'A%\'`:** ищет строки по шаблону (`%` — любая длина, `_` — один символ).',
          '**`ILIKE` (PostgreSQL):** поиск по шаблону без учёта регистра букв.',
        ],
      },
      {
        type: 'term',
        term: 'NOT IN и NULL',
        text: 'Если внутри списка `NOT IN (1, 2, NULL)` затесался NULL, запрос молча вернёт 0 строк. Безопаснее использовать `NOT EXISTS`.',
      },
      {
        type: 'think',
        question: 'Почему `WHERE city = \'MSK\' OR city = \'SPb\' AND amount > 1000` вернёт лишние строки из Москвы?',
        answer: 'База прочитает это как `city = \'MSK\' OR (city = \'SPb\' AND amount > 1000)`, поэтому из Москвы пройдут даже чеки по 10 рублей.',
      },
    ],
    takeaways: [
      'Всегда ставь скобки, если в одном WHERE встречаются и `AND`, и `OR`.',
      'Для списка конкретных значений используй `IN (...)`, а не десятки `OR`.',
      'Помни про регистр букв в `LIKE` и ловушку `NULL` внутри `NOT IN`.',
    ],
    sources: [
      { title: 'PostgreSQL: Logical Operators', url: 'https://www.postgresql.org/docs/current/functions-logical.html' },
      { title: 'PostgreSQL: Pattern Matching', url: 'https://www.postgresql.org/docs/current/functions-matching.html' },
    ],
    practice: ['dasq-013', 'dasq-014', 'dasq-015'],
  },
  {
    id: 'dasq-groupby',
    track: 'da-sql-core',
    title: 'Агрегации: GROUP BY и HAVING',
    description: 'Как схлопывать тысячи строк в сводки по городам и фильтровать готовые группы.',
    topics: ['Агрегации и GROUP BY'],
    blocks: [
      {
        type: 'p',
        text: 'Агрегатные функции (**COUNT, SUM, AVG, MIN, MAX**) превращают пачку строк в одно итоговое число. А **GROUP BY** считает это число отдельно для каждой категории.',
      },
      {
        type: 'life',
        text: 'Представь, что ты разбираешь стопку бумажных чеков: сначала раскладываешь их по кучкам городов (**GROUP BY**), а потом выкидываешь кучки, где меньше пяти чеков (**HAVING**).',
      },
      {
        type: 'compare',
        bad: 'da-groupby-bad',
        good: 'da-groupby-good',
        caption: 'Условие на результат агрегата работает только в HAVING, а не в WHERE.',
      },
      {
        type: 'list',
        items: [
          'Каждая обычная колонка в `SELECT` должна попасть в `GROUP BY`.',
          '`COUNT(*)` считает все строки, а `COUNT(DISTINCT user_id)` — уникальных людей.',
          'Старайся сначала отфильтровать лишнее в `WHERE`, чтобы группировка работала быстрее.',
        ],
      },
      {
        type: 'term',
        term: 'Агрегатное правило',
        text: 'Нельзя вывести «просто название товара» рядом с `SUM(price)` без группировки: база не знает, какой из десяти товаров показать.',
      },
      {
        type: 'think',
        question: 'Нужно посчитать сумму оплаченных заказов по городам, где больше 100 покупок. Куда пойдёт фильтр `status = \'paid\'`, а куда `COUNT(*) > 100`?',
        answer: '`status = \'paid\'` пойдёт в `WHERE` (это фильтр по строкам), а `COUNT(*) > 100` пойдёт в `HAVING` (это фильтр по уже собранным группам).',
      },
    ],
    takeaways: [
      'WHERE отсекает отдельные строки до расчёта групп, HAVING отсекает готовые группы.',
      'Все неагрегированные поля в SELECT обязаны быть указаны в GROUP BY.',
      'Для подсчёта уникальных клиентов всегда используй `COUNT(DISTINCT user_id)`.',
    ],
    sources: [
      { title: 'PostgreSQL: GROUP BY & HAVING', url: 'https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP' },
      { title: 'PostgreSQL: Aggregate Functions', url: 'https://www.postgresql.org/docs/current/functions-aggregate.html' },
    ],
    practice: ['dasq-025', 'dasq-026', 'dasq-027'],
  },
  {
    id: 'dasq-case',
    track: 'da-sql-core',
    title: 'CASE WHEN и условные суммы',
    description: 'Как делить клиентов на сегменты и считать несколько метрик одним запросом.',
    topics: ['CASE WHEN и сегментация'],
    blocks: [
      {
        type: 'p',
        text: 'Конструкция **CASE WHEN** работает в SQL как обычное «если… то… иначе…». С её помощью ты прямо в запросе размечаешь сегменты и строишь удобные сводки.',
      },
      {
        type: 'life',
        text: 'Как сортировочная лента на почте: посылка едет сверху вниз и падает в первый же ящик, чей размер подошёл. Поэтому крупные условия ставят выше мелких.',
      },
      { type: 'image', image: 'da-sql-case-flow', caption: 'Порядок веток критичен: проверка останавливается на первом совпадении.' },
      {
        type: 'list',
        items: [
          'Всегда добавляй `ELSE`, иначе не попавшие строки молча получат `NULL`.',
          '`COUNT(CASE WHEN ... THEN 1 END)` считает число строк по условию.',
          '`SUM(CASE WHEN ... THEN amount ELSE 0 END)` считает сумму нужного сегмента.',
        ],
      },
      {
        type: 'term',
        term: 'Пивотинг в SQL',
        text: 'Приём, когда через несколько `SUM(CASE WHEN ...)` ты сразу выводишь выручку iOS, Android и Web отдельными колонками в одной строке.',
      },
      {
        type: 'think',
        question: 'Если поставить `WHEN amt > 100 THEN \'Mid\'` выше `WHEN amt > 1000 THEN \'VIP\'`, куда попадёт чек на 5 000 ₽?',
        answer: 'Он попадёт в `Mid`: первое же условие окажется истинным, и до проверки на VIP база просто не дойдёт.',
      },
    ],
    takeaways: [
      'Проверяй порядок веток `CASE WHEN` от самого узкого/крупного условия к общему.',
      'Закрывай блок явным `ELSE`, чтобы контролировать остаток.',
      'Связка `SUM(CASE WHEN ...)` заменяет лишние подзапросы и ускоряет отчёт.',
    ],
    sources: [
      { title: 'PostgreSQL: Conditional Expressions', url: 'https://www.postgresql.org/docs/current/functions-conditional.html' },
      { title: 'Mode: SQL CASE', url: 'https://mode.com/sql-tutorial/sql-case/' },
    ],
    practice: ['dasq-037', 'dasq-038', 'dasq-039'],
  },
  {
    id: 'dasq-text-date',
    track: 'da-sql-core',
    title: 'Строки, даты и время в SQL',
    description: 'Как чистить текст, округлять даты и не терять последний день месяца.',
    topics: ['Строки, даты и время'],
    blocks: [
      {
        type: 'p',
        text: 'Почти каждый график в аналитике строится **по дням, неделям или месяцам**. А одна невнимательная запись `BETWEEN` способна тихо отрезать целый день продаж.',
      },
      {
        type: 'life',
        text: 'Представь календарь: фраза «до 31 мая 00:00» отрезает весь день 31 мая, потому что люди покупают и в 10 утра, и в 22 вечера.',
      },
      {
        type: 'compare',
        bad: 'da-date-bad',
        good: 'da-date-good',
        caption: 'Для TIMESTAMP всегда используй полуоткрытый интервал `>= старт AND < следующий день`.',
      },
      {
        type: 'list',
        items: [
          '`DATE_TRUNC(\'month\', ts)` сбрасывает дату к первому числу месяца `00:00`.',
          '`LOWER(TRIM(city))` чистит пробелы и регистр перед группировкой.',
          '`EXTRACT(dow FROM ts)` или `EXTRACT(hour ...)` достаёт день недели и час.',
        ],
      },
      {
        type: 'term',
        term: 'Полуоткрытый интервал',
        text: 'Запись `>= \'2026-05-01\' AND < \'2026-06-01\'`: включает ровно весь май до последней миллисекунды и одинаково безопасна для DATE и TIMESTAMP.',
      },
      {
        type: 'think',
        question: 'Почему для отчёта за май лучше писать `< \'2026-06-01\'`, а не `<= \'2026-05-31 23:59:59\'`?',
        answer: 'В базе бывают доли секунды вроде `23:59:59.450`, и строка с жёсткой секундой их потеряет. Граница `< \'2026-06-01\'` ничего не пропускает.',
      },
    ],
    takeaways: [
      'Всегда фильтруй временные метки через `>= start AND < next_start`.',
      'Группируй когорты и графики по `DATE_TRUNC(\'week\' | \'month\', ts)`.',
      'Нормализуй текстовые категории через `LOWER()` и `TRIM()` до расчётов.',
    ],
    sources: [
      { title: 'PostgreSQL: Date/Time Functions', url: 'https://www.postgresql.org/docs/current/functions-datetime.html' },
      { title: 'PostgreSQL: String Functions', url: 'https://www.postgresql.org/docs/current/functions-string.html' },
    ],
    practice: ['dasq-049', 'dasq-050', 'dasq-051'],
  },
];
