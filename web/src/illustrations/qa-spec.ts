import { card, ill, lines, path, rect, screen, text, title, type Illustration } from './kit';

function pill(x: number, y: number, label: string, cls: string) {
  const w = Math.max(34, label.length * 5.6 + 14);
  const tCls = cls === 'block' ? 'ink' : 'on-accent';
  return rect(x, y, w, 16, cls, 5) + text(x + w / 2, y + 11.2, label, { size: 8.3, weight: 700, cls: tCls, anchor: 'middle' });
}

/**
 * Иллюстрации для треков Agile QA, Mobile QA, Security (OWASP), Performance/A11y и Automation (AQA).
 * Все зоны в spot-вопросах разнесены с запасом > 20px.
 */
export const qaSpecArt: Record<string, Illustration> = {
  // === Agile и управление QA ===
  'qa-agile-quadrants': ill(
    320,
    162,
    'Четыре квадранта Agile Testing (Q1–Q4): поддержка команды против критики продукта',
    card(10, 10, 300, 142, 12) +
      rect(22, 22, 132, 54, 'accent', 8) +
      text(88, 42, 'Q2 · Бизнес (поддержка)', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(88, 58, 'BDD, примеры, прототипы', { size: 7.7, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 22, 132, 54, 'warning', 8) +
      text(232, 42, 'Q3 · Бизнес (критика)', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(232, 58, 'Exploratory, UAT, юзабилити', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(22, 86, 132, 54, 'success', 8) +
      text(88, 106, 'Q1 · Тех (поддержка)', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(88, 122, 'Unit и компонентные тесты', { size: 7.6, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 86, 132, 54, 'danger', 8) +
      text(232, 106, 'Q4 · Тех (критика)', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(232, 122, 'Нагрузка, безопасность', { size: 7.6, cls: 'on-accent', anchor: 'middle' }),
  ),

  'qa-risk-matrix': ill(
    320,
    158,
    'Матрица рисков (Вероятность × Влияние): зона критического риска в правом верхнем углу',
    card(10, 10, 300, 138, 12) +
      title(160, 29, 'Риск = Вероятность × Влияние', 10.5).replace('text-anchor="start"', 'text-anchor="middle"') +
      rect(26, 42, 128, 44, 'warning', 8) +
      text(90, 62, 'Низк. вер. · Выс. вл.', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(90, 75, 'Сбой редкого экспорта', { size: 7.6, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 42, 128, 44, 'danger', 8) +
      text(230, 62, 'ВЫСОКИЙ РИСК', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(230, 75, 'Оплата в пик продаж', { size: 7.8, cls: 'on-accent', anchor: 'middle' }) +
      rect(26, 94, 128, 42, 'block', 8) +
      text(90, 114, 'Низк. вер. · Низк. вл.', { size: 8.2, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(90, 126, 'Редкий цвет иконки', { size: 7.5, cls: 'muted', anchor: 'middle' }) +
      rect(166, 94, 128, 42, 'warning', 8) +
      text(230, 114, 'Выс. вер. · Низк. вл.', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(230, 126, 'Лишний пробел в тексте', { size: 7.5, cls: 'on-accent', anchor: 'middle' }),
    {
      highRisk: [166, 42, 128, 44],
    },
  ),

  // === Мобильное тестирование ===
  'qa-mobile-interrupt': ill(
    320,
    182,
    'Мобильный экран оплаты, который прервал входящий звонок',
    rect(96, 8, 128, 166, 'screen', 18) +
      rect(104, 18, 112, 34, 'warning', 10) +
      text(160, 34, 'Входящий звонок', { size: 8.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 46, 'Принять · Сбросить', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(108, 70, 104, 52, 'card', 8) +
      text(160, 90, 'Оплата: 2 490 ₽', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 106, 'Отправка POST...', { size: 7.6, cls: 'muted', anchor: 'middle' }) +
      rect(116, 134, 88, 26, 'accent', 8) +
      text(160, 151, 'Подождите…', { size: 8.4, weight: 600, cls: 'on-accent', anchor: 'middle' }),
    {
      callBanner: [104, 18, 112, 34],
    },
  ),

  'qa-mobile-perms': ill(
    320,
    148,
    'Системный запрос разрешения на геолокацию с вариантами запретить или разрешить один раз',
    card(44, 14, 232, 120, 14) +
      text(160, 38, 'Разрешить доступ к геолокации?', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 54, 'Нужна для показа ближайших ПВЗ', { size: 8, cls: 'muted', anchor: 'middle' }) +
      rect(60, 68, 200, 22, 'accent', 6) +
      text(160, 82, 'При использовании', { size: 8.5, weight: 600, cls: 'on-accent', anchor: 'middle' }) +
      rect(60, 98, 200, 22, 'block', 6) +
      text(160, 112, 'Не разрешать (важен фолбэк!)', { size: 8.3, weight: 600, cls: 'ink', anchor: 'middle' }),
  ),

  // === Безопасность (OWASP) ===
  'qa-sec-xss': ill(
    320,
    152,
    'Форма комментария с неэкранированной XSS-вставкой <script>alert(1)</script>',
    screen(10, 12, 300, 128, 12) +
      title(22, 32, 'Комментарий к товару', 10.5) +
      rect(20, 44, 280, 40, 'field-error', 6) +
      text(28, 68, '<script>alert(1)</script>', { size: 9.8, weight: 700, cls: 'danger' }) +
      text(22, 106, 'Если браузер выполнит этот скрипт — это XSS!', { size: 8.6, weight: 600, cls: 'muted' }) +
      text(22, 122, 'Безопасный вывод: показать как обычный текст', { size: 8.2, cls: 'success' }),
    {
      xssPayload: [20, 44, 280, 40],
    },
  ),

  'qa-sec-csrf': ill(
    320,
    144,
    'Схема CSRF-атаки: вредоносный сайт отправляет скрытую форму в банк с cookie жертвы',
    card(10, 20, 90, 104, 10) +
      pill(18, 30, 'evil.site', 'danger') +
      text(55, 68, 'Скрытая', { size: 8.4, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(55, 81, 'POST-форма', { size: 8.4, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(55, 102, 'без токена', { size: 7.6, cls: 'danger', anchor: 'middle' }) +
      path('M102 72h110m-5-4 5 4-5 4', 'stroke-danger') +
      text(157, 62, 'браузер шлёт', { size: 7.6, cls: 'muted', anchor: 'middle' }) +
      text(157, 86, 'Cookie банка!', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(216, 20, 94, 104, 10) +
      pill(224, 30, 'bank.com', 'accent') +
      text(263, 72, 'Перевод?', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(263, 98, 'Нужны SameSite', { size: 7.5, cls: 'success', anchor: 'middle' }) +
      text(263, 110, '+ CSRF-токен', { size: 7.5, cls: 'success', anchor: 'middle' }),
  ),

  'qa-sec-leak': ill(
    320,
    182,
    'Небезопасный ответ 500, в котором утекли стектрейс сервера и строка подключения с паролем БД',
    screen(10, 8, 300, 166, 12) +
      pill(20, 18, '500 Internal Error', 'danger') +
      rect(20, 44, 280, 38, 'field-error', 6) +
      text(28, 60, 'at AuthService.login (/srv/app/auth.ts:88)', { size: 8.1, weight: 700, cls: 'danger' }) +
      text(28, 73, 'node_modules/pg/lib/client.js:412', { size: 7.6, cls: 'muted' }) +
      rect(20, 114, 280, 38, 'field-error', 6) +
      text(28, 130, 'DB_URL=postgres://admin:S3cr3t!@db:5432', { size: 8.1, weight: 700, cls: 'danger' }) +
      text(28, 143, 'Утечка учётных данных в ответе!', { size: 7.6, cls: 'muted' }),
    {
      stackTrace: [20, 44, 280, 38],
      dbSecret: [20, 114, 280, 38],
    },
  ),

  // === Нагрузка и доступность ===
  'qa-perf-curves': ill(
    320,
    158,
    'Четыре профиля нагрузочного тестирования: Load, Stress, Spike и Soak',
    card(10, 12, 144, 62, 10) +
      text(20, 28, 'Load (ожидаемая)', { size: 8.5, weight: 700, cls: 'success' }) +
      path('M22 62 L46 42 L120 42 L142 62', 'stroke-accent') +
      card(166, 12, 144, 62, 10) +
      text(176, 28, 'Stress (до предела)', { size: 8.5, weight: 700, cls: 'warning' }) +
      path('M178 62 L212 52 L248 38 L294 24', 'stroke-danger') +
      card(10, 84, 144, 62, 10) +
      text(20, 100, 'Spike (резкий всплеск)', { size: 8.5, weight: 700, cls: 'danger' }) +
      path('M22 134 L62 132 L78 96 L94 132 L142 134', 'stroke-danger') +
      card(166, 84, 144, 62, 10) +
      text(176, 100, 'Soak (долгое плато)', { size: 8.5, weight: 700, cls: 'accent' }) +
      path('M178 134 L194 114 L286 114 L298 134', 'stroke-accent'),
  ),

  'qa-perf-percentiles': ill(
    320,
    144,
    'Почему среднее скрывает проблемы: p50 = 120 ms, p95 = 480 ms, p99 = 2.6 s',
    card(10, 12, 300, 120, 12) +
      title(22, 32, 'Перцентили времени ответа (Latency)', 10.5) +
      text(22, 60, 'p50 (медиана)', { size: 8.6, cls: 'ink' }) +
      rect(114, 49, 44, 14, 'success', 4) +
      text(164, 60, '120 ms', { size: 8.6, weight: 700, cls: 'success' }) +
      text(22, 86, 'p95', { size: 8.6, cls: 'ink' }) +
      rect(114, 75, 98, 14, 'warning', 4) +
      text(218, 86, '480 ms', { size: 8.6, weight: 700, cls: 'warning' }) +
      text(22, 112, 'p99 (хвост)', { size: 8.6, cls: 'ink' }) +
      rect(114, 101, 148, 14, 'danger', 4) +
      text(268, 112, '2.6 s', { size: 8.6, weight: 700, cls: 'danger' }),
  ),

  'qa-a11y-focus': ill(
    320,
    136,
    'Сравнение видимой рамки фокуса при навигации с клавиатуры и пропавшего фокуса (outline: none)',
    card(10, 14, 144, 108, 10) +
      pill(20, 24, 'OK · Фокус виден', 'success') +
      rect(24, 58, 116, 34, 'field-focus', 8) +
      text(82, 79, 'Оплатить', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(82, 110, 'Tab заметен сразу', { size: 7.8, cls: 'success', anchor: 'middle' }) +
      card(166, 14, 144, 108, 10) +
      pill(176, 24, 'Баг · outline: none', 'danger') +
      rect(180, 58, 116, 34, 'block', 8) +
      text(238, 79, 'Оплатить', { size: 9.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(238, 110, 'Не видно, где курсор', { size: 7.8, cls: 'danger', anchor: 'middle' }),
  ),

  // === Автоматизация (AQA) ===
  'qa-aqa-locator-bad': ill(
    320,
    126,
    'Хрупкий локатор по структуре DOM: /html/body/div[3]/div[2]/span/button',
    screen(10, 14, 300, 98, 12) +
      pill(22, 24, 'Хрупкий XPath', 'danger') +
      rect(20, 48, 280, 32, 'field-error', 6) +
      text(28, 68, '//div[3]/div[2]/span[1]/button', { size: 9.2, weight: 700, cls: 'danger' }) +
      text(22, 98, 'Упадёт от любой новой обёртки в вёрстке', { size: 8.2, cls: 'muted' }),
  ),

  'qa-aqa-locator-good': ill(
    320,
    126,
    'Устойчивый локатор Playwright по доступной роли: getByRole("button", { name: "Оплатить" })',
    screen(10, 14, 300, 98, 12) +
      pill(22, 24, 'Playwright Best Practice', 'success') +
      rect(20, 48, 280, 32, 'field-success', 6) +
      text(28, 68, "getByRole('button', { name: 'Pay' })", { size: 9, weight: 700, cls: 'success' }) +
      text(22, 98, 'Переживает редизайн и проверяет доступность', { size: 8.2, cls: 'muted' }),
  ),

  'qa-aqa-flaky': ill(
    320,
    152,
    'Фрагмент автотеста с жёстким sleep(5000), вызывающим flaky-падения в CI',
    screen(10, 12, 300, 128, 12) +
      pill(22, 22, 'Flaky test в CI', 'warning') +
      text(22, 56, "await page.click('#save');", { size: 8.8, cls: 'ink' }) +
      rect(18, 68, 284, 32, 'field-error', 6) +
      text(26, 88, 'await page.waitForTimeout(5000); // sleep!', { size: 8.6, weight: 700, cls: 'danger' }) +
      text(22, 122, 'Лучше: expect(toast).toBeVisible() (auto-wait)', { size: 8.2, weight: 600, cls: 'success' }),
    {
      hardSleep: [18, 68, 284, 32],
    },
  ),

  'qa-aqa-pom': ill(
    320,
    144,
    'Архитектура Page Object Model: тест общается с классом страницы, а локаторы скрыты внутри',
    card(12, 24, 126, 96, 10) +
      pill(22, 34, 'Spec (тест)', 'accent') +
      text(22, 68, 'loginPage.signIn(', { size: 8.2, weight: 600, cls: 'ink' }) +
      text(22, 82, '  user, pass)', { size: 8.2, weight: 600, cls: 'ink' }) +
      text(22, 104, 'Только бизнес-шаги', { size: 7.6, cls: 'muted' }) +
      path('M140 72h36m-5-4 5 4-5 4', 'stroke-accent') +
      card(180, 24, 128, 96, 10) +
      pill(190, 34, 'LoginPage', 'success') +
      lines(190, 62, [96, 80, 68], 9, 4) +
      text(190, 104, 'Локаторы в 1 месте', { size: 7.6, cls: 'success', weight: 600 }),
  ),
};
