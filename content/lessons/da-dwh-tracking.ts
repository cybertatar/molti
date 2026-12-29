import type { Lesson } from '../types';

export const daDwhTrackingLessons: Lesson[] = [
  {
    id: 'dadwh-olap',
    track: 'da-dwh-tracking',
    title: 'OLTP, OLAP и колоночные БД',
    description: 'Почему аналитику нельзя запускать на боевой базе приложения.',
    topics: ['OLTP, OLAP и колоночные БД'],
    blocks: [
      {
        type: 'p',
        text: 'Боевая база сайта оптимизирована под миллионы мелких операций («сохранить один заказ»). Аналитический запрос на год истории может легко **положить прод**, если гонять его там же.',
      },
      {
        type: 'life',
        text: 'OLTP — это касса в магазине, которая быстро пробивает один чек. OLAP — это архив бухгалтерии, где удобно за секунду сложить всю выручку за год.',
      },
      { type: 'image', image: 'da-dwh-oltp-olap', caption: 'OLAP-системы (ClickHouse, BigQuery, Snowflake) хранят данные по колонкам и сжимают их.' },
      {
        type: 'list',
        items: [
          '**OLTP (PostgreSQL, MySQL):** строчное хранение, быстрый INSERT/UPDATE отдельных записей.',
          '**OLAP (ClickHouse, BigQuery):** колоночное хранение, быстрые `SUM`/`GROUP BY` по миллионам строк.',
          '**Экономия ввода-вывода:** колоночная БД читает только нужные столбцы, игнорируя остальные 50.',
          '**DWH:** единое аналитическое хранилище, куда стекаются копии из всех сервисов.',
        ],
      },
      {
        type: 'term',
        term: 'Колоночное хранение',
        text: 'Способ записи таблицы на диск, где значения одного столбца лежат рядом. Позволяет отлично сжимать данные и быстро агрегировать.',
      },
      {
        type: 'think',
        question: 'Почему `SELECT * LIMIT 100000` в ClickHouse часто намного тяжелее, чем `SELECT SUM(price)`?',
        answer: 'Потому что `SELECT *` заставляет прочитать и склеить абсолютно все колонки с диска, а сумма читает лишь один узкий столбец `price`.',
      },
    ],
    takeaways: [
      'Тяжёлые аналитические запросы гоняй в DWH/OLAP, а не в боевой базе приложения.',
      'В колоночных БД всегда перечисляй нужные колонки вместо `SELECT *`.',
      'Партиционирование по дате ускоряет чтение нужного периода в разы.',
    ],
    sources: [
      { title: 'ClickHouse Docs: Column-Oriented', url: 'https://clickhouse.com/docs/en/intro' },
      { title: 'Google BigQuery Docs', url: 'https://cloud.google.com/bigquery/docs/introduction' },
    ],
    practice: ['dadwh-001', 'dadwh-002', 'dadwh-003'],
  },
  {
    id: 'dadwh-star',
    track: 'da-dwh-tracking',
    title: 'Схемы данных: звезда, снежинка и слои',
    description: 'Как организовать таблицы фактов, справочники и слои Raw -> Staging -> Marts.',
    topics: ['Схемы данных: звезда, снежинка и слои'],
    blocks: [
      {
        type: 'p',
        text: 'В хорошем хранилище таблицы не свалены в одну кучу. Их раскладывают по **слоям зрелости** и связывают в понятные для бизнеса витрины.',
      },
      {
        type: 'life',
        text: 'Как на кухне ресторана: в кладовой сырые продукты (Raw), на столе чищеная нарезка (Staging), а в меню готовое блюдо для гостя (Marts).',
      },
      { type: 'image', image: 'da-dwh-star-schema', caption: 'В схеме «Звезда» таблица фактов находится в центре, а справочники (dim) подключены вокруг.' },
      {
        type: 'list',
        items: [
          '**Fact (`fct_orders`):** события и метрики (сумма, количество, дата, внешние ключи).',
          '**Dimension (`dim_users`):** справочники с описанием сущностей (город, тариф, канал).',
          '**Звезда vs Снежинка:** в звезде справочники денормализованы (меньше JOIN, быстрее BI).',
          '**SCD Type 2:** хранит историю изменений (`valid_from`, `valid_to`, `is_current`).',
        ],
      },
      {
        type: 'term',
        term: 'SCD Type 2',
        text: 'Slowly Changing Dimension — при смене города или тарифа клиента старая строка закрывается датой, а новая добавляется ниже.',
      },
      {
        type: 'think',
        question: 'Пользователь сменил тариф с Free на Pro 1 апреля. Как сохранить правду о мартовских продажах?',
        answer: 'Хранить справочник пользователей по SCD Type 2 и джойнить заказ к той версии тарифа, которая действовала на дату покупки.',
      },
    ],
    takeaways: [
      'Чётко разделяй слои Raw (сырые), Staging (чистые) и Marts (готовые витрины для BI).',
      'Для аналитики и дашбордов схема «Звезда» обычно удобнее и быстрее «Снежинки».',
      'Если важна история атрибутов, проси инженеров делать SCD Type 2.',
    ],
    sources: [
      { title: 'Kimball Group: Star Schema', url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/' },
      { title: 'dbt Docs: Structuring Projects', url: 'https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview' },
    ],
    practice: ['dadwh-013', 'dadwh-014', 'dadwh-015'],
  },
  {
    id: 'dadwh-etl',
    track: 'da-dwh-tracking',
    title: 'ETL/ELT, dbt и оркестрация Airflow',
    description: 'Как данные автоматически приезжают в витрины каждое утро без ручных скриптов.',
    topics: ['ETL/ELT, dbt и оркестрация Airflow'],
    blocks: [
      {
        type: 'p',
        text: 'В современном стеке чаще используют **ELT**: сначала быстро загрузить сырые данные в хранилище, а потом трансформировать их прямо внутри DWH с помощью SQL и **dbt**.',
      },
      {
        type: 'life',
        text: 'Airflow — это дирижёр оркестра: он следит, чтобы скрипки (загрузка) закончились раньше, чем вступят трубы (витрина) и барабаны (обновление дашборда).',
      },
      { type: 'image', image: 'da-dwh-elt-dag', caption: 'DAG задаёт порядок задач, зависимости, расписание и автоматические тесты качества.' },
      {
        type: 'list',
        items: [
          '**ETL vs ELT:** в ELT тяжёлая трансформация живёт внутри мощного облачного DWH.',
          '**dbt:** версионирует SQL-модели в Git, строит документацию и гоняет тесты (`unique`, `not_null`).',
          '**DAG (Airflow):** направленный ациклический граф задач с зависимостями и ретраями.',
          '**Идемпотентность:** повторный запуск задачи за тот же день даёт тот же результат без дублей.',
        ],
      },
      {
        type: 'term',
        term: 'Идемпотентность',
        text: 'Свойство пайплайна: сколько бы раз ни перезапустили расчёт за 5 мая, в таблице окажется ровно один чистый комплект данных за 5 мая.',
      },
      {
        type: 'think',
        question: 'Пайплайн упал на середине в 03:00 ночи и запустился снова. Как избежать задвоенных строк?',
        answer: 'Сделать шаг идемпотентным: сначала удалить партицию за нужную дату (или использовать overwrite/merge), потом записать заново.',
      },
    ],
    takeaways: [
      'Используй dbt для версионирования, документации и автотестов ключевых витрин.',
      'Проектируй задачи в Airflow идемпотентными, чтобы безопасно делать backfill.',
      'Ставь тесты `not_null` и `unique` на первичные ключи прямо в пайплайне.',
    ],
    sources: [
      { title: 'dbt Docs: What is dbt?', url: 'https://docs.getdbt.com/docs/introduction' },
      { title: 'Apache Airflow Docs: DAGs', url: 'https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html' },
    ],
    practice: ['dadwh-025', 'dadwh-026', 'dadwh-027'],
  },
  {
    id: 'dadwh-tracking',
    track: 'da-dwh-tracking',
    title: 'Трекинг событий и таксономия',
    description: 'Как проектировать план разметки, чтобы не гадать, что значит событие btn_click_2.',
    topics: ['Трекинг событий и таксономия'],
    blocks: [
      {
        type: 'p',
        text: 'Качество любой продуктовой аналитики ограничено качеством **событийного трекинга**. Плохая разметка превращает построение простой воронки в детектив.',
      },
      {
        type: 'life',
        text: 'Как подписи на коробках при переезде: «разное 1» ничего не говорит, а «Кухня: кружки и чайник» позволяет найти нужное за секунду.',
      },
      {
        type: 'compare',
        bad: 'da-dwh-track-bad',
        good: 'da-dwh-track-good',
        caption: 'Единая схема `object_action` и типизированные свойства делают события понятными всей команде.',
      },
      {
        type: 'list',
        items: [
          '**Формат имени:** `object_action` в snake_case (`cart_item_added`, `checkout_completed`).',
          '**Свойства (properties):** детали события (`price`, `currency`, `platform`, `source`).',
          '**Клиент vs Сервер:** UI-клики шлём с клиента, а деньги и статусы заказов — строго с сервера.',
          '**Tracking Plan:** живая таблица с именем, триггером, свойствами и владельцем события.',
        ],
      },
      {
        type: 'term',
        term: 'Таксономия событий',
        text: 'Единый стандарт именования событий и их атрибутов во всём продукте (iOS, Android, Web и backend).',
      },
      {
        type: 'think',
        question: 'Почему событие `payment_succeeded` нельзя слать только из браузера клиента?',
        answer: 'AdBlock, потеря связи или закрытая вкладка скроют часть реальных оплат. Деньги надёжно фиксирует только сервер.',
      },
    ],
    takeaways: [
      'Договорись о едином формате `object_action` и snake_case до разработки фичи.',
      'Критичные бизнес-события (оплаты, регистрации) логируй на сервере.',
      'Не плоди сто похожих событий: одно событие `button_clicked` + свойство `button_name` часто лучше.',
    ],
    sources: [
      { title: 'Amplitude: Data Taxonomy Playbook', url: 'https://amplitude.com/blog/data-taxonomy' },
      { title: 'Segment: Tracking Plan Guide', url: 'https://segment.com/academy/collecting-data/naming-conventions-for-clean-data/' },
    ],
    practice: ['dadwh-037', 'dadwh-038', 'dadwh-039'],
  },
  {
    id: 'dadwh-id-quality',
    track: 'da-dwh-tracking',
    title: 'Идентификация, сессии и свежесть данных',
    description: 'Как склеивать гостей, считать сессии и учитывать поздно пришедшие события.',
    topics: ['Идентификация, сессии и свежесть данных'],
    blocks: [
      {
        type: 'p',
        text: 'Реальный пользователь приходит сначала как **анонимный гость**, потом логинится, уходит в метро без сети и возвращается с другого телефона. Аналитика должна аккуратно собрать этот путь.',
      },
      {
        type: 'life',
        text: 'Как гардеробный номерок в театре: пока вы не назвали имя, вас знают по номерку (`anonymous_id`). После регистрации система связывает оба билета.',
      },
      { type: 'image', image: 'da-dwh-id-stitch', caption: 'Храни время в UTC, фильтруй ботов и настраивай склейку anonymous_id -> user_id.' },
      {
        type: 'list',
        items: [
          '**Identity stitching:** связывание `anonymous_id` с `user_id` после входа или регистрации.',
          '**Часовой пояс:** в DWH всё время хранят в **UTC**; локальный пояс нужен только при показе.',
          '**Сессия:** группа событий одного юзера с паузой не более 30 минут (стандарт).',
          '**Late-arriving data:** события из офлайн-приложения могут долететь через несколько дней.',
        ],
      },
      {
        type: 'term',
        term: 'Late-arriving data',
        text: 'События, у которых время совершения (`event_time`) заметно раньше времени попадания в базу (`ingested_at`).',
      },
      {
        type: 'think',
        question: 'Почему вчерашняя выручка в дашборде вдруг выросла на +1% сегодня утром?',
        answer: 'Из-за поздно дошедших событий или ночного пересчёта (lookback window) инкрементальной модели в dbt.',
      },
    ],
    takeaways: [
      'Всегда храни временные метки в UTC и документируй правило нарезки сессий.',
      'В инкрементальных моделях оставляй окно перезаписи (lookback 2–3 дня) для поздних событий.',
      'Не забывай фильтровать тестовые аккаунты, краулеры и ботов на слое Staging.',
    ],
    sources: [
      { title: 'Segment: Identity Resolution', url: 'https://segment.com/docs/connections/spec/identify/' },
      { title: 'dbt Docs: Incremental Models', url: 'https://docs.getdbt.com/docs/build/incremental-models' },
    ],
    practice: ['dadwh-049', 'dadwh-050', 'dadwh-051'],
  },
];
