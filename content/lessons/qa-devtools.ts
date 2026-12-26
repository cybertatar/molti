import type { Lesson } from '../types';

export const qaDevtoolsLessons: Lesson[] = [
  {
    id: 'qad-elements',
    track: 'qa-devtools',
    title: 'Elements и отладка вёрстки',
    description: 'Box Model, отступы, перекрытия z-index и как проверять состояния :hover и :focus.',
    topics: ['Elements и отладка вёрстки'],
    blocks: [
      { type: 'p', text: 'Кнопка съехала или не нажимается? Вкладка **Elements** в DevTools позволяет залезть внутрь макета и увидеть реальные размеры каждого блока.' },
      {
        type: 'life',
        text: 'Как чертёж комнаты с рулеткой: сразу видно, не налезает ли шкаф на дверной проём и сколько сантиметров осталось до стены.',
      },
      { type: 'h', text: 'Box Model: четыре слоя элемента' },
      {
        type: 'image',
        image: 'qa-dt-boxmodel',
        caption: 'Content (внутри), Padding (воздух), Border (рамка) и Margin (отступ снаружи) объясняют почти любой кривой макет.',
      },
      {
        type: 'think',
        question: 'Кнопка видна, но клик по ней не срабатывает. Как проверить в Elements, не перекрывает ли её невидимый слой?',
        answer: 'Наведи инспектор прямо на центр кнопки: если подсветится другой `div` или прозрачный `overlay`, он перехватывает клики.',
      },
      { type: 'h', text: 'Проверка состояний и длинных строк' },
      {
        type: 'life',
        text: 'Как примерить пальто не только стоя ровно, но и подняв руки: интерфейс надо проверять в `:hover`, `:focus` и с очень длинным текстом.',
      },
      {
        type: 'list',
        items: [
          'Включай **`:hov`** в панели Styles, чтобы зафиксировать `:hover`, `:active` и `:focus-visible`.',
          'Правь текст прямо в DOM (дважды кликни по узлу), чтобы проверить вёрстку на длинном имени.',
        ],
      },
      {
        type: 'think',
        question: 'Ты поправил кривой цвет кнопки в DevTools и увидел, что стало красиво. Сохранится ли правка для других пользователей?',
        answer: 'Нет! Все правки в Elements живут только в твоей вкладке до перезагрузки. Сделай скриншот и передай правку фронтендеру.',
      },
    ],
    takeaways: [
      'Box Model раскладывает любой съехавший отступ на content, padding, border и margin.',
      'Вкладка `:hov` помогает легко проверять состояния фокуса и наведения.',
      'Правки в DevTools временные: они удобны для отладки, но не меняют реальный сайт.',
    ],
    practice: ['qad-001', 'qad-002', 'qad-003'],
    sources: [
      { title: 'Chrome DevTools: View and Change CSS', url: 'https://developer.chrome.com/docs/devtools/css' },
    ],
  },
  {
    id: 'qad-network',
    track: 'qa-devtools',
    title: 'Network: Waterfall и TTFB',
    description: 'Как читать каскад запросов, находить тяжёлые ответы и ловить тормоза на бэкенде.',
    topics: ['Network: Waterfall и TTFB'],
    blocks: [
      { type: 'p', text: 'Страница открывается 5 секунд. Кто виноват: медленный сервер, огромный JS или картинка на 12 МБ? Ответ прячется в **Waterfall**.' },
      {
        type: 'life',
        text: 'Как чек в кафе с отметками времени: «заказ принят в 12:00, кухня готовила 20 минут, официант нёс 1 минуту». Сразу ясно, где узкое место.',
      },
      { type: 'h', text: 'Читаем полоску Waterfall' },
      {
        type: 'image',
        image: 'qa-dt-waterfall',
        caption: 'Длинная зелёная часть (**TTFB**) значит, что думает сервер. Длинная синяя (**Download**) значит, что качается тяжёлый файл.',
      },
      {
        type: 'think',
        question: 'У запроса `/api/catalog` TTFB равен 2 800 мс, а Download всего 5 мс. Где проблема: в интернете юзера или на бэкенде?',
        answer: 'На **бэкенде**! Данные крошечные, но сервер почти 3 секунды собирал ответ (вероятно, тяжёлый SQL без индекса).',
      },
      { type: 'h', text: 'Проверка веса Payload' },
      {
        type: 'life',
        text: 'Зачем везти на велосипеде целый холодильник, если попросили только пачку молока? Лишние поля в JSON тормозят мобильные телефоны.',
      },
      {
        type: 'image',
        image: 'qa-dt-network-payload',
        caption: 'Включай фильтр `Fetch/XHR` и сортируй по Size или Time, чтобы мгновенно найти самых прожорливых.',
      },
      {
        type: 'think',
        question: 'При открытии главной браузер отправляет **40 одинаковых запросов** `/api/profile`. Как назвать этот баг?',
        answer: 'Лишние дублирующие запросы (или N+1). Они забивают канал и создают ненужную нагрузку на сервер.',
      },
    ],
    takeaways: [
      'Зелёный TTFB указывает на время ответа сервера, синий Download на размер файла.',
      'Сортировка по `Size` и `Time` с фильтром `Fetch/XHR` быстро находит узкое место.',
      'Всегда прикладывай cURL или скрин Waterfall к багу о тормозах.',
    ],
    practice: ['qad-006', 'qad-007', 'qad-008'],
    sources: [
      { title: 'Chrome DevTools: Network Reference', url: 'https://developer.chrome.com/docs/devtools/network/reference' },
    ],
  },
  {
    id: 'qad-storage',
    track: 'qa-devtools',
    title: 'Application: Storage и Cookies',
    description: 'localStorage против sessionStorage, куки и как чисто сбрасывать данные сайта.',
    topics: ['Application: Storage и Cookies'],
    blocks: [
      { type: 'p', text: 'Иногда баг повторяется только у одного человека: «у меня корзина не очищается». Причина часто прячется в локальном хранилище браузера.' },
      {
        type: 'life',
        text: '`localStorage` как блокнот на столе (остаётся после закрытия вкладки). `sessionStorage` как стикер на мониторе (стирается вместе с вкладкой).',
      },
      { type: 'h', text: 'Карта хранилищ во вкладке Application' },
      {
        type: 'image',
        image: 'qa-dt-storage',
        caption: 'Здесь лежат Cookies, localStorage, sessionStorage и IndexedDB: можно быстро проверить или очистить всё кнопкой.',
      },
      {
        type: 'think',
        question: 'Пользователь нажал «Выйти», но в `localStorage` остался старый токен или черновик чужого профиля. Это баг?',
        answer: 'Да, и серьёзный! На общем компьютере следующий человек может увидеть чужие данные или чужую сессию.',
      },
      { type: 'h', text: 'Зачем чистить хранилище перед ретестом' },
      {
        type: 'life',
        text: 'Как помыть тарелку перед новым блюдом: старый соус исказит вкус свежей проверки.',
      },
      {
        type: 'term',
        term: 'Clear site data',
        text: 'Кнопка во вкладке Application мгновенно сбрасывает куки, кэш и хранилища только для этого сайта, не трогая остальные вкладки.',
      },
      {
        type: 'think',
        question: 'После нажатия «Выйти» из аккаунта, что обязательно нужно проверить в `localStorage` и `Cookies`?',
        answer: 'Что сессионные токены удалены, а повторное открытие защищённой страницы перебрасывает на экран входа.',
      },
    ],
    takeaways: [
      '`localStorage` живёт между сессиями, `sessionStorage` только внутри одной вкладки.',
      'Секретные токены сессии не стоит класть в `localStorage`: безопаснее `HttpOnly` cookie.',
      'Кнопка `Clear site data` позволяет быстро повторить сценарий «нового пользователя».',
    ],
    practice: ['qad-009', 'qad-010', 'qad-011'],
    sources: [
      { title: 'Chrome DevTools: Application Panel', url: 'https://developer.chrome.com/docs/devtools/storage/localstorage' },
    ],
  },
  {
    id: 'qad-device',
    track: 'qa-devtools',
    title: 'Эмуляция устройств и Throttling',
    description: 'Как проверить медленный 3G, узкий экран и тяжёлые задачи CPU прямо с ноутбука.',
    topics: ['Эмуляция устройств и Throttling'],
    blocks: [
      { type: 'p', text: 'На мощном MacBook и офисном Wi-Fi любой сайт летает. А у пользователя в метро на старом Android интерфейс может зависнуть намертво.' },
      {
        type: 'life',
        text: 'Как проверять куртку не в тёплой комнате, а на морозе с ветром: эмуляция даёт увидеть реальные условия.',
      },
      { type: 'h', text: 'Мобильный режим и медленная сеть' },
      {
        type: 'image',
        image: 'qa-dt-mobile-emul',
        caption: 'Device Toolbar проверяет адаптив под 320–430 px, а Network Throttling имитирует Slow 3G и Offline.',
      },
      {
        type: 'think',
        question: 'Ты проверил макет в режиме iPhone в Chrome. Можно ли полностью отказаться от проверки на реальном телефоне?',
        answer: 'Нельзя! Эмулятор в Chrome не заменяет настоящий движок Safari на iOS, экранную клавиатуру, жесты и реальную память устройства.',
      },
      { type: 'h', text: 'Почему страница «тормозит» при кликах' },
      {
        type: 'life',
        text: 'Если единственный бариста 5 секунд чистит кофемашину, новые заказы в очереди просто стоят. В браузере это **Long Task**.',
      },
      {
        type: 'image',
        image: 'qa-dt-long-task',
        caption: 'Любая задача в главном потоке дольше 50 мс мешает браузеру вовремя отвечать на клики и скролл.',
      },
      {
        type: 'think',
        question: 'Во время медленного `Slow 3G` пользователь дважды нажал кнопку «Оплатить». Какое поведение должно быть правильным?',
        answer: 'Кнопка сразу блокируется (`disabled`) и показывает индикатор загрузки, чтобы не ушёл второй платёж.',
      },
    ],
    takeaways: [
      'Всегда проверяй ключевые сценарии с **Slow 3G** и **Offline**, а не только на быстром Wi-Fi.',
      'Эмуляция в DevTools удобна для вёрстки, но не заменяет реальный iOS и Android.',
      'Задачи CPU дольше 50 мс (Long Tasks) вызывают ощутимые подвисания кликов.',
    ],
    practice: ['qad-013', 'qad-014', 'qad-015'],
    sources: [
      { title: 'Chrome DevTools: Simulate Mobile Devices', url: 'https://developer.chrome.com/docs/devtools/device-mode' },
    ],
  },
];
