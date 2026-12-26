import { card, ill, path, rect, screen, text, title, type Illustration } from './kit';

function pill(x: number, y: number, label: string, cls: string) {
  const w = Math.max(34, label.length * 5.6 + 14);
  const tCls = cls === 'block' ? 'ink' : 'on-accent';
  return rect(x, y, w, 16, cls, 5) + text(x + w / 2, y + 11.2, label, { size: 8.3, weight: 700, cls: tCls, anchor: 'middle' });
}

/**
 * Дополнительные иллюстрации для треков Mobile QA, Security (OWASP), Performance/A11y и AQA (Pack 3).
 * Все зоны в spot-вопросах разнесены с запасом > 20px.
 */
export const qaSpecMoreArt: Record<string, Illustration> = {
  // === Мобильное тестирование ===
  'qa-mob-safearea': ill(
    320,
    182,
    'Мобильный экран с двумя нарушениями Safe Area: чёлка перекрывает заголовок, а полоса жестов наезжает на кнопку',
    rect(90, 8, 140, 166, 'screen', 18) +
      rect(94, 14, 132, 34, 'field-error', 8) +
      rect(134, 14, 52, 12, 'ink', 5) +
      text(160, 39, 'Заголовок перекрыт', { size: 7.7, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(104, 62, 112, 56, 'card', 8) +
      text(160, 88, 'Контент экрана', { size: 8.2, cls: 'muted', anchor: 'middle' }) +
      text(160, 102, 'отступы не заданы', { size: 7.2, cls: 'muted', anchor: 'middle' }) +
      rect(94, 134, 132, 34, 'field-error', 8) +
      rect(108, 139, 104, 22, 'accent', 6) +
      text(160, 153, 'Оформить заказ', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(132, 163, 56, 4, 'ink', 2),
    {
      topNotch: [94, 14, 132, 34],
      bottomBar: [94, 134, 132, 34],
    },
  ),

  'qa-mob-keyboard': ill(
    320,
    182,
    'Мобильная форма оплаты: экранная клавиатура перекрыла кнопку Оплатить без прокрутки',
    rect(88, 8, 144, 166, 'screen', 18) +
      text(102, 30, 'Оплата картой', { size: 9, weight: 700, cls: 'ink' }) +
      rect(100, 42, 120, 22, 'field', 5) +
      text(108, 56, '4276 •••• 8891', { size: 8, cls: 'ink' }) +
      rect(100, 72, 56, 22, 'field', 5) +
      text(108, 86, '09/28', { size: 8, cls: 'ink' }) +
      rect(164, 72, 56, 22, 'field-focus', 5) +
      text(172, 86, '312|', { size: 8, weight: 700, cls: 'ink' }) +
      rect(96, 118, 128, 30, 'field-error', 6) +
      text(160, 130, '[Клавиатура закрыла CTA]', { size: 7.2, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 142, 'Оплатить 1 990 ₽', { size: 7.5, cls: 'muted', anchor: 'middle' }) +
      rect(96, 152, 128, 16, 'block', 4) +
      text(160, 163, '1  2  3  4  5  6  7  8  9  0', { size: 7, cls: 'muted', anchor: 'middle' }),
    {
      coveredCta: [96, 118, 128, 30],
    },
  ),

  'qa-mob-rollout': ill(
    320,
    154,
    'Панель поэтапного релиза Staged Rollout: на 20% пользователей версии v2.4 показатель Crash-free упал до 96.1%',
    screen(10, 10, 300, 134, 12) +
      title(22, 30, 'Staged Rollout · v2.4.0', 10) +
      pill(22, 42, '1% · 99.8%', 'success') +
      pill(110, 42, '5% · 99.7%', 'success') +
      rect(200, 62, 96, 48, 'field-error', 8) +
      text(248, 82, '20% rollout', { size: 8.2, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(248, 98, 'Crash-free 96.1%', { size: 8.2, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(22, 82, 'Порог остановки: < 99.0%', { size: 8.2, cls: 'muted' }) +
      text(22, 98, 'Нужен Halt rollout до выяснения', { size: 8.2, weight: 600, cls: 'ink' }) +
      text(22, 128, 'Чем меньше доля на старте, тем меньше пострадавших', { size: 7.9, cls: 'muted' }),
    {
      crashDrop: [200, 62, 96, 48],
    },
  ),

  // === Безопасность (OWASP) ===
  'qa-sec-idor': ill(
    320,
    156,
    'Пример IDOR-уязвимости: пользователь A меняет ID в GET /api/invoices/102 и получает чужой счёт пользователя B',
    screen(10, 10, 300, 136, 12) +
      pill(22, 22, 'Токен: User A (id=14)', 'accent') +
      rect(22, 48, 276, 28, 'field-error', 6) +
      text(30, 66, 'GET /api/invoices/102   // чужой ID!', { size: 8.8, weight: 700, cls: 'danger' }) +
      rect(22, 86, 276, 44, 'block', 6) +
      text(30, 104, '200 OK · { "owner": "User B (id=89)",', { size: 8.3, weight: 700, cls: 'danger' }) +
      text(30, 120, '           "amount": "84 000 ₽" }', { size: 8.3, cls: 'ink' }),
    {
      tamperedId: [22, 48, 276, 28],
    },
  ),

  'qa-sec-csp-good': ill(
    320,
    136,
    'Надёжный заголовок Content-Security-Policy, разрешающий загрузку скриптов только со своего домена self',
    screen(10, 14, 300, 108, 12) +
      pill(22, 26, 'Строгий CSP', 'success') +
      rect(20, 52, 280, 36, 'field-success', 6) +
      text(28, 67, 'Content-Security-Policy:', { size: 8.2, cls: 'muted' }) +
      text(28, 81, "default-src 'self'; script-src 'self'", { size: 8.4, weight: 700, cls: 'success' }) +
      text(22, 108, 'Чужие и inline-скрипты блокируются браузером', { size: 8.1, cls: 'muted' }),
  ),

  'qa-sec-csp-bad': ill(
    320,
    136,
    'Опасный заголовок Content-Security-Policy с wildcard * и unsafe-inline, не защищающий от XSS',
    screen(10, 14, 300, 108, 12) +
      pill(22, 26, 'Слабый CSP', 'danger') +
      rect(20, 52, 280, 36, 'field-error', 6) +
      text(28, 67, 'Content-Security-Policy:', { size: 8.2, cls: 'muted' }) +
      text(28, 81, "script-src * 'unsafe-inline'", { size: 8.6, weight: 700, cls: 'danger' }) +
      text(22, 108, 'Любой внедрённый inline-скрипт свободно выполнится', { size: 8.1, cls: 'muted' }),
  ),

  // === Нагрузка и доступность ===
  'qa-perf-soak-leak': ill(
    320,
    158,
    'График памяти в Soak-тесте за 8 часов: постоянный рост до падения Out Of Memory (утечка памяти)',
    card(10, 10, 300, 138, 12) +
      title(22, 30, 'RAM Usage · Soak Test (8 hours)', 10) +
      path('M28 112h264M28 112V40', 'stroke-muted') +
      path('M28 96 L80 94 L126 95', 'stroke-accent') +
      rect(152, 32, 136, 76, 'field-error', 6) +
      path('M126 95 L180 76 L236 56 L282 40', 'stroke-danger') +
      text(220, 98, 'Утечка → OOM', { size: 8.2, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(28, 130, '0h', { size: 7.5, cls: 'muted' }) +
      text(152, 130, '4h', { size: 7.5, cls: 'muted' }) +
      text(274, 130, '8h', { size: 7.5, cls: 'muted' }),
    {
      memClimb: [152, 32, 136, 76],
    },
  ),

  'qa-a11y-contrast-bad': ill(
    320,
    138,
    'Сравнение контрастности текста: бледно-серый #b8b8b8 (1.9:1, провал WCAG) против тёмного #1f2937 (14.7:1, норма)',
    card(10, 14, 300, 110, 12) +
      pill(22, 24, 'Контраст WCAG AA ≥ 4.5:1', 'accent') +
      rect(20, 44, 132, 54, 'field-error', 8) +
      text(86, 68, 'Подпись 14px', { size: 9.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(86, 86, '1.9:1 · Fail', { size: 8.2, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(168, 44, 132, 54, 'field-success', 8) +
      text(234, 68, 'Подпись 14px', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(234, 86, '14.7:1 · Pass', { size: 8.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 114, 'Светло-серый текст нечитаем на солнце и при слабом зрении', { size: 7.6, cls: 'muted', anchor: 'middle' }),
    {
      lowContrast: [20, 44, 132, 54],
    },
  ),

  'qa-a11y-icon-btn': ill(
    320,
    144,
    'Кнопка-иконка закрытия без aria-label: скринридер озвучивает её просто как безымянную button',
    screen(10, 12, 300, 120, 12) +
      pill(22, 24, 'Accessibility Tree', 'warning') +
      rect(20, 48, 280, 32, 'field-error', 6) +
      text(28, 68, '<button><svg name="x"/></button>  // нет имени', { size: 8.1, weight: 700, cls: 'danger' }) +
      text(22, 98, 'Скринридер скажет: «Кнопка» (зачем она — непонятно)', { size: 7.9, cls: 'muted' }) +
      text(22, 116, 'Нужно: aria-label="Закрыть окно"', { size: 8.1, weight: 700, cls: 'success' }),
    {
      missingLabel: [20, 48, 280, 32],
    },
  ),

  // === Автоматизация (AQA) ===
  'qa-aqa-shared-state': ill(
    320,
    158,
    'Два параллельных автотеста используют один общий аккаунт user@test.com и мешают друг другу',
    card(10, 10, 300, 138, 12) +
      pill(20, 22, 'Worker 1 · cart.spec', 'accent') +
      pill(178, 22, 'Worker 2 · auth.spec', 'warning') +
      rect(96, 62, 128, 42, 'field-error', 8) +
      text(160, 80, 'user@test.com', { size: 8.6, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 95, 'конфликт состояния!', { size: 7.6, weight: 700, cls: 'danger', anchor: 'middle' }) +
      path('M68 40 L118 62', 'stroke-accent') +
      path('M240 40 L202 62', 'stroke-danger') +
      text(160, 128, 'Worker 2 делает logout, пока Worker 1 оплачивает корзину', { size: 7.8, cls: 'muted', anchor: 'middle' }),
    {
      sharedUser: [96, 62, 128, 42],
    },
  ),

  'qa-aqa-ci-pipeline': ill(
    320,
    144,
    'Антипаттерн CI-пайплайна: сначала запускается медленный E2E на 45 минут, а быстрые проверки типов и Unit в самом конце',
    card(10, 12, 300, 120, 12) +
      title(22, 32, 'Порядок этапов CI (Fail-Fast)', 10) +
      pill(22, 48, '1. Lint & Types (20s)', 'success') +
      pill(160, 48, '2. Unit (1m)', 'success') +
      pill(22, 74, '3. API (2m)', 'accent') +
      rect(20, 100, 280, 24, 'field-error', 6) +
      text(160, 116, 'Ошибка: E2E (45m) поставлен перед Lint!', { size: 8.2, weight: 700, cls: 'danger', anchor: 'middle' }),
    {
      slowFirst: [20, 100, 280, 24],
    },
  ),

  'qa-aqa-trace-viewer': ill(
    320,
    158,
    'Playwright Trace Viewer: шаг оформления заказа упал из-за ответа API POST /api/pay 500 Internal Error',
    screen(10, 10, 300, 138, 12) +
      rect(10, 10, 300, 24, 'block', 10) +
      text(20, 26, 'Playwright Trace Viewer · Retry #1', { size: 8.5, weight: 700, cls: 'ink' }) +
      text(22, 52, '1. click(button "Оплатить")  · OK', { size: 8.3, cls: 'ink' }) +
      text(22, 72, '2. expect(toast "Успех")     · FAIL (timeout)', { size: 8.3, weight: 700, cls: 'danger' }) +
      rect(20, 96, 280, 32, 'field-error', 6) +
      text(28, 116, 'Network: POST /api/pay → 500 Internal Error', { size: 8.4, weight: 700, cls: 'danger' }),
    {
      net500: [20, 96, 280, 32],
    },
  ),
};
