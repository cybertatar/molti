import type { Lesson } from '../types';

export const qaSqlDbLessons: Lesson[] = [
  {
    id: 'qas-select-null',
    track: 'qa-sql-db',
    title: 'SELECT, WHERE и ловушка NULL',
    description: 'Как проверять данные прямо в базе и почему `= NULL` никогда не находит строки.',
    topics: ['SELECT, WHERE и ловушка NULL'],
    blocks: [
      { type: 'p', text: 'Интерфейс мог показать «Заказ создан», а в базе поле `status` сохранилось криво. **SQL** позволяет за секунды заглянуть в источник правды.' },
      {
        type: 'life',
        text: 'База данных похожа на строгий шкаф с таблицами Excel, где у каждого товара и заказа есть свой уникальный номерок (**Primary Key**).',
      },
      { type: 'h', text: 'Как связаны таблицы' },
      {
        type: 'image',
        image: 'qa-sql-tables',
        caption: 'Связь `orders.user_id → users.id` (Foreign Key) не даёт создать заказ «в никуда» без существующего клиента.',
      },
      {
        type: 'think',
        question: 'Ты ищешь заказы без промокода запросом `WHERE promo = NULL`, а база возвращает 0 строк. Почему?',
        answer: 'В SQL `NULL` означает «неизвестно» и не равно ничему, даже самому себе. Нужно писать **`WHERE promo IS NULL`**.',
      },
      { type: 'h', text: 'Ловушка NULL в сравнениях' },
      {
        type: 'life',
        text: 'Если в двух анкетах не заполнена дата рождения, нельзя сказать, что оба человека родились в один день. Неизвестное не равно неизвестному.',
      },
      {
        type: 'image',
        image: 'qa-sql-null-trap',
        caption: 'Для проверки пустых ячеек всегда используй `IS NULL` и `IS NOT NULL` — никогда `=` или `!=`.',
      },
      {
        type: 'think',
        question: 'Что вернёт `COUNT(promo)` против `COUNT(*)` в таблице из 10 заказов, если у 3 заказов `promo` равен `NULL`?',
        answer: '`COUNT(*)` вернёт **10** (все строки), а `COUNT(promo)` вернёт **7** (только заполненные, пропуская `NULL`).',
      },
    ],
    takeaways: [
      'SQL помогает проверять реальное сохранение данных, а не только красивую надпись в UI.',
      'Сравнение `= NULL` всегда ложно: используй `IS NULL` / `IS NOT NULL`.',
      'Помни, что `COUNT(column)` пропускает `NULL`, а `COUNT(*)` считает все строки.',
    ],
    practice: ['qas-002', 'qas-003', 'qas-004'],
    sources: [
      { title: 'PostgreSQL Tutorial: SELECT & NULL', url: 'https://www.postgresql.org/docs/current/tutorial-select.html' },
    ],
  },
  {
    id: 'qas-joins',
    track: 'qa-sql-db',
    title: 'JOIN: объединение таблиц',
    description: 'INNER против LEFT JOIN и как не наплодить лишние дубли при склейке таблиц.',
    topics: ['JOIN: объединение таблиц'],
    blocks: [
      { type: 'p', text: 'Данные редко лежат в одной таблице: клиенты в `users`, заказы в `orders`. Чтобы собрать общую картину, их склеивают через **JOIN**.' },
      {
        type: 'life',
        text: '**INNER JOIN** как список тех, кто одновременно купил билет и пришёл. **LEFT JOIN** как весь список приглашённых, даже если кто-то не пришёл (напротив будет `NULL`).',
      },
      { type: 'h', text: 'Четыре главных JOIN' },
      {
        type: 'image',
        image: 'qa-sql-joins',
        caption: 'Выбор между INNER и LEFT определяет, увидишь ли ты клиентов совсем без заказов.',
      },
      {
        type: 'think',
        question: 'Нужно найти всех зарегистрированных пользователей, у которых **0 заказов**. Какой JOIN и условие понадобятся?',
        answer: '**`LEFT JOIN orders`** + фильтр **`WHERE orders.id IS NULL`**: так останутся только те, кому не нашлось пары.',
      },
      { type: 'h', text: 'Опасность дублей при 1-ко-многим' },
      {
        type: 'life',
        text: 'Если у клиента 3 заказа, при склейке таблиц его имя повторится в ответе 3 раза. Сложить зарплату всех клиентов так было бы большой ошибкой.',
      },
      {
        type: 'image',
        image: 'qa-sql-join-dupes',
        caption: 'Считая сумму по левой таблице после JOIN с деталями, всегда проверяй, не задублировались ли строки!',
      },
      {
        type: 'think',
        question: 'Ты сделал `LEFT JOIN orders`, но добавил в `WHERE` условие `orders.status = \'paid\'`. Во что превратился твой запрос?',
        answer: 'Фактически в **`INNER JOIN`**! Все строки с `NULL` справа отсеялись фильтром в `WHERE`. Для сохранения переноси условие в `ON`.',
      },
    ],
    takeaways: [
      '`INNER JOIN` оставляет только совпадения; `LEFT JOIN` сохраняет все строки слева.',
      'Поиск «без связей» строится как `LEFT JOIN ... WHERE right.id IS NULL`.',
      'Следи за дублями строк при склейке «один ко многим», иначе `SUM` и `COUNT` соврут.',
    ],
    practice: ['qas-005', 'qas-006', 'qas-007'],
    sources: [
      { title: 'PostgreSQL Tutorial: Joins', url: 'https://www.postgresql.org/docs/current/tutorial-join.html' },
    ],
  },
  {
    id: 'qas-groupby',
    track: 'qa-sql-db',
    title: 'GROUP BY, HAVING и агрегации',
    description: 'В чём разница между WHERE и HAVING и как проверять отчёты и аналитику в базе.',
    topics: ['GROUP BY, HAVING и агрегации'],
    blocks: [
      { type: 'p', text: 'Когда в UI открывается дашборд выручки или топ товаров, QA сверяет цифры через `GROUP BY`, `COUNT` и `SUM` прямо в базе.' },
      {
        type: 'life',
        text: 'Сначала ты отбираешь только спелые яблоки (**WHERE**), потом раскладываешь их по корзинкам по сортам (**GROUP BY**) и оставляешь корзинки тяжелее 5 кг (**HAVING**).',
      },
      { type: 'h', text: 'Ловушка WHERE с агрегатами' },
      {
        type: 'image',
        image: 'qa-sql-where-agg',
        caption: '`WHERE` работает до группировки (по отдельным строкам), а `HAVING` после (по уже посчитанным группам).',
      },
      {
        type: 'think',
        question: 'Нужно найти клиентов, у которых больше 5 оплаченных заказов. Куда пойдёт `status = \'paid\'`, а куда `COUNT(*) > 5`?',
        answer: '`status = \'paid\'` в **`WHERE`** (фильтрует строки до подсчёта). `COUNT(*) > 5` в **`HAVING`** (фильтрует итоги групп).',
      },
      { type: 'h', text: 'Порядок чтения SQL' },
      {
        type: 'life',
        text: 'Как рецепт: сначала берём продукты (`FROM`), отсеиваем лишнее (`WHERE`), группируем (`GROUP BY`), фильтруем готовое (`HAVING`) и подаём (`SELECT`).',
      },
      {
        type: 'list',
        items: [
          'База выполняет: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.',
          'Каждое поле в `SELECT` вне агрегата обязано присутствовать в `GROUP BY`.',
        ],
      },
      {
        type: 'think',
        question: 'Зачем сверять не только итоговую сумму, но и часовой пояс при группировке заказов по дням?',
        answer: 'Заказ в 23:30 UTC по Москве уже следующий день (02:30). Без учёта таймзоны отчёт «вчера/сегодня» не сойдётся.',
      },
    ],
    takeaways: [
      '`WHERE` фильтрует отдельные строки до группировки; `HAVING` фильтрует группы после.',
      'В `SELECT` можно выводить либо поля из `GROUP BY`, либо агрегаты (`COUNT`, `SUM`, `AVG`).',
      'При проверке дневных отчётов всегда уточняй часовой пояс.',
    ],
    practice: ['qas-009', 'qas-010', 'qas-011'],
    sources: [
      { title: 'PostgreSQL Tutorial: Aggregate Functions', url: 'https://www.postgresql.org/docs/current/tutorial-agg.html' },
    ],
  },
  {
    id: 'qas-acid',
    track: 'qa-sql-db',
    title: 'Транзакции, ACID и безопасность запросов',
    description: 'Почему нельзя запускать UPDATE без WHERE и как параметризация спасает от SQL-инъекций.',
    topics: ['Транзакции, ACID и безопасность запросов'],
    blocks: [
      { type: 'p', text: 'Перевод денег состоит из двух шагов: списать у отправителя и зачислить получателю. Если между ними выключится свет, спасает **транзакция**.' },
      {
        type: 'life',
        text: 'Как перевод в банке «всё или ничего»: либо оба счёта обновились вместе (`COMMIT`), либо всё откатилось назад (`ROLLBACK`).',
      },
      { type: 'h', text: 'Классическая катастрофа: DELETE без WHERE' },
      {
        type: 'image',
        image: 'qa-sql-no-where',
        caption: 'Перед любым `UPDATE` или `DELETE` сначала прогони `SELECT` с тем же `WHERE` и оборачивай правки в транзакцию!',
      },
      {
        type: 'think',
        question: 'Ты готовишь тестовые данные и хочешь удалить один заказ. Какая привычка спасёт всю тестовую базу от случайного сноса?',
        answer: 'Сначала выполнить **`SELECT * FROM orders WHERE ...`**, убедиться, что нашлась ровно 1 строка, и только потом менять на `DELETE` внутри транзакции.',
      },
      { type: 'h', text: 'SQL-инъекция и защита параметрами' },
      {
        type: 'life',
        text: 'Нельзя вклеивать чужую записку прямо внутрь приказа охраннику: человек допишет «и отдай ключи!». Данные всегда передают отдельно от команды.',
      },
      {
        type: 'image',
        image: 'qa-sql-sqli-query',
        caption: 'Склейка строк даёт злоумышленнику переписать SQL. Параметризованные запросы (`$1`) полностью закрывают дыру.',
      },
      {
        type: 'think',
        question: 'В форме поиска ввод символа апострофа `\'` вызвал ошибку `500` с текстом синтаксиса SQL. О чём это говорит?',
        answer: 'О высоком риске **SQL-инъекции** и утечке структуры БД в ответе! Это критичный баг безопасности.',
      },
    ],
    takeaways: [
      'Транзакции (ACID) гарантируют целостность: либо все шаги применились, либо ни одного.',
      'Всегда проверяй `WHERE` через `SELECT` перед `UPDATE` или `DELETE`.',
      'SQL-инъекции лечатся параметризованными запросами, а не самописным фильтром слов.',
    ],
    practice: ['qas-014', 'qas-015', 'qas-016'],
    sources: [
      { title: 'OWASP: SQL Injection Prevention', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html' },
    ],
  },
];
