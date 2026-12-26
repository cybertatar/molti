import { card, circle, ill, path, rect, text, title, type Illustration } from './kit';

/**
 * Наглядные схемы для визуального учебника QA (SDLC, Kanban, Git).
 * Координаты аккуратно разведены, цвета берутся из темы Telegram (wf-*).
 */
export const qaHandbookArt: Record<string, Illustration> = {
  'qa-waterfall-steps': ill(
    320,
    174,
    'Пять последовательных ступеней Waterfall: от ТЗ к релизу, баг из ТЗ на четвёртом шаге обходится намного дороже',
    card(8, 8, 304, 158, 12) +
      title(160, 26, 'Waterfall: каскад сверху вниз', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      rect(20, 38, 66, 20, 'accent', 5) +
      text(53, 51, '1. ТЗ', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(70, 62, 72, 20, 'accent', 5) +
      text(106, 75, '2. Дизайн', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(122, 86, 68, 20, 'accent', 5) +
      text(156, 99, '3. Код', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(174, 110, 68, 20, 'danger', 5) +
      text(208, 123, '4. Тест', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(226, 134, 72, 20, 'success', 5) +
      text(262, 147, '5. Релиз', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Стрелка от ошибки в ТЗ вниз к тестированию
      path('M90 48H208V106', 'stroke-danger') +
      rect(176, 56, 122, 34, 'block', 6) +
      text(237, 70, 'Баг из ТЗ нашли', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(237, 82, 'на шаге 4: ×10 дороже', { size: 7.5, cls: 'ink', anchor: 'middle' }),
  ),

  'qa-vmodel-map': ill(
    320,
    172,
    'V-Model: каждый этап разработки слева заранее связан с парным уровнем тестирования справа',
    card(8, 8, 304, 156, 12) +
      title(160, 26, 'V-Model: парные проверки', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      // Пунктирные связи между этапами
      path('M112 48H208M124 76H196M136 104H184', 'divider') +
      // Левая сторона (разработка)
      rect(20, 38, 92, 20, 'accent', 5) +
      text(66, 51, 'ТЗ и бизнес', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(32, 66, 92, 20, 'accent', 5) +
      text(78, 79, 'Архитектура', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(44, 94, 92, 20, 'accent', 5) +
      text(90, 107, 'Дизайн модулей', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Правая сторона (тесты)
      rect(208, 38, 92, 20, 'success', 5) +
      text(254, 51, 'Acceptance', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(196, 66, 92, 20, 'success', 5) +
      text(242, 79, 'System', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(184, 94, 92, 20, 'success', 5) +
      text(230, 107, 'Integration', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Низ буквы V
      rect(116, 126, 88, 22, 'warning', 6) +
      text(160, 140, 'Код  ↔  Unit', { size: 8.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 155, '← Разработка', { size: 7.4, cls: 'muted', anchor: 'middle' }) +
      text(254, 155, 'Тестирование →', { size: 7.4, cls: 'muted', anchor: 'middle' }),
  ),

  'qa-scrum-sprint': ill(
    320,
    158,
    'Двухнедельный спринт Scrum: QA подключается с планирования и проверяет фичи по ходу спринта, а не в последний день',
    card(8, 8, 304, 142, 12) +
      title(160, 27, 'Здоровый спринт (2 недели)', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      rect(20, 42, 54, 42, 'accent', 6) +
      text(47, 60, 'Пн', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(47, 73, 'План', { size: 7.8, cls: 'on-accent', anchor: 'middle' }) +
      rect(80, 42, 82, 42, 'success', 6) +
      text(121, 60, 'Фича 1', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(121, 73, 'Dev + QA сразу', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(168, 42, 82, 42, 'success', 6) +
      text(209, 60, 'Фича 2', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(209, 73, 'Dev + QA сразу', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(256, 42, 44, 42, 'warning', 6) +
      text(278, 60, 'Пт', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(278, 73, 'Демо', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(20, 96, 280, 20, 'block', 6) +
      text(160, 109, 'Daily 15 мин каждый день: кто застрял и кому помочь', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(160, 134, '✓ QA работает весь спринт, а не в последний вечер', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  'qa-kanban-wip': ill(
    320,
    170,
    'Доска Kanban с WIP-лимитом 2/2 в колонке In QA: команда останавливает новые задачи и помогает разгрузить тестирование',
    card(8, 8, 304, 154, 12) +
      title(160, 26, 'Kanban и WIP-лимит', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      // Колонки
      rect(18, 38, 66, 84, 'block', 6) +
      text(51, 51, 'To Do', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(24, 58, 54, 14, 'card', 4) +
      rect(24, 76, 54, 14, 'card', 4) +
      rect(24, 94, 54, 14, 'card', 4) +
      rect(91, 38, 66, 84, 'block', 6) +
      text(124, 51, 'In Dev', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(97, 58, 54, 14, 'accent', 4) +
      rect(97, 76, 54, 14, 'accent', 4) +
      rect(164, 38, 68, 84, 'warning', 6) +
      text(198, 51, 'In QA 2/2', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(170, 58, 56, 18, 'card', 4) +
      text(198, 70, 'Задача A', { size: 7.4, cls: 'ink', anchor: 'middle' }) +
      rect(170, 82, 56, 18, 'card', 4) +
      text(198, 94, 'Задача B', { size: 7.4, cls: 'ink', anchor: 'middle' }) +
      text(198, 114, 'СТОП!', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(239, 38, 63, 84, 'block', 6) +
      text(270, 51, 'Done', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(245, 58, 51, 14, 'success', 4) +
      rect(18, 130, 284, 22, 'block', 6) +
      text(160, 144, 'Очередь заполнена (2/2): команда помогает QA!', { size: 7.9, weight: 700, cls: 'warning', anchor: 'middle' }),
  ),

  'qa-git-branches': ill(
    320,
    158,
    'Схема веток Git: основная ветка main остаётся стабильной, пока фича разрабатывается и проверяется в отдельной ветке feature/promo',
    card(8, 8, 304, 142, 12) +
      title(160, 27, 'Ветка = безопасный черновик', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      // Линия main
      path('M28 58H292', 'stroke-success') +
      circle(48, 58, 7, 'success') +
      circle(94, 58, 7, 'success') +
      circle(270, 58, 8, 'success') +
      text(28, 44, 'main (рабочий сайт)', { size: 8.2, weight: 700, cls: 'success' }) +
      // Линия feature/promo
      path('M94 58C108 58 112 106 128 106H226C244 106 254 58 270 58', 'stroke-accent') +
      circle(144, 106, 7, 'accent') +
      circle(188, 106, 7, 'accent') +
      circle(228, 106, 7, 'warning') +
      text(166, 128, 'feature/promo (черновик)', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      rect(206, 74, 54, 18, 'warning', 5) +
      text(233, 86, 'PR + CI ✓', { size: 7.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(270, 44, 'Merge', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 142, 'Ошибки в черновике не ломают основной сайт', { size: 7.7, cls: 'muted', anchor: 'middle' }),
  ),

  'qa-git-pr-flow': ill(
    320,
    162,
    'Карточка Pull Request #42: ветка feature/promo проходит проверки CI и ревью двух коллег перед слиянием в main',
    card(18, 12, 284, 138, 12) +
      rect(30, 24, 260, 24, 'block', 6) +
      text(42, 40, 'PR #42: Поле промокода в корзине', { size: 9.2, weight: 700, cls: 'ink' }) +
      text(32, 66, 'feature/promo  →  main', { size: 8.4, weight: 600, cls: 'accent' }) +
      rect(30, 78, 122, 24, 'success', 6) +
      text(91, 93, '✓ CI: тесты зелёные', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(164, 78, 126, 24, 'success', 6) +
      text(227, 93, '✓ Ревью: 2 одобрения', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(30, 114, 108, 24, 'accent', 7) +
      text(84, 129, 'Merge в main', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(152, 129, 'После проверки всех шагов', { size: 7.8, cls: 'muted' }),
  ),

  'qa-git-diff': ill(
    320,
    170,
    'Вкладка Files changed в Pull Request: вместе с правкой текста кнопки изменён файл discount.ts, что сигнализирует о риске для скидок',
    card(12, 10, 296, 150, 12) +
      title(24, 29, 'Files changed (diff)', 10) +
      rect(24, 38, 272, 44, 'block', 6) +
      text(32, 51, 'PayButton.tsx', { size: 8.2, weight: 700, cls: 'ink' }) +
      rect(32, 56, 256, 11, 'danger', 3) +
      text(38, 64, '- «Оплотить заказ»', { size: 7.4, weight: 600, cls: 'on-accent' }) +
      rect(32, 68, 256, 11, 'success', 3) +
      text(38, 76, '+ «Оплатить заказ»', { size: 7.4, weight: 600, cls: 'on-accent' }) +
      rect(24, 90, 272, 34, 'block', 6) +
      text(32, 104, 'discount.ts  (неожиданный файл!)', { size: 8.2, weight: 700, cls: 'danger' }) +
      text(32, 117, '- total * 0.9   + total * 0.85', { size: 7.6, cls: 'muted' }) +
      rect(24, 130, 272, 22, 'warning', 6) +
      text(160, 144, '⚠ Скрытый риск: проверь промокоды и сумму!', { size: 7.9, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),

  'qa-git-bisect': ill(
    320,
    162,
    'Бинарный поиск git bisect на 16 коммитах: деление диапазона пополам находит баг в коммите #11 за 4 шага',
    card(8, 8, 304, 146, 12) +
      title(160, 27, 'git bisect: 4 шага вместо 16', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      path('M28 70H292', 'divider') +
      // Ключевые точки бинарного поиска
      circle(36, 70, 10, 'success') +
      text(36, 73, '#1', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(36, 52, 'good', { size: 7.4, weight: 700, cls: 'success', anchor: 'middle' }) +
      circle(136, 70, 10, 'success') +
      text(136, 73, '#8', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(136, 52, 'шаг 1 ✓', { size: 7.2, cls: 'success', anchor: 'middle' }) +
      circle(182, 70, 10, 'success') +
      text(182, 73, '#10', { size: 6.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(182, 92, 'шаг 3 ✓', { size: 7.2, cls: 'success', anchor: 'middle' }) +
      circle(214, 70, 12, 'danger') +
      text(214, 73, '#11', { size: 7, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(214, 48, 'БАГ!', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      circle(244, 70, 10, 'danger') +
      text(244, 73, '#12', { size: 6.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(244, 92, 'шаг 2 ✕', { size: 7.2, cls: 'danger', anchor: 'middle' }) +
      circle(286, 70, 10, 'danger') +
      text(286, 73, '#16', { size: 6.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(286, 52, 'bad', { size: 7.4, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(24, 108, 272, 34, 'block', 6) +
      text(160, 123, 'Каждый шаг отсекает половину коммитов', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 136, 'На 200 коммитах поиск занимает ~8 шагов', { size: 7.6, cls: 'muted', anchor: 'middle' }),
  ),

  'qa-dor-dod-gate': ill(
    320,
    158,
    'Два барьера готовности: DoR на входе в спринт (ТЗ, макет, API) и DoD на выходе (ревью, CI, проверка на стенде)',
    card(8, 8, 304, 142, 12) +
      title(160, 27, 'DoR на входе, DoD на выходе', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      rect(18, 46, 86, 70, 'accent', 8) +
      text(61, 64, 'DoR', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(61, 80, 'ТЗ и макет ✓', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      text(61, 93, 'Контракт API ✓', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      text(61, 106, 'AC с цифрами ✓', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      rect(118, 56, 84, 50, 'block', 8) +
      text(160, 79, 'Dev + QA', { size: 8.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 93, 'Работа в спринте', { size: 7.2, cls: 'muted', anchor: 'middle' }) +
      rect(216, 46, 86, 70, 'success', 8) +
      text(259, 64, 'DoD', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(259, 80, 'Код-ревью ✓', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      text(259, 93, 'Зелёный CI ✓', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      text(259, 106, 'Нет Blocker ✓', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 136, 'Без DoR летит сырьё; без DoD релиз ломается', { size: 7.7, cls: 'muted', anchor: 'middle' }),
  ),

  'qa-summary-report': ill(
    320,
    166,
    'Карточка Test Summary Report на один экран: вердикт Go с риском, прогресс 98%, 0 блокеров и открытый риск',
    card(18, 10, 284, 146, 12) +
      rect(30, 22, 260, 26, 'warning', 7) +
      text(160, 39, 'Вердикт: GO с оговоркой', { size: 9.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(30, 58, 124, 38, 'block', 7) +
      text(92, 75, '98%', { size: 12, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(92, 88, 'Пройдено проверок', { size: 7.3, cls: 'muted', anchor: 'middle' }) +
      rect(166, 58, 124, 38, 'block', 7) +
      text(228, 75, '0', { size: 12, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(228, 88, 'Открытых Blocker', { size: 7.3, cls: 'muted', anchor: 'middle' }) +
      rect(30, 106, 260, 38, 'block', 7) +
      text(42, 122, 'Риск: старый Safari не успели пройти', { size: 7.9, weight: 700, cls: 'ink' }) +
      text(42, 136, 'Страховка: feature flag и откат за 2 мин', { size: 7.5, cls: 'muted' }),
  ),

  'qa-sec-wstg-checklist': ill(
    320,
    162,
    'Базовый чек-лист безопасности OWASP WSTG: четыре зоны проверки (Вход, Права, Ввод, Заголовки)',
    card(8, 8, 304, 146, 12) +
      title(160, 27, 'Базовый чек-лист OWASP WSTG', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      rect(22, 42, 132, 46, 'accent', 8) +
      text(88, 62, '1. Вход и сессии', { size: 8.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(88, 76, 'Брутфорс, сброс пароля', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 42, 132, 46, 'danger', 8) +
      text(232, 62, '2. Права и IDOR', { size: 8.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(232, 76, 'Подмена id чужих данных', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      rect(22, 98, 132, 46, 'warning', 8) +
      text(88, 118, '3. Ввод и инъекции', { size: 8.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(88, 132, 'XSS, SQLi, загрузка файлов', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 98, 132, 46, 'success', 8) +
      text(232, 118, '4. Заголовки и TLS', { size: 8.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(232, 132, 'HTTPS, CSP, Cookie flags', { size: 7.3, cls: 'on-accent', anchor: 'middle' }),
  ),

  'qa-perf-vitals-bars': ill(
    320,
    170,
    'Три главные метрики Core Web Vitals: LCP до 2.5с, INP до 200мс и CLS до 0.1 с зелёной, жёлтой и красной зонами',
    card(8, 8, 304, 154, 12) +
      title(160, 27, 'Core Web Vitals: нормы скорости', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      // LCP
      text(22, 54, 'LCP (загрузка)', { size: 8, weight: 700, cls: 'ink' }) +
      rect(22, 60, 120, 14, 'success', 4) +
      rect(144, 60, 82, 14, 'warning', 4) +
      rect(228, 60, 70, 14, 'danger', 4) +
      text(82, 70, '≤ 2.5 с', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(185, 70, 'до 4 с', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(263, 70, '> 4 с', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // INP
      text(22, 92, 'INP (отклик клика)', { size: 8, weight: 700, cls: 'ink' }) +
      rect(22, 98, 120, 14, 'success', 4) +
      rect(144, 98, 82, 14, 'warning', 4) +
      rect(228, 98, 70, 14, 'danger', 4) +
      text(82, 108, '≤ 200 мс', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(185, 108, 'до 500 мс', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(263, 108, '> 500 мс', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // CLS
      text(22, 130, 'CLS (сдвиги вёрстки)', { size: 8, weight: 700, cls: 'ink' }) +
      rect(22, 136, 120, 14, 'success', 4) +
      rect(144, 136, 82, 14, 'warning', 4) +
      rect(228, 136, 70, 14, 'danger', 4) +
      text(82, 146, '≤ 0.1', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(185, 146, 'до 0.25', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(263, 146, '> 0.25', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),
};
