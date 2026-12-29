import type { Lesson } from '../types';

export const daPythonPandasLessons: Lesson[] = [
  {
    id: 'dapy-df',
    track: 'da-python-pandas',
    title: 'Анатомия DataFrame в Pandas',
    description: 'Как устроена таблица в Python через понятную аналогию с листом Excel.',
    topics: ['Анатомия DataFrame'],
    blocks: [
      {
        type: 'p',
        text: 'Когда файл перестаёт помещаться в Excel или шаги нужно повторять каждую неделю, на помощь приходит **Pandas**. Это главный рабочий инструмент аналитика в Python.',
      },
      {
        type: 'life',
        text: 'Представь DataFrame как умный лист таблицы: каждая колонка (**Series**) обязана хранить один тип данных, а слева всегда живёт нумерация строк (**index**).',
      },
      { type: 'image', image: 'da-df-anatomy', caption: 'DataFrame состоит из индекса строк и именованных столбцов Series.' },
      { type: 'h', text: 'Из чего состоит DataFrame' },
      {
        type: 'term',
        term: 'Series',
        text: 'Одномерный столбец внутри DataFrame со своим типом данных (dtype) и общим индексом строк.',
      },
      {
        type: 'list',
        items: [
          '`df.head()` показывает первые 5 строк, чтобы осмотреть данные глазами.',
          '`df.info()` выводит типы колонок и сразу подсвечивает пропуски.',
          '`df.describe()` считает среднее, медиану, минимум и максимум.',
          '`df.shape` возвращает размер таблицы: `(строки, столбцы)`.',
        ],
      },
      { type: 'h', text: 'Чтение файлов и типы данных' },
      {
        type: 'p',
        text: 'При чтении `CSV` Pandas угадывает типы сам и часто превращает даты или ID с ведущими нулями в текст (`object`). Для дат сразу передавай `parse_dates=[...]`.',
      },
      {
        type: 'p',
        text: 'Для регулярных выгрузок лучше формат **Parquet (`pd.read_parquet`)**: он сжимает файл в разы, сохраняет типы колонок и читается мгновенно.',
      },
      { type: 'h', text: 'Память и гигиена индекса' },
      {
        type: 'p',
        text: 'Большие таблицы быстро съедают оперативку, если строковые категории (города, статусы) лежат как обычный текст.',
      },
      {
        type: 'list',
        items: [
          '`df.memory_usage(deep=True)` показывает, какая колонка ест больше всех памяти.',
          '`.astype("category")` сжимает повторяющиеся строки в разы.',
          '`reset_index(drop=True)` наводит порядок в нумерации после фильтров и сортировок.',
        ],
      },
      { type: 'h', text: 'Проверь себя на мини-кейсах' },
      {
        type: 'think',
        question: 'Ты загрузил таблицу с ценами, но сумма не считается. Что проверить первым?',
        answer: 'Вывести `df.dtypes` или `df.info()`: цена могла загрузиться как текст из-за запятой или знака рубля.',
      },
      {
        type: 'think',
        question: 'CSV-файл на 500 МБ грузится 20 секунд и теряет типы дат. Какой формат лучше выбрать для регулярной работы в Python?',
        answer: '**Parquet** (`to_parquet` / `read_parquet`): он колоночный, сильно сжимает объём, хранит точные типы данных и читается в разы быстрее CSV.',
      },
    ],
    takeaways: [
      'DataFrame удобно мыслить как типизированный лист Excel со столбцами Series.',
      'Любой новый файл начинай с тройки `head()`, `info()` и `describe()`.',
      'Для повторной работы в Python сохраняй промежуточные таблицы в Parquet.',
      'Проверяй `df.shape` до и после слияния таблиц, чтобы не пропустить дубли.',
    ],
    sources: [
      { title: 'Pandas: Intro to Data Structures', url: 'https://pandas.pydata.org/docs/user_guide/dsintro.html' },
      { title: 'Pandas: 10 Minutes to pandas', url: 'https://pandas.pydata.org/docs/user_guide/10min.html' },
    ],
    practice: ['dapy-001', 'dapy-002', 'dapy-003'],
  },
  {
    id: 'dapy-filter',
    track: 'da-python-pandas',
    title: 'Фильтрация, loc/iloc и маски',
    description: 'Как выбирать нужные строки и колонки без путаницы в индексах и скобках.',
    topics: ['Фильтрация, loc/iloc и маски'],
    blocks: [
      {
        type: 'p',
        text: 'Отбор данных это ежедневная рутина аналитика. В Pandas есть два главных прицела: **`.loc`** (по именам/меткам) и **`.iloc`** (по целочисленным позициям).',
      },
      {
        type: 'life',
        text: 'Представь этаж с квартирами: `.loc["кв_10"]` ищет табличку на двери, а `.iloc[0]` просто открывает самую первую дверь слева.',
      },
      { type: 'image', image: 'da-py-loc-iloc', caption: 'В срезах `.loc[0:3]` правая граница входит, а в `.iloc[0:3]` не входит.' },
      { type: 'h', text: 'loc против iloc: метки и позиции' },
      {
        type: 'p',
        text: 'Главная путаница возникает после фильтрации: таблица хранит **старые метки индекса** (например, `5, 9, 14`). Позиция `0` всё ещё есть, а метки `0` уже нет!',
      },
      { type: 'h', text: 'Булевы маски и побитовые операторы' },
      {
        type: 'term',
        term: 'Булева маска (Boolean Mask)',
        text: 'Столбец из True и False той же длины, что и таблица. Pandas оставляет только строки, где стоит True.',
      },
      {
        type: 'list',
        items: [
          'Булевы маски: `df[(df.city == "SPb") & (df.amt > 100)]` (скобки обязательны!).',
          'Операторы: `&` (И), `|` (ИЛИ), `~` (НЕ) вместо `and`/`or`/`not`.',
          '`.isin(["SPb", "MSK"])` заменяет длинную цепочку условий через `|`.',
          '`.query("amt > 100 and city == \'SPb\'")` удобно читать на сложных фильтрах.',
        ],
      },
      { type: 'h', text: 'Отбор колонок и безопасная запись' },
      {
        type: 'p',
        text: 'Чтобы одновременно отфильтровать строки и выбрать столбцы (или заменить значения), всегда пиши один вызов `.loc[маска, колонки]`.',
      },
      {
        type: 'list',
        items: [
          '**Чистый срез:** `df.loc[df.amt > 100, ["city", "amt"]]`.',
          '**Без цепочек:** избегай `df[mask]["amt"] = 0`, пиши `df.loc[mask, "amt"] = 0`.',
          '**Проверка пропусков:** сравни `df.col.isna()` внутри маски явно.',
        ],
      },
      { type: 'h', text: 'Проверь себя на мини-кейсах' },
      {
        type: 'think',
        question: 'Почему `df[df.a > 1 and df.b < 5]` падает с ValueError?',
        answer: 'Обычный `and` в Python не умеет работать со столбцом целиком. Нужно писать `(df.a > 1) & (df.b < 5)`.',
      },
      {
        type: 'think',
        question: 'После фильтрации в DataFrame остались индексы `5, 9, 14`. Что вернут `df.iloc[0]` и `df.loc[0]`?',
        answer: '`df.iloc[0]` вернёт первую строку (с индексом `5`). А `df.loc[0]` упадёт с `KeyError`, потому что метки `0` в отфильтрованном индексе больше нет!',
      },
    ],
    takeaways: [
      'Всегда оборачивай каждое условие в круглые скобки при использовании `&` и `|`.',
      'Не путай срез `.loc` (включительно) и `.iloc` (последний индекс исключён).',
      'Для фильтрации и замены значений используй один чистый вызов `.loc[mask, col]`.',
      'Для списка значений используй `.isin(...)` вместо десятка условий.',
    ],
    sources: [
      { title: 'Pandas: Indexing and Selecting Data', url: 'https://pandas.pydata.org/docs/user_guide/indexing.html' },
      { title: 'Pandas: query()', url: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.query.html' },
    ],
    practice: ['dapy-013', 'dapy-014', 'dapy-015'],
  },
  {
    id: 'dapy-groupby',
    track: 'da-python-pandas',
    title: 'GroupBy, агрегации и pivot_table',
    description: 'Как сворачивать миллионы строк в понятные отчёты по сегментам.',
    topics: ['GroupBy, агрегации и pivot_table'],
    blocks: [
      {
        type: 'p',
        text: 'Группировка в Pandas работает по принципу **Split-Apply-Combine**: разбить таблицу на пачки, посчитать итог в каждой пачке и склеить результат.',
      },
      {
        type: 'life',
        text: 'Как разложить чеки за месяц в стопки по городам, просуммировать каждую стопку и записать итог в одну короткую сводку.',
      },
      { type: 'image', image: 'da-py-groupby-split', caption: 'Именованная агрегация .agg() сразу даёт чистые имена колонок.' },
      { type: 'h', text: 'Split-Apply-Combine и именованный .agg()' },
      {
        type: 'p',
        text: 'Старайся сразу давать понятные имена новым колонкам внутри `.agg(...)`, чтобы потом не возиться с двухуровневыми заголовками.',
      },
      {
        type: 'list',
        items: [
          '`groupby("city", as_index=False)` оставляет город обычным столбцом.',
          '`.agg(rev=("amount", "sum"), users=("id", "nunique"))` чистый стандарт.',
          '`value_counts(normalize=True)` мгновенно считает доли категорий.',
          '`pivot_table(..., fill_value=0)` строит матрицу как сводная таблица в Excel.',
        ],
      },
      { type: 'h', text: 'transform(): аналог оконных функций SQL' },
      {
        type: 'term',
        term: 'transform()',
        text: 'В отличие от `agg()`, возвращает результат той же длины, что исходная таблица. Удобно для доли заказа внутри своего города.',
      },
      {
        type: 'p',
        text: 'Доля каждого заказа в выручке города пишется одной строкой: `df["share"] = df["amt"] / df.groupby("city")["amt"].transform("sum")`.',
      },
      { type: 'h', text: 'Подводные камни GroupBy и MultiIndex' },
      {
        type: 'p',
        text: 'Три параметра экономят кучу нервов при работе с реальными грязными таблицами.',
      },
      {
        type: 'list',
        items: [
          '**`dropna=False`:** не прячет группу строк, у которых ключ равен `NaN`.',
          '**`as_index=False`:** избавляет от неудобного индекса вместо колонки.',
          '**`observed=True`:** при типе `category` не плодит пустые комбинации групп.',
        ],
      },
      { type: 'h', text: 'Проверь себя на мини-кейсах' },
      {
        type: 'think',
        question: 'Почему после `groupby("city")["amt"].sum()` в таблице исчезли строки, где `city` был `NaN`?',
        answer: 'По умолчанию `dropna=True` прячет группу с пропусками. Чтобы видеть их явно, передавай `dropna=False`.',
      },
      {
        type: 'think',
        question: 'Чем `df.groupby("city")["amt"].transform("mean")` отличается от `df.groupby("city")["amt"].mean()`?',
        answer: '`.mean()` схлопнет таблицу до 1 строки на город (как `GROUP BY`). А `.transform("mean")` вернёт колонку исходной длины, дописав среднее города к каждому заказу (как оконная функция).',
      },
    ],
    takeaways: [
      'Используй именованную агрегацию `.agg(new_col=("col", "func"))` вместо старых словарей.',
      'Используй `.transform()` как быстрый аналог SQL `OVER (PARTITION BY ...)`.',
      'Передавай `dropna=False`, когда важно не потерять строки с пропусками в ключе.',
      'Для быстрой кросс-таблицы бери `pivot_table` или `pd.crosstab`.',
    ],
    sources: [
      { title: 'Pandas: Group By (Split-Apply-Combine)', url: 'https://pandas.pydata.org/docs/user_guide/groupby.html' },
      { title: 'Pandas: Reshaping and Pivot Tables', url: 'https://pandas.pydata.org/docs/user_guide/reshaping.html' },
    ],
    practice: ['dapy-025', 'dapy-026', 'dapy-027'],
  },
  {
    id: 'dapy-merge',
    track: 'da-python-pandas',
    title: 'Merge, concat и объединение таблиц',
    description: 'Как склеивать файлы и соединять таблицы по ключам без размножения строк.',
    topics: ['Merge, concat и объединение таблиц'],
    blocks: [
      {
        type: 'p',
        text: 'На практике данные редко лежат в одном файле. **`pd.merge`** работает как SQL JOIN по ключу, а **`pd.concat`** просто дописывает таблицы друг к другу.',
      },
      {
        type: 'life',
        text: '`concat` это сложить листы за январь и февраль в одну стопку. `merge` это подтянуть к каждому заказу имя клиента из справочника.',
      },
      { type: 'image', image: 'da-py-merge-concat', caption: 'Выбирай merge для связи по ключу и concat для склейки однотипных выгрузок.' },
      { type: 'h', text: 'pd.merge против pd.concat' },
      {
        type: 'p',
        text: 'Эти две функции закрывают почти все задачи сборки датасета в Python.',
      },
      {
        type: 'list',
        items: [
          '`how="left"` сохраняет все строки левой таблицы (самый частый выбор).',
          '`indicator=True` добавляет колонку `_merge` (`both`, `left_only`, `right_only`).',
          '`pd.concat([jan, feb], ignore_index=True)` сбрасывает индекс без дублей.',
        ],
      },
      { type: 'h', text: 'Защита от размножения строк (validate)' },
      {
        type: 'term',
        term: 'Fan-out (размножение строк)',
        text: 'Ошибка слияния, когда дубликаты в ключе справочника незаметно умножают строки и завышают итоговую выручку.',
      },
      {
        type: 'p',
        text: 'Добавь **`validate="many_to_one"`** (или `"one_to_one"`). Если в справочнике затерялся дубль ключа, Pandas мгновенно упадёт с понятной ошибкой вместо тихой порчи сумм.',
      },
      { type: 'h', text: 'Разные имена ключей, суффиксы и типы' },
      {
        type: 'p',
        text: 'В реальных выгрузках колонки часто называются по-разному (`id` и `user_id`), а одинаковые неключевые поля получают некрасивые суффиксы `_x` и `_y`.',
      },
      {
        type: 'list',
        items: [
          '**`left_on` / `right_on`:** склейка по колонкам с разными именами.',
          '**`suffixes=("_ord", "_usr")`:** понятные суффиксы для одинаковых имён.',
          '**Единый dtype:** приведи ключи к одному типу (`int64` или `str`) до `merge`.',
        ],
      },
      { type: 'h', text: 'Проверь себя на мини-кейсах' },
      {
        type: 'think',
        question: 'После `left merge` таблица заказов выросла с 10 000 до 12 400 строк. В чём причина?',
        answer: 'В правой таблице есть неуникальные значения ключа соединения: один заказ склеился сразу с несколькими записями.',
      },
      {
        type: 'think',
        question: '`pd.merge` упал с ошибкой `merging on int64 and object columns`. В чём причина и как починить?',
        answer: 'В одной таблице ID хранится числом (`105`), а в другой текстом (`"105"`). Приведи оба ключа к одному типу (например, `.astype("str")` или `pd.to_numeric`) до слияния.',
      },
    ],
    takeaways: [
      'Всегда проверяй `len(df)` до и после `pd.merge`.',
      'Используй `validate="many_to_one"` или `"one_to_one"` как встроенную страховку.',
      'Сразу задавай читаемые `suffixes` и проверяй совпадение типов ключей.',
      'В `pd.concat` по строкам передавай `ignore_index=True`, чтобы не копить дубли индексов.',
    ],
    sources: [
      { title: 'Pandas: Merge, join, concatenate', url: 'https://pandas.pydata.org/docs/user_guide/merging.html' },
      { title: 'Pandas: merge() API', url: 'https://pandas.pydata.org/docs/reference/api/pandas.merge.html' },
    ],
    practice: ['dapy-037', 'dapy-038', 'dapy-039'],
  },
  {
    id: 'dapy-clean-viz',
    track: 'da-python-pandas',
    title: 'Очистка, даты, векторизация и графики',
    description: 'Как быстро чистить таблицы, работать со временем и не писать медленные циклы.',
    topics: ['Очистка, даты, векторизация и графики'],
    blocks: [
      {
        type: 'p',
        text: 'Настоящая сила Pandas раскрывается в **векторизации**: операции сразу над всем столбцом работают на скорости C и в десятки раз быстрее Python-циклов.',
      },
      {
        type: 'life',
        text: 'Как красить забор: `iterrows()` красит по одной штакетине кисточкой, а векторизация проходит краскопультом сразу по всему пролёту.',
      },
      {
        type: 'compare',
        bad: 'da-py-clean-bad',
        good: 'da-py-clean-good',
        caption: 'Избегай iterrows() и всегда делай .copy() перед изменением отфильтрованной таблицы.',
      },
      { type: 'h', text: 'Векторизация вместо циклов iterrows()' },
      {
        type: 'p',
        text: 'Обычный цикл по 200 тысячам строк работает секунды или минуты, тогда как векторизованный столбец отрабатывает за миллисекунды.',
      },
      {
        type: 'list',
        items: [
          '`np.where(cond, a, b)` быстрый аналог простого `CASE WHEN` в одну строку.',
          '`np.select(conditions, choices, default=...)` для нескольких условий.',
          'Аксессоры `.dt` (даты) и `.str` (текст) работают сразу со всем столбцом.',
        ],
      },
      { type: 'h', text: 'Очистка пропусков, дублей и дат' },
      {
        type: 'p',
        text: 'Перед любым расчётом пробегись по стандартной тройке: даты, пропуски и дубликаты по ключу.',
      },
      {
        type: 'list',
        items: [
          '`pd.to_datetime(s, errors="coerce")` превращает битые даты в `NaT` без падения.',
          '`df.isna().sum()` сразу показывает, сколько пропусков в каждой колонке.',
          '`drop_duplicates(subset=["order_id"], keep="last")` чистит дубли по ID.',
        ],
      },
      { type: 'h', text: 'SettingWithCopyWarning и быстрая разведка' },
      {
        type: 'term',
        term: 'SettingWithCopyWarning',
        text: 'Предупреждение Pandas о том, что вы меняете временную копию среза и правка может не попасть в исходную таблицу.',
      },
      {
        type: 'p',
        text: 'Просто ставь `.copy()` после фильтрации (или пиши цепочки через `.assign()`), а для быстрого осмотра распределений хватит `df["col"].plot(kind="hist")`.',
      },
      { type: 'h', text: 'Проверь себя на мини-кейсах' },
      {
        type: 'think',
        question: 'Нужно сгруппировать заказы по неделям и посчитать сумму. Что удобнее: цикл по датам или `resample`?',
        answer: '`resample("W").sum()` на datetime-индексе или `.dt.to_period("W")`: намного короче, чище и быстрее.',
      },
      {
        type: 'think',
        question: 'В таблице 200 000 строк, и аналитик написал `for i, row in df.iterrows()` для расчёта скидки по условию. Чем заменить цикл?',
        answer: 'Векторизованным **`np.where`** (для одного условия) или **`np.select`** (для нескольких веток). Код станет короче и ускорится в десятки раз.',
      },
    ],
    takeaways: [
      'Заменяй `iterrows()` на векторизованные операции (`np.where`, `np.select`, `.str`, `.dt`).',
      'Ставь `.copy()` после фильтрации, если собираешься менять колонки в новом DataFrame.',
      'Разбирай битые даты через `pd.to_datetime(..., errors="coerce")` и проверяй число `NaT`.',
      'Для быстрой разведки графиками хватает `.plot(kind="hist"|"bar"|"line")` или Seaborn.',
    ],
    sources: [
      { title: 'Pandas: Time Series / Date Functionality', url: 'https://pandas.pydata.org/docs/user_guide/timeseries.html' },
      { title: 'Pandas: Working with Text Data', url: 'https://pandas.pydata.org/docs/user_guide/text.html' },
    ],
    practice: ['dapy-049', 'dapy-050', 'dapy-051'],
  },
];
