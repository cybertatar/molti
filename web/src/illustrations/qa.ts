import { button, card, circle, ill, lines, path, rect, screen, text, title, type Illustration } from './kit';

/** Цветная текстовая плашка для QA-иллюстраций (статус-коды, Severity, теги). */
function pill(x: number, y: number, label: string, cls: string) {
  const w = Math.max(34, label.length * 5.8 + 14);
  const tCls = cls === 'block' ? 'ink' : 'on-accent';
  return rect(x, y, w, 16, cls, 5) + text(x + w / 2, y + 11.2, label, { size: 8.5, weight: 700, cls: tCls, anchor: 'middle' });
}

/**
 * Иллюстрации для профессии QA-инженер:
 * пирамида тестирования, шкалы BVA, таблицы решений, графы состояний,
 * карточки баг-репортов, HTTP-ответы и окна Chrome DevTools.
 */
export const qaArt: Record<string, Illustration> = {
  // === Основы тестирования (qa-fundamentals) ===
  'qa-pyramid-good': ill(
    320,
    176,
    'Здоровая пирамида тестирования: широкий слой Unit-тестов внизу, Integration посередине и узкий слой E2E наверху',
    card(12, 10, 296, 156, 12) +
      title(160, 32, 'Здоровая пирамида', 12).replace('text-anchor="start"', 'text-anchor="middle"') +
      // E2E (top)
      `<polygon points="160,46 124,84 196,84" class="wf-warning"/>` +
      text(160, 77, 'E2E', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Integration (middle)
      `<polygon points="118,90 202,90 228,122 92,122" class="wf-accent"/>` +
      text(160, 110, 'Integration / API', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Unit (base)
      `<polygon points="86,128 234,128 260,156 60,156" class="wf-success"/>` +
      text(160, 146, 'Unit-тесты (быстрые и дешёвые)', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),

  'qa-pyramid-cone': ill(
    320,
    176,
    'Перевёрнутая пирамида (рожок мороженого): много медленных E2E-тестов наверху и почти нет Unit-тестов',
    card(12, 10, 296, 156, 12) +
      title(160, 32, '«Рожок мороженого»', 12).replace('text-anchor="start"', 'text-anchor="middle"') +
      // Huge E2E top
      `<polygon points="62,48 258,48 228,96 92,96" class="wf-danger"/>` +
      text(160, 70, 'E2E / UI-тесты', { size: 11, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 84, '(медленные и хрупкие)', { size: 9, cls: 'on-accent', anchor: 'middle' }) +
      // Middle
      `<polygon points="98,102 222,102 198,128 122,128" class="wf-warning"/>` +
      text(160, 119, 'Integration', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Tiny unit base
      `<polygon points="128,134 192,134 160,158" class="wf-block"/>` +
      text(160, 147, 'Unit', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),

  'qa-error-chain': ill(
    320,
    126,
    'Цепочка: ошибка человека приводит к дефекту в коде, который вызывает отказ системы',
    card(10, 18, 86, 90, 10) +
      pill(18, 28, '1. Ошибка', 'warning') +
      text(53, 66, 'Error', { size: 12, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(53, 83, 'промах', { size: 9.5, cls: 'muted', anchor: 'middle' }) +
      text(53, 95, 'человека', { size: 9.5, cls: 'muted', anchor: 'middle' }) +
      path('M99 63h12m-4-4 4 4-4 4', 'stroke-accent') +
      card(117, 18, 86, 90, 10) +
      pill(125, 28, '2. Дефект', 'accent') +
      text(160, 66, 'Defect', { size: 12, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 83, 'баг в коде', { size: 9.5, cls: 'muted', anchor: 'middle' }) +
      text(160, 95, 'или макете', { size: 9.5, cls: 'muted', anchor: 'middle' }) +
      path('M206 63h12m-4-4 4 4-4 4', 'stroke-accent') +
      card(224, 18, 86, 90, 10) +
      pill(232, 28, '3. Отказ', 'danger') +
      text(267, 66, 'Failure', { size: 12, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(267, 83, 'сбой при', { size: 9.5, cls: 'muted', anchor: 'middle' }) +
      text(267, 95, 'запуске', { size: 9.5, cls: 'muted', anchor: 'middle' }),
  ),

  'qa-shift-left': ill(
    320,
    144,
    'Стоимость исправления дефекта растёт от этапа требований до продакшена',
    card(12, 12, 296, 120, 12) +
      title(24, 34, 'Цена исправления дефекта (Shift-left)', 11) +
      // Bars
      rect(34, 98, 44, 12, 'success', 4) +
      text(56, 92, '1×', { size: 10, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(56, 122, 'Идея', { size: 9, cls: 'muted', anchor: 'middle' }) +
      rect(96, 86, 44, 24, 'success', 4) +
      text(118, 80, '5×', { size: 10, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(118, 122, 'Дизайн', { size: 9, cls: 'muted', anchor: 'middle' }) +
      rect(158, 70, 44, 40, 'warning', 4) +
      text(180, 64, '15×', { size: 10, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(180, 122, 'Код', { size: 9, cls: 'muted', anchor: 'middle' }) +
      rect(220, 44, 48, 66, 'danger', 4) +
      text(244, 38, '100×', { size: 10, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(244, 122, 'Прод', { size: 9, cls: 'muted', anchor: 'middle' }),
  ),

  'qa-test-levels': ill(
    320,
    160,
    'V-модель: четыре уровня тестирования напротив этапов разработки',
    card(12, 10, 296, 140, 12) +
      rect(26, 26, 112, 22, 'block', 6) +
      text(82, 41, 'Требования', { size: 10, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M140 37h40', 'stroke-accent') +
      rect(182, 26, 112, 22, 'accent', 6) +
      text(238, 41, 'Приёмочное (UAT)', { size: 9.5, weight: 600, cls: 'on-accent', anchor: 'middle' }) +

      rect(26, 56, 112, 22, 'block', 6) +
      text(82, 71, 'Архитектура', { size: 10, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M140 67h40', 'stroke-accent') +
      rect(182, 56, 112, 22, 'accent', 6) +
      text(238, 71, 'Системное', { size: 9.5, weight: 600, cls: 'on-accent', anchor: 'middle' }) +

      rect(26, 86, 112, 22, 'block', 6) +
      text(82, 101, 'Модули и API', { size: 10, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M140 97h40', 'stroke-accent') +
      rect(182, 86, 112, 22, 'accent', 6) +
      text(238, 101, 'Интеграционное', { size: 9.5, weight: 600, cls: 'on-accent', anchor: 'middle' }) +

      rect(26, 116, 112, 22, 'block', 6) +
      text(82, 131, 'Код функций', { size: 10, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M140 127h40', 'stroke-accent') +
      rect(182, 116, 112, 22, 'success', 6) +
      text(238, 131, 'Компонентное', { size: 9.5, weight: 600, cls: 'on-accent', anchor: 'middle' }),
  ),

  'qa-review-flow': ill(
    320,
    134,
    'Статическое тестирование: проверка спецификации до написания кода',
    card(12, 14, 138, 106, 10) +
      title(24, 34, 'ТЗ: Скидка', 11) +
      lines(24, 44, [104, 86], 9, 4) +
      rect(24, 68, 114, 24, 'field-error', 5) +
      text(30, 84, '«До 100% на всё»', { size: 9.5, weight: 600, cls: 'danger' }) +
      lines(24, 100, [92], 8, 4) +
      card(168, 14, 140, 106, 10) +
      pill(180, 26, 'Ревью ТЗ', 'warning') +
      text(180, 60, 'Нет лимита суммы?', { size: 9.5, weight: 600, cls: 'ink' }) +
      text(180, 76, 'Суммируется с', { size: 9, cls: 'muted' }) +
      text(180, 88, 'промокодом?', { size: 9, cls: 'muted' }) +
      text(180, 106, 'Найдено до кода ✓', { size: 9.5, weight: 700, cls: 'success' }),
    {
      conflict: [20, 64, 122, 32],
    },
  ),

  'qa-iso25010': ill(
    320,
    152,
    'Характеристики модели качества ISO/IEC 25010:2023 в виде сетки 3×3',
    card(10, 10, 300, 132, 12) +
      rect(22, 22, 86, 30, 'block', 6) +
      text(65, 41, 'Функционал', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(117, 22, 86, 30, 'block', 6) +
      text(160, 41, 'Производ.', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(212, 22, 86, 30, 'block', 6) +
      text(255, 41, 'Совместимость', { size: 8.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(22, 61, 86, 30, 'accent', 6) +
      text(65, 80, 'Взаимодействие', { size: 8.2, weight: 600, cls: 'on-accent', anchor: 'middle' }) +
      rect(117, 61, 86, 30, 'block', 6) +
      text(160, 80, 'Надёжность', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(212, 61, 86, 30, 'block', 6) +
      text(255, 80, 'Безопасность', { size: 8.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(22, 100, 86, 30, 'block', 6) +
      text(65, 119, 'Сопровожд.', { size: 8.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(117, 100, 86, 30, 'accent', 6) +
      text(160, 119, 'Гибкость', { size: 9, weight: 600, cls: 'on-accent', anchor: 'middle' }) +
      rect(212, 100, 86, 30, 'success', 6) +
      text(255, 119, 'Safety (2023)', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),

  // === Техники тест-дизайна (qa-test-design) ===
  'qa-bva-scale': ill(
    320,
    132,
    'Числовая ось допустимого возраста от 18 до 65 включительно с выделенными границами',
    card(12, 14, 296, 104, 12) +
      title(24, 34, 'Возраст: [18 .. 65] включительно', 11) +
      // Invalid left
      rect(26, 56, 72, 16, 'danger', 4) +
      text(62, 68, '< 18', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Valid center
      rect(100, 56, 120, 16, 'success', 4) +
      text(160, 68, '18 .. 65 (OK)', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Invalid right
      rect(222, 56, 72, 16, 'danger', 4) +
      text(258, 68, '> 65', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      // Tick marks
      text(80, 92, '17', { size: 10, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(110, 92, '18', { size: 10, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 92, '40', { size: 10, cls: 'muted', anchor: 'middle' }) +
      text(210, 92, '65', { size: 10, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(242, 92, '66', { size: 10, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 108, 'Классы эквивалентности и границы (BVA)', { size: 8.5, cls: 'muted', anchor: 'middle' }),
    {
      edgeLow: [64, 48, 60, 50],
      middle: [142, 48, 36, 50],
      edgeHigh: [198, 48, 60, 50],
    },
  ),

  'qa-bva-trap': ill(
    320,
    132,
    'Поле ввода возраста с диапазоном 18..65, где введено значение 17, но валидация пропущена',
    card(12, 14, 296, 104, 12) +
      title(24, 34, 'Проверка формы регистрации', 11) +
      rect(24, 48, 120, 30, 'field', 6) +
      text(34, 67, 'Возраст: 17', { size: 11, weight: 700, cls: 'ink' }) +
      rect(158, 48, 134, 30, 'success', 6) +
      text(225, 67, 'Доступ разрешён ✓', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(24, 98, 'Условие в ТЗ: возраст строго от 18 до 65 лет включительно.', { size: 9, cls: 'muted' }),
    {
      badResult: [154, 44, 142, 38],
    },
  ),

  'qa-bva-compare-good': ill(
    320,
    126,
    'Набор из 4 точечных значений для границы [1..100]: 0, 1, 100, 101',
    card(12, 12, 296, 102, 12) +
      title(24, 34, 'Пароль: [1 .. 100] символов', 11) +
      rect(26, 52, 58, 34, 'danger', 8) +
      text(55, 73, '0', { size: 13, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(96, 52, 58, 34, 'success', 8) +
      text(125, 73, '1', { size: 13, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 52, 58, 34, 'success', 8) +
      text(195, 73, '100', { size: 13, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(236, 52, 58, 34, 'danger', 8) +
      text(265, 73, '101', { size: 13, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 102, '4 точных граничных кейса', { size: 9, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  'qa-bva-compare-bad': ill(
    320,
    126,
    'Случайный набор значений без проверки точных границ: 12, 25, 48, 70',
    card(12, 12, 296, 102, 12) +
      title(24, 34, 'Пароль: [1 .. 100] символов', 11) +
      rect(26, 52, 58, 34, 'block', 8) +
      text(55, 73, '12', { size: 13, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(96, 52, 58, 34, 'block', 8) +
      text(125, 73, '25', { size: 13, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(166, 52, 58, 34, 'block', 8) +
      text(195, 73, '48', { size: 13, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(236, 52, 58, 34, 'block', 8) +
      text(265, 73, '70', { size: 13, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 102, 'Все из одного валидного класса!', { size: 9, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),

  'qa-decision-table': ill(
    320,
    158,
    'Таблица решений для бесплатной доставки по условиям: сумма заказа и статус подписки',
    card(10, 10, 300, 138, 12) +
      // Header row
      rect(20, 22, 112, 26, 'block', 4) +
      text(28, 39, 'Условие / Правило', { size: 9.2, weight: 700, cls: 'ink' }) +
      rect(136, 22, 38, 26, 'block', 4) +
      text(155, 39, 'R1', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(178, 22, 38, 26, 'block', 4) +
      text(197, 39, 'R2', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(220, 22, 38, 26, 'block', 4) +
      text(239, 39, 'R3', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(262, 22, 38, 26, 'block', 4) +
      text(281, 39, 'R4', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      // Row 1
      text(26, 68, 'Подписка Pro', { size: 9.2, cls: 'ink' }) +
      text(155, 68, 'Да', { size: 9.2, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(197, 68, 'Да', { size: 9.2, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(239, 68, 'Нет', { size: 9.2, cls: 'muted', anchor: 'middle' }) +
      text(281, 68, 'Нет', { size: 9.2, cls: 'muted', anchor: 'middle' }) +
      // Row 2
      text(26, 94, 'Заказ ≥ 2000 ₽', { size: 9.2, cls: 'ink' }) +
      text(155, 94, 'Да', { size: 9.2, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(197, 94, 'Нет', { size: 9.2, cls: 'muted', anchor: 'middle' }) +
      text(239, 94, 'Да', { size: 9.2, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(281, 94, 'Нет', { size: 9.2, cls: 'muted', anchor: 'middle' }) +
      // Result row
      rect(20, 108, 280, 28, 'field', 6) +
      text(26, 126, 'Доставка 0 ₽?', { size: 9.2, weight: 700, cls: 'ink' }) +
      text(155, 126, 'ДА', { size: 9.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(197, 126, 'ДА', { size: 9.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(239, 126, 'ДА', { size: 9.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(281, 126, 'НЕТ', { size: 9.5, weight: 700, cls: 'danger', anchor: 'middle' }),
    {
      rule4: [258, 104, 44, 36],
    },
  ),

  'qa-state-graph': ill(
    320,
    164,
    'Диаграмма переходов состояний заказа: Новый -> Оплачен -> Доставлен, Отменён и незаконный переход из Отменён в Доставлен',
    card(10, 10, 300, 144, 12) +
      // Nodes
      rect(24, 32, 74, 34, 'block', 8) +
      text(61, 53, 'Новый', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +

      rect(124, 32, 74, 34, 'accent', 8) +
      text(161, 53, 'Оплачен', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +

      rect(224, 32, 74, 34, 'success', 8) +
      text(261, 53, 'Доставлен', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +

      rect(74, 104, 78, 34, 'field-error', 8) +
      text(113, 125, 'Отменён', { size: 10, weight: 700, cls: 'danger', anchor: 'middle' }) +

      // Valid arrows
      path('M98 49h24m-4-4 4 4-4 4', 'stroke-accent') +
      path('M198 49h24m-4-4 4 4-4 4', 'stroke-accent') +
      path('M61 66v38h11', 'stroke-muted') +

      // Illegal arrow: Cancelled -> Delivered
      path('M152 121h109v-53', 'stroke-danger', 'stroke-dasharray="4 3"') +
      path('M257 73l4-5 4 5', 'stroke-danger') +
      pill(164, 108, 'БАГ?', 'danger'),
    {
      illegalEdge: [158, 98, 92, 42],
    },
  ),

  // === Баги, HTTP и DevTools (qa-docs-bugs) ===
  'qa-bug-report-bad': ill(
    320,
    188,
    'Плохой баг-репорт с тремя отдельными ошибками: неясный заголовок, пустые шаги воспроизведения и перепутанные Severity/Priority',
    screen(10, 8, 300, 172, 12) +
      // Zone 1: Vague title (top)
      rect(20, 18, 280, 32, 'field-error', 6) +
      text(28, 38, 'Заголовок: «Оплата не работает!!!»', { size: 10, weight: 700, cls: 'danger' }) +
      // Zone 2: Missing steps (middle)
      rect(20, 74, 280, 34, 'field', 6) +
      text(28, 95, 'Шаги: «ну как обычно зашёл и всё упало»', { size: 9.5, cls: 'muted' }) +
      // Zone 3: Contradicting severity/priority (bottom)
      rect(20, 134, 280, 34, 'field', 6) +
      pill(28, 141, 'Severity: Blocker', 'danger') +
      pill(152, 141, 'Priority: Trivial', 'block'),
    {
      vagueTitle: [20, 18, 280, 32],
      noSteps: [20, 74, 280, 34],
      badSevPrio: [20, 134, 280, 34],
    },
  ),

  'qa-bug-report-good': ill(
    320,
    188,
    'Хороший баг-репорт: точный заголовок [Где] Что Когда, шаги воспроизведения, ожидаемый и фактический результат',
    screen(10, 8, 300, 172, 12) +
      rect(20, 18, 280, 30, 'field-success', 6) +
      text(28, 37, '[Чекаут] 500 при оплате картой без CVV', { size: 9.5, weight: 700, cls: 'success' }) +
      text(24, 66, '1. Добавить товар  2. Нажать «Оплатить»', { size: 9, cls: 'ink' }) +
      text(24, 82, '3. Оставить CVV пустым и отправить', { size: 9, cls: 'ink' }) +
      rect(20, 96, 134, 42, 'block', 6) +
      text(28, 112, 'Ожидаемый:', { size: 8.5, weight: 700, cls: 'ink' }) +
      text(28, 126, 'Валидация поля CVV', { size: 8.5, cls: 'muted' }) +
      rect(164, 96, 136, 42, 'field-error', 6) +
      text(172, 112, 'Фактический:', { size: 8.5, weight: 700, cls: 'danger' }) +
      text(172, 126, 'POST /pay → 500 Error', { size: 8.5, cls: 'danger' }) +
      pill(20, 148, 'Critical', 'danger') +
      pill(90, 148, 'High', 'warning') +
      text(160, 162, 'iOS 19 · Chrome 142', { size: 8.5, cls: 'muted' }),
  ),

  'qa-sev-prio-matrix': ill(
    320,
    158,
    'Матрица Severity vs Priority: логотип с опечаткой на главной — низкая Severity, высокий Priority',
    card(10, 10, 300, 138, 12) +
      text(160, 28, 'Severity vs Priority', { size: 11, weight: 700, cls: 'ink', anchor: 'middle' }) +
      // Top-left: High Sev, High Prio
      rect(24, 42, 130, 44, 'danger', 8) +
      text(89, 60, 'High Sev · High Prio', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 74, 'Падает оплата в проде', { size: 8.3, cls: 'on-accent', anchor: 'middle' }) +
      // Top-right: Low Sev, High Prio
      rect(166, 42, 130, 44, 'warning', 8) +
      text(231, 60, 'Low Sev · High Prio', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 74, 'Опечатка в логотипе', { size: 8.3, cls: 'on-accent', anchor: 'middle' }) +
      // Bottom-left: High Sev, Low Prio
      rect(24, 96, 130, 42, 'accent', 8) +
      text(89, 114, 'High Sev · Low Prio', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 128, 'Краш в старом IE', { size: 8.3, cls: 'on-accent', anchor: 'middle' }) +
      // Bottom-right: Low Sev, Low Prio
      rect(166, 96, 130, 42, 'block', 8) +
      text(231, 114, 'Low Sev · Low Prio', { size: 8.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(231, 128, 'Сдвиг иконки на 1px', { size: 8.3, cls: 'muted', anchor: 'middle' }),
    {
      highHigh: [24, 42, 130, 44],
      lowHigh: [166, 42, 130, 44],
    },
  ),

  'qa-devtools-network': ill(
    320,
    188,
    'Вкладка Network в Chrome DevTools со списком HTTP-запросов: 200 OK, 304, 401 Unauthorized и 500 Internal Server Error',
    screen(10, 8, 300, 172, 12) +
      rect(10, 8, 300, 26, 'block', 10) +
      text(22, 25, 'Elements   Console   [Network]   Application', { size: 8.8, weight: 700, cls: 'ink' }) +
      // Row 1: 200
      rect(18, 42, 284, 24, 'field', 5) +
      pill(24, 46, '200', 'success') +
      text(68, 58, 'GET  /api/catalog', { size: 9.2, cls: 'ink' }) +
      text(268, 58, '142 ms', { size: 8.5, cls: 'muted', anchor: 'end' }) +
      // Row 2: 401
      rect(18, 86, 284, 24, 'field-error', 5) +
      pill(24, 90, '401', 'warning') +
      text(68, 102, 'GET  /api/profile', { size: 9.2, weight: 600, cls: 'ink' }) +
      text(268, 102, '38 ms', { size: 8.5, cls: 'muted', anchor: 'end' }) +
      // Row 3: 500
      rect(18, 132, 284, 28, 'field-error', 5) +
      pill(24, 138, '500', 'danger') +
      text(68, 150, 'POST /api/orders', { size: 9.2, weight: 700, cls: 'danger' }) +
      text(268, 150, '1.8 s', { size: 8.5, cls: 'danger', anchor: 'end' }),
    {
      req401: [18, 86, 284, 24],
      req500: [18, 132, 284, 28],
    },
  ),

  'qa-devtools-console': ill(
    320,
    144,
    'Вкладка Console в DevTools с ошибкой TypeError и предупреждением о CORS',
    screen(10, 10, 300, 124, 12) +
      rect(10, 10, 300, 24, 'block', 10) +
      text(22, 26, 'Elements   [Console]   Network   Application', { size: 8.8, weight: 700, cls: 'ink' }) +
      rect(18, 42, 284, 34, 'field-error', 6) +
      text(26, 56, '✕ TypeError: Cannot read properties of null', { size: 8.8, weight: 700, cls: 'danger' }) +
      text(26, 69, '  at CheckoutButton.tsx:42:18', { size: 8.2, cls: 'muted' }) +
      rect(18, 84, 284, 36, 'field', 6) +
      text(26, 99, '⚠ Blocked by CORS policy: No', { size: 8.6, weight: 600, cls: 'warning' }) +
      text(26, 112, '  Access-Control-Allow-Origin header', { size: 8.2, cls: 'muted' }),
    {
      jsError: [18, 42, 284, 34],
    },
  ),

  'qa-http-codes': ill(
    320,
    152,
    'Схема классов статус-кодов HTTP: 2xx успех, 3xx редирект, 4xx ошибка клиента, 5xx ошибка сервера',
    card(12, 12, 296, 128, 12) +
      rect(24, 26, 130, 44, 'success', 8) +
      text(89, 44, '2xx · Успех', { size: 10.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 60, '200 OK · 201 Created', { size: 8.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 26, 130, 44, 'accent', 8) +
      text(231, 44, '3xx · Редирект', { size: 10.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 60, '301 · 302 · 304 Not Mod', { size: 8.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 82, 130, 44, 'warning', 8) +
      text(89, 100, '4xx · Клиент', { size: 10.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 116, '401 · 403 · 404 · 422', { size: 8.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 82, 130, 44, 'danger', 8) +
      text(231, 100, '5xx · Сервер', { size: 10.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 116, '500 · 502 · 503 · 504', { size: 8.5, cls: 'on-accent', anchor: 'middle' }),
  ),

  'qa-http-401-403': ill(
    320,
    134,
    'Разница между 401 Unauthorized (кто ты?) и 403 Forbidden (мы тебя знаем, но прав нет)',
    card(12, 14, 140, 106, 10) +
      pill(22, 24, '401 Unauthorized', 'warning') +
      circle(82, 66, 16, 'block') +
      text(82, 71, '?', { size: 16, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(82, 100, 'Нет токена входа', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }) +
      card(168, 14, 140, 106, 10) +
      pill(178, 24, '403 Forbidden', 'danger') +
      circle(238, 66, 16, 'danger') +
      text(238, 71, '✕', { size: 14, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(238, 100, 'Вошёл, но нет прав', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }),
  ),

  'qa-exploratory-charter': ill(
    320,
    138,
    'Карточка чартера исследовательского тестирования: цель, область, время и находки',
    card(12, 12, 296, 114, 12) +
      pill(24, 24, 'Charter · 45 мин', 'accent') +
      text(24, 58, 'Исследовать: оплату промокодом', { size: 10.5, weight: 700, cls: 'ink' }) +
      text(24, 76, 'С помощью: DevTools и мобильного 3G', { size: 9.2, cls: 'muted' }) +
      text(24, 94, 'Найти: двойные списания и гонки запросов', { size: 9.2, cls: 'muted' }) +
      button(24, 102, 112, 18, 'Таймбокс 45м', 'secondary', 5).replace('font-size="7.56"', 'font-size="8"'),
  ),
};
