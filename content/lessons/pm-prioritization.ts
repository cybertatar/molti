import type { Lesson } from '../types';

export const pmPrioritizationLessons: Lesson[] = [
  {
    id: 'pmp-rice',
    track: 'pm-prioritization',
    title: 'RICE и ICE скоринг',
    description: 'Как честно сравнивать идеи по охвату, эффекту, уверенности и трудозатратам.',
    topics: ['RICE и ICE скоринг'],
    blocks: [
      { type: 'p', text: 'Когда в бэклоге 40 хороших идей, спорить «что важнее» на эмоциях бесполезно. Скоринг переводит разговор в понятные оси.' },
      {
        type: 'life',
        text: 'RICE похож на выбор поездки на выходные: сколько друзей поедет (Reach), как круто будет (Impact), уверен ли ты в погоде (Confidence) и сколько часов ехать (Effort).',
      },
      { type: 'h', text: 'Формула RICE от Intercom' },
      {
        type: 'image',
        image: 'pm-rice-formula',
        caption: 'Охват, эффект и уверенность умножаются и делятся на трудозатраты в человеко-месяцах.',
      },
      {
        type: 'term',
        term: 'ICE',
        text: 'Более быстрая версия без отдельного Reach: Impact, Confidence и Ease по шкале 1–10. Удобна для частых Growth-экспериментов.',
      },
      {
        type: 'list',
        items: [
          '**Калибруй данные**: Reach бери из аналитики, Effort оценивает команда.',
          '**Не слепо верь числу**: законы, безопасность и критичный техдолг идут вне формулы.',
          '**Проверяй баланс**: не забивай весь квартал только мелкими задачами.',
        ],
      },
      {
        type: 'think',
        question: 'У идеи огромный Reach и Impact, но Confidence всего 30%. Отдавать её в разработку?',
        answer: 'Нет, сначала отправь её в **Discovery**: короткий прототип или тест быстро поднимет уверенность или сэкономит месяцы кода.',
      },
    ],
    takeaways: [
      'RICE сравнивает ожидаемую пользу с ценой разработки, а не заменяет здравый смысл.',
      'Фиксированные ступени Impact (3, 2, 1, 0.5, 0.25) защищают от ложной точности.',
      'Инициативы с высоким эффектом и низкой уверенностью проверяют дешёвым тестом.',
    ],
    practice: ['pmp-001', 'pmp-003', 'pmp-006'],
    sources: [
      { title: 'Intercom: RICE Simple Prioritization', url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/' },
      { title: 'Sean Ellis: ICE Scoring Model', url: 'https://www.productplan.com/glossary/ice-scoring-model/' },
    ],
  },
  {
    id: 'pmp-kano',
    track: 'pm-prioritization',
    title: 'Модель Кано и MoSCoW',
    description: 'Как отличить базу от вау-эффекта и не объявить все задачи релиза Must have.',
    topics: ['Модель Кано и MoSCoW'],
    blocks: [
      { type: 'p', text: 'Не все полезные фичи одинаково влияют на радость пользователя. Модель Кано помогает не тратить бюджет впустую.' },
      {
        type: 'life',
        text: 'В отеле горячая вода это Must-be (не радует, но её отсутствие бесит), завтрак это Performance, а тёплый круассан в номер это Delighter.',
      },
      { type: 'h', text: 'Три главные кривые Кано' },
      {
        type: 'image',
        image: 'pm-kano-model',
        caption: 'Со временем вау-фичи (Delighters) перетекают в ожидаемые (Performance) и затем в базовые (Must-be).',
      },
      {
        type: 'term',
        term: 'MoSCoW',
        text: 'Деление скоупа релиза на Must have (до 60% ёмкости), Should have, Could have и Won’t have (явно вне рамок цикла).',
      },
      {
        type: 'list',
        items: [
          '**Сначала база**: вау-фичи не спасут продукт, где падает оплата.',
          '**Осторожно с Reverse**: некоторые фичи реально раздражают часть людей.',
          '**Сегментируй ответы**: для B2B и фрилансеров одна фича может быть в разных группах.',
        ],
      },
      {
        type: 'think',
        question: 'На встрече по релизу все стейкхолдеры поставили своим задачам Must have. Что делать?',
        answer: 'Ввести жёсткий лимит: Must have занимает до **~60% ёмкости**. Задайте тест: сломается ли релиз в пятницу без этой задачи?',
      },
    ],
    takeaways: [
      'Must-be нужно сделать надёжным и остановиться: дальше отдача падает.',
      'Вчерашний Delighter завтра становится обязательной нормой рынка.',
      'Буква W (Won’t have) в MoSCoW защищает релиз от бесконечного разрастания.',
    ],
    practice: ['pmp-015', 'pmp-016', 'pmp-018'],
    sources: [
      { title: 'Folding Burritos: Complete Guide to Kano Model', url: 'https://foldingburritos.com/kano-model/' },
      { title: 'Agile Business Consortium: MoSCoW', url: 'https://www.agilebusiness.org/dsdm-project-framework/moscow-prioritisation.html' },
    ],
  },
  {
    id: 'pmp-cod',
    track: 'pm-prioritization',
    title: 'Cost of Delay и WSJF',
    description: 'Как перевести приоритеты в цену недели ожидания и правильно выстроить очередь.',
    topics: ['Cost of Delay и WSJF'],
    blocks: [
      { type: 'p', text: 'Самый честный язык для споров о приоритетах это деньги. **Cost of Delay** показывает, сколько бизнес теряет за каждую неделю простоя фичи.' },
      {
        type: 'life',
        text: 'Если два мастера стоят в очереди, сначала чинят прорванную трубу, а потом красят забор. Промедление по первой задаче стоит в разы дороже.',
      },
      { type: 'h', text: 'WSJF: делим цену задержки на длительность' },
      {
        type: 'image',
        image: 'pm-cod-wsjf',
        caption: 'Короткая задача А с меньшим CoD даёт более высокий WSJF и экономит потери ожидания.',
      },
      {
        type: 'list',
        items: [
          '**User-Business Value**: сколько пользы и денег принесёт фича.',
          '**Time Criticality**: как быстро сгорит выгода, если опоздать.',
          '**Risk Reduction / OE**: снизит ли риск или откроет будущие фичи.',
          '**Job Size**: относительная длительность по Фибоначчи (1, 2, 3, 5, 8).',
        ],
      },
      {
        type: 'term',
        term: 'Профиль Fixed Date',
        text: 'Задача почти не теряет ценность до конкретной даты (например, закона или распродажи), а после дедлайна потери резко взлетают.',
      },
      {
        type: 'think',
        question: 'Задача А: CoD 100 тыс./нед, делать 1 нед. Задача Б: CoD 150 тыс./нед, делать 3 нед. Какую берём первой?',
        answer: '**Задачу А**. Её WSJF равен 100 против 50 у Б. Сделав А первой, команда сэкономит компании 150 тыс. на общих потерях ожидания.',
      },
    ],
    takeaways: [
      'Cost of Delay переводит абстрактный приоритет в понятную цену недели простоя.',
      'Деление на Job Size мотивирует резать большие задачи на тонкие ценные этапы.',
      'Для верной очереди хватает порядка цифр (десятки тысяч против миллионов).',
    ],
    practice: ['pmp-027', 'pmp-028', 'pmp-030'],
    sources: [
      { title: 'Black Swan Farming: Cost of Delay', url: 'https://blackswanfarming.com/cost-of-delay/' },
      { title: 'Scaled Agile Framework: WSJF', url: 'https://scaledagileframework.com/wsjf/' },
    ],
  },
  {
    id: 'pmp-roadmap',
    track: 'pm-prioritization',
    title: 'Роадмап Now-Next-Later',
    description: 'Как строить честную дорожную карту без ложных дат на год вперёд.',
    topics: ['Роадмап Now-Next-Later'],
    blocks: [
      { type: 'p', text: 'Жёсткая диаграмма Ганта на год часто превращается в ловушку: даты становятся обещаниями, и команда боится менять слабые гипотезы.' },
      {
        type: 'life',
        text: 'Now-Next-Later как прогноз погоды: на сегодня всё понятно по часам, на неделю виден общий тренд, а через месяц говорят лишь о сезоне.',
      },
      { type: 'h', text: 'Три горизонта уверенности' },
      {
        type: 'image',
        image: 'pm-now-next-later',
        caption: 'Чем дальше горизонт от Now к Later, тем меньше фальшивых дат и выше гибкость.',
      },
      {
        type: 'list',
        items: [
          '**Now (Сейчас)**: конкретные задачи и тесты, высокая точность, малый WIP.',
          '**Next (Дальше)**: важные проблемы и направления со средней проработкой.',
          '**Later (Потом)**: крупные ставки и гипотезы без фальшивых дедлайнов.',
        ],
      },
      {
        type: 'term',
        term: 'Roadmap vs Release plan',
        text: 'Роадмап показывает стратегию и проблемы на кварталы. Релизный план нужен маркетингу и продажам для точных дат готовых фич из Now.',
      },
      {
        type: 'think',
        question: 'Стейкхолдер требует точную дату выхода идеи из колонки Later. Как ответить честно?',
        answer: 'Объясни, что сейчас фокус на Now и Next. К оценке сроков команда вернётся, когда идея подтвердится в Discovery и дойдёт до ближайшего горизонта.',
      },
    ],
    takeaways: [
      'Чем дальше инициатива по времени, тем меньше в ней должно быть дат и деталей.',
      'На карточке роадмапа пиши проблему, целевой Outcome и связь со стратегией.',
      'Настоящие внешние дедлайны (закон, запуск) помечай отдельным тегом, не смешивая с планом.',
    ],
    practice: ['pmp-039', 'pmp-040', 'pmp-043'],
    sources: [
      { title: 'ProdPad: Now-Next-Later Roadmap', url: 'https://www.prodpad.com/blog/invented-now-next-later-roadmap/' },
      { title: 'SVPG: Product Roadmaps', url: 'https://www.svpg.com/product-roadmaps/' },
    ],
  },
];
