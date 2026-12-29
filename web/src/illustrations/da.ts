/** SVG-диаграммы для стартовых уроков профессии Data Analyst (без кириллицы внутри SVG для EN). */
import { card, circle, ill, path, rect, screen, text, type Illustration } from './kit';

function pill(x: number, y: number, label: string, cls: string) {
  const w = Math.max(34, label.length * 5.8 + 14);
  const tCls = cls === 'block' ? 'ink' : 'on-accent';
  return rect(x, y, w, 16, cls, 5) + text(x + w / 2, y + 11.2, label, { size: 8.5, weight: 700, cls: tCls, anchor: 'middle' });
}

export const daArt: Record<string, Illustration> = {
  'da-cycle': ill(
    320,
    156,
    'Цикл аналитической задачи от вопроса бизнеса до решения',
    screen(12, 12, 296, 132, 12) +
      text(160, 32, 'Analytics Cycle', { size: 11, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 48, 76, 40, 7) +
      text(64, 65, '1. Question', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(64, 79, 'Goal & scope', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M102 68 H120', 'stroke-accent-bold') +
      card(122, 48, 76, 40, 7) +
      text(160, 65, '2. Data', { size: 8.5, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(160, 79, 'Query & clean', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M198 68 H216', 'stroke-accent-bold') +
      card(218, 48, 76, 40, 7) +
      text(256, 65, '3. Action', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(256, 79, 'Decision', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      pill(62, 104, 'Not just charts', 'block') +
      pill(174, 104, 'Measure impact', 'success'),
  ),
  'da-sql-exec-order': ill(
    320,
    164,
    'Логический порядок выполнения SQL-запроса',
    screen(12, 10, 296, 144, 12) +
      text(86, 28, 'You write', { size: 9.5, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(230, 28, 'DB executes', { size: 9.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(28, 38, 116, 102, 7) +
      text(40, 56, '1. SELECT', { size: 9, weight: 700, cls: 'ink' }) +
      text(40, 74, '2. FROM / JOIN', { size: 9, weight: 600, cls: 'muted' }) +
      text(40, 92, '3. WHERE', { size: 9, weight: 600, cls: 'muted' }) +
      text(40, 110, '4. GROUP BY', { size: 9, weight: 600, cls: 'muted' }) +
      text(40, 128, '5. HAVING / ORDER', { size: 9, weight: 600, cls: 'muted' }) +
      path('M148 88 H168', 'stroke-accent-bold') +
      card(172, 38, 120, 102, 7) +
      text(184, 56, '1. FROM / JOIN', { size: 9, weight: 700, cls: 'accent' }) +
      text(184, 74, '2. WHERE', { size: 9, weight: 700, cls: 'warning' }) +
      text(184, 92, '3. GROUP BY', { size: 9, weight: 700, cls: 'ink' }) +
      text(184, 110, '4. HAVING', { size: 9, weight: 700, cls: 'ink' }) +
      text(184, 128, '5. SELECT / ORDER', { size: 9, weight: 700, cls: 'success' }),
  ),
  'da-funnel-steps': ill(
    320,
    156,
    'Воронка конверсии с пошаговыми потерями',
    screen(12, 12, 296, 132, 12) +
      text(160, 31, 'Checkout Funnel', { size: 10.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(34, 44, 210, 20, 'accent', 5) +
      text(139, 57, 'Visit: 1,000 (100%)', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(34, 70, 126, 20, 'success', 5) +
      text(97, 83, 'Cart: 600 (60%)', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(34, 96, 52, 20, 'warning', 5) +
      text(146, 109, 'Paid: 240 (40% step / 24% total)', { size: 8.5, weight: 700, cls: 'ink' }) +
      text(268, 57, '-40%', { size: 8.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(268, 83, '-60%', { size: 8.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      pill(98, 122, 'Biggest drop = Cart -> Paid', 'danger'),
  ),
  'da-mean-median': ill(
    320,
    156,
    'Среднее сдвигается выбросом, а медиана остаётся устойчивой',
    screen(12, 12, 296, 132, 12) +
      text(160, 31, 'Skewed Revenue Distribution', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M32 108 Q64 42 96 42 Q128 42 152 86 Q190 106 286 108', 'stroke-accent-bold', 'fill="none"') +
      path('M32 108 H288', 'stroke-muted') +
      path('M96 42 V114', 'stroke-success') +
      text(96, 127, 'Median', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M152 86 V114', 'stroke-danger') +
      text(158, 127, 'Mean', { size: 8.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      circle(272, 104, 5, 'danger') +
      text(256, 92, 'Outlier', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }),
  ),
  'da-df-anatomy': ill(
    320,
    156,
    'Структура DataFrame в Pandas: индекс, строки и столбцы Series',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Pandas DataFrame', { size: 10.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(36, 44, 248, 76, 6) +
      rect(36, 44, 52, 76, 'block', 5) +
      rect(162, 44, 62, 76, 'field-focus', 4) +
      path('M36 68 H284 M36 94 H284 M88 44 V120 M162 44 V120 M224 44 V120', 'stroke-muted') +
      text(62, 60, 'index', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(125, 60, 'city', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(193, 60, 'revenue', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(254, 60, 'orders', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(62, 85, '0', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(125, 85, 'SPb', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(193, 85, '1240', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(254, 85, '18', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(62, 110, '1', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(125, 110, 'Kazan', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(193, 110, '980', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(254, 110, '14', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      pill(144, 125, 'Column = Series', 'accent'),
  ),

  // === da-fundamentals: иллюстрации уроков ===
  'da-four-types': ill(
    320,
    164,
    'Четыре ступени аналитики от описания фактов к действию',
    screen(12, 10, 296, 144, 12) +
      text(160, 28, '4 Types of Analytics', { size: 10.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(26, 106, 62, 34, 'block', 6) +
      text(57, 121, '1. Desc', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(57, 132, 'What?', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      rect(94, 86, 62, 54, 'accent', 6) +
      text(125, 106, '2. Diag', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(125, 118, 'Why?', { size: 7.5, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      rect(162, 66, 66, 74, 'warning', 6) +
      text(195, 92, '3. Pred', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(195, 104, 'What next?', { size: 7.2, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      rect(234, 44, 62, 96, 'success', 6) +
      text(265, 76, '4. Prescr', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(265, 88, 'What to do?', { size: 7, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      path('M36 96 L112 72 L182 52 L246 38', 'stroke-accent-bold') +
      text(74, 64, 'Value up ->', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }),
  ),
  'da-role-map': ill(
    320,
    164,
    'Карта ролей в работе с данными: от пайплайнов к решениям',
    screen(12, 10, 296, 144, 12) +
      text(160, 28, 'Data Roles Map', { size: 10.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 42, 82, 46, 7) +
      text(67, 60, 'Data Eng', { size: 8.5, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(67, 74, 'Pipelines, DWH', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M108 65 H122', 'stroke-accent-bold') +
      card(122, 42, 82, 46, 7) +
      text(163, 60, 'Data Analyst', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(163, 74, 'SQL, Insights', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M204 65 H218', 'stroke-accent-bold') +
      card(218, 42, 76, 46, 7) +
      text(256, 60, 'BI Analyst', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(256, 74, 'Dashboards', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(26, 98, 128, 42, 7) +
      text(90, 115, 'Product Analyst', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(90, 129, 'Metrics, Funnels, A/B', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(166, 98, 128, 42, 7) +
      text(230, 115, 'Data Scientist', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(230, 129, 'ML Models, Forecast', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-brief-bad': ill(
    320,
    156,
    'Размытый запрос без цели, периода и решения',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Vague Request', 'danger') +
      rect(24, 52, 272, 46, 'block', 8) +
      text(38, 72, '"Pull all sales ASAP!"', { size: 11, weight: 700, cls: 'danger' }) +
      text(38, 88, 'No period, no metric, no decision', { size: 8.5, weight: 500, cls: 'muted' }) +
      pill(24, 108, 'Wrong numbers', 'block') +
      pill(138, 108, 'Endless edits', 'block'),
  ),
  'da-brief-good': ill(
    320,
    156,
    'Чёткий аналитический бриф с целью, периодом и сегментом',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Clear Brief', 'success') +
      rect(24, 50, 272, 24, 'field-focus', 6) +
      text(34, 65, 'Decision: pause weak ad channels?', { size: 8.8, weight: 700, cls: 'ink' }) +
      rect(24, 80, 132, 24, 'block', 6) +
      text(34, 95, 'Period: last 30 days', { size: 8.2, weight: 600, cls: 'ink' }) +
      rect(164, 80, 132, 24, 'block', 6) +
      text(174, 95, 'Metric: ROMI, CAC', { size: 8.2, weight: 600, cls: 'accent' }) +
      pill(24, 112, 'Segment: iOS & Web', 'accent') +
      pill(156, 112, 'Deadline: Fri 15:00', 'warning'),
  ),
  'da-hypothesis-tree': ill(
    320,
    164,
    'Дерево декомпозиции падения выручки на проверяемые ветки',
    screen(12, 10, 296, 144, 12) +
      rect(104, 22, 112, 26, 'danger', 6) +
      text(160, 38, 'Revenue -15%', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 48 V62 M64 62 H256 M64 62 V74 M160 62 V74 M256 62 V74', 'stroke-accent-bold') +
      card(26, 74, 76, 32, 6) +
      text(64, 93, 'Traffic', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(122, 74, 76, 32, 6) +
      text(160, 93, 'Conversion', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(218, 74, 76, 32, 6) +
      text(256, 93, 'Avg Check', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M160 106 V118', 'stroke-accent-bold') +
      rect(96, 118, 128, 24, 'success', 6) +
      text(160, 133, 'Test: iOS checkout bug?', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),
  'da-output-bad': ill(
    320,
    156,
    'Сырая таблица без вывода и рекомендации',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Raw Dump', 'danger') +
      card(24, 48, 272, 62, 6) +
      path('M24 68 H296 M24 88 H296 M110 48 V110 M198 48 V110', 'stroke-muted') +
      text(67, 62, 'col_1', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(154, 62, '149203.81', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(247, 62, '0.18293', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(67, 82, 'col_2', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(154, 82, '88201.40', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(247, 82, '0.09421', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(160, 129, '"Here is the file, take a look"', { size: 8.5, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-output-good': ill(
    320,
    156,
    'Вывод сверху, график с акцентом и конкретный следующий шаг',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'TL;DR First', 'success') +
      rect(24, 48, 272, 26, 'field-focus', 6) +
      text(34, 64, 'Main: iOS drop caused -12% revenue', { size: 8.8, weight: 700, cls: 'ink' }) +
      rect(34, 84, 24, 28, 'block', 3) +
      rect(66, 80, 24, 32, 'block', 3) +
      rect(98, 96, 24, 16, 'danger', 3) +
      rect(130, 86, 24, 26, 'block', 3) +
      path('M28 112 H160', 'stroke-muted') +
      card(172, 80, 124, 48, 6) +
      text(182, 96, 'Next step:', { size: 8.2, weight: 700, cls: 'success' }) +
      text(182, 110, 'Rollback SDK v4.2', { size: 8, weight: 600, cls: 'ink' }) +
      text(182, 121, 'Impact: +12% rev', { size: 7.5, weight: 500, cls: 'muted' }),
  ),

  // === da-fundamentals: иллюстрации только для вопросов ===
  'da-q-maturity': ill(
    320,
    156,
    'Пирамида аналитической зрелости компании',
    screen(12, 12, 296, 132, 12) +
      rect(114, 24, 92, 24, 'success', 5) +
      text(160, 39, 'Prescriptive', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(88, 52, 144, 24, 'warning', 5) +
      text(160, 67, 'Predictive', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(62, 80, 196, 24, 'accent', 5) +
      text(160, 95, 'Diagnostic', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(36, 108, 248, 24, 'block', 5) +
      text(160, 123, 'Descriptive (Reports & KPIs)', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'da-q-handoff': ill(
    320,
    156,
    'Передача данных между Data Engineer, аналитиком и продуктом',
    screen(12, 12, 296, 132, 12) +
      text(160, 32, 'Analytics Handoff Chain', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 48, 76, 62, 7) +
      text(64, 70, 'DE', { size: 10, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(64, 86, 'ETL / DWH', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(64, 99, 'Clean tables', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M102 79 H122', 'stroke-accent-bold') +
      card(122, 48, 76, 62, 7) +
      text(160, 70, 'DA', { size: 10, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(160, 86, 'Analysis', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(160, 99, 'Insights', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M198 79 H218', 'stroke-accent-bold') +
      card(218, 48, 76, 62, 7) +
      text(256, 70, 'PM / Biz', { size: 9.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(256, 86, 'Decision', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(256, 99, 'Action', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-scope-creep': ill(
    320,
    156,
    'Разрастание задачи без зафиксированного брифа',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Scope Creep', { size: 10, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(28, 46, 78, 28, 'accent', 6) +
      text(67, 63, '1. Quick pull', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M106 60 H122', 'stroke-danger') +
      rect(122, 46, 80, 28, 'warning', 6) +
      text(162, 63, '2. + Segments', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M202 60 H218', 'stroke-danger') +
      rect(218, 46, 74, 28, 'danger', 6) +
      text(255, 63, '3. + Forecast', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(28, 88, 264, 34, 'block', 6) +
      text(160, 108, 'Fix: freeze Goal, Metric, Period & Deadline first', { size: 8.2, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'da-q-mece': ill(
    320,
    156,
    'Сравнение пересекающихся сегментов и MECE-разбиения',
    screen(12, 12, 296, 132, 12) +
      card(24, 26, 126, 104, 8) +
      text(87, 44, 'Overlap (Bad)', { size: 8.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      circle(69, 82, 24, 'warning') +
      circle(105, 82, 24, 'danger') +
      text(87, 120, 'Users counted twice', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(170, 26, 126, 104, 8) +
      text(233, 44, 'MECE (Good)', { size: 8.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(186, 62, 42, 40, 'accent', 5) +
      text(207, 85, 'New', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(236, 62, 44, 40, 'success', 5) +
      text(258, 85, 'Return', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(233, 120, 'No gaps, no overlaps', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-pyramid': ill(
    320,
    156,
    'Принцип пирамиды: главный вывод наверху, аргументы и факты ниже',
    screen(12, 12, 296, 132, 12) +
      rect(92, 24, 136, 26, 'success', 6) +
      text(160, 40, '1. Main Conclusion', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 50 V62 M64 62 H256 M64 62 V72 M160 62 V72 M256 62 V72', 'stroke-accent-bold') +
      rect(28, 72, 72, 24, 'accent', 5) +
      text(64, 87, 'Reason A', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(124, 72, 72, 24, 'accent', 5) +
      text(160, 87, 'Reason B', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(220, 72, 72, 24, 'accent', 5) +
      text(256, 87, 'Reason C', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(28, 106, 264, 24, 'block', 5) +
      text(160, 121, 'Supporting SQL, charts & assumptions', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-data-modeling: иллюстрации уроков ===
  'da-pk-fk': ill(
    320,
    160,
    'Первичный ключ PK в таблице users и внешний ключ FK в таблице orders',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Primary & Foreign Keys', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 40, 108, 72, 7) +
      text(80, 56, 'users', { size: 9, weight: 700, cls: 'accent', anchor: 'middle' }) +
      rect(34, 64, 92, 18, 'field-focus', 4) +
      text(42, 76, 'PK id (INT)', { size: 8, weight: 700, cls: 'accent' }) +
      text(42, 96, 'email (TEXT)', { size: 8, weight: 500, cls: 'muted' }) +
      path('M134 73 H186', 'stroke-accent-bold') +
      text(160, 66, '1 : N', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(186, 40, 108, 72, 7) +
      text(240, 56, 'orders', { size: 9, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(194, 72, 'PK id (INT)', { size: 8, weight: 700, cls: 'ink' }) +
      rect(194, 80, 92, 18, 'block', 4) +
      text(202, 92, 'FK user_id', { size: 8, weight: 700, cls: 'warning' }) +
      pill(60, 122, 'PK: Unique & Not Null', 'accent') +
      pill(196, 122, 'FK: Link', 'warning'),
  ),
  'da-cardinality': ill(
    320,
    156,
    'Три типа связей между таблицами: один к одному, один ко многим и многие ко многим',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Table Relationships', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 44, 84, 86, 7) +
      text(66, 62, '1 : 1', { size: 11, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(66, 82, 'User', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M66 88 V98', 'stroke-accent') +
      text(66, 111, 'Passport', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(118, 44, 84, 86, 7) +
      text(160, 62, '1 : N', { size: 11, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 82, 'User', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M160 88 V98', 'stroke-success') +
      text(160, 111, 'Orders', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(212, 44, 84, 86, 7) +
      text(254, 62, 'M : N', { size: 11, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(254, 80, 'Order <-> Item', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(222, 92, 64, 22, 'block', 4) +
      text(254, 106, 'order_items', { size: 7.2, weight: 700, cls: 'warning', anchor: 'middle' }),
  ),
  'da-norm-bad': ill(
    320,
    156,
    'Денормализованный дубликат адреса клиента в каждой строке заказа',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Duplicate Data', 'danger') +
      card(24, 48, 272, 64, 6) +
      path('M24 69 H296 M24 90 H296 M90 48 V112 M186 48 V112', 'stroke-muted') +
      text(57, 62, 'order #1', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(138, 62, 'Anna · SPb', { size: 7.8, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(241, 62, 'Main St 5', { size: 7.8, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(57, 83, 'order #2', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(138, 83, 'Anna · SPb', { size: 7.8, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(241, 83, 'Main St 5', { size: 7.8, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(57, 104, 'order #3', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(138, 104, 'Anna · SPb', { size: 7.8, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(241, 104, 'Old St 2!', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 130, 'Update anomaly: address out of sync', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-norm-good': ill(
    320,
    156,
    'Нормализованные таблицы customers и orders без дублирования адреса',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Normalized (3NF)', 'success') +
      card(24, 48, 124, 62, 6) +
      text(86, 64, 'customers', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(34, 82, 'id=7 · Anna · SPb', { size: 7.5, weight: 600, cls: 'ink' }) +
      text(34, 98, 'Main St 5 (1 place)', { size: 7.5, weight: 600, cls: 'success' }) +
      path('M148 79 H172', 'stroke-accent-bold') +
      card(172, 48, 124, 62, 6) +
      text(234, 64, 'orders', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(182, 82, '#1 · user_id=7', { size: 7.5, weight: 600, cls: 'ink' }) +
      text(182, 98, '#2 · user_id=7', { size: 7.5, weight: 600, cls: 'ink' }) +
      text(160, 130, 'Change address once -> updated everywhere', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-null-trap': ill(
    320,
    156,
    'Разница между нулём, пустой строкой и значением NULL',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, '0 vs Empty vs NULL', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 44, 82, 54, 7) +
      text(67, 66, '0', { size: 15, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(67, 86, 'Known zero', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(119, 44, 82, 54, 7) +
      text(160, 66, '""', { size: 15, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(160, 86, 'Empty text', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(212, 44, 82, 54, 7) +
      text(253, 66, 'NULL', { size: 12, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(253, 86, 'Unknown', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      pill(44, 110, 'Use: IS NULL', 'success') +
      pill(168, 110, 'Not: = NULL', 'danger'),
  ),
  'da-dq-bad': ill(
    320,
    156,
    'Грязные данные: дубликат ID, отрицательная цена и пустой город',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Dirty Table', 'danger') +
      card(24, 48, 272, 66, 6) +
      path('M24 70 H296 M24 92 H296 M96 48 V114 M186 48 V114', 'stroke-muted') +
      text(60, 63, 'id=101', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(141, 63, 'price=-50', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(241, 63, '2026-13-40', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(60, 85, 'id=101', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(141, 85, 'price=-50', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(241, 85, '2026-13-40', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(60, 106, 'id=102', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(141, 106, 'NULL', { size: 8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(241, 106, 'MSK / moscow', { size: 7.5, weight: 600, cls: 'warning', anchor: 'middle' }) +
      text(160, 131, 'Dupes + invalid values distort KPIs', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-dq-good': ill(
    320,
    156,
    'Чистая таблица после проверок уникальности, форматов и диапазонов',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'DQ Passed', 'success') +
      card(24, 48, 272, 66, 6) +
      path('M24 70 H296 M24 92 H296 M96 48 V114 M186 48 V114', 'stroke-muted') +
      text(60, 63, 'id=101', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(141, 63, 'price=500', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(241, 63, '2026-05-12', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(60, 85, 'id=102', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(141, 85, 'price=320', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(241, 85, 'Moscow', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(60, 106, 'id=103', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(141, 106, 'price=150', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(241, 106, 'Kazan', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(160, 131, 'Unique IDs · valid range · unified labels', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-data-modeling: иллюстрации только для вопросов ===
  'da-q-keys': ill(
    320,
    156,
    'Сравнение стабильного суррогатного ключа user_id и изменяемого email',
    screen(12, 12, 296, 132, 12) +
      card(26, 30, 126, 98, 8) +
      pill(44, 42, 'email as PK', 'danger') +
      text(89, 76, 'a@mail.com', { size: 8.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(89, 94, '-> changed!', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(89, 114, 'Breaks FK links', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 30, 126, 98, 8) +
      pill(182, 42, 'user_id as PK', 'success') +
      text(231, 76, '42081', { size: 12, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(231, 94, 'Never changes', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(231, 114, 'Fast & stable', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-mn-bridge': ill(
    320,
    156,
    'Связь многие ко многим через связующую таблицу enrollments',
    screen(12, 12, 296, 132, 12) +
      text(160, 32, 'Many-to-Many Bridge Table', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 52, 76, 56, 7) +
      text(62, 76, 'students', { size: 8.2, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(62, 92, 'PK id', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M100 80 H120', 'stroke-accent-bold') +
      card(120, 48, 80, 64, 7) +
      text(160, 68, 'enrollments', { size: 7.6, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(160, 84, 'FK student_id', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(160, 98, 'FK course_id', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M200 80 H220', 'stroke-accent-bold') +
      card(220, 52, 76, 56, 7) +
      text(258, 76, 'courses', { size: 8.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(258, 92, 'PK id', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-types': ill(
    320,
    156,
    'Основные типы данных в таблицах: числа, деньги, текст, время и флаги',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Data Types', { size: 10.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(30, 46, 'INT: 42', 'accent') +
      pill(116, 46, 'DECIMAL: 99.90', 'success') +
      pill(228, 46, 'BOOL', 'warning') +
      pill(30, 82, 'TEXT: "SPb"', 'block') +
      pill(134, 82, 'TIMESTAMP: UTC', 'accent') +
      text(160, 122, 'Use DECIMAL for money to avoid float errors', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-null-avg': ill(
    320,
    156,
    'Поведение COUNT и AVG при наличии NULL в столбце',
    screen(12, 12, 296, 132, 12) +
      card(28, 30, 88, 96, 7) +
      text(72, 48, 'col x', { size: 9, weight: 700, cls: 'accent', anchor: 'middle' }) +
      path('M28 56 H116 M28 79 H116 M28 102 H116', 'stroke-muted') +
      text(72, 71, '10', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(72, 94, '20', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(72, 117, 'NULL', { size: 9, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(136, 30, 156, 96, 7) +
      text(150, 56, 'COUNT(*) = 3', { size: 9.5, weight: 700, cls: 'ink' }) +
      text(150, 80, 'COUNT(x) = 2', { size: 9.5, weight: 700, cls: 'warning' }) +
      text(150, 104, 'AVG(x)   = 15', { size: 9.5, weight: 700, cls: 'success' }),
  ),
  'da-q-dq-dims': ill(
    320,
    156,
    'Шесть измерений качества данных',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Data Quality Dimensions', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(28, 48, 'Completeness', 'accent') +
      pill(132, 48, 'Uniqueness', 'success') +
      pill(224, 48, 'Validity', 'warning') +
      pill(28, 86, 'Consistency', 'block') +
      pill(128, 86, 'Timeliness', 'accent') +
      pill(216, 86, 'Accuracy', 'success') +
      text(160, 124, 'Check before building KPIs or dashboards', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-spreadsheets: иллюстрации уроков ===
  'da-sheet-bad': ill(
    320,
    156,
    'Неаккуратный лист: объединённые ячейки, пустые строки и ручные суммы',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Messy Sheet', 'danger') +
      rect(24, 48, 272, 20, 'warning', 4) +
      text(160, 61, 'Merged header: Q1 Sales (Draft v3)', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      card(24, 72, 272, 42, 4) +
      path('M24 92 H296 M114 72 V114 M206 72 V114', 'stroke-muted') +
      text(69, 86, 'SPb', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(160, 86, '1,200 RUB', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(251, 86, 'blank row!', { size: 7.5, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(160, 106, 'Subtotal typed manually inside raw data', { size: 7.5, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(160, 131, 'Breaks sorting, filters & Pivot Tables', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-sheet-good': ill(
    320,
    156,
    'Чистая плоская таблица: один заголовок, один тип данных и отдельные листы',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Tidy Table', 'success') +
      card(24, 48, 272, 64, 5) +
      rect(24, 48, 272, 20, 'accent', 4) +
      text(69, 61, 'date', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 61, 'city', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(251, 61, 'amount', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M24 90 H296 M114 48 V112 M206 48 V112', 'stroke-muted') +
      text(69, 83, '2026-05-01', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(160, 83, 'SPb', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(251, 83, '1200', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(69, 104, '2026-05-02', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(160, 104, 'Kazan', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(251, 104, '950', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      pill(24, 119, 'Tab: Raw', 'block') +
      pill(98, 119, 'Tab: Calc', 'accent') +
      pill(174, 119, 'Tab: Report', 'success'),
  ),
  'da-lookup-flow': ill(
    320,
    156,
    'Схема поиска цены по ключу SKU-42 с помощью XLOOKUP',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'XLOOKUP Flow', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 44, 110, 62, 7) +
      text(81, 60, 'sales', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      rect(34, 68, 94, 20, 'field-focus', 4) +
      text(81, 81, 'SKU-42  -> ?', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      path('M136 78 H184', 'stroke-accent-bold') +
      text(160, 71, 'match', { size: 7.5, weight: 700, cls: 'muted', anchor: 'middle' }) +
      card(184, 44, 110, 62, 7) +
      text(239, 60, 'catalog', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(192, 68, 94, 20, 'block', 4) +
      text(239, 81, 'SKU-42 | 890', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      pill(44, 116, 'Works left & right', 'success') +
      pill(176, 116, 'if_not_found: 0', 'warning'),
  ),
  'da-pivot-map': ill(
    320,
    160,
    'Структура сводной таблицы Pivot Table: строки, столбцы, значения и фильтр',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Pivot Table Anatomy', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(26, 40, 'Filter: Channel', 'warning') +
      card(26, 66, 122, 70, 6) +
      rect(26, 66, 44, 20, 'block', 4) +
      rect(70, 66, 78, 20, 'accent', 4) +
      text(109, 79, 'Cols: Month', { size: 7.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(26, 86, 44, 50, 'success', 4) +
      text(48, 108, 'Rows:', { size: 7, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(48, 120, 'City', { size: 7, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(109, 114, 'SUM(Rev)', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(162, 42, 132, 94, 7) +
      text(174, 62, 'Drag & drop:', { size: 8.2, weight: 700, cls: 'accent' }) +
      text(174, 80, '- No manual formulas', { size: 7.5, weight: 500, cls: 'muted' }) +
      text(174, 96, '- Fast cross-cuts', { size: 7.5, weight: 500, cls: 'muted' }) +
      text(174, 112, '- Sum / Count / Avg', { size: 7.5, weight: 500, cls: 'muted' }) +
      text(174, 128, '- Easy to refresh', { size: 7.5, weight: 500, cls: 'muted' }),
  ),
  'da-refs-dollar': ill(
    320,
    156,
    'Четыре типа ссылок в формулах со знаком доллара',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Cell References ($ Lock)', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 46, 126, 38, 6) +
      text(89, 63, 'A1', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(89, 77, 'Both move', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 46, 126, 38, 6) +
      text(231, 63, '$A$1', { size: 10, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(231, 77, 'Fully locked', { size: 7.4, weight: 600, cls: 'accent', anchor: 'middle' }) +
      card(26, 94, 126, 38, 6) +
      text(89, 111, '$A1', { size: 10, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(89, 125, 'Column locked', { size: 7.4, weight: 600, cls: 'success', anchor: 'middle' }) +
      card(168, 94, 126, 38, 6) +
      text(231, 111, 'A$1', { size: 10, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(231, 125, 'Row locked', { size: 7.4, weight: 600, cls: 'warning', anchor: 'middle' }),
  ),
  'da-model-bad': ill(
    320,
    156,
    'Жёстко зашитые числа внутри формул мешают менять сценарии',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Hardcoded', 'danger') +
      rect(24, 52, 272, 24, 'block', 6) +
      text(36, 67, '= B2 * 0.18 * 92.5', { size: 9.5, weight: 700, cls: 'danger' }) +
      rect(24, 82, 272, 24, 'block', 6) +
      text(36, 97, '= B3 * 0.18 * 91.0  (forgot!)', { size: 9, weight: 700, cls: 'danger' }) +
      text(160, 128, 'Rate changed -> edit 50 formulas manually', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-model-good': ill(
    320,
    156,
    'Отдельный блок Inputs для параметров и чистые формулы со ссылками',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Dynamic Model', 'success') +
      card(24, 50, 114, 56, 6) +
      text(81, 66, 'Inputs', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(34, 82, 'VAT:  20%', { size: 8, weight: 600, cls: 'ink' }) +
      text(34, 96, 'FX:   92.5', { size: 8, weight: 600, cls: 'ink' }) +
      path('M138 78 H160', 'stroke-accent-bold') +
      card(160, 50, 136, 56, 6) +
      text(228, 66, 'Formulas', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(170, 82, '= B2 * $B$2 * $B$3', { size: 8, weight: 700, cls: 'success' }) +
      text(170, 96, '= B3 * $B$2 * $B$3', { size: 8, weight: 700, cls: 'success' }) +
      text(160, 128, 'Change 1 input -> whole model updates', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-spreadsheets: иллюстрации только для вопросов ===
  'da-q-xlookup-vs-vlookup': ill(
    320,
    156,
    'Сравнение VLOOKUP и XLOOKUP по гибкости поиска',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 128, 100, 8) +
      pill(42, 40, 'VLOOKUP', 'warning') +
      text(88, 72, 'Right only ->', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(88, 90, 'Col index = 4', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(88, 108, 'Breaks on insert', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 28, 128, 100, 8) +
      pill(186, 40, 'XLOOKUP', 'success') +
      text(232, 72, '<- Both ways ->', { size: 8.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(232, 90, 'Return range', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(232, 108, 'Safe on insert', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-sumifs': ill(
    320,
    156,
    'Условное суммирование SUMIFS по нескольким критериям',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'SUMIFS (Multi-Criteria)', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(28, 46, 264, 26, 'field-focus', 6) +
      text(160, 62, '=SUMIFS(rev, city, "SPb", amt, ">500")', { size: 8.2, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(34, 86, 'sum_range FIRST', 'accent') +
      pill(156, 86, 'AND logic', 'success') +
      text(160, 124, 'Sums only rows matching every condition', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-pivot-slice': ill(
    320,
    156,
    'Сводная таблица с процентом от общего итога и срезом Slicer',
    screen(12, 12, 296, 132, 12) +
      pill(28, 26, 'Slicer: 2026', 'accent') +
      pill(134, 26, '% of Grand Total', 'success') +
      card(28, 52, 264, 72, 6) +
      path('M28 76 H292 M28 100 H292 M122 52 V124 M210 52 V124', 'stroke-muted') +
      text(75, 68, 'City', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(166, 68, 'Rev', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(251, 68, 'Share', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(75, 92, 'Moscow', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(166, 92, '600k', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(251, 92, '60%', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(75, 116, 'SPb', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(166, 116, '400k', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(251, 116, '40%', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-q-errors': ill(
    320,
    156,
    'Четыре частые ошибки формул в Excel и Google Sheets',
    screen(12, 12, 296, 132, 12) +
      card(26, 26, 128, 46, 6) +
      text(90, 46, '#N/A', { size: 10, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(90, 62, 'Value not found', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(166, 26, 128, 46, 6) +
      text(230, 46, '#DIV/0!', { size: 10, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(230, 62, 'Divide by zero', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(26, 84, 128, 46, 6) +
      text(90, 104, '#REF!', { size: 10, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(90, 120, 'Deleted cell link', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(166, 84, 128, 46, 6) +
      text(230, 104, '#VALUE!', { size: 10, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(230, 120, 'Wrong data type', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-sensitivity': ill(
    320,
    156,
    'Три сценария прогноза выручки: пессимистичный, базовый и оптимистичный',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Scenario Matrix', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 46, 84, 78, 7) +
      text(66, 66, 'Bear', { size: 9, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(66, 88, 'CR 2.0%', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(66, 108, '1.2M', { size: 11, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(118, 46, 84, 78, 7) +
      text(160, 66, 'Base', { size: 9, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(160, 88, 'CR 3.0%', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(160, 108, '1.8M', { size: 11, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(212, 46, 84, 78, 7) +
      text(254, 66, 'Bull', { size: 9, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(254, 88, 'CR 4.0%', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(254, 108, '2.4M', { size: 11, weight: 700, cls: 'success', anchor: 'middle' }),
  ),

  // === da-sql-core: иллюстрации уроков ===
  'da-sql-where-logic': ill(
    320,
    156,
    'Логика WHERE: приоритет AND выше OR, используйте скобки',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'WHERE Filter Logic', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(26, 46, 268, 28, 'field-focus', 6) +
      text(160, 63, "(city = 'SPb' OR city = 'MSK') AND amt > 0", { size: 8.2, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(28, 86, 'IN (...)', 'accent') +
      pill(104, 86, 'BETWEEN', 'warning') +
      pill(194, 86, 'LIKE / ILIKE', 'success') +
      text(160, 126, 'Rule: AND binds tighter than OR -> use ( )', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-groupby-bad': ill(
    320,
    156,
    'Ошибка: фильтр по агрегату COUNT(*) написан внутри WHERE',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'SQL Error', 'danger') +
      rect(24, 52, 272, 56, 'block', 8) +
      text(36, 72, 'SELECT city, COUNT(*)', { size: 9, weight: 700, cls: 'ink' }) +
      text(36, 88, 'FROM orders', { size: 9, weight: 600, cls: 'muted' }) +
      text(36, 102, 'WHERE COUNT(*) > 5   <-- FAIL', { size: 8.5, weight: 700, cls: 'danger' }) +
      text(160, 128, 'Groups are not built yet during WHERE', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-groupby-good': ill(
    320,
    156,
    'Правильно: фильтр по агрегату COUNT(*) вынесен в блок HAVING',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Valid SQL', 'success') +
      rect(24, 48, 272, 66, 'block', 8) +
      text(36, 66, 'SELECT city, COUNT(*)', { size: 9, weight: 700, cls: 'ink' }) +
      text(36, 82, 'FROM orders', { size: 9, weight: 600, cls: 'muted' }) +
      text(36, 96, 'GROUP BY city', { size: 9, weight: 700, cls: 'accent' }) +
      text(36, 110, 'HAVING COUNT(*) > 5  <-- OK', { size: 8.5, weight: 700, cls: 'success' }) +
      text(160, 131, 'WHERE filters rows · HAVING filters groups', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-sql-case-flow': ill(
    320,
    160,
    'Порядок срабатывания веток CASE WHEN сверху вниз',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'CASE WHEN Cascade', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(34, 40, 252, 22, 'accent', 5) +
      text(160, 54, "WHEN amt >= 10000 THEN 'VIP'", { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 62 V70', 'stroke-accent-bold') +
      rect(34, 70, 252, 22, 'warning', 5) +
      text(160, 84, "WHEN amt >= 1000  THEN 'Mid'", { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 92 V100', 'stroke-accent-bold') +
      rect(34, 100, 252, 22, 'block', 5) +
      text(160, 114, "ELSE 'Small'  END", { size: 8.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 137, 'First true branch wins -> always add ELSE', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-date-bad': ill(
    320,
    156,
    'Ловушка BETWEEN на timestamp: теряются события 31 мая после полуночи',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Missing Day!', 'danger') +
      rect(24, 52, 272, 30, 'block', 6) +
      text(160, 70, "BETWEEN '2026-05-01' AND '2026-05-31'", { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(24, 92, 232, 16, 'accent', 4) +
      rect(256, 92, 40, 16, 'danger', 4) +
      text(140, 103, 'May 1 .. May 31 00:00', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(276, 103, 'LOST', { size: 7, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 129, 'May 31 00:01 - 23:59 silently dropped', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-date-good': ill(
    320,
    156,
    'Полуоткрытый интервал дат включает весь последний день месяца',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Full Month', 'success') +
      rect(24, 52, 272, 30, 'field-focus', 6) +
      text(160, 70, ">= '2026-05-01' AND < '2026-06-01'", { size: 8.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(24, 92, 272, 16, 'success', 4) +
      text(160, 103, 'All of May 1 .. May 31 23:59:59.999', { size: 7.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 129, 'Works for DATE, TIMESTAMP & index scans', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-sql-core: иллюстрации только для вопросов ===
  'da-q-and-or': ill(
    320,
    156,
    'Сравнение приоритета AND и OR без скобок и со скобками',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 272, 44, 6) +
      pill(34, 38, 'No ( )', 'danger') +
      text(104, 53, "A OR B AND C  ->  A OR (B AND C)", { size: 7.8, weight: 700, cls: 'danger' }) +
      card(24, 82, 272, 44, 6) +
      pill(34, 92, 'Safe', 'success') +
      text(104, 107, "(A OR B) AND C  ->  explicit intent", { size: 7.8, weight: 700, cls: 'success' }),
  ),
  'da-q-like-wildcards': ill(
    320,
    156,
    'Подстановочные знаки LIKE: процент для любой длины, подчёркивание для одного символа',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'LIKE Wildcards', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(28, 48, "'A%' -> any chars", 'accent') +
      pill(168, 48, "'_at' -> 1 char", 'warning') +
      pill(28, 86, "ILIKE -> ignore case (PG)", 'success') +
      text(160, 124, 'Use lower(col) if DB is case-sensitive', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-having-vs-where': ill(
    320,
    156,
    'Разница между WHERE до группировки и HAVING после группировки',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'WHERE vs HAVING', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(24, 52, 58, 34, 'block', 6) +
      text(53, 72, 'Rows', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M82 69 H96', 'stroke-accent-bold') +
      rect(96, 52, 62, 34, 'warning', 6) +
      text(127, 72, 'WHERE', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M158 69 H172', 'stroke-accent-bold') +
      rect(172, 52, 62, 34, 'accent', 6) +
      text(203, 72, 'GROUP', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M234 69 H248', 'stroke-accent-bold') +
      rect(248, 52, 52, 34, 'success', 6) +
      text(274, 72, 'HAVING', { size: 7.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 118, 'WHERE drops rows · HAVING drops whole groups', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-case-order': ill(
    320,
    156,
    'Ловушка порядка веток CASE WHEN: узкое условие должно идти раньше широкого',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 128, 100, 7) +
      pill(44, 38, 'Wrong Order', 'danger') +
      text(34, 68, '1. x > 100 -> "Mid"', { size: 7.5, weight: 700, cls: 'danger' }) +
      text(34, 88, '2. x > 1000 -> "VIP"', { size: 7.5, weight: 600, cls: 'muted' }) +
      text(88, 114, 'x=5000 gets "Mid"!', { size: 7.4, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(168, 28, 128, 100, 7) +
      pill(190, 38, 'Right Order', 'success') +
      text(178, 68, '1. x > 1000 -> "VIP"', { size: 7.5, weight: 700, cls: 'success' }) +
      text(178, 88, '2. x > 100 -> "Mid"', { size: 7.5, weight: 600, cls: 'ink' }) +
      text(232, 114, 'x=5000 gets "VIP"', { size: 7.4, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-q-date-trunc': ill(
    320,
    156,
    'Функция DATE_TRUNC округляет дату до начала месяца',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, "DATE_TRUNC('month', ts)", { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 48, 122, 50, 7) +
      text(87, 68, '2026-05-19', { size: 9, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(87, 84, '14:32:10', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      path('M148 73 H172', 'stroke-accent-bold') +
      card(172, 48, 122, 50, 7) +
      text(233, 68, '2026-05-01', { size: 9, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(233, 84, '00:00:00', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(160, 122, 'Perfect for monthly cohorts & trend charts', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-sql-joins: иллюстрации уроков ===
  'da-joins-venn': ill(
    320,
    160,
    'Четыре базовых типа JOIN: INNER, LEFT, RIGHT и FULL',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'SQL JOIN Types', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 38, 128, 48, 7) +
      circle(56, 62, 14, 'block') +
      circle(72, 62, 14, 'block') +
      circle(64, 62, 6, 'accent') +
      text(118, 59, 'INNER', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(118, 72, 'Match only', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 38, 128, 48, 7) +
      circle(200, 62, 14, 'accent') +
      circle(216, 62, 14, 'block') +
      text(262, 59, 'LEFT', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(262, 72, 'All left + R', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(24, 94, 128, 48, 7) +
      circle(56, 118, 14, 'block') +
      circle(72, 118, 14, 'success') +
      text(118, 115, 'RIGHT', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(118, 128, 'L + all right', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 94, 128, 48, 7) +
      circle(200, 118, 14, 'warning') +
      circle(216, 118, 14, 'warning') +
      text(262, 115, 'FULL', { size: 8.5, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(262, 128, 'Keep both', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-left-where-bad': ill(
    320,
    156,
    'Ловушка LEFT JOIN: фильтр по правой таблице в WHERE превращает его в INNER JOIN',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Silent INNER!', 'danger') +
      rect(24, 50, 272, 60, 'block', 7) +
      text(34, 68, 'FROM users u', { size: 8.5, weight: 600, cls: 'ink' }) +
      text(34, 84, 'LEFT JOIN orders o ON o.user_id = u.id', { size: 8, weight: 600, cls: 'muted' }) +
      text(34, 100, "WHERE o.status = 'paid'   <-- drops NULL!", { size: 8, weight: 700, cls: 'danger' }) +
      text(160, 129, 'Users with 0 orders quietly disappear', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-left-where-good': ill(
    320,
    156,
    'Правильный LEFT JOIN: фильтр по правой таблице перенесён в условие ON',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Filter in ON', 'success') +
      rect(24, 50, 272, 60, 'field-focus', 7) +
      text(34, 68, 'FROM users u', { size: 8.5, weight: 600, cls: 'ink' }) +
      text(34, 84, 'LEFT JOIN orders o ON o.user_id = u.id', { size: 8, weight: 600, cls: 'ink' }) +
      text(34, 100, "  AND o.status = 'paid'   <-- keeps all!", { size: 8, weight: 700, cls: 'success' }) +
      text(160, 129, 'Every user stays, non-payers get NULL', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-fanout-bad': ill(
    320,
    156,
    'Размножение строк при JOIN заказа с двумя попытками оплаты',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Fan-out Bug!', 'danger') +
      card(24, 50, 112, 54, 6) +
      text(80, 68, 'orders (1 row)', { size: 7.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(80, 88, '#10 · $100', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      path('M136 77 H156', 'stroke-danger') +
      card(156, 46, 140, 64, 6) +
      text(226, 62, 'Joined (2 rows!)', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(226, 80, '#10 · $100 · pay1', { size: 7.6, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(226, 96, '#10 · $100 · pay2', { size: 7.6, weight: 600, cls: 'danger', anchor: 'middle' }) +
      text(160, 130, 'SUM(orders.total) = $200 instead of $100!', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }),
  ),
  'da-fanout-good': ill(
    320,
    156,
    'Агрегация платежей по order_id до JOIN сохраняет честную сумму заказа',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Pre-Aggregate', 'success') +
      card(24, 50, 118, 56, 6) +
      text(83, 68, 'pay_agg CTE', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(83, 86, 'GROUP BY order_id', { size: 7.3, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(83, 98, '(1 row per order)', { size: 7, weight: 600, cls: 'success', anchor: 'middle' }) +
      path('M142 78 H164', 'stroke-accent-bold') +
      card(164, 50, 132, 56, 6) +
      text(230, 68, 'orders LEFT JOIN', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(230, 88, '#10 · $100 · 2 tries', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 130, '1:1 match -> SUM stays exact ($100)', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-union-sets': ill(
    320,
    156,
    'Четыре операции над множествами строк: UNION ALL, UNION, INTERSECT и EXCEPT',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Set Operations', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 44, 128, 38, 6) +
      text(88, 61, 'UNION ALL', { size: 8.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(88, 74, 'Stack + keep dupes', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 44, 128, 38, 6) +
      text(232, 61, 'UNION', { size: 8.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(232, 74, 'Stack + deduplicate', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(24, 92, 128, 38, 6) +
      text(88, 109, 'INTERSECT', { size: 8.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(88, 122, 'In both A and B', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 92, 128, 38, 6) +
      text(232, 109, 'EXCEPT', { size: 8.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(232, 122, 'In A but not in B', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-cte-flow': ill(
    320,
    156,
    'Пошаговая структура CTE: WITH шаг 1, шаг 2 и итоговый SELECT',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'CTE Readable Pipeline', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(26, 48, 78, 46, 'accent', 6) +
      text(65, 68, '1. clean', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(65, 82, 'Filter tests', { size: 7, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      path('M104 71 H120', 'stroke-accent-bold') +
      rect(120, 48, 80, 46, 'warning', 6) +
      text(160, 68, '2. agg', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 82, 'GROUP BY id', { size: 7, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      path('M200 71 H216', 'stroke-accent-bold') +
      rect(216, 48, 78, 46, 'success', 6) +
      text(255, 68, '3. SELECT', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(255, 82, 'Final KPI', { size: 7, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 120, 'Top-down story instead of nested subqueries', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-sql-joins: иллюстрации только для вопросов ===
  'da-q-cross-self': ill(
    320,
    156,
    'Сравнение CROSS JOIN (все пары) и SELF JOIN (таблица сама с собой)',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 128, 100, 7) +
      pill(38, 40, 'CROSS JOIN', 'warning') +
      text(88, 74, '3 cities x 7 days', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(88, 92, '= 21 rows grid', { size: 8.5, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(88, 112, 'No ON clause', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 28, 128, 100, 7) +
      pill(186, 40, 'SELF JOIN', 'accent') +
      text(232, 74, 'emp e JOIN emp m', { size: 7.6, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(232, 92, 'e.mgr_id = m.id', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(232, 112, 'Trees & org charts', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-anti-join': ill(
    320,
    156,
    'Паттерн Anti-Join: находим пользователей без единого заказа',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Anti-Join Pattern', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(26, 46, 268, 52, 'field-focus', 6) +
      text(38, 66, 'FROM users u', { size: 8.5, weight: 600, cls: 'ink' }) +
      text(38, 80, 'LEFT JOIN orders o ON o.user_id = u.id', { size: 8, weight: 600, cls: 'muted' }) +
      text(38, 94, 'WHERE o.id IS NULL   <-- never ordered', { size: 8, weight: 700, cls: 'accent' }) +
      text(160, 124, 'Keeps only left rows with no match on right', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-fanout-math': ill(
    320,
    156,
    'При дубликатах ключа 2 строки слева и 3 справа дают 6 строк после JOIN',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Many-to-Many Multiplication', { size: 9.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(26, 48, 70, 54, 6) +
      text(61, 72, '2 rows', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(61, 88, 'key = A', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(112, 79, 'x', { size: 12, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(126, 48, 70, 54, 6) +
      text(161, 72, '3 rows', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(161, 88, 'key = A', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(210, 79, '=', { size: 12, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(224, 48, 70, 54, 6) +
      text(259, 72, '6 rows', { size: 9.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(259, 88, 'Exploded!', { size: 7.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 126, 'Check key uniqueness before every JOIN', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-union-cols': ill(
    320,
    156,
    'Правила UNION ALL: одинаковое число столбцов и совместимые типы',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'UNION Rules', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(28, 48, 'Same column count', 'accent') +
      pill(168, 48, 'Matching types', 'success') +
      rect(28, 80, 264, 28, 'block', 6) +
      text(160, 97, 'SELECT id, city FROM a  UNION ALL  SELECT id, city FROM b', { size: 7.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 126, 'Column names come from the FIRST query', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-exists-vs-in': ill(
    320,
    156,
    'Сравнение NOT EXISTS и NOT IN при наличии NULL в подзапросе',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 128, 100, 7) +
      pill(44, 40, 'NOT IN', 'danger') +
      text(88, 76, '(1, 2, NULL)', { size: 8.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(88, 98, 'Returns 0 rows!', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(168, 28, 128, 100, 7) +
      pill(180, 40, 'NOT EXISTS', 'success') +
      text(232, 76, 'Checks row match', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(232, 98, 'Safe with NULL', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }),
  ),

  // === da-sql-advanced: иллюстрации уроков ===
  'da-win-vs-group-bad': ill(
    320,
    156,
    'GROUP BY схлопывает отдельные строки заказов в одну строку на город',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'GROUP BY Collapses', 'warning') +
      card(24, 50, 114, 62, 6) +
      text(81, 66, '4 orders', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(81, 82, 'MSK: 100, 200', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(81, 98, 'SPb: 150, 50', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M138 81 H162', 'stroke-accent-bold') +
      card(162, 56, 134, 50, 6) +
      text(229, 75, 'MSK -> 300', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(229, 93, 'SPb -> 200', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 130, 'Individual order rows are gone', { size: 8, weight: 600, cls: 'warning', anchor: 'middle' }),
  ),
  'da-win-vs-group-good': ill(
    320,
    156,
    'Оконная функция сохраняет все строки и добавляет итог по городу рядом',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'OVER Keeps Rows', 'success') +
      card(24, 48, 272, 66, 6) +
      path('M24 68 H296 M24 88 H296 M120 48 V114 M202 48 V114', 'stroke-muted') +
      text(72, 62, 'MSK · 100', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(161, 62, 'city_sum = 300', { size: 7.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(249, 62, '33%', { size: 7.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(72, 82, 'MSK · 200', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(161, 82, 'city_sum = 300', { size: 7.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(249, 82, '67%', { size: 7.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(72, 104, 'SPb · 150', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(161, 104, 'city_sum = 200', { size: 7.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(249, 104, '75%', { size: 7.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(160, 131, 'Easy share of total without extra JOIN', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-rank-trio': ill(
    320,
    156,
    'Сравнение ROW_NUMBER, RANK и DENSE_RANK на одинаковых значениях',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Ranking Functions on Ties', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 44, 268, 86, 6) +
      path('M26 64 H294 M26 86 H294 M26 108 H294 M84 44 V130 M154 44 V130 M220 44 V130', 'stroke-muted') +
      text(55, 57, 'score', { size: 7.5, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(119, 57, 'ROW_NUM', { size: 7.2, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(187, 57, 'RANK', { size: 7.2, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(257, 57, 'DENSE_RANK', { size: 7, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(55, 79, '100 / 90', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(119, 79, '1 / 2', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(187, 79, '1 / 2', { size: 8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(257, 79, '1 / 2', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(55, 101, '90 (tie)', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(119, 101, '3', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(187, 101, '2', { size: 8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(257, 101, '2', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(55, 122, '80', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(119, 122, '4', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(187, 122, '4 (gap!)', { size: 7.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(257, 122, '3 (no gap)', { size: 7.6, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-lag-lead': ill(
    320,
    156,
    'Смещения LAG (предыдущее значение) и LEAD (следующее значение) на ленте времени',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'LAG & LEAD Shifts', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 56, 78, 46, 7) +
      text(65, 76, 'Day 1: 100', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(65, 92, 'LAG ->', { size: 7.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      path('M104 79 H121', 'stroke-accent-bold') +
      card(121, 52, 78, 54, 7) +
      text(160, 74, 'Day 2: 140', { size: 8.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 92, 'Current', { size: 7.5, weight: 600, cls: 'success', anchor: 'middle' }) +
      path('M199 79 H216', 'stroke-accent-bold') +
      card(216, 56, 78, 46, 7) +
      text(255, 76, 'Day 3: 180', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(255, 92, '<- LEAD', { size: 7.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(160, 124, 'val - LAG(val) = +40 day-over-day change', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-window-frame': ill(
    320,
    156,
    'Скользящее окно из трёх строк: две предыдущие и текущая',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Rolling Window Frame', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(28, 48, 48, 36, 'block', 5) +
      text(52, 70, 'd1', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      rect(82, 48, 156, 36, 'field-focus', 6) +
      rect(86, 52, 46, 28, 'accent', 4) +
      text(109, 70, 'd2 (-2)', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(137, 52, 46, 28, 'accent', 4) +
      text(160, 70, 'd3 (-1)', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(188, 52, 46, 28, 'success', 4) +
      text(211, 70, 'd4 (cur)', { size: 7, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(244, 48, 48, 36, 'block', 5) +
      text(268, 70, 'd5', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(160, 108, 'ROWS BETWEEN 2 PRECEDING AND CURRENT ROW', { size: 7.3, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(160, 126, 'Smooths noisy daily spikes in charts', { size: 8, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-index-bad': ill(
    320,
    156,
    'Функция вокруг индексированной колонки вызывает полный перебор таблицы',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Seq Scan (Slow)', 'danger') +
      rect(24, 52, 272, 34, 'block', 6) +
      text(160, 72, 'WHERE EXTRACT(year FROM dt) = 2026', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(24, 96, 272, 14, 'danger', 4) +
      text(160, 106, 'Reads 100% of rows (10M)', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 130, 'Function on column disables B-Tree index', { size: 7.8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-index-good': ill(
    320,
    156,
    'Диапазон без функции позволяет базе быстро перейти к индексу',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Index Scan (Fast)', 'success') +
      rect(24, 52, 272, 34, 'field-focus', 6) +
      text(160, 72, "WHERE dt >= '2026-01-01' AND dt < '2027-01-01'", { size: 7.6, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(24, 96, 272, 14, 'block', 4) +
      rect(200, 96, 48, 14, 'success', 4) +
      text(224, 106, '5% read', { size: 6.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 130, 'SARGable range uses index directly', { size: 7.8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-sql-advanced: иллюстрации только для вопросов ===
  'da-q-over-syntax': ill(
    320,
    156,
    'Анатомия оконного выражения OVER с PARTITION BY, ORDER BY и фреймом',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Window Expression', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(24, 48, 272, 30, 'field-focus', 6) +
      text(160, 66, 'FUNC(x) OVER (PARTITION BY a ORDER BY b)', { size: 7.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(26, 92, 'PARTITION = group', 'accent') +
      pill(144, 92, 'ORDER = sequence', 'warning') +
      text(160, 126, 'Runs AFTER WHERE, GROUP BY and HAVING', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-ties-rank': ill(
    320,
    156,
    'Таблица продаж с ничьей [500, 400, 400, 300] для сравнения рангов',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Sorted Values with a Tie', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(34, 48, 56, 48, 'accent', 6) +
      text(62, 76, '500', { size: 11, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(98, 48, 56, 48, 'warning', 6) +
      text(126, 76, '400', { size: 11, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(162, 48, 56, 48, 'warning', 6) +
      text(190, 76, '400', { size: 11, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(226, 48, 56, 48, 'block', 6) +
      text(254, 76, '300', { size: 11, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 120, 'How should 400 and 300 be numbered?', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-running-total': ill(
    320,
    156,
    'Накопительная сумма продаж по дням',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Running Total (Cumulative SUM)', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(28, 44, 264, 78, 6) +
      path('M28 64 H292 M28 84 H292 M28 104 H292 M112 44 V122 M200 44 V122', 'stroke-muted') +
      text(70, 58, 'Day', { size: 7.8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(156, 58, 'Daily', { size: 7.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(246, 58, 'Running', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(70, 78, 'Mon', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(156, 78, '10', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(246, 78, '10', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(70, 98, 'Tue', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(156, 98, '20', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(246, 98, '30', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(70, 117, 'Wed', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(156, 117, '15', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(246, 117, '45', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-q-explain-plan': ill(
    320,
    156,
    'План выполнения EXPLAIN ANALYZE со временем и числом прочитанных строк',
    screen(12, 12, 296, 132, 12) +
      pill(26, 26, 'EXPLAIN ANALYZE', 'accent') +
      rect(26, 52, 268, 50, 'block', 6) +
      text(38, 70, 'Index Scan using idx_orders_dt', { size: 8, weight: 700, cls: 'success' }) +
      text(38, 86, 'cost=0.4..42.1  actual time=0.2..1.8 ms  rows=340', { size: 7.2, weight: 600, cls: 'ink' }) +
      text(160, 124, 'Compare estimated vs actual rows to spot slow steps', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-partitioning': ill(
    320,
    156,
    'Партиционирование большой таблицы по месяцам для ускорения запросов',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Monthly Partition Pruning', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 48, 82, 54, 7) +
      text(67, 72, 'Jan 2026', { size: 8.2, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(67, 88, 'skipped', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(119, 48, 82, 54, 7) +
      rect(119, 48, 82, 54, 'field-focus', 7) +
      text(160, 72, 'Feb 2026', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 88, 'READ ONLY', { size: 7.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      card(212, 48, 82, 54, 7) +
      text(253, 72, 'Mar 2026', { size: 8.2, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(253, 88, 'skipped', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(160, 124, 'Filter by partition key cuts scanned data fast', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-product-metrics: иллюстрации уроков ===
  'da-metric-tree': ill(
    320,
    160,
    'Дерево метрик: North Star сверху, драйверы роста посередине и Guardrails внизу',
    screen(12, 10, 296, 140, 12) +
      rect(92, 22, 136, 26, 'accent', 6) +
      text(160, 38, 'North Star Metric', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 48 V60 M64 60 H256 M64 60 V70 M160 60 V70 M256 60 V70', 'stroke-accent-bold') +
      card(26, 70, 76, 32, 6) +
      text(64, 89, 'Acquisition', { size: 7.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(122, 70, 76, 32, 6) +
      text(160, 89, 'Activation', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      card(218, 70, 76, 32, 6) +
      text(256, 89, 'Retention', { size: 7.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      rect(26, 114, 268, 24, 'block', 6) +
      text(160, 129, 'Guardrails: Crash Rate · Refund % · Margin', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }),
  ),
  'da-retention-curves': ill(
    320,
    156,
    'Две кривые Retention: здоровая выходит на плато, слабая падает к нулю',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Retention Curve Shape', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M36 42 V116 H284', 'stroke-muted') +
      path('M36 46 Q92 78 156 84 L280 86', 'stroke-success') +
      path('M36 46 Q104 94 180 108 L280 115', 'stroke-danger') +
      text(230, 78, 'Healthy plateau (~25%)', { size: 7.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(234, 108, 'Drops to 0%', { size: 7.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(44, 129, 'D0', { size: 7.5, weight: 600, cls: 'muted' }) +
      text(154, 129, 'D30', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(274, 129, 'D90', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-stickiness-gauge': ill(
    320,
    156,
    'Шкала Sticky Factor (DAU / MAU) для разных типов продуктов',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Sticky Factor = DAU / MAU', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(28, 56, 84, 24, 'block', 5) +
      text(70, 71, '~10%', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(118, 56, 84, 24, 'accent', 5) +
      text(160, 71, '25 - 40%', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(208, 56, 84, 24, 'success', 5) +
      text(250, 71, '60%+', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(70, 96, 'Travel / Tax', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(160, 96, 'SaaS / Work', { size: 7.4, weight: 600, cls: 'accent', anchor: 'middle' }) +
      text(250, 96, 'Chat / Social', { size: 7.4, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(160, 124, 'Compare against your category, not a messenger', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-vanity-bad': ill(
    320,
    156,
    'Метрика тщеславия: накопительный график регистраций всегда идёт вверх',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Vanity Metric', 'danger') +
      text(34, 58, 'Total Signups: 1,200,000', { size: 10.5, weight: 700, cls: 'ink' }) +
      path('M34 108 L90 96 L150 82 L210 68 L280 54', 'stroke-danger') +
      path('M34 108 H284', 'stroke-muted') +
      text(160, 129, 'Always goes up -> hides real churn', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-vanity-good': ill(
    320,
    156,
    'Рабочий KPI: число активных покупателей за неделю помогает принимать решения',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Actionable KPI', 'success') +
      text(34, 58, 'Weekly Active Buyers: 42k', { size: 10.5, weight: 700, cls: 'success' }) +
      path('M34 94 L90 80 L150 98 L210 74 L280 68', 'stroke-success') +
      path('M34 108 H284', 'stroke-muted') +
      text(160, 129, 'Reacts fast to releases, bugs & value', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-product-metrics: иллюстрации только для вопросов ===
  'da-q-funnel-window': ill(
    320,
    156,
    'Временное окно воронки 7 дней: событие на 3-й день считается, на 40-й нет',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Funnel Conversion Window (7d)', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(28, 56, 152, 24, 'field-focus', 5) +
      circle(40, 68, 5, 'accent') +
      text(40, 96, 'Day 0', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      circle(110, 68, 5, 'success') +
      text(110, 96, 'Day 3 (IN)', { size: 7.4, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M180 68 H284', 'stroke-muted') +
      circle(260, 68, 5, 'danger') +
      text(254, 96, 'Day 40 (OUT)', { size: 7.4, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 124, 'Window keeps cohorts comparable over time', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-nsm-guardrail': ill(
    320,
    156,
    'Баланс между метрикой роста North Star и защитными метриками Guardrails',
    screen(12, 12, 296, 132, 12) +
      card(26, 36, 122, 74, 7) +
      pill(40, 48, 'North Star', 'accent') +
      text(87, 82, 'Growth & Value', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(87, 98, 'Orders / week', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M148 73 H172', 'stroke-accent-bold') +
      card(172, 36, 122, 74, 7) +
      pill(188, 48, 'Guardrails', 'warning') +
      text(233, 82, 'Protect Quality', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(233, 98, 'Returns & SLA', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(160, 128, 'Never grow NSM by breaking user trust', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-ret-types': ill(
    320,
    156,
    'Три вида Retention: N-Day, Rolling и Bracket',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Types of Retention', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 46, 84, 74, 7) +
      text(66, 66, 'N-Day', { size: 8.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(66, 86, 'Exact day N', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(66, 102, '(Games/Social)', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(118, 46, 84, 74, 7) +
      text(160, 66, 'Rolling', { size: 8.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 86, 'Day N or later', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(160, 102, '(E-commerce)', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(212, 46, 84, 74, 7) +
      text(254, 66, 'Bracket', { size: 8.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(254, 86, 'In window N..M', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(254, 102, '(B2B/Travel)', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-dau-mau': ill(
    320,
    156,
    'Пример расчёта Sticky Factor: 20k DAU / 100k MAU = 20% (~6 дней в месяц)',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Sticky Factor Example', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(36, 48, 248, 34, 'field-focus', 6) +
      text(160, 68, 'DAU 20,000 / MAU 100,000 = 20%', { size: 9, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(66, 98, '20% x 30 days = ~6 days / mo', 'success'),
  ),
  'da-q-active-def': ill(
    320,
    156,
    'Пирамида определения активного пользователя: от открытия до покупки',
    screen(12, 12, 296, 132, 12) +
      rect(96, 28, 128, 28, 'success', 5) +
      text(160, 45, '3. Paid / Core Value', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(64, 64, 192, 28, 'accent', 5) +
      text(160, 81, '2. Key Action (Search/Post)', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(32, 100, 256, 28, 'block', 5) +
      text(160, 117, '1. App Open / Page View (weakest)', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),

  // === da-cohorts-econ: иллюстрации уроков ===
  'da-cohort-matrix': ill(
    320,
    156,
    'Когортная матрица по месяцам с чтением по строкам и столбцам',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Cohort Retention Triangle', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(28, 42, 264, 72, 6) +
      path('M28 60 H292 M28 78 H292 M28 96 H292 M96 42 V114 M160 42 V114 M226 42 V114', 'stroke-muted') +
      text(62, 54, 'Cohort', { size: 7.4, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(128, 54, 'M0', { size: 7.4, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(193, 54, 'M1', { size: 7.4, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(259, 54, 'M2', { size: 7.4, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(62, 72, 'Jan', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(128, 72, '100%', { size: 7.6, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(193, 72, '42%', { size: 7.6, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(259, 72, '31%', { size: 7.6, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(62, 90, 'Feb', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(128, 90, '100%', { size: 7.6, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(193, 90, '48%', { size: 7.6, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(259, 90, '-', { size: 7.6, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(62, 108, 'Mar', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(128, 108, '100%', { size: 7.6, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(193, 108, '-', { size: 7.6, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(259, 108, '-', { size: 7.6, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(160, 130, 'Row = cohort life · Column = product progress', { size: 7.6, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-ltv-cac-bad': ill(
    320,
    156,
    'Ошибка в расчёте LTV по валовой выручке без учёта маржи',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'False Profit', 'danger') +
      rect(48, 68, 86, 36, 'warning', 5) +
      text(91, 90, 'CAC $40', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(180, 44, 86, 60, 'danger', 5) +
      text(223, 72, 'Rev $100', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(223, 88, '(margin 25%=$25!)', { size: 6.8, weight: 600, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 128, 'Real profit $25 < CAC $40 -> losing money!', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }),
  ),
  'da-ltv-cac-good': ill(
    320,
    156,
    'Здоровая юнит-экономика: LTV по валовой марже выше CAC в 3+ раза',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Healthy Unit Econ', 'success') +
      rect(48, 78, 86, 28, 'accent', 5) +
      text(91, 96, 'CAC $40', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(180, 40, 86, 66, 'success', 5) +
      text(223, 70, 'LTV $130', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(223, 86, '(gross margin)', { size: 7, weight: 600, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 128, 'LTV / CAC = 3.2x · Payback < 12 mo', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-arpu-arppu': ill(
    320,
    156,
    'Связь между ARPU, ARPPU и конверсией в оплату',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'ARPU vs ARPPU', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 46, 126, 48, 7) +
      text(89, 66, 'ARPU', { size: 9, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(89, 82, 'Rev / All Users', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 46, 126, 48, 7) +
      text(231, 66, 'ARPPU', { size: 9, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(231, 82, 'Rev / Payers Only', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      rect(44, 104, 232, 24, 'field-focus', 6) +
      text(160, 119, 'ARPU = ARPPU x Paying Conversion (CR)', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }),
  ),
  'da-attribution-models': ill(
    320,
    156,
    'Цепочка касаний и модели атрибуции маркетинга',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Touchpoints & Attribution', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(26, 44, 'Ad', 'warning') +
      path('M64 56 H86', 'stroke-accent-bold') +
      pill(88, 44, 'Blog', 'block') +
      path('M136 56 H158', 'stroke-accent-bold') +
      pill(160, 44, 'Search', 'accent') +
      path('M218 56 H240', 'stroke-accent-bold') +
      pill(242, 44, 'Buy!', 'success') +
      card(26, 78, 128, 48, 6) +
      text(90, 98, 'First / Last Click', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(90, 114, '100% to 1 channel', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(166, 78, 128, 48, 6) +
      text(230, 98, 'Linear / Data-Driven', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(230, 114, 'Splits credit fairly', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-rfm-bad': ill(
    320,
    156,
    'Массовая скидка всем клиентам подряд съедает маржу',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Blanket Discount', 'danger') +
      rect(34, 54, 252, 46, 'block', 7) +
      text(160, 76, '"-20% FOR EVERYONE!"', { size: 10.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 92, 'VIPs would buy at full price anyway', { size: 7.6, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(160, 126, 'Burns margin & annoys dormant users', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-rfm-good': ill(
    320,
    156,
    'Сегментация RFM с разными действиями для VIP, риска и ушедших',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'RFM Actions', 'success') +
      card(24, 52, 84, 58, 6) +
      text(66, 72, 'Champions', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(66, 92, 'VIP perks', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(118, 52, 84, 58, 6) +
      text(160, 72, 'At Risk', { size: 7.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(160, 92, 'Win-back offer', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(212, 52, 84, 58, 6) +
      text(254, 72, 'Lost', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(254, 92, 'Feedback survey', { size: 7.1, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(160, 130, 'Right message -> higher margin & retention', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-cohorts-econ: иллюстрации только для вопросов ===
  'da-q-cohort-diag': ill(
    320,
    156,
    'Диагональ когортной матрицы отражает события одного календарного месяца',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Reading the Diagonal', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(44, 46, 62, 24, 'block', 4) +
      rect(114, 46, 62, 24, 'block', 4) +
      rect(184, 46, 62, 24, 'warning', 4) +
      text(215, 62, 'May!', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(44, 74, 62, 24, 'block', 4) +
      rect(114, 74, 62, 24, 'warning', 4) +
      text(145, 90, 'May!', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(44, 102, 62, 24, 'warning', 4) +
      text(75, 118, 'May!', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 139, 'Diagonal = same calendar month across cohorts', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-payback': ill(
    320,
    156,
    'Точка окупаемости Payback Period: накопленная маржа догоняет CAC',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'CAC Payback Period', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M40 44 V112 H280', 'stroke-muted') +
      path('M40 74 H280', 'stroke-danger') +
      text(64, 67, 'CAC', { size: 7.5, weight: 700, cls: 'danger' }) +
      path('M40 112 L152 74 L272 44', 'stroke-success') +
      circle(152, 74, 5, 'accent') +
      text(152, 126, 'Payback = Month 6', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }),
  ),
  'da-q-churn-ndr': ill(
    320,
    156,
    'Формула удержания выручки NDR с учётом апсейлов и оттока',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Net Dollar Retention (NDR)', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(26, 48, 268, 30, 'field-focus', 6) +
      text(160, 66, '(Start + Expansion - Churn) / Start', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(34, 94, 'NDR > 100% = growth', 'success') +
      pill(176, 94, 'NDR < 100% = leak', 'danger'),
  ),
  'da-q-romi-roas': ill(
    320,
    156,
    'Сравнение метрик окупаемости рекламы ROAS и ROMI',
    screen(12, 12, 296, 132, 12) +
      card(24, 34, 128, 78, 7) +
      pill(54, 46, 'ROAS', 'warning') +
      text(88, 78, 'Rev / Spend', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(88, 96, 'Ratio (e.g. 4x)', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 34, 128, 78, 7) +
      pill(198, 46, 'ROMI', 'success') +
      text(232, 78, '(Profit - Spend)', { size: 7.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(232, 92, '/ Spend (%)', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 128, 'Always check margin so high ROAS is real profit', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-rfm-axes': ill(
    320,
    156,
    'Три оси RFM-сегментации клиентов: давность, частота и сумма покупок',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'RFM Model Axes', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 46, 84, 72, 7) +
      text(66, 68, 'R', { size: 12, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(66, 86, 'Recency', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(66, 102, 'Days ago', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(118, 46, 84, 72, 7) +
      text(160, 68, 'F', { size: 12, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 86, 'Frequency', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 102, 'Orders count', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(212, 46, 84, 72, 7) +
      text(254, 68, 'M', { size: 12, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(254, 86, 'Monetary', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(254, 102, 'Total spend', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-viz: иллюстрации уроков ===
  'da-chart-chooser': ill(
    320,
    156,
    'Выбор графика под задачу: тренд, сравнение, распределение и связь',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Pick the Right Chart', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 42, 128, 42, 6) +
      path('M34 74 L52 64 L68 68 L84 54', 'stroke-accent-bold') +
      text(120, 60, 'Trend', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(120, 74, 'Line chart', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 42, 128, 42, 6) +
      rect(180, 64, 10, 12, 'success', 2) +
      rect(194, 54, 10, 22, 'success', 2) +
      rect(208, 60, 10, 16, 'success', 2) +
      text(262, 60, 'Compare', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(262, 74, 'Bar chart', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(24, 92, 128, 42, 6) +
      rect(34, 118, 9, 8, 'warning', 1) +
      rect(45, 106, 9, 20, 'warning', 1) +
      rect(56, 102, 9, 24, 'warning', 1) +
      rect(67, 114, 9, 12, 'warning', 1) +
      text(120, 110, 'Distrib.', { size: 8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(120, 124, 'Histogram', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 92, 128, 42, 6) +
      circle(184, 122, 3, 'accent') +
      circle(194, 114, 3, 'accent') +
      circle(204, 112, 3, 'accent') +
      circle(214, 104, 3, 'accent') +
      text(262, 110, 'Relation', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(262, 124, 'Scatter', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-axis-bad': ill(
    320,
    156,
    'Искажённая столбчатая диаграмма с обрезанной осью Y от 95 вместо нуля',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Truncated Y (95)', 'danger') +
      path('M64 48 V110 H260', 'stroke-muted') +
      text(48, 54, '100', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(48, 110, '95', { size: 7.4, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(104, 86, 46, 24, 'block', 4) +
      text(127, 80, '98', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(182, 52, 46, 58, 'danger', 4) +
      text(205, 46, '100', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 129, 'Looks 2.4x taller, really only +2%!', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }),
  ),
  'da-axis-good': ill(
    320,
    156,
    'Честная столбчатая диаграмма с осью Y, начинающейся ровно с нуля',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Baseline = 0', 'success') +
      path('M64 48 V110 H260', 'stroke-muted') +
      text(48, 54, '100', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(48, 110, '0', { size: 7.4, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(104, 54, 46, 56, 'block', 4) +
      text(127, 48, '98', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(182, 52, 46, 58, 'success', 4) +
      text(205, 46, '100', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 129, 'True proportions: 98 vs 100 (+2%)', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-pie-bad': ill(
    320,
    156,
    'Перегруженная круговая диаграмма с множеством похожих долей',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Too Many Slices', 'danger') +
      circle(96, 82, 34, 'block') +
      path('M96 82 L96 48 M96 82 L124 62 M96 82 L128 92 M96 82 L106 114 M96 82 L76 110 M96 82 L64 88 M96 82 L70 58', 'stroke-danger') +
      text(214, 68, '14% vs 13% vs 12%?', { size: 8.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(214, 88, 'Hard to compare angles', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(214, 104, 'Requires huge legend', { size: 7.5, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-pie-good': ill(
    320,
    156,
    'Отсортированная горизонтальная столбчатая диаграмма с прямыми подписями',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Sorted Bars', 'success') +
      text(34, 62, 'iOS', { size: 8, weight: 700, cls: 'ink' }) +
      rect(84, 52, 168, 14, 'success', 4) +
      text(260, 62, '38%', { size: 8, weight: 700, cls: 'success' }) +
      text(34, 84, 'Android', { size: 8, weight: 600, cls: 'ink' }) +
      rect(84, 74, 128, 14, 'block', 4) +
      text(220, 84, '29%', { size: 8, weight: 600, cls: 'muted' }) +
      text(34, 106, 'Web', { size: 8, weight: 600, cls: 'ink' }) +
      rect(84, 96, 98, 14, 'block', 4) +
      text(190, 106, '22%', { size: 8, weight: 600, cls: 'muted' }) +
      text(160, 130, 'Instant ranking & exact comparison', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-declutter': ill(
    320,
    156,
    'Чистый график: серый контекст и один цветной акцент для главного факта',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Gray + 1 Accent Color', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(42, 74, 28, 36, 'block', 3) +
      rect(84, 66, 28, 44, 'block', 3) +
      rect(126, 46, 28, 64, 'accent', 3) +
      rect(168, 70, 28, 40, 'block', 3) +
      rect(210, 78, 28, 32, 'block', 3) +
      path('M32 110 H252', 'stroke-muted') +
      text(140, 41, 'Peak!', { size: 7.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(160, 128, 'Remove 3D, heavy borders & rainbow palettes', { size: 7.6, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-story-arc': ill(
    320,
    156,
    'Слайд с заголовком-выводом и аннотацией ключевой точки падения',
    screen(12, 12, 296, 132, 12) +
      text(26, 30, 'Checkout dropped 18% after SDK update', { size: 9, weight: 700, cls: 'ink' }) +
      path('M32 52 H288', 'stroke-muted') +
      path('M36 68 L92 66 L148 70 L188 106 L278 104', 'stroke-accent-bold') +
      circle(188, 106, 5, 'danger') +
      pill(180, 62, 'SDK v4.2 release', 'danger') +
      path('M204 78 L190 100', 'stroke-danger') +
      text(160, 128, 'Insight title + annotation = 3-second clarity', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-viz: иллюстрации только для вопросов ===
  'da-q-dual-axis': ill(
    320,
    156,
    'Две оси Y с разным масштабом создают иллюзию связи двух графиков',
    screen(12, 12, 296, 132, 12) +
      pill(26, 24, 'Dual Y-Axis Trap', 'danger') +
      path('M42 52 V108 H278 V52', 'stroke-muted') +
      text(28, 60, '10M', { size: 7, weight: 600, cls: 'accent', anchor: 'middle' }) +
      text(292, 60, '5%', { size: 7, weight: 600, cls: 'warning', anchor: 'middle' }) +
      path('M48 100 L120 74 L200 84 L270 58', 'stroke-accent-bold') +
      path('M48 96 L120 76 L200 82 L270 60', 'stroke-danger') +
      text(160, 126, 'Rescaling axes can fake correlation anywhere', { size: 7.6, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-q-spaghetti': ill(
    320,
    156,
    'Сравнение перегруженного спагетти-графика и фокуса на одной линии',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 128, 100, 7) +
      text(88, 44, 'Spaghetti (10 lines)', { size: 7.6, weight: 700, cls: 'danger', anchor: 'middle' }) +
      path('M36 96 L64 62 L92 102 L120 68 L140 88', 'stroke-danger') +
      path('M36 68 L64 100 L92 64 L120 96 L140 60', 'stroke-accent') +
      path('M36 82 L64 78 L92 92 L120 72 L140 94', 'stroke-muted') +
      card(168, 28, 128, 100, 7) +
      text(232, 44, 'Focused (1 + gray)', { size: 7.6, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M180 92 L208 86 L236 88 L264 82 L284 84', 'stroke-muted') +
      path('M180 96 L208 82 L236 68 L264 58 L284 54', 'stroke-success'),
  ),
  'da-q-color-blind': ill(
    320,
    156,
    'Доступная палитра использует синий и оранжевый плюс подписи вместо только красного и зелёного',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Color-Blind Friendly', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(34, 52, 'Blue (#2563EB)', 'accent') +
      pill(174, 52, 'Orange (#D97706)', 'warning') +
      rect(34, 88, 252, 30, 'block', 6) +
      text(160, 106, 'Never rely on Red vs Green alone -> add labels', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'da-q-boxplot': ill(
    320,
    156,
    'Анатомия Box Plot: усы, квартили Q1 и Q3, медиана и выбросы',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Box Plot Anatomy', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M48 76 H228', 'stroke-muted') +
      path('M48 64 V88 M228 64 V88', 'stroke-muted') +
      rect(98, 54, 86, 44, 'field-focus', 5) +
      path('M138 54 V98', 'stroke-accent-bold') +
      circle(266, 76, 5, 'danger') +
      text(98, 112, 'Q1', { size: 7.4, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(138, 112, 'Median', { size: 7.4, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(184, 112, 'Q3', { size: 7.4, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(266, 62, 'Outlier', { size: 7.2, weight: 700, cls: 'danger', anchor: 'middle' }),
  ),
  'da-q-direct-label': ill(
    320,
    156,
    'Прямые подписи прямо у концов линий читаются быстрее отдельной легенды',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Direct Labels Beat Legends', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M34 96 L100 84 L166 72 L222 54', 'stroke-success') +
      text(230, 58, 'iOS +18%', { size: 8, weight: 700, cls: 'success' }) +
      path('M34 98 L100 94 L166 96 L222 92', 'stroke-muted') +
      text(230, 95, 'Web +2%', { size: 8, weight: 600, cls: 'muted' }) +
      text(160, 124, 'Less eye-jumping back and forth to the legend', { size: 7.6, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-bi-dashboards: иллюстрации уроков ===
  'da-dash-hierarchy': ill(
    320,
    160,
    'Трёхуровневая иерархия дашборда: KPI сверху, тренды в середине, таблица внизу',
    screen(12, 10, 296, 140, 12) +
      card(24, 24, 84, 30, 6) +
      text(66, 42, 'KPI 1', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(118, 24, 84, 30, 6) +
      text(160, 42, 'KPI 2', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      card(212, 24, 84, 30, 6) +
      text(254, 42, 'KPI 3', { size: 8.5, weight: 700, cls: 'warning', anchor: 'middle' }) +
      card(24, 62, 178, 42, 6) +
      path('M36 94 L72 80 L112 86 L152 72 L190 76', 'stroke-accent-bold') +
      text(113, 74, 'Trend', { size: 7.2, weight: 700, cls: 'muted', anchor: 'middle' }) +
      card(212, 62, 84, 42, 6) +
      rect(222, 82, 14, 14, 'block', 2) +
      rect(242, 74, 14, 22, 'success', 2) +
      rect(262, 78, 14, 18, 'block', 2) +
      card(24, 112, 272, 28, 6) +
      text(160, 129, 'Bottom: Detailed Table / Drill-down', { size: 7.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-dash-bad': ill(
    320,
    156,
    'Перегруженный дашборд: слишком много мелких виджетов без порядка',
    card(12, 12, 296, 132, 12) +
      pill(24, 22, 'Widget Overload', 'danger') +
      rect(24, 46, 62, 28, 'warning', 4) +
      rect(94, 46, 62, 28, 'danger', 4) +
      rect(164, 46, 62, 28, 'accent', 4) +
      rect(234, 46, 62, 28, 'success', 4) +
      rect(24, 82, 86, 30, 'block', 4) +
      rect(118, 82, 86, 30, 'warning', 4) +
      rect(212, 82, 84, 30, 'danger', 4) +
      text(160, 130, '12+ charts fighting for attention, no filters', { size: 7.8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-dash-good': ill(
    320,
    156,
    'Чистый дашборд: общая панель фильтров, три KPI и два главных графика',
    card(12, 12, 296, 132, 12) +
      pill(24, 22, 'Clean & Focused', 'success') +
      pill(168, 22, 'Date · City · Channel', 'block') +
      rect(24, 46, 84, 28, 'field-focus', 5) +
      text(66, 63, 'Rev 4.2M', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      rect(118, 46, 84, 28, 'field-focus', 5) +
      text(160, 63, 'CR 3.8%', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(212, 46, 84, 28, 'field-focus', 5) +
      text(254, 63, 'D7 29%', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 82, 272, 34, 5) +
      path('M38 108 L92 94 L152 100 L218 88 L280 92', 'stroke-success') +
      text(160, 131, 'Answers key questions in under 10 seconds', { size: 7.8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-bi-mart-flow': ill(
    320,
    156,
    'Предагрегированная витрина ускоряет открытие дашборда до одной секунды',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Fast BI Data Flow', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 48, 82, 56, 7) +
      text(65, 70, 'Raw Events', { size: 7.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(65, 86, '100M rows', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      path('M106 76 H122', 'stroke-accent-bold') +
      card(122, 48, 82, 56, 7) +
      text(163, 70, 'BI Mart', { size: 8.2, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(163, 86, '50k rows', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      path('M204 76 H220', 'stroke-accent-bold') +
      card(220, 48, 76, 56, 7) +
      text(258, 70, 'Dashboard', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(258, 86, '< 1 sec!', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 126, 'Aggregate once on schedule, not on every click', { size: 7.6, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-selfservice-layers': ill(
    320,
    156,
    'Семантический слой даёт единые метрики для self-service аналитики',
    screen(12, 12, 296, 132, 12) +
      rect(36, 98, 248, 28, 'block', 6) +
      text(160, 115, 'DWH Tables (orders, users, events)', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(36, 62, 248, 28, 'accent', 6) +
      text(160, 79, 'Semantic Layer: Unified Revenue, Retention, CAC', { size: 7.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(36, 26, 248, 28, 'success', 6) +
      text(160, 43, 'Self-Service BI (Managers explore safely)', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),
  'da-bi-gov-bad': ill(
    320,
    156,
    'Хаос в каталоге отчётов: дубли без владельца и даты обновления',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Report Swamp', 'danger') +
      rect(24, 52, 272, 20, 'block', 4) +
      text(34, 65, 'Sales_v2_final_NEW (no owner)', { size: 7.8, weight: 600, cls: 'danger' }) +
      rect(24, 78, 272, 20, 'block', 4) +
      text(34, 91, 'Sales_Copy_USE_THIS (updated 2024)', { size: 7.8, weight: 600, cls: 'danger' }) +
      text(160, 126, 'Nobody knows which number is real', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-bi-gov-good': ill(
    320,
    156,
    'Порядок в BI-каталоге: проверенная метка, владелец и свежее обновление',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Verified Catalog', 'success') +
      rect(24, 52, 272, 54, 'field-focus', 6) +
      text(36, 72, 'Sales Overview  [Verified]', { size: 8.6, weight: 700, cls: 'success' }) +
      text(36, 88, 'Owner: @data_team · Updated: 08:00 UTC', { size: 7.6, weight: 600, cls: 'ink' }) +
      text(36, 100, 'Formula doc linked · Deprecates old copies', { size: 7, weight: 500, cls: 'muted' }) +
      text(160, 128, 'One trusted home for every core KPI', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-bi-dashboards: иллюстрации только для вопросов ===
  'da-q-dash-types': ill(
    320,
    156,
    'Три типа дашбордов: стратегический, операционный и аналитический',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Dashboard Types', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 46, 84, 74, 7) +
      text(66, 66, 'Strategic', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(66, 86, 'Execs · Mo/Q', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(66, 102, 'Big KPIs', { size: 7.2, weight: 600, cls: 'ink', anchor: 'middle' }) +
      card(118, 46, 84, 74, 7) +
      text(160, 66, 'Operational', { size: 7.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(160, 86, 'Ops · Real-time', { size: 6.8, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(160, 102, 'Alerts & SLA', { size: 7.2, weight: 600, cls: 'ink', anchor: 'middle' }) +
      card(212, 46, 84, 74, 7) +
      text(254, 66, 'Analytical', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(254, 86, 'PM/DA · Deep', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(254, 102, 'Filters & slices', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }),
  ),
  'da-q-f-pattern': ill(
    320,
    156,
    'F-паттерн чтения экрана: главное размещается в левом верхнем углу',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'F-Pattern Eye Scan', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(34, 44, 252, 24, 'accent', 5) +
      text(160, 59, '1. Top row: Most important KPIs', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(34, 76, 168, 22, 'warning', 5) +
      text(118, 90, '2. Secondary trend chart', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(34, 106, 92, 22, 'block', 5) +
      text(80, 120, '3. Details', { size: 7.6, weight: 600, cls: 'ink', anchor: 'middle' }),
  ),
  'da-q-extract-live': ill(
    320,
    156,
    'Сравнение Live-подключения и выгруженного Extract / Mart',
    screen(12, 12, 296, 132, 12) +
      card(24, 30, 128, 96, 7) +
      pill(44, 42, 'Live Query', 'warning') +
      text(88, 76, 'Real-time fresh', { size: 8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(88, 96, 'Heavy on DB', { size: 7.6, weight: 600, cls: 'danger', anchor: 'middle' }) +
      card(168, 30, 128, 96, 7) +
      pill(178, 42, 'Extract / Mart', 'success') +
      text(232, 76, 'Scheduled refresh', { size: 7.8, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(232, 96, 'Fast for 100 users', { size: 7.6, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-q-semantic-layer': ill(
    320,
    156,
    'Единый семантический слой обслуживает разные BI-инструменты',
    screen(12, 12, 296, 132, 12) +
      rect(42, 46, 236, 30, 'accent', 6) +
      text(160, 64, 'Semantic Layer (1 Revenue Formula)', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      pill(26, 94, 'Metabase', 'block') +
      pill(104, 94, 'DataLens', 'block') +
      pill(180, 94, 'Tableau', 'block') +
      pill(244, 94, 'BI', 'success'),
  ),
  'da-q-bi-alerts': ill(
    320,
    156,
    'Автоматический алерт при выходе метрики за пороговое значение',
    screen(12, 12, 296, 132, 12) +
      path('M36 62 L100 58 L164 60 L204 96 L278 94', 'stroke-accent-bold') +
      path('M32 82 H286', 'stroke-danger') +
      text(68, 76, 'Threshold', { size: 7.4, weight: 700, cls: 'danger' }) +
      pill(144, 30, 'Alert -> Slack / TG!', 'danger') +
      text(160, 124, 'Push anomalies to team instead of manual checks', { size: 7.6, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-stats-core: иллюстрации уроков ===
  'da-normal-sigma': ill(
    320,
    160,
    'Нормальное распределение и правило трёх сигм 68-95-99.7',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, '68 - 95 - 99.7 Rule', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M30 112 C62 112 78 104 98 84 C118 64 136 38 160 38 C184 38 202 64 222 84 C242 104 258 112 290 112', 'stroke-accent-bold', 'fill="none"') +
      path('M30 112 H290', 'stroke-muted') +
      path('M160 38 V116', 'stroke-accent') +
      path('M124 72 V116 M196 72 V116', 'stroke-success') +
      path('M88 94 V116 M232 94 V116', 'stroke-warning') +
      text(160, 128, 'mu', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(124, 128, '-1s', { size: 7.4, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(196, 128, '+1s', { size: 7.4, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(88, 128, '-2s', { size: 7.4, weight: 600, cls: 'warning', anchor: 'middle' }) +
      text(232, 128, '+2s', { size: 7.4, weight: 600, cls: 'warning', anchor: 'middle' }) +
      pill(134, 72, '68%', 'success') +
      pill(134, 92, '95% (+-2s)', 'warning'),
  ),
  'da-clt-ci': ill(
    320,
    160,
    'Центральная предельная теорема и 95% доверительный интервал',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'CLT & 95% Confidence Interval', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 42, 122, 62, 7) +
      text(87, 57, 'Sample means', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      path('M40 94 C54 94 64 68 87 68 C110 68 120 94 134 94', 'stroke-accent-bold', 'fill="none"') +
      path('M40 94 H134', 'stroke-muted') +
      path('M148 73 H172', 'stroke-accent-bold') +
      card(172, 42, 122, 62, 7) +
      text(233, 57, 'Estimate +- MOE', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M192 80 H274', 'stroke-success') +
      path('M192 74 V86 M274 74 V86', 'stroke-success') +
      circle(233, 80, 4.5, 'accent') +
      text(233, 96, '4.8% .. 5.6%', { size: 7.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(62, 114, 'More n -> narrower CI', 'success'),
  ),
  'da-bayes-base-rate': ill(
    320,
    160,
    'Влияние базовой частоты на вероятность ложного срабатывания',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Base Rate Trap (1,000 cases)', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 42, 126, 68, 7) +
      pill(36, 52, '10 Sick (1%)', 'danger') +
      text(87, 82, '9 True Positive', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(87, 98, '1 Missed', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(170, 42, 126, 68, 7) +
      pill(182, 52, '990 Healthy', 'accent') +
      text(233, 82, '99 False Positive!', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(233, 98, '(10% error rate)', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      pill(66, 118, 'P(Sick | +) = 9 / 108 ~ 8.3%', 'warning'),
  ),
  'da-corr-bad': ill(
    320,
    156,
    'Ложная корреляция продаж мороженого и утоплений из-за скрытого фактора жары',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Spurious Link', 'danger') +
      card(26, 58, 92, 40, 6) +
      text(72, 81, 'Ice Cream', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M118 78 H202', 'stroke-danger') +
      text(160, 71, 'r = +0.91 ?', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(202, 58, 92, 40, 6) +
      text(248, 81, 'Drownings', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 124, 'Not causal! Confounder is missing', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-corr-good': ill(
    320,
    156,
    'Скрытый общий фактор жары объясняет одновременный рост обеих метрик',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Confounder Found', 'success') +
      rect(108, 42, 104, 26, 'warning', 6) +
      text(160, 58, 'Hot Weather', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M132 68 L82 90 M188 68 L238 90', 'stroke-success') +
      card(30, 90, 98, 30, 6) +
      text(79, 109, 'Ice Cream up', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(192, 90, 98, 30, 6) +
      text(241, 109, 'Swimming up', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 135, 'Split by season or run an experiment', { size: 7.5, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-stats-core: иллюстрации только для вопросов ===
  'da-q-spread-compare': ill(
    320,
    156,
    'Две группы с одинаковым средним, но разным разбросом значений',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Same Mean, Different Spread', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 44, 128, 76, 7) +
      text(88, 60, 'Team A (low SD)', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M44 104 C62 104 72 68 88 68 C104 68 114 104 132 104', 'stroke-success', 'fill="none"') +
      path('M38 104 H138', 'stroke-muted') +
      card(168, 44, 128, 76, 7) +
      text(232, 60, 'Team B (high SD)', { size: 7.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      path('M178 104 C194 94 210 82 232 82 C254 82 270 94 286 104', 'stroke-warning', 'fill="none"') +
      path('M176 104 H288', 'stroke-muted'),
  ),
  'da-q-ci-width': ill(
    320,
    156,
    'Ширина доверительного интервала при разном размере выборки n',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Sample Size vs CI Width', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(42, 64, 'n = 100', { size: 8, weight: 700, cls: 'danger' }) +
      path('M108 60 H278', 'stroke-danger') +
      path('M108 54 V66 M278 54 V66', 'stroke-danger') +
      circle(193, 60, 4, 'ink') +
      text(42, 98, 'n = 10,000', { size: 8, weight: 700, cls: 'success' }) +
      path('M172 94 H214', 'stroke-success') +
      path('M172 88 V100 M214 88 V100', 'stroke-success') +
      circle(193, 94, 4, 'ink') +
      text(160, 124, '4x sample size -> ~2x narrower interval', { size: 7.6, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-cond-prob': ill(
    320,
    156,
    'Разница между условной вероятностью P(A|B) и обратной P(B|A)',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'P(A | B)  !=  P(B | A)', { size: 10.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(26, 48, 124, 64, 7) +
      text(88, 70, 'P(Rain | Clouds)', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(88, 92, 'Moderate (~30%)', { size: 8, weight: 600, cls: 'warning', anchor: 'middle' }) +
      card(170, 48, 124, 64, 7) +
      text(232, 70, 'P(Clouds | Rain)', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(232, 92, 'Very high (~95%)', { size: 8, weight: 600, cls: 'success', anchor: 'middle' }) +
      text(160, 126, 'Do not swap condition and outcome', { size: 7.6, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-corr-r': ill(
    320,
    156,
    'Примеры линейной корреляции r: положительная, нулевая и отрицательная',
    screen(12, 12, 296, 132, 12) +
      card(24, 30, 84, 92, 7) +
      text(66, 46, 'r = +0.9', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M38 104 L94 60', 'stroke-success') +
      card(118, 30, 84, 92, 7) +
      text(160, 46, 'r = 0', { size: 8.5, weight: 700, cls: 'muted', anchor: 'middle' }) +
      circle(142, 70, 2.5, 'accent') + circle(172, 96, 2.5, 'accent') +
      circle(152, 98, 2.5, 'accent') + circle(180, 68, 2.5, 'accent') +
      circle(160, 82, 2.5, 'accent') + circle(136, 88, 2.5, 'accent') +
      card(212, 30, 84, 92, 7) +
      text(254, 46, 'r = -0.9', { size: 8.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      path('M226 60 L282 104', 'stroke-danger'),
  ),
  'da-q-simpson-table': ill(
    320,
    156,
    'Парадокс Симпсона: победа в каждом сегменте и проигрыш в сумме',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, "Simpson's Paradox", { size: 9.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(24, 44, 272, 72, 6) +
      path('M24 68 H296 M24 92 H296 M112 44 V116 M204 44 V116', 'stroke-muted') +
      text(68, 60, 'Easy tasks', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(158, 60, 'A: 90/100 (90%)', { size: 7.3, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(250, 60, 'B: 8/10 (80%)', { size: 7.3, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(68, 84, 'Hard tasks', { size: 7.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(158, 84, 'A: 4/10 (40%)', { size: 7.3, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(250, 84, 'B: 30/100 (30%)', { size: 7.3, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(68, 108, 'TOTAL', { size: 7.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(158, 108, 'A: 85% (wins!)', { size: 7.4, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(250, 108, 'B: 35% (mix)', { size: 7.4, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),

  // === da-ab-design: иллюстрации уроков ===
  'da-ab-hypotheses': ill(
    320,
    160,
    'Структура гипотезы A/B-теста: H0, H1, главная метрика OEC и guardrail-метрики',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'A/B Hypothesis Structure', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 40, 130, 44, 7) +
      pill(34, 49, 'H0 (Null)', 'block') +
      text(89, 75, 'No real effect (A = B)', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(166, 40, 130, 44, 7) +
      pill(176, 49, 'H1 (Alt)', 'accent') +
      text(231, 75, 'Change lifts metric', { size: 7.5, weight: 600, cls: 'accent', anchor: 'middle' }) +
      card(24, 94, 130, 44, 7) +
      text(89, 111, 'Primary (OEC)', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(89, 126, '1 main decision KPI', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(166, 94, 130, 44, 7) +
      text(231, 111, 'Guardrails', { size: 8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(231, 126, 'Do not break SLA/UX', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),
  'da-ab-errors-matrix': ill(
    320,
    162,
    'Матрица ошибок I и II рода в A/B-тестировании и статистическая мощность',
    screen(12, 10, 296, 142, 12) +
      text(160, 28, 'Type I / Type II Error Matrix', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(146, 44, 'H0 True (no effect)', { size: 7, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(244, 44, 'H1 True (real lift)', { size: 7, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(56, 74, 'Keep A', { size: 7.4, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(56, 118, 'Ship B', { size: 7.4, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(96, 52, 98, 40, 'block', 6) +
      text(145, 70, 'Correct (1-a)', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(145, 83, 'True Negative', { size: 6.8, weight: 500, cls: 'muted', anchor: 'middle' }) +
      rect(198, 52, 96, 40, 'warning', 6) +
      text(246, 70, 'Type II (beta)', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(246, 83, 'Missed win', { size: 6.8, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      rect(96, 98, 98, 40, 'danger', 6) +
      text(145, 116, 'Type I (alpha)', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(145, 129, 'False Positive', { size: 6.8, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      rect(198, 98, 96, 40, 'success', 6) +
      text(246, 116, 'Power (1-beta)', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(246, 129, 'True Positive', { size: 6.8, weight: 500, cls: 'on-accent', anchor: 'middle' }),
  ),
  'da-ab-mde-curve': ill(
    320,
    160,
    'Зависимость необходимого размера выборки от минимально детектируемого эффекта MDE',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Sample Size vs MDE', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M48 112 H284 M48 44 V112', 'stroke-muted') +
      path('M64 46 C78 78 112 96 168 104 C216 108 250 109 278 110', 'stroke-accent-bold', 'fill="none"') +
      circle(80, 72, 4, 'danger') +
      text(118, 66, 'MDE 1% -> ~160k', { size: 7.4, weight: 700, cls: 'danger' }) +
      circle(134, 96, 4, 'success') +
      text(158, 92, 'MDE 2% -> ~40k', { size: 7.4, weight: 700, cls: 'success' }) +
      text(166, 126, 'Half MDE  =>  ~4x sample size', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }),
  ),
  'da-ab-split-bad': ill(
    320,
    156,
    'Плохое сплитование по сессиям и дням недели смешивает пользователей между группами',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Session / Day Split', 'danger') +
      card(24, 52, 272, 56, 6) +
      text(36, 72, 'Mon: User 42 -> Group A (blue btn)', { size: 7.6, weight: 600, cls: 'ink' }) +
      text(36, 92, 'Tue: User 42 -> Group B (green btn)!', { size: 7.6, weight: 700, cls: 'danger' }) +
      text(160, 128, 'Inconsistent UX + dependent samples', { size: 7.8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-ab-split-good': ill(
    320,
    156,
    'Стабильное сплитование через хеш user_id с уникальной солью эксперимента',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Hash(user_id + salt)', 'success') +
      card(24, 52, 272, 56, 6) +
      text(36, 72, 'Mon: hash(42 + "exp7") % 100 -> Group A', { size: 7.6, weight: 600, cls: 'success' }) +
      text(36, 92, 'Tue: hash(42 + "exp7") % 100 -> Group A', { size: 7.6, weight: 600, cls: 'success' }) +
      text(160, 128, 'Sticky bucket · independent across tests', { size: 7.8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-ab-srm-alert': ill(
    320,
    160,
    'Ошибка Sample Ratio Mismatch: ожидали 50/50, фактически получили 48/52',
    screen(12, 10, 296, 140, 12) +
      pill(98, 22, 'SRM Detected! p < 0.001', 'danger') +
      text(34, 62, 'Expected', { size: 7.8, weight: 700, cls: 'muted' }) +
      rect(92, 50, 96, 18, 'accent', 4) +
      text(140, 62, 'A: 50%', { size: 7.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(190, 50, 96, 18, 'success', 4) +
      text(238, 62, 'B: 50%', { size: 7.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(34, 92, 'Observed', { size: 7.8, weight: 700, cls: 'danger' }) +
      rect(92, 80, 86, 18, 'accent', 4) +
      text(135, 92, 'A: 48%', { size: 7.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(180, 80, 106, 18, 'danger', 4) +
      text(233, 92, 'B: 52%', { size: 7.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(34, 110, 252, 24, 'block', 5) +
      text(160, 125, 'STOP: do not trust results, debug split/logs', { size: 7.6, weight: 700, cls: 'danger', anchor: 'middle' }),
  ),

  // === da-ab-design: иллюстрации только для вопросов ===
  'da-q-ab-guardrails': ill(
    320,
    156,
    'Главная метрика OEC и три защитные guardrail-метрики эксперимента',
    screen(12, 12, 296, 132, 12) +
      rect(86, 26, 148, 28, 'success', 6) +
      text(160, 44, 'OEC: Conversion +1.4%', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      card(24, 68, 84, 54, 6) +
      text(66, 88, 'Latency', { size: 7.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(66, 106, '+180 ms !', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(118, 68, 84, 54, 6) +
      text(160, 88, 'Crash rate', { size: 7.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(160, 106, '0.1% OK', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      card(212, 68, 84, 54, 6) +
      text(254, 88, 'Unsub', { size: 7.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(254, 106, '0.4% OK', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-q-ab-power': ill(
    320,
    156,
    'Баланс между уровнем значимости alpha 5% и мощностью Power 80%',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Alpha (5%) & Power (80%)', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M32 104 C54 104 72 48 106 48 C140 48 158 104 180 104', 'stroke-muted', 'fill="none"') +
      path('M132 104 C154 104 172 48 206 48 C240 48 258 104 288 104', 'stroke-success', 'fill="none"') +
      path('M154 44 V110', 'stroke-danger') +
      text(106, 120, 'H0', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(206, 120, 'H1', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(154, 38, 'threshold', { size: 6.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      pill(224, 56, 'Power 80%', 'success'),
  ),
  'da-q-ab-duration': ill(
    320,
    156,
    'Запуск теста на полные недельные циклы для учёта сезонности и эффекта новизны',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Full Weekly Cycles (14 days)', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(28, 48, 128, 28, 'accent', 5) +
      text(92, 65, 'Week 1 (Mon-Sun)', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(164, 48, 128, 28, 'success', 5) +
      text(228, 65, 'Week 2 (Mon-Sun)', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      pill(28, 92, 'Avoid Mon-Wed only', 'danger') +
      pill(168, 92, 'Cool novelty effect', 'warning'),
  ),
  'da-q-ab-aa-uniform': ill(
    320,
    156,
    'Ожидаемое равномерное распределение p-value в здоровом A/A-тесте',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Healthy A/A: Uniform p-values', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M44 106 H276 M44 46 V106', 'stroke-muted') +
      rect(56, 62, 34, 44, 'accent', 3) +
      rect(98, 60, 34, 46, 'accent', 3) +
      rect(140, 64, 34, 42, 'accent', 3) +
      rect(182, 61, 34, 45, 'accent', 3) +
      rect(224, 63, 34, 43, 'accent', 3) +
      path('M44 62 H276', 'stroke-success') +
      text(160, 124, '~5% of A/A runs still hit p < 0.05 by chance', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-ab-interference': ill(
    320,
    156,
    'Сетевой эффект и каннибализация между группами A и B в маркетплейсе',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Marketplace Spillover / SUTVA', { size: 9.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 46, 108, 60, 7) +
      text(80, 68, 'Group B (discount)', { size: 7.4, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(80, 88, 'Takes limited stock', { size: 7, weight: 600, cls: 'muted', anchor: 'middle' }) +
      path('M134 76 H186', 'stroke-danger') +
      text(160, 68, 'hurts', { size: 7.2, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(186, 46, 108, 60, 7) +
      text(240, 68, 'Group A (control)', { size: 7.4, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(240, 88, 'Sold out -> CR down', { size: 7, weight: 600, cls: 'danger', anchor: 'middle' }) +
      pill(76, 114, 'Fix: Cluster / Switchback split', 'success'),
  ),

  // === da-ab-analysis: иллюстрации уроков ===
  'da-ab-test-tree': ill(
    320,
    162,
    'Дерево выбора статистического критерия для A/B-теста по типу метрики',
    screen(12, 10, 296, 142, 12) +
      text(160, 28, 'Which Stat Test?', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 42, 130, 44, 7) +
      pill(34, 51, 'Binary / CR', 'accent') +
      text(89, 77, 'z-test / Chi-square', { size: 7.4, weight: 600, cls: 'ink', anchor: 'middle' }) +
      card(166, 42, 130, 44, 7) +
      pill(176, 51, 'Mean / Rev', 'success') +
      text(231, 77, 'Welch t-test', { size: 7.4, weight: 600, cls: 'ink', anchor: 'middle' }) +
      card(24, 96, 130, 44, 7) +
      pill(34, 105, 'Median / Ratio', 'warning') +
      text(89, 131, 'Bootstrap / Delta', { size: 7.4, weight: 600, cls: 'ink', anchor: 'middle' }) +
      card(166, 96, 130, 44, 7) +
      pill(176, 105, 'Ranks / Skew', 'block') +
      text(231, 131, 'Mann-Whitney U', { size: 7.4, weight: 600, cls: 'ink', anchor: 'middle' }),
  ),
  'da-ab-pvalue-ci': ill(
    320,
    160,
    'Сравнение 95% доверительного интервала разности относительно нуля и порога MDE',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, '95% CI vs Zero & MDE', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M96 42 V116', 'stroke-danger') +
      text(96, 128, '0 (No effect)', { size: 7, weight: 700, cls: 'danger', anchor: 'middle' }) +
      path('M178 42 V116', 'stroke-success') +
      text(178, 128, 'MDE', { size: 7, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M186 58 H270', 'stroke-success') +
      circle(228, 58, 4, 'success') +
      text(274, 61, 'Ship', { size: 7.2, weight: 700, cls: 'success' }) +
      path('M108 82 H164', 'stroke-warning') +
      circle(136, 82, 4, 'warning') +
      text(192, 85, 'Stat sig, tiny', { size: 7, weight: 600, cls: 'warning' }) +
      path('M60 106 H142', 'stroke-muted') +
      circle(101, 106, 4, 'muted') +
      text(192, 109, 'Inconclusive', { size: 7, weight: 600, cls: 'muted' }),
  ),
  'da-ab-peeking-bad': ill(
    320,
    156,
    'Наивное ежедневное подглядывание в p-value сильно завышает долю ложных побед',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Daily Peeking', 'danger') +
      path('M36 96 L78 88 L120 64 L162 92 L204 52 L246 80 L282 70', 'stroke-accent-bold') +
      path('M32 60 H286', 'stroke-danger') +
      text(42, 54, 'p = 0.05', { size: 7.2, weight: 700, cls: 'danger' }) +
      circle(204, 52, 4, 'danger') +
      text(160, 126, 'Stop at first dip -> real alpha ~20-30%!', { size: 7.6, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-ab-peeking-good': ill(
    320,
    156,
    'Фиксированный горизонт или sequential-границы сохраняют честный уровень alpha',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Fixed / Sequential', 'success') +
      path('M36 96 L78 88 L120 64 L162 92 L204 52 L246 80 L282 70', 'stroke-muted') +
      path('M282 42 V106', 'stroke-success') +
      circle(282, 70, 4.5, 'success') +
      text(230, 48, 'Read once', { size: 7.4, weight: 700, cls: 'success' }) +
      text(160, 126, 'Alpha stays honest at 5%', { size: 7.8, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-ab-cuped-var': ill(
    320,
    160,
    'Снижение дисперсии метрики в A/B-тесте методом CUPED за счёт прошлых данных',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'CUPED Variance Reduction', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 44, 126, 68, 7) +
      text(87, 60, 'Raw metric (wide)', { size: 7.4, weight: 700, cls: 'muted', anchor: 'middle' }) +
      path('M36 100 C56 90 70 74 87 74 C104 74 118 90 138 100', 'stroke-warning', 'fill="none"') +
      path('M34 100 H140', 'stroke-muted') +
      path('M150 78 H170', 'stroke-accent-bold') +
      card(170, 44, 126, 68, 7) +
      text(233, 60, 'CUPED (narrow)', { size: 7.4, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M196 100 C210 100 220 66 233 66 C246 66 256 100 270 100', 'stroke-success', 'fill="none"') +
      path('M182 100 H284', 'stroke-muted') +
      pill(54, 118, 'Uses pre-exp covariate -> faster tests', 'success'),
  ),
  'da-ab-ratio-delta': ill(
    320,
    160,
    'Анализ ratio-метрики Clicks/Views при сплите по user_id через дельта-метод',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Ratio Metrics (Clicks / Views)', { size: 9.4, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 46, 116, 58, 7) +
      text(82, 68, 'Split unit:', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(82, 86, 'user_id', { size: 10, weight: 700, cls: 'accent', anchor: 'middle' }) +
      path('M140 75 H174', 'stroke-accent-bold') +
      card(174, 46, 122, 58, 7) +
      text(235, 65, 'Analysis:', { size: 7.5, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(235, 81, 'Delta Method /', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(235, 94, 'Linearization', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      pill(56, 114, 'Respects within-user correlation', 'accent'),
  ),

  // === da-ab-analysis: иллюстрации только для вопросов ===
  'da-q-ab-mw-trap': ill(
    320,
    156,
    'Сравнение t-test для средних и критерия Манна-Уитни для сдвига рангов',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 128, 98, 7) +
      pill(42, 40, 'Welch t-test', 'success') +
      text(88, 76, 'Tests MEAN', { size: 8.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(88, 96, 'Safe on large n', { size: 7.4, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 28, 128, 98, 7) +
      pill(176, 40, 'Mann-Whitney', 'warning') +
      text(232, 76, 'Tests RANKS', { size: 8.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(232, 96, 'Not equal means!', { size: 7.4, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-q-ab-stat-vs-biz': ill(
    320,
    156,
    'Четыре сценария интерпретации 95% доверительного интервала для бизнес-решения',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Stat Sig vs Business Value', { size: 9.4, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 42, 128, 40, 6) +
      text(88, 60, 'p < 0.05, +5%', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(88, 74, 'Ship it!', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 42, 128, 40, 6) +
      text(232, 60, 'p < 0.05, +0.01%', { size: 7.8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(232, 74, 'Too tiny for cost', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(24, 88, 128, 40, 6) +
      text(88, 106, 'p = 0.20, CI wide', { size: 7.8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(88, 120, 'Need more data', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 88, 128, 40, 6) +
      text(232, 106, 'p < 0.05, -2%', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(232, 120, 'Do not ship', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-ab-multi-comp': ill(
    320,
    156,
    'Рост вероятности хотя бы одной ложной победы при проверке множества вариантов',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Multiple Testing Risk (alpha = 5%)', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(34, 92, 44, 24, 'accent', 4) +
      text(56, 108, '1: 5%', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(96, 76, 48, 40, 'warning', 4) +
      text(120, 100, '5: 23%', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(162, 58, 52, 58, 'danger', 4) +
      text(188, 92, '10: 40%', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(232, 40, 56, 76, 'danger', 4) +
      text(260, 82, '20: 64%', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 129, '1 - 0.95^k  false positive probability', { size: 7.3, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-ab-cuped-gain': ill(
    320,
    156,
    'Снижение дисперсии в CUPED зависит от квадрата корреляции с прошлым периодом',
    screen(12, 12, 296, 132, 12) +
      text(160, 32, 'CUPED Formula', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(34, 48, 252, 30, 'field-focus', 6) +
      text(160, 67, 'Var(new) = Var(raw) * (1 - r^2)', { size: 8.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(34, 92, 'r = 0.5 -> -25% var', 'warning') +
      pill(168, 92, 'r = 0.7 -> -49% var', 'success'),
  ),
  'da-q-ab-bayes-prob': ill(
    320,
    156,
    'Байесовский подход в A/B: вероятность победы и ожидаемые потери',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Bayesian A/B Outputs', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(26, 46, 126, 66, 7) +
      text(89, 70, 'P(B > A)', { size: 10, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(89, 92, 'Chance B beats A', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 46, 126, 66, 7) +
      text(231, 70, 'Expected Loss', { size: 9.2, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(231, 92, 'Cost if we pick wrong', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(160, 126, 'Easier for stakeholders than raw p-value', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-python-pandas: иллюстрации уроков ===
  'da-py-loc-iloc': ill(
    320,
    160,
    'Разница между .loc (по меткам, включительно) и .iloc (по позициям)',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, '.loc vs .iloc', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 42, 130, 68, 7) +
      pill(34, 51, '.loc[row, col]', 'accent') +
      text(89, 80, 'By label / name', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(89, 96, '0:3 includes 3', { size: 7.2, weight: 600, cls: 'success', anchor: 'middle' }) +
      card(166, 42, 130, 68, 7) +
      pill(176, 51, '.iloc[r, c]', 'warning') +
      text(231, 80, 'By int position', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(231, 96, '0:3 stops at 2', { size: 7.2, weight: 600, cls: 'warning', anchor: 'middle' }) +
      pill(58, 118, 'Masks: (cond1) & (cond2) | ~', 'block'),
  ),
  'da-py-groupby-split': ill(
    320,
    160,
    'Схема Split-Apply-Combine в groupby и сводной таблице pivot_table',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Split - Apply - Combine', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 46, 76, 62, 7) +
      text(62, 70, '1. Split', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(62, 86, 'by city', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M100 77 H120', 'stroke-accent-bold') +
      card(120, 46, 80, 62, 7) +
      text(160, 70, '2. Apply', { size: 8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(160, 86, 'sum / mean', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M200 77 H220', 'stroke-accent-bold') +
      card(220, 46, 76, 62, 7) +
      text(258, 70, '3. Combine', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(258, 86, '1 row / key', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      pill(66, 118, 'df.groupby("city").agg(...)', 'accent'),
  ),
  'da-py-merge-concat': ill(
    320,
    160,
    'Сравнение pd.merge по ключу и pd.concat для склейки таблиц',
    screen(12, 10, 296, 140, 12) +
      card(24, 28, 128, 104, 7) +
      pill(42, 40, 'pd.merge', 'accent') +
      rect(36, 68, 44, 26, 'block', 4) +
      text(58, 84, 'orders', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M80 81 H96', 'stroke-accent-bold') +
      rect(96, 68, 44, 26, 'block', 4) +
      text(118, 84, 'users', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(88, 116, 'Like SQL JOIN on key', { size: 7, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 28, 128, 104, 7) +
      pill(184, 40, 'pd.concat', 'success') +
      rect(188, 62, 88, 18, 'block', 4) +
      text(232, 74, 'sales_jan', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(188, 84, 88, 18, 'block', 4) +
      text(232, 96, 'sales_feb', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(232, 116, 'Stack rows (axis=0)', { size: 7, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-py-clean-bad': ill(
    320,
    156,
    'Медленный цикл iterrows и изменение среза без .copy() в Pandas',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Slow & Fragile', 'danger') +
      rect(24, 52, 272, 54, 'block', 6) +
      text(34, 72, 'for i, row in df.iterrows():', { size: 7.8, weight: 700, cls: 'danger' }) +
      text(34, 90, '    df[df.x > 0]["y"] = row.x * 2', { size: 7.6, weight: 600, cls: 'ink' }) +
      text(160, 126, '100x slower + SettingWithCopyWarning', { size: 7.6, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-py-clean-good': ill(
    320,
    156,
    'Быстрая векторизованная очистка данных и явный .copy() в Pandas',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Vectorized & Safe', 'success') +
      rect(24, 52, 272, 54, 'field-focus', 6) +
      text(34, 72, 'sub = df[df["x"] > 0].copy()', { size: 7.8, weight: 700, cls: 'success' }) +
      text(34, 90, 'sub["y"] = sub["x"] * 2', { size: 7.8, weight: 700, cls: 'accent' }) +
      text(160, 126, 'Runs at C speed · zero warnings', { size: 7.6, weight: 600, cls: 'success', anchor: 'middle' }),
  ),

  // === da-python-pandas: иллюстрации только для вопросов ===
  'da-q-py-mask': ill(
    320,
    156,
    'Синтаксис составной булевой маски со скобками в Pandas',
    screen(12, 12, 296, 132, 12) +
      text(160, 32, 'Boolean Mask Syntax', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(24, 48, 272, 28, 'field-focus', 6) +
      text(160, 66, "df[(df['city'] == 'SPb') & (df['amt'] > 100)]", { size: 7.3, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(34, 92, 'Use & | ~', 'success') +
      pill(134, 92, 'NOT and/or', 'danger') +
      text(160, 126, 'Always wrap each condition in ( )', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-py-agg': ill(
    320,
    156,
    'Именованная агрегация .agg() в Pandas groupby',
    screen(12, 12, 296, 132, 12) +
      text(160, 32, 'Named Aggregation', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(26, 48, 268, 52, 'field-focus', 6) +
      text(38, 68, "df.groupby('city', as_index=False).agg(", { size: 7.6, weight: 700, cls: 'ink' }) +
      text(50, 82, "rev=('amount', 'sum'),", { size: 7.6, weight: 700, cls: 'accent' }) +
      text(50, 94, "users=('user_id', 'nunique'))", { size: 7.6, weight: 700, cls: 'success' }) +
      text(160, 124, 'Clean column names · flat DataFrame', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-py-merge-validate': ill(
    320,
    156,
    'Параметр validate в pd.merge ловит случайный fan-out до искажения сумм',
    screen(12, 12, 296, 132, 12) +
      text(160, 32, 'Safe pd.merge()', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(24, 50, 272, 32, 'field-focus', 6) +
      text(160, 70, "validate='many_to_one'  |  indicator=True", { size: 7.6, weight: 700, cls: 'success', anchor: 'middle' }) +
      pill(34, 96, 'Stops dupe blowup', 'success') +
      pill(168, 96, 'Shows _merge src', 'accent'),
  ),
  'da-q-py-datetime': ill(
    320,
    156,
    'Преобразование строк в даты и группировка по месяцам через .dt и resample',
    screen(12, 12, 296, 132, 12) +
      text(160, 32, 'Datetime Accessor (.dt)', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(26, 48, 268, 26, 'field-focus', 6) +
      text(160, 65, "pd.to_datetime(df['ts'], errors='coerce')", { size: 7.6, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(28, 88, '.dt.month', 'block') +
      pill(112, 88, '.dt.dayofweek', 'warning') +
      pill(218, 88, "resample('W')", 'success') +
      text(160, 126, 'Bad dates become NaT instead of crash', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-py-vector': ill(
    320,
    156,
    'Сравнение скорости цикла iterrows и векторизованной операции на 1 млн строк',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, '1M rows execution time', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(32, 62, 'iterrows()', { size: 7.6, weight: 700, cls: 'danger' }) +
      rect(104, 50, 176, 18, 'danger', 4) +
      text(192, 62, '~45 sec', { size: 7.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(32, 96, 'Vectorized', { size: 7.6, weight: 700, cls: 'success' }) +
      rect(104, 84, 18, 18, 'success', 4) +
      text(146, 96, '~0.02 sec!', { size: 7.8, weight: 700, cls: 'success' }) +
      text(160, 126, 'NumPy / Pandas vector math runs in C', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-dwh-tracking: иллюстрации уроков ===
  'da-dwh-oltp-olap': ill(
    320,
    160,
    'Сравнение OLTP для транзакций и OLAP для аналитических агрегаций',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'OLTP vs OLAP', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 42, 130, 92, 7) +
      pill(44, 52, 'OLTP (Postgres)', 'accent') +
      text(89, 80, 'Row-oriented', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(89, 96, 'Fast INSERT / UPDATE', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(89, 114, 'App checkout & users', { size: 7, weight: 600, cls: 'accent', anchor: 'middle' }) +
      card(166, 42, 130, 92, 7) +
      pill(178, 52, 'OLAP (ClickHouse)', 'success') +
      text(231, 80, 'Column-oriented', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(231, 96, 'Fast SUM / GROUP BY', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(231, 114, 'BI & analytics queries', { size: 7, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-dwh-star-schema': ill(
    320,
    162,
    'Схема звезда в DWH: таблица фактов fct_orders в центре и справочники вокруг',
    screen(12, 10, 296, 142, 12) +
      text(160, 26, 'Star Schema (DWH)', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(112, 62, 96, 36, 'accent', 6) +
      text(160, 78, 'fct_orders', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 90, 'amt, qty, FKs', { size: 6.8, weight: 500, cls: 'on-accent', anchor: 'middle' }) +
      card(22, 42, 72, 26, 5) +
      text(58, 58, 'dim_users', { size: 7.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(226, 42, 72, 26, 5) +
      text(262, 58, 'dim_date', { size: 7.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(22, 92, 72, 26, 5) +
      text(58, 108, 'dim_items', { size: 7.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(226, 92, 72, 26, 5) +
      text(262, 108, 'dim_geo', { size: 7.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M94 55 L112 72 M226 55 L208 72 M94 105 L112 88 M226 105 L208 88', 'stroke-accent') +
      pill(44, 126, 'Raw  ->  Staging  ->  Marts', 'block'),
  ),
  'da-dwh-elt-dag': ill(
    320,
    160,
    'Пайплайн ELT и граф задач DAG в Airflow и dbt',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'ELT Pipeline & Airflow DAG', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(22, 50, 62, 44, 6) +
      text(53, 70, 'Extract', { size: 7.6, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(53, 84, 'API / DB', { size: 6.6, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M84 72 H98', 'stroke-accent-bold') +
      card(98, 50, 62, 44, 6) +
      text(129, 70, 'Load', { size: 7.6, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(129, 84, 'Raw DWH', { size: 6.6, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M160 72 H174', 'stroke-accent-bold') +
      card(174, 50, 62, 44, 6) +
      text(205, 70, 'dbt', { size: 7.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(205, 84, 'SQL+tests', { size: 6.6, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M236 72 H250', 'stroke-accent-bold') +
      card(250, 50, 48, 44, 6) +
      text(274, 70, 'BI', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(274, 84, 'Marts', { size: 6.6, weight: 500, cls: 'muted', anchor: 'middle' }) +
      pill(60, 110, 'Scheduled daily · idempotent runs', 'success'),
  ),
  'da-dwh-track-bad': ill(
    320,
    156,
    'Хаотичные названия событий и нетипизированные свойства в трекинге',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Messy Events', 'danger') +
      rect(24, 52, 272, 54, 'block', 6) +
      text(34, 72, 'btnClick1   buy_now_2   OrderOK!', { size: 7.8, weight: 700, cls: 'danger' }) +
      text(34, 92, 'price: "1 200 rub" | user: null', { size: 7.4, weight: 600, cls: 'muted' }) +
      text(160, 126, 'Nobody knows what fired or why', { size: 7.6, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-dwh-track-good': ill(
    320,
    156,
    'Чёткая таксономия событий в формате object_action с типизированными свойствами',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Clean Taxonomy', 'success') +
      rect(24, 52, 272, 54, 'field-focus', 6) +
      text(34, 72, 'checkout_completed', { size: 8.4, weight: 700, cls: 'success' }) +
      text(34, 92, 'order_id: 9421 | total: 1200.0 | RUB', { size: 7.4, weight: 600, cls: 'ink' }) +
      text(160, 126, 'object_action · typed props · owner', { size: 7.6, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-dwh-id-stitch': ill(
    320,
    160,
    'Склейка anonymous_id с user_id после авторизации и единый часовой пояс UTC',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Identity Stitching (UTC)', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 48, 114, 52, 7) +
      text(81, 68, 'Before login', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(81, 86, 'anon_id: a9f2', { size: 8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      path('M138 74 H182', 'stroke-accent-bold') +
      text(160, 66, 'alias', { size: 7, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(182, 48, 114, 52, 7) +
      text(239, 68, 'After login', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(239, 86, 'user_id: 4208', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      pill(44, 114, 'Store UTC · Bot filter · 30m session', 'block'),
  ),

  // === da-dwh-tracking: иллюстрации только для вопросов ===
  'da-q-dwh-colstore': ill(
    320,
    156,
    'Чтение только нужной колонки revenue в колоночной БД против полного чтения строк',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 128, 98, 7) +
      pill(42, 40, 'Row Store', 'warning') +
      rect(38, 66, 100, 14, 'warning', 3) +
      rect(38, 84, 100, 14, 'block', 3) +
      text(88, 116, 'Reads all columns', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 28, 128, 98, 7) +
      pill(178, 40, 'Column Store', 'success') +
      rect(182, 62, 24, 38, 'block', 3) +
      rect(212, 62, 24, 38, 'success', 3) +
      rect(242, 62, 24, 38, 'block', 3) +
      text(232, 116, 'Reads revenue only', { size: 7.2, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-q-dwh-scd2': ill(
    320,
    156,
    'История изменения тарифа пользователя в таблице SCD Type 2',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'SCD Type 2 (History)', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 44, 272, 74, 6) +
      path('M24 68 H296 M24 92 H296 M94 44 V118 M172 44 V118 M236 44 V118', 'stroke-muted') +
      text(59, 60, 'plan', { size: 7.2, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(133, 60, 'valid_from', { size: 7.2, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(204, 60, 'valid_to', { size: 7.2, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(266, 60, 'active', { size: 7.2, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(59, 84, 'Free', { size: 7.4, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(133, 84, '2026-01-01', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(204, 84, '2026-04-01', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(266, 84, 'false', { size: 7, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(59, 108, 'Pro', { size: 7.4, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(133, 108, '2026-04-01', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(204, 108, 'NULL', { size: 7, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(266, 108, 'true', { size: 7, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-q-dwh-dag-backfill': ill(
    320,
    156,
    'Идемпотентный перезапуск партиции backfill в Airflow без создания дублей',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Idempotent Backfill', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(30, 50, 260, 28, 'field-focus', 6) +
      text(160, 67, 'DELETE date = ds  ->  INSERT date = ds', { size: 7.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(34, 94, 'Run 1 = 10k rows', 'success') +
      pill(168, 94, 'Run 2 = 10k rows', 'success'),
  ),
  'da-q-dwh-client-server': ill(
    320,
    156,
    'Сравнение клиентского трекинга UI и надёжного серверного трекинга оплат',
    screen(12, 12, 296, 132, 12) +
      card(24, 28, 128, 98, 7) +
      pill(36, 40, 'Client Track', 'warning') +
      text(88, 74, 'Clicks & scrolls', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(88, 94, 'AdBlock can drop', { size: 7.2, weight: 600, cls: 'danger', anchor: 'middle' }) +
      card(168, 28, 128, 98, 7) +
      pill(180, 40, 'Server Track', 'success') +
      text(232, 74, 'Payments & orders', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(232, 94, 'Reliable source', { size: 7.2, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-q-dwh-late-data': ill(
    320,
    156,
    'Поздно долетевшие события (late-arriving data) из офлайн-режима приложения',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, 'Late-Arriving Events', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 48, 118, 52, 7) +
      text(83, 68, 'event_time', { size: 7.6, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(83, 86, 'May 1 (offline)', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M142 74 H178', 'stroke-warning') +
      card(178, 48, 118, 52, 7) +
      text(237, 68, 'ingested_at', { size: 7.6, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(237, 86, 'May 4 (online)', { size: 7.2, weight: 500, cls: 'muted', anchor: 'middle' }) +
      text(160, 124, 'Use lookback window in incremental models', { size: 7.3, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-business-cases: иллюстрации уроков ===
  'da-bc-rca-checklist': ill(
    320,
    160,
    'Четырёхшаговый алгоритм поиска причины падения метрики RCA',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Root Cause Analysis (RCA)', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(22, 46, 62, 54, 6) +
      text(53, 66, '1. Data', { size: 7.8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(53, 84, 'Logs/ETL', { size: 6.8, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M84 73 H98', 'stroke-accent-bold') +
      card(98, 46, 62, 54, 6) +
      text(129, 66, '2. Season', { size: 7.5, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(129, 84, 'External', { size: 6.8, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M160 73 H174', 'stroke-accent-bold') +
      card(174, 46, 62, 54, 6) +
      text(205, 66, '3. Release', { size: 7.4, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(205, 84, 'Bugs/UI', { size: 6.8, weight: 500, cls: 'muted', anchor: 'middle' }) +
      path('M236 73 H250', 'stroke-accent-bold') +
      card(250, 46, 48, 54, 6) +
      text(274, 66, '4. Slice', { size: 7.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(274, 84, 'OS/Geo', { size: 6.8, weight: 500, cls: 'muted', anchor: 'middle' }) +
      pill(56, 114, 'Check data quality FIRST always', 'accent'),
  ),
  'da-bc-did-chart': ill(
    320,
    160,
    'Схема метода Difference-in-Differences с параллельными трендами до запуска',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Difference-in-Differences (DiD)', { size: 9.4, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M42 110 H282 M42 42 V110', 'stroke-muted') +
      path('M152 42 V110', 'stroke-warning') +
      text(152, 122, 'Launch', { size: 7, weight: 700, cls: 'warning', anchor: 'middle' }) +
      path('M56 96 L152 82 L264 68', 'stroke-muted') +
      path('M56 86 L152 72 L264 46', 'stroke-success') +
      path('M152 72 L264 58', 'stroke-accent', 'stroke-dasharray="4 3"') +
      text(270, 49, 'T', { size: 7.4, weight: 700, cls: 'success' }) +
      text(270, 71, 'C', { size: 7.4, weight: 700, cls: 'muted' }) +
      pill(168, 92, 'Lift = actual - trend', 'success'),
  ),
  'da-bc-sizing-tree': ill(
    320,
    160,
    'Дерево оценки потенциала задачи Opportunity Sizing',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Opportunity Sizing', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(92, 42, 136, 26, 'success', 6) +
      text(160, 58, 'Expected +Revenue / mo', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 68 V82 M56 82 H264 M56 82 V94 M126 82 V94 M194 82 V94 M264 82 V94', 'stroke-accent-bold') +
      card(26, 94, 60, 36, 6) +
      text(56, 115, 'Traffic', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(96, 94, 60, 36, 6) +
      text(126, 115, 'CR %', { size: 7.6, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(164, 94, 60, 36, 6) +
      text(194, 115, 'AOV', { size: 7.6, weight: 700, cls: 'warning', anchor: 'middle' }) +
      card(234, 94, 60, 36, 6) +
      text(264, 115, 'Lift %', { size: 7.6, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
  'da-bc-stake-bad': ill(
    320,
    156,
    'Подход официанта данных: молчаливая выгрузка CSV без уточнения цели',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Data Waiter', 'danger') +
      rect(24, 52, 272, 52, 'block', 6) +
      text(34, 72, '"Sent 10 CSV tabs with all rows!"', { size: 8, weight: 700, cls: 'danger' }) +
      text(34, 90, 'Did not ask what decision depends on it', { size: 7.4, weight: 500, cls: 'muted' }) +
      text(160, 126, 'Slow, noisy, zero business impact', { size: 7.6, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'da-bc-stake-good': ill(
    320,
    156,
    'Подход бизнес-партнёра: уточнение решения, вывод сверху и следующий шаг',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Data Partner', 'success') +
      rect(24, 52, 272, 52, 'field-focus', 6) +
      text(34, 72, 'TL;DR: Pause channel X -> save 1.2M/mo', { size: 7.8, weight: 700, cls: 'success' }) +
      text(34, 90, 'Scope agreed · risks noted · next step', { size: 7.4, weight: 600, cls: 'ink' }) +
      text(160, 126, 'Clear action backed by trusted numbers', { size: 7.6, weight: 600, cls: 'success', anchor: 'middle' }),
  ),
  'da-bc-ethics-shield': ill(
    320,
    160,
    'Четыре принципа этики и приватности данных в аналитике',
    screen(12, 10, 296, 140, 12) +
      text(160, 28, 'Data Ethics & Privacy', { size: 9.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(24, 44, 128, 42, 6) +
      text(88, 62, 'PII Masking', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(88, 76, 'No raw cards/emails', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 44, 128, 42, 6) +
      text(232, 62, 'Minimization', { size: 8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(232, 76, 'Collect only needed', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(24, 94, 128, 42, 6) +
      text(88, 112, 'No Cherry-Pick', { size: 8, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(88, 126, 'Show full context', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }) +
      card(168, 94, 128, 42, 6) +
      text(232, 112, 'Fair KPIs', { size: 8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(232, 126, 'Avoid Goodhart', { size: 7, weight: 500, cls: 'muted', anchor: 'middle' }),
  ),

  // === da-business-cases: иллюстрации только для вопросов ===
  'da-q-bc-rca-funnel': ill(
    320,
    156,
    'Локализация падения конверсии на шаге оплаты только на платформе iOS',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Checkout CR by Platform', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(34, 58, 'Web', { size: 8, weight: 700, cls: 'ink' }) +
      rect(88, 46, 174, 18, 'success', 4) +
      text(274, 58, '62%', { size: 7.6, weight: 700, cls: 'success' }) +
      text(34, 86, 'Android', { size: 8, weight: 700, cls: 'ink' }) +
      rect(88, 74, 168, 18, 'success', 4) +
      text(274, 86, '60%', { size: 7.6, weight: 700, cls: 'success' }) +
      text(34, 114, 'iOS v4.2', { size: 8, weight: 700, cls: 'danger' }) +
      rect(88, 102, 74, 18, 'danger', 4) +
      text(176, 114, '26% (-34pp!)', { size: 7.6, weight: 700, cls: 'danger' }),
  ),
  'da-q-bc-prepost-trap': ill(
    320,
    156,
    'Ловушка простого сравнения До и После на фоне уже растущего тренда',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, 'Naive Pre/Post Trap', { size: 9.6, weight: 700, cls: 'danger', anchor: 'middle' }) +
      path('M42 108 H280 M42 42 V108', 'stroke-muted') +
      path('M52 102 L156 76 L268 48', 'stroke-accent-bold') +
      path('M156 42 V108', 'stroke-warning') +
      text(156, 122, 'Launch (already growing!)', { size: 7.2, weight: 700, cls: 'warning', anchor: 'middle' }),
  ),
  'da-q-bc-impact-effort': ill(
    320,
    156,
    'Матрица приоритизации аналитических задач Impact против Effort',
    screen(12, 12, 296, 132, 12) +
      card(26, 26, 126, 48, 6) +
      text(89, 46, 'Quick Wins', { size: 8.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(89, 62, 'High Impact / Low Effort', { size: 6.8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 26, 126, 48, 6) +
      text(231, 46, 'Big Bets', { size: 8.2, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(231, 62, 'High Impact / High Effort', { size: 6.8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(26, 82, 126, 48, 6) +
      text(89, 102, 'Fill-ins', { size: 8.2, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(89, 118, 'Low Impact / Low Effort', { size: 6.8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(168, 82, 126, 48, 6) +
      text(231, 102, 'Skip / Defer', { size: 8.2, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(231, 118, 'Low Impact / High Effort', { size: 6.8, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-bc-exec-summary': ill(
    320,
    156,
    'Структура одностраничного аналитического отчёта для руководителя',
    screen(12, 12, 296, 132, 12) +
      text(160, 29, '1-Page Executive Memo', { size: 9.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(34, 42, 252, 20, 'success', 4) +
      text(160, 55, '1. TL;DR Decision & Recommendation', { size: 7.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(34, 68, 252, 20, 'accent', 4) +
      text(160, 81, '2. Key Numbers & 1 Clear Chart', { size: 7.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(34, 94, 252, 20, 'warning', 4) +
      text(160, 107, '3. Assumptions, Risks & Next Step', { size: 7.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 128, 'SQL & raw tables go into Appendix', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'da-q-bc-goodhart': ill(
    320,
    156,
    'Закон Гудхарта: жёсткий KPI на число закрытых тикетов портит качество поддержки',
    screen(12, 12, 296, 132, 12) +
      text(160, 30, "Goodhart's Law", { size: 9.8, weight: 700, cls: 'danger', anchor: 'middle' }) +
      card(26, 48, 124, 64, 7) +
      text(88, 70, 'KPI: Tickets closed', { size: 7.6, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(88, 90, '+40% fast closes!', { size: 7.4, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M150 80 H170', 'stroke-danger') +
      card(170, 48, 124, 64, 7) +
      text(232, 70, 'Side Effect', { size: 7.6, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(232, 90, 'CSAT drops -25%!', { size: 7.4, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(160, 126, 'Always pair volume KPI with quality guardrail', { size: 7.2, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
};
