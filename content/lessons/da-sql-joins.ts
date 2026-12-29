import type { Lesson } from '../types';

export const daSqlJoinsLessons: Lesson[] = [
  {
    id: 'dajn-types',
    track: 'da-sql-joins',
    title: 'Виды JOIN: INNER, LEFT, FULL и CROSS',
    description: 'Как соединять таблицы без потерь и выбрать нужный тип объединения.',
    topics: ['Виды JOIN'],
    blocks: [
      {
        type: 'p',
        text: 'Реальные данные всегда разложены по разным таблицам. Оператор **JOIN** склеивает их в один удобный набор строк по общему ключу.',
      },
      {
        type: 'life',
        text: 'Представь список приглашённых (левая таблица) и список пришедших (правая): **INNER** покажет только пришедших, а **LEFT** — всех приглашённых, с пометкой, кто не пришёл.',
      },
      { type: 'image', image: 'da-joins-venn', caption: 'На практике 95% задач закрывают INNER JOIN и LEFT JOIN.' },
      {
        type: 'list',
        items: [
          '**INNER JOIN:** только совпадающие строки из обеих таблиц.',
          '**LEFT JOIN:** все строки слева плюс совпадения справа (иначе NULL).',
          '**FULL OUTER JOIN:** все строки из обеих таблиц, даже без пары.',
          '**CROSS JOIN:** каждая строка с каждой (календарная сетка).',
        ],
      },
      {
        type: 'term',
        term: 'SELF JOIN',
        text: 'Соединение таблицы самой с собой через разные алиасы (например, `emp e` и `emp m`, чтобы рядом с сотрудником вывести имя руководителя).',
      },
      {
        type: 'think',
        question: 'Нужно вывести всех зарегистрированных пользователей и число их заказов, включая тех, кто ещё ничего не купил. Какой JOIN выбрать?',
        answer: 'LEFT JOIN от `users` к `orders`: новички с нулём покупок останутся в списке с `NULL` (или `0` через `COALESCE`).',
      },
    ],
    takeaways: [
      'Всегда явно пиши `INNER JOIN` или `LEFT JOIN` для читаемости запроса.',
      'Используй `CROSS JOIN` осторожно: на больших таблицах он мгновенно перемножает миллионы строк.',
      'Для иерархий вроде «сотрудник — начальник» удобно применять `SELF JOIN`.',
    ],
    sources: [
      { title: 'PostgreSQL: Joined Tables', url: 'https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN' },
      { title: 'Mode: SQL Joins', url: 'https://mode.com/sql-tutorial/sql-joins/' },
    ],
    practice: ['dajn-001', 'dajn-002', 'dajn-003'],
  },
  {
    id: 'dajn-left-trap',
    track: 'da-sql-joins',
    title: 'Ловушка LEFT JOIN и Anti-Join',
    description: 'Как фильтр в WHERE тихо убивает LEFT JOIN и как искать клиентов без покупок.',
    topics: ['Ловушки LEFT JOIN и Anti-Join'],
    blocks: [
      {
        type: 'p',
        text: 'Самая коварная ошибка в SQL: написать **LEFT JOIN**, а потом поставить условие на правую таблицу в **WHERE**. В результате все строки без пары тихо исчезают.',
      },
      {
        type: 'life',
        text: 'Представь, что ты просишь список всех гостей с отметкой «пьёт ли кофе», а потом вычёркиваешь всех, у кого отметка пуста. Ты потерял всех любителей чая!',
      },
      {
        type: 'compare',
        bad: 'da-left-where-bad',
        good: 'da-left-where-good',
        caption: 'Фильтр по правой таблице переноси в ON, иначе LEFT JOIN превращается в INNER.',
      },
      {
        type: 'term',
        term: 'Anti-Join',
        text: 'Паттерн `LEFT JOIN orders o ON ... WHERE o.id IS NULL`. Наоборот намеренно оставляет только тех, у кого нет ни одной подходящей записи справа.',
      },
      {
        type: 'list',
        items: [
          'Условие в `ON` фильтрует правую таблицу до склейки (сохраняя все левые строки).',
          'Условие в `WHERE` работает после склейки и отсеивает полученные `NULL`.',
          'Anti-Join идеален для поиска «спящих» пользователей без покупок.',
        ],
      },
      {
        type: 'think',
        question: 'Ты хочешь найти пользователей, у которых нет ни одного оплаченного заказа. Куда поставить проверку `o.status = \'paid\'`, а куда `o.id IS NULL`?',
        answer: '`o.status = \'paid\'` ставим в `ON`, а `o.id IS NULL` оставляем в `WHERE`.',
      },
    ],
    takeaways: [
      'Фильтр по правой таблице в LEFT JOIN ставь в `ON`, а не в `WHERE`.',
      'Помни про обратный трюк Anti-Join: `LEFT JOIN ... WHERE r.id IS NULL`.',
      'Всегда проверяй число строк до и после LEFT JOIN.',
    ],
    sources: [
      { title: 'PostgreSQL: Join Conditions', url: 'https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN' },
      { title: 'Mode: SQL Left Join', url: 'https://mode.com/sql-tutorial/sql-left-join/' },
    ],
    practice: ['dajn-013', 'dajn-014', 'dajn-015'],
  },
  {
    id: 'dajn-fanout',
    track: 'da-sql-joins',
    title: 'Размножение строк (Fan-out)',
    description: 'Почему JOIN может незаметно удвоить выручку и как защитить расчёт сумм.',
    topics: ['Размножение строк и защита сумм'],
    blocks: [
      {
        type: 'p',
        text: 'Если ключу слева соответствует больше одной строки справа, **JOIN размножит левую строку**. Запрос отработает без ошибок, но все суммы и счётчики станут ложными.',
      },
      {
        type: 'life',
        text: 'Один билет в кино стоит 500 ₽. Если приклеить к нему два чека из буфета, билет окажется в таблице дважды, и выручка кинотеатра будто бы удвоится.',
      },
      {
        type: 'compare',
        bad: 'da-fanout-bad',
        good: 'da-fanout-good',
        caption: 'Самый надёжный щит от fan-out: свернуть правую таблицу в 1 строку на ключ до JOIN.',
      },
      {
        type: 'list',
        items: [
          'Всегда проверяй `COUNT(*)` до и после объединения таблиц.',
          'Агрегируй правую таблицу (`GROUP BY order_id`) в отдельном CTE до склейки.',
          'Включай `COUNT(DISTINCT order_id)` вместо `COUNT(*)`, если строки могли размножиться.',
        ],
      },
      {
        type: 'term',
        term: 'Fan-out (веерный эффект)',
        text: 'Нежелательное увеличение числа строк после JOIN из-за дубликатов ключа в одной или обеих таблицах. При 2 строках слева и 3 справа выйдет 6 строк.',
      },
      {
        type: 'think',
        question: 'Ты соединил `orders` (1 000 строк) с `payments` и получил 1 120 строк. Что делать дальше?',
        answer: 'Остановиться и проверить `payments` на дубли `order_id` через `GROUP BY order_id HAVING COUNT(*) > 1`: скорее всего были повторные попытки оплаты.',
      },
    ],
    takeaways: [
      'Сверяй количество строк и контрольную сумму до и после каждого JOIN.',
      'Предагрегация в CTE превращает опасную связь 1:N в безопасную 1:1.',
      'Опаснее всего дубли с обеих сторон: 2 × 3 строки мгновенно дают 6.',
    ],
    sources: [
      { title: 'dbt: Avoiding Fan-out', url: 'https://docs.getdbt.com/best-practices' },
      { title: 'Mode: SQL Joins with Aggregations', url: 'https://mode.com/sql-tutorial/sql-joins/' },
    ],
    practice: ['dajn-025', 'dajn-026', 'dajn-027'],
  },
  {
    id: 'dajn-sets',
    track: 'da-sql-joins',
    title: 'Множества: UNION, INTERSECT, EXCEPT',
    description: 'Как склеивать таблицы вертикально и быстро сравнивать два списка клиентов.',
    topics: ['Множества: UNION и EXCEPT'],
    blocks: [
      {
        type: 'p',
        text: 'Если **JOIN** добавляет новые столбцы сбоку, то операции над множествами складывают строки **одна под другой**. Это идеально для объединения архивов или сравнения когорт.',
      },
      {
        type: 'life',
        text: 'Как две колоды карт: **UNION ALL** просто кладёт одну стопку на другую, **UNION** выкидывает одинаковые карты, а **EXCEPT** оставляет только то, чего нет во второй колоде.',
      },
      { type: 'image', image: 'da-union-sets', caption: 'UNION ALL заметно быстрее UNION, потому что не тратит время на сортировку и дедупликацию.' },
      {
        type: 'list',
        items: [
          'Оба запроса обязаны иметь **одинаковое число колонок** и совместимые типы.',
          'Имена столбцов результата берутся из **самого первого SELECT**.',
          'Если дубли не мешают или их точно нет, всегда выбирай `UNION ALL`.',
        ],
      },
      {
        type: 'term',
        term: 'EXCEPT (в Oracle — MINUS)',
        text: 'Возвращает строки, которые есть в первом запросе, но отсутствуют во втором. Отличный способ быстро найти, какие ID потерялись между витринами.',
      },
      {
        type: 'think',
        question: 'Ты склеиваешь архив заказов за 2024 и 2025 годы, где ID точно не пересекаются. Почему лучше написать `UNION ALL`, а не `UNION`?',
        answer: '`UNION ALL` не делает лишнюю дорогую операцию удаления дублей, поэтому отработает намного быстрее на миллионах строк.',
      },
    ],
    takeaways: [
      'По умолчанию предпочитай `UNION ALL` вместо `UNION` ради скорости.',
      'Проверяй порядок и типы колонок в обоих запросах перед объединением.',
      'Используй `EXCEPT` и `INTERSECT` для быстрой сверки двух списков пользователей.',
    ],
    sources: [
      { title: 'PostgreSQL: Combining Queries', url: 'https://www.postgresql.org/docs/current/queries-union.html' },
      { title: 'Mode: SQL UNION', url: 'https://mode.com/sql-tutorial/sql-union/' },
    ],
    practice: ['dajn-037', 'dajn-038', 'dajn-039'],
  },
  {
    id: 'dajn-cte',
    track: 'da-sql-joins',
    title: 'CTE, подзапросы и EXISTS',
    description: 'Как превращать запутанный SQL в понятную историю шаг за шагом.',
    topics: ['CTE, подзапросы и EXISTS'],
    blocks: [
      {
        type: 'p',
        text: 'Вложенные подзапросы читаются изнутри наружу, как матрёшка. Конструкция **CTE (`WITH ... AS`)** раскладывает сложную задачу на аккуратные именованные шаги сверху вниз.',
      },
      {
        type: 'life',
        text: 'Это как хороший рецепт: сначала отдельно «нарежь овощи», потом «обжарь соус», и в конце «смешай всё в тарелке». Коллега поймёт такой запрос с первого взгляда.',
      },
      { type: 'image', image: 'da-cte-flow', caption: 'Именованные CTE упрощают ревью, отладку и повторное использование логики.' },
      {
        type: 'list',
        items: [
          'Один CTE = один логический шаг (`clean_orders`, `paid_users`, `final`).',
          'Оператор **`EXISTS`** проверяет наличие строки и безопасен при `NULL` (в отличие от `NOT IN`).',
          'Запятая ставится между CTE, а **перед финальным SELECT запятой нет**.',
        ],
      },
      {
        type: 'term',
        term: 'Common Table Expression (CTE)',
        text: 'Временный именованный набор строк, который живёт только на время выполнения одного SQL-запроса и задаётся через слово `WITH`.',
      },
      {
        type: 'think',
        question: 'Почему для фильтрации «клиенты без отменённых заказов» `NOT EXISTS` надёжнее `NOT IN`?',
        answer: 'Если в подзапросе для `NOT IN` попадётся хотя бы один `NULL`, весь запрос вернёт ноль строк. `NOT EXISTS` этой проблемы не знает.',
      },
    ],
    takeaways: [
      'Дроби сложный SQL на понятные именованные блоки `WITH` вместо глубокой вложенности.',
      'Для проверки отсутствия совпадений предпочитай `NOT EXISTS` вместо `NOT IN`.',
      'Помни, что `EXISTS` останавливается на первом найденном совпадении, поэтому часто работает быстро.',
    ],
    sources: [
      { title: 'PostgreSQL: WITH Queries (CTE)', url: 'https://www.postgresql.org/docs/current/queries-with.html' },
      { title: 'PostgreSQL: Subquery Expressions', url: 'https://www.postgresql.org/docs/current/functions-subquery.html' },
    ],
    practice: ['dajn-049', 'dajn-050', 'dajn-051'],
  },
];
