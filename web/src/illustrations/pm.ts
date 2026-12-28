import { button, card, circle, ill, lines, path, rect, screen, text, title, type Illustration } from './kit';

function pill(x: number, y: number, label: string, cls: string) {
  const w = Math.max(34, label.length * 5.8 + 14);
  const tCls = cls === 'block' ? 'ink' : 'on-accent';
  return rect(x, y, w, 16, cls, 5) + text(x + w / 2, y + 11.2, label, { size: 8.5, weight: 700, cls: tCls, anchor: 'middle' });
}

/**
 * Иллюстрации для профессии Продакт-менеджер (PM):
 * Outcome vs Output, 4 риска, Opportunity Solution Tree, матрицы приоритизации,
 * воронки, когорты, A/B-тесты, юнит-экономика, циклы роста, PRD, стейкхолдеры и LLM/RAG.
 */
export const pmArt: Record<string, Illustration> = {
  // === pm-fundamentals ===
  'pm-outcome-vs-output-good': ill(
    320,
    156,
    'Фокус на Outcome: гипотеза привязана к измеримому изменению поведения пользователей',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Outcome', 'success') +
      title(24, 58, 'Цель квартала', 12) +
      text(24, 78, 'Поднять Retention D7 с 22% до 30%', { size: 10, weight: 600, cls: 'ink' }) +
      rect(24, 92, 272, 34, 'block', 8) +
      text(36, 113, 'Метрика успеха → выбор решений', { size: 9.5, cls: 'muted' }),
  ),
  'pm-outcome-vs-output-bad': ill(
    320,
    156,
    'Фокус на Output: план состоит из списка фич без привязки к результату',
    card(12, 12, 296, 132, 12) +
      pill(24, 24, 'Output', 'danger') +
      title(24, 58, 'План квартала', 12) +
      text(24, 78, '1. Новый чат  2. Тёмная тема', { size: 10, cls: 'ink' }) +
      rect(24, 92, 272, 34, 'block', 8) +
      text(36, 113, 'Сдали 12 фич, а метрика стоит на месте', { size: 9.5, cls: 'danger' }),
  ),
  'pm-four-risks': ill(
    320,
    176,
    'Четыре риска продукта по Марти Кагану: ценность, удобство, реализуемость и бизнес-жизнеспособность',
    card(12, 10, 296, 156, 12) +
      title(24, 30, '4 риска продукта (SVPG)', 11) +
      rect(24, 42, 122, 44, 'accent', 8) +
      text(85, 61, 'Value (Ценность)', { size: 9.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(85, 75, 'Нужно ли людям?', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      rect(174, 42, 122, 44, 'success', 8) +
      text(235, 61, 'Usability (Удобство)', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(235, 75, 'Поймут ли как?', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 112, 122, 44, 'warning', 8) +
      text(85, 131, 'Feasibility', { size: 9.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(85, 145, 'Сможем собрать?', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      rect(174, 112, 122, 44, 'danger', 8) +
      text(235, 131, 'Viability (Бизнес)', { size: 9.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(235, 145, 'Выгодно и законно?', { size: 8, cls: 'on-accent', anchor: 'middle' }),
    {
      value: [24, 42, 122, 44],
      usability: [174, 42, 122, 44],
      feasibility: [24, 112, 122, 44],
      viability: [174, 112, 122, 44],
    },
  ),
  'pm-product-trio': ill(
    320,
    152,
    'Product Trio: продакт, дизайнер и техлид вместе ведут Discovery',
    card(12, 12, 296, 128, 12) +
      circle(160, 56, 26, 'accent') +
      text(160, 59, 'PM', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      circle(110, 98, 26, 'warning') +
      text(110, 101, 'Design', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      circle(210, 98, 26, 'success') +
      text(210, 101, 'Tech', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),

  // === pm-discovery ===
  'pm-ost-tree': ill(
    320,
    168,
    'Opportunity Solution Tree: цель, возможности, решения и эксперименты',
    card(12, 10, 296, 148, 12) +
      rect(100, 20, 120, 22, 'accent', 6) +
      text(160, 34, '1. Outcome', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 42v10M82 52h156M82 52v10M238 52v10', 'stroke-accent') +
      rect(26, 62, 112, 22, 'warning', 6) +
      text(82, 76, '2. Opportunity A', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(182, 62, 112, 22, 'warning', 6) +
      text(238, 76, '2. Opportunity B', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M82 84v10M238 84v10', 'stroke-accent') +
      rect(26, 94, 112, 22, 'block', 6) +
      text(82, 108, '3. Solution idea', { size: 8.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(182, 94, 112, 22, 'block', 6) +
      text(238, 108, '3. Solution idea', { size: 8.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M82 116v10M238 116v10', 'stroke-accent') +
      rect(26, 126, 112, 22, 'success', 6) +
      text(82, 140, '4. Experiment', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(182, 126, 112, 22, 'success', 6) +
      text(238, 140, '4. Experiment', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }),
    {
      outcome: [100, 20, 120, 22],
      opportunity: [26, 62, 112, 22],
      experiment: [182, 126, 112, 22],
    },
  ),
  'pm-mom-test-bad': ill(
    320,
    132,
    'Плохой вопрос на интервью: наводящий и про будущее',
    card(12, 12, 296, 108, 12) +
      pill(24, 24, 'Mom Test: ❌', 'danger') +
      text(24, 62, '«Вы бы купили наше удобное', { size: 11, weight: 600, cls: 'ink' }) +
      text(24, 79, 'приложение за 299 ₽ в месяц?»', { size: 11, weight: 600, cls: 'ink' }) +
      text(24, 102, 'Люди из вежливости говорят «да»', { size: 9, cls: 'muted' }),
  ),
  'pm-mom-test-good': ill(
    320,
    132,
    'Хороший вопрос на интервью: конкретный прошлый опыт',
    card(12, 12, 296, 108, 12) +
      pill(24, 24, 'Mom Test: ✅', 'success') +
      text(24, 62, '«Расскажите, как вы в прошлый раз', { size: 11, weight: 600, cls: 'ink' }) +
      text(24, 79, 'искали и оплачивали эту услугу?»', { size: 11, weight: 600, cls: 'ink' }) +
      text(24, 102, 'Факты и поведение вместо фантазий', { size: 9, cls: 'muted' }),
  ),

  // === pm-prioritization ===
  'pm-rice-formula': ill(
    320,
    142,
    'Формула RICE: Reach умножить на Impact и Confidence, разделить на Effort',
    card(12, 12, 296, 118, 12) +
      title(24, 34, 'RICE Scoring', 12) +
      rect(24, 48, 272, 34, 'block', 8) +
      text(160, 69, '(Reach × Impact × Confidence) / Effort', { size: 10.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(24, 94, 'R: охват', 'accent') +
      pill(98, 94, 'I: сила', 'success') +
      pill(168, 94, 'C: %', 'warning') +
      pill(224, 94, 'E: чел/мес', 'danger'),
  ),
  'pm-kano-model': ill(
    320,
    160,
    'Модель Кано: обязательные (Must-be), линейные (Performance) и вау-фичи (Delighters)',
    card(12, 10, 296, 140, 12) +
      path('M42 84 H284 M162 22 V138', 'divider') +
      path('M48 48 Q162 48 272 118', 'stroke-accent', 'fill="none"') +
      text(248, 130, 'Must-be', { size: 9, weight: 700, cls: 'danger', anchor: 'middle' }) +
      path('M56 128 L268 32', 'stroke-success', 'fill="none"') +
      text(230, 42, 'Performance', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M162 84 Q208 82 268 26', 'stroke-warning', 'fill="none"') +
      text(196, 36, 'Delighters', { size: 8.5, weight: 700, cls: 'warning', anchor: 'middle' }),
  ),

  // === pm-market ===
  'pm-tam-sam-som': ill(
    320,
    160,
    'Оценка рынка TAM, SAM и SOM вложенными кругами',
    card(12, 10, 296, 140, 12) +
      circle(100, 82, 58, 'block') +
      circle(100, 94, 42, 'accent') +
      circle(100, 108, 24, 'success') +
      text(100, 38, 'TAM', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(100, 68, 'SAM', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(100, 111, 'SOM', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(182, 52, 'TAM: весь рынок', { size: 9.5, cls: 'ink' }) +
      text(182, 82, 'SAM: наш сегмент', { size: 9.5, cls: 'accent' }) +
      text(182, 112, 'SOM: реальная доля', { size: 9.5, cls: 'success' }),
    {
      tam: [42, 24, 116, 40],
      som: [76, 86, 48, 44],
    },
  ),

  // === pm-metrics ===
  'pm-north-star-tree': ill(
    320,
    158,
    'Дерево метрик: North Star сверху опирается на breadth, depth, frequency и efficiency',
    card(12, 10, 296, 138, 12) +
      rect(92, 22, 136, 28, 'accent', 8) +
      text(160, 40, 'North Star Metric', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 50v16M52 66h216M52 66v14M124 66v14M196 66v14M268 66v14', 'stroke-accent') +
      rect(22, 80, 60, 32, 'block', 6) +
      text(52, 99, 'Breadth', { size: 8.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(94, 80, 60, 32, 'block', 6) +
      text(124, 99, 'Depth', { size: 8.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(166, 80, 60, 32, 'block', 6) +
      text(196, 99, 'Freq.', { size: 8.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      rect(238, 80, 60, 32, 'block', 6) +
      text(268, 99, 'Efficiency', { size: 8.5, weight: 600, cls: 'ink', anchor: 'middle' }) +
      text(160, 134, 'Входных метрик легко касаться действиями команды', { size: 8.2, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-aarrr-funnel': ill(
    320,
    158,
    'Пиратская воронка AARRR: Acquisition, Activation, Retention, Revenue, Referral',
    card(12, 10, 296, 138, 12) +
      rect(28, 28, 264, 18, 'accent', 5) +
      text(160, 40, 'Acquisition (100%)', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(52, 52, 216, 18, 'success', 5) +
      text(160, 64, 'Activation (45%)', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(76, 76, 168, 18, 'warning', 5) +
      text(160, 88, 'Retention (22%)', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(100, 100, 120, 18, 'danger', 5) +
      text(160, 112, 'Revenue (8%)', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(122, 124, 76, 16, 'block', 5) +
      text(160, 135, 'Referral (3%)', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'pm-cohort-curve': ill(
    320,
    150,
    'Кривая удержания Retention: хорошая выходит на плато, плохая падает до нуля',
    card(12, 10, 296, 130, 12) +
      path('M42 26 V118 H288', 'divider') +
      path('M46 34 Q90 82 142 86 L278 88', 'stroke-success', 'fill="none"') +
      text(242, 80, 'Плато (есть PMF)', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      path('M46 34 Q98 92 276 116', 'stroke-danger', 'fill="none"') +
      text(236, 112, 'Падает в ноль', { size: 8.5, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(46, 131, 'D1', { size: 8, cls: 'muted' }) +
      text(154, 131, 'D30', { size: 8, cls: 'muted' }) +
      text(262, 131, 'D90', { size: 8, cls: 'muted' }),
  ),

  // === pm-experiments ===
  'pm-ab-dashboard': ill(
    320,
    162,
    'Дашборд A/B-теста: перекос выборки SRM 52% vs 48% и заглядывание раньше срока',
    card(12, 10, 296, 142, 12) +
      title(24, 30, 'A/B тест: новая корзина', 10.5) +
      rect(24, 42, 122, 36, 'danger', 7) +
      text(85, 57, 'SRM: 52.3% / 47.7%', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(85, 70, 'p-value сплита < 0.001', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(174, 42, 122, 36, 'warning', 7) +
      text(235, 57, 'День 2 из 14', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(235, 70, 'Ранний стоп (Peeking)', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 96, 272, 42, 'block', 8) +
      text(38, 114, 'Guardrail: средняя загрузка экрана 1.2s (ОК)', { size: 8.8, cls: 'ink' }) +
      text(38, 128, 'Primary: конверсия +1.8% (не доверять при SRM)', { size: 8.2, cls: 'muted' }),
    {
      srm: [24, 42, 122, 36],
      peeking: [174, 42, 122, 36],
    },
  ),

  // === pm-unit-econ ===
  'pm-unit-econ-bars': ill(
    320,
    150,
    'Сравнение LTV и CAC: здоровый бизнес имеет LTV больше 3x CAC',
    card(12, 10, 296, 130, 12) +
      title(24, 30, 'Юнит-экономика подписки', 11) +
      rect(44, 86, 56, 36, 'danger', 5) +
      text(72, 80, 'CAC $50', { size: 9, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(126, 36, 56, 86, 'success', 5) +
      text(154, 30, 'LTV $180', { size: 9, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(208, 52, 86, 58, 'block', 8) +
      text(251, 74, 'LTV / CAC', { size: 8.5, cls: 'muted', anchor: 'middle' }) +
      text(251, 95, '3.6×', { size: 16, weight: 700, cls: 'success', anchor: 'middle' }),
  ),

  // === pm-growth ===
  'pm-growth-loop': ill(
    320,
    150,
    'Growth Loop: новый пользователь создаёт контент, который привлекает следующего пользователя',
    card(12, 10, 296, 130, 12) +
      rect(26, 58, 72, 34, 'accent', 8) +
      text(62, 78, 'Новый юзер', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M102 75h20m-4-4 4 4-4 4', 'stroke-accent') +
      rect(126, 58, 72, 34, 'success', 8) +
      text(162, 78, 'Действие', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M202 75h20m-4-4 4 4-4 4', 'stroke-accent') +
      rect(226, 58, 68, 34, 'warning', 8) +
      text(260, 78, 'Инвайт', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M260 92 V116 H62 V96', 'stroke-accent-bold', 'fill="none"'),
  ),

  // === pm-delivery ===
  'pm-vertical-slice-good': ill(
    320,
    144,
    'Вертикальный слайс: маленький работающий сценарий через UI, API и базу данных',
    card(12, 10, 296, 124, 12) +
      title(24, 30, 'Вертикальный слайс (ценность в релизе 1)', 10) +
      rect(24, 46, 84, 72, 'success', 7) +
      text(66, 66, 'UI', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 84, 'API', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 102, 'DB', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(122, 46, 80, 72, 'block', 7) +
      text(162, 85, 'Слайс 2', { size: 9, cls: 'muted', anchor: 'middle' }) +
      rect(216, 46, 80, 72, 'block', 7) +
      text(256, 85, 'Слайс 3', { size: 9, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-vertical-slice-bad': ill(
    320,
    144,
    'Горизонтальные слои: сначала вся БД, потом весь API, пользователь ничего не получает до конца',
    card(12, 10, 296, 124, 12) +
      title(24, 30, 'Горизонтальные слои (0 ценности до финала)', 10) +
      rect(24, 46, 272, 20, 'block', 5) +
      text(160, 59, 'Спринт 1: Вся UI-вёрстка (без данных)', { size: 8.5, cls: 'ink', anchor: 'middle' }) +
      rect(24, 72, 272, 20, 'block', 5) +
      text(160, 85, 'Спринт 2: Весь API (нечего показать)', { size: 8.5, cls: 'ink', anchor: 'middle' }) +
      rect(24, 98, 272, 20, 'danger', 5) +
      text(160, 111, 'Спринт 3: База данных и интеграция', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),

  // === pm-docs ===
  'pm-prd-anatomy': ill(
    320,
    168,
    'Анатомия хорошего PRD: проблема, цель, скоуп и не-цели (Non-goals), Acceptance Criteria',
    card(12, 10, 296, 148, 12) +
      title(24, 30, 'Структура PRD', 11.5) +
      rect(24, 42, 122, 40, 'accent', 7) +
      text(85, 59, '1. Problem & Goal', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(85, 72, 'зачем и метрика', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(174, 42, 122, 40, 'success', 7) +
      text(235, 59, '2. Scope & Flows', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(235, 72, 'user stories + edge', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 106, 122, 40, 'danger', 7) +
      text(85, 123, '3. Non-goals', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(85, 136, 'что НЕ делаем сейчас', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(174, 106, 122, 40, 'warning', 7) +
      text(235, 123, '4. AC & Rollout', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(235, 136, 'критерии и флаги', { size: 7.4, cls: 'on-accent', anchor: 'middle' }),
    {
      nongoals: [24, 106, 122, 40],
      ac: [174, 106, 122, 40],
    },
  ),

  // === pm-stakeholders ===
  'pm-stakeholder-grid': ill(
    320,
    176,
    'Матрица стейкхолдеров Власть / Интерес',
    card(12, 10, 296, 156, 12) +
      rect(34, 24, 120, 52, 'warning', 7) +
      text(94, 47, 'Keep Satisfied', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(94, 61, 'высокая власть', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(178, 24, 120, 52, 'accent', 7) +
      text(238, 47, 'Manage Closely', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(238, 61, 'власть + интерес', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      rect(34, 100, 120, 52, 'block', 7) +
      text(94, 123, 'Monitor', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(94, 137, 'минимум усилий', { size: 7.5, cls: 'muted', anchor: 'middle' }) +
      rect(178, 100, 120, 52, 'success', 7) +
      text(238, 123, 'Keep Informed', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(238, 137, 'высокий интерес', { size: 7.5, cls: 'on-accent', anchor: 'middle' }),
    {
      manage: [178, 24, 120, 52],
      informed: [178, 100, 120, 52],
    },
  ),

  // === pm-ai-products ===
  'pm-rag-pipeline': ill(
    320,
    146,
    'Схема RAG: запрос пользователя ищет релевантные чанки в векторной базе и передаёт их в LLM',
    card(12, 10, 296, 126, 12) +
      title(24, 30, 'Пайплайн RAG', 11) +
      rect(24, 54, 66, 36, 'block', 7) +
      text(57, 75, 'Запрос', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }) +
      path('M94 72h16m-4-4 4 4-4 4', 'stroke-accent') +
      rect(114, 54, 84, 36, 'accent', 7) +
      text(156, 70, 'Retrieval', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(156, 82, 'топ чанков', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      path('M202 72h16m-4-4 4 4-4 4', 'stroke-accent') +
      rect(222, 54, 74, 36, 'success', 7) +
      text(259, 70, 'LLM', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(259, 82, 'ответ + ссылки', { size: 7, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 114, 'Снижает галлюцинации за счёт свежих фактов из вашей базы', { size: 8.2, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-ai-spectrum': ill(
    320,
    146,
    'Спектр настройки LLM: от Prompt Engineering к RAG и Fine-tuning',
    card(12, 10, 296, 126, 12) +
      title(24, 30, 'Лестница решений LLM', 11) +
      rect(24, 48, 84, 66, 'success', 7) +
      text(66, 72, '1. Prompt', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 90, 'дёшево и', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 101, 'быстро', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      rect(118, 48, 84, 66, 'accent', 7) +
      text(160, 72, '2. RAG', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 90, 'свои факты', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 101, 'и цитаты', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      rect(212, 48, 84, 66, 'warning', 7) +
      text(254, 72, '3. Fine-tune', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(254, 90, 'стиль и', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      text(254, 101, 'формат', { size: 8, cls: 'on-accent', anchor: 'middle' }),
  ),

  // === Section 1 additions ===
  'pm-pmf-signals': ill(
    320,
    158,
    'Тест Шона Эллиса: порог 40% ответивших «очень расстроюсь» и плато удержания как сигналы PMF',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Сигналы Product-Market Fit', 11) +
      text(24, 52, 'Тест Шона Эллиса («очень расстроюсь»)', { size: 8.6, cls: 'muted' }) +
      rect(24, 60, 272, 20, 'block', 6) +
      rect(24, 60, 118, 20, 'success', 6) +
      text(83, 73, '43% ✓', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M133 56v28', 'stroke-danger') +
      text(136, 94, 'порог 40%', { size: 7.5, weight: 700, cls: 'danger' }) +
      rect(24, 102, 128, 34, 'block', 7) +
      text(88, 117, 'Retention плато', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(88, 129, 'кривая выше нуля', { size: 7.6, cls: 'success', anchor: 'middle' }) +
      rect(168, 102, 128, 34, 'block', 7) +
      text(232, 117, 'Органический рост', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(232, 129, 'сарафан и возвраты', { size: 7.6, cls: 'accent', anchor: 'middle' }),
  ),
  'pm-jtbd-forces': ill(
    320,
    166,
    'Четыре силы переключения JTBD: толчок и притяжение против тревоги и привычки',
    card(12, 10, 296, 146, 12) +
      title(24, 30, '4 силы прогресса (JTBD)', 11) +
      rect(24, 42, 126, 42, 'success', 8) +
      text(87, 60, 'Push (боль)', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(87, 73, 'устал от старого', { size: 7.8, cls: 'on-accent', anchor: 'middle' }) +
      rect(170, 42, 126, 42, 'accent', 8) +
      text(233, 60, 'Pull (выгода)', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(233, 73, 'нравится новое', { size: 7.8, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 97, 'Push + Pull  >  Anxiety + Habit', { size: 8.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(24, 106, 126, 40, 'danger', 8) +
      text(87, 123, 'Anxiety (страх)', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(87, 136, 'потеряю данные?', { size: 7.6, cls: 'on-accent', anchor: 'middle' }) +
      rect(170, 106, 126, 40, 'warning', 8) +
      text(233, 123, 'Habit (привычка)', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(233, 136, 'и так работает', { size: 7.6, cls: 'on-accent', anchor: 'middle' }),
  ),
  'pm-assumption-rat': ill(
    320,
    170,
    'Матрица допущений: важность против доказанности, в правом верхнем углу проверяют RAT первым',
    card(12, 10, 296, 150, 12) +
      title(24, 30, 'Матрица гипотез и RAT', 11) +
      rect(24, 42, 130, 50, 'block', 8) +
      text(89, 64, 'Пропустить', { size: 8.8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      text(89, 77, 'низкий риск', { size: 7.5, cls: 'muted', anchor: 'middle' }) +
      rect(166, 42, 130, 50, 'danger', 8) +
      text(231, 63, 'Тестировать первым', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 77, 'RAT: важно, мало фактов', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 98, 130, 44, 'block', 8) +
      text(89, 118, 'Не тратить время', { size: 8.5, cls: 'muted', anchor: 'middle' }) +
      text(89, 130, 'мало важно, уже ясно', { size: 7.3, cls: 'muted', anchor: 'middle' }) +
      rect(166, 98, 130, 44, 'success', 8) +
      text(231, 118, 'Можно строить', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 130, 'важно и доказано', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 154, 'Меньше фактов → справа   |   Важнее → сверху', { size: 7.4, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-cod-wsjf': ill(
    320,
    158,
    'Формула WSJF: Cost of Delay разделить на длительность работы, короткая задача А выгоднее первой',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Cost of Delay и WSJF', 11) +
      rect(24, 42, 272, 30, 'block', 7) +
      text(160, 61, 'WSJF = (Value + Urgency + Risk/OE) / Job Size', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(24, 84, 130, 50, 'success', 8) +
      text(89, 103, 'Задача А: 1 нед', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 116, 'CoD 100к → WSJF 100', { size: 8, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 127, 'делаем первой ✓', { size: 7.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 84, 130, 50, 'block', 8) +
      text(231, 103, 'Задача Б: 3 нед', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(231, 116, 'CoD 150к → WSJF 50', { size: 8, cls: 'muted', anchor: 'middle' }) +
      text(231, 127, 'экономим 150к/очередь', { size: 7.3, cls: 'accent', anchor: 'middle' }),
  ),
  'pm-now-next-later': ill(
    320,
    158,
    'Роадмап Now-Next-Later: три горизонта с убывающей точностью и уверенностью',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Роадмап Now · Next · Later', 11) +
      rect(24, 44, 84, 72, 'accent', 8) +
      text(66, 62, 'NOW', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 79, 'Задачи и тесты', { size: 7.8, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 92, 'высокая точность', { size: 7.2, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 106, 'WIP: 1–3 темы', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(118, 44, 84, 72, 'warning', 8) +
      text(160, 62, 'NEXT', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 79, 'Проблемы и темы', { size: 7.8, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 92, 'средняя точность', { size: 7.2, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 106, 'Discovery идёт', { size: 7.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(212, 44, 84, 72, 'block', 8) +
      text(254, 62, 'LATER', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(254, 79, 'Гипотезы и ставки', { size: 7.6, cls: 'muted', anchor: 'middle' }) +
      text(254, 92, 'без ложных дат', { size: 7.2, cls: 'muted', anchor: 'middle' }) +
      text(254, 106, 'вектор стратегии', { size: 7.2, cls: 'accent', anchor: 'middle' }) +
      text(160, 134, 'Уверенность убывает слева направо →', { size: 8, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-positioning-pillars': ill(
    320,
    146,
    'Позиционирование по Эйприл Данфорд: от альтернатив к свойствам, ценности и категории',
    card(12, 10, 296, 126, 12) +
      title(24, 30, 'Позиционирование (Dunford)', 11) +
      rect(22, 48, 60, 52, 'block', 7) +
      text(52, 70, '1. Альтер-', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(52, 81, 'нативы', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(52, 92, 'Excel?', { size: 6.9, cls: 'muted', anchor: 'middle' }) +
      path('M85 74h9', 'stroke-accent') +
      rect(96, 48, 60, 52, 'warning', 7) +
      text(126, 70, '2. Отли-', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(126, 81, 'чия', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(126, 92, 'только мы', { size: 6.8, cls: 'on-accent', anchor: 'middle' }) +
      path('M159 74h9', 'stroke-accent') +
      rect(170, 48, 60, 52, 'success', 7) +
      text(200, 70, '3. Цен-', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(200, 81, 'ность', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(200, 92, 'выгода', { size: 6.9, cls: 'on-accent', anchor: 'middle' }) +
      path('M233 74h9', 'stroke-accent') +
      rect(244, 48, 56, 52, 'accent', 7) +
      text(272, 70, '4. Кате-', { size: 7.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(272, 81, 'гория', { size: 7.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(272, 92, 'ниша', { size: 6.9, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 120, 'Контекст делает преимущество очевидным за секунды', { size: 7.8, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-pricing-models': ill(
    320,
    160,
    'Четыре модели монетизации: Freemium, Usage-based, Per-seat и Take rate',
    card(12, 10, 296, 140, 12) +
      title(24, 30, 'Модели монетизации', 11) +
      rect(24, 44, 130, 42, 'block', 7) +
      text(89, 62, 'Freemium', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(89, 75, 'база 0 ₽, фишки Pro', { size: 7.6, cls: 'muted', anchor: 'middle' }) +
      rect(166, 44, 130, 42, 'accent', 7) +
      text(231, 62, 'Usage-based', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 75, 'оплата за объём / API', { size: 7.6, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 94, 130, 42, 'warning', 7) +
      text(89, 112, 'Per-seat', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 125, 'цена за каждого юзера', { size: 7.6, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 94, 130, 42, 'success', 7) +
      text(231, 112, 'Take rate', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 125, '% с каждой сделки', { size: 7.6, cls: 'on-accent', anchor: 'middle' }),
  ),
  'pm-gtm-tiers': ill(
    320,
    154,
    'Тиры запусков Go-to-Market: Tier 1 крупный, Tier 2 средний, Tier 3 малый',
    card(12, 10, 296, 134, 12) +
      title(24, 30, 'Тиринг запусков (Launch Tiers)', 11) +
      rect(24, 46, 272, 24, 'accent', 6) +
      text(34, 62, 'Tier 1: продукт', { size: 8.5, weight: 700, cls: 'on-accent' }) +
      text(286, 62, 'PR · лендинг · бета · продажи', { size: 7.6, cls: 'on-accent', anchor: 'end' }) +
      rect(24, 76, 210, 24, 'warning', 6) +
      text(34, 92, 'Tier 2: заметная фича', { size: 8.5, weight: 700, cls: 'on-accent' }) +
      text(224, 92, 'блог · email · UX', { size: 7.6, cls: 'on-accent', anchor: 'end' }) +
      rect(24, 106, 152, 24, 'block', 6) +
      text(34, 122, 'Tier 3: мелочь', { size: 8.5, weight: 700, cls: 'ink' }) +
      text(166, 122, 'changelog', { size: 7.6, cls: 'muted', anchor: 'end' }),
  ),

  // === Section 2 additions ===
  'pm-nsm-games': ill(
    320,
    158,
    'Три продуктовые игры Amplitude для выбора North Star Metric: Внимание, Транзакции и Продуктивность',
    card(12, 10, 296, 138, 12) +
      title(24, 30, '3 продуктовые «игры» (NSM)', 11) +
      rect(24, 44, 84, 62, 'accent', 8) +
      text(66, 67, 'Attention', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 82, 'время и внимание', { size: 7.2, cls: 'on-accent', anchor: 'middle' }) +
      text(66, 94, 'Spotify, YouTube', { size: 7, cls: 'on-accent', anchor: 'middle' }) +
      rect(118, 44, 84, 62, 'success', 8) +
      text(160, 67, 'Transaction', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 82, 'успешные сделки', { size: 7.2, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 94, 'Airbnb, доставка', { size: 7, cls: 'on-accent', anchor: 'middle' }) +
      rect(212, 44, 84, 62, 'warning', 8) +
      text(254, 67, 'Productivity', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(254, 82, 'завершённые дела', { size: 7.1, cls: 'on-accent', anchor: 'middle' }) +
      text(254, 94, 'Figma, Notion', { size: 7, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 114, 272, 22, 'block', 6) +
      text(160, 128, '+ Guardrail-метрики страхуют от накрутки', { size: 8, weight: 600, cls: 'danger', anchor: 'middle' }),
  ),
  'pm-ab-split': ill(
    320,
    154,
    'Схема A/B-эксперимента: случайный параллельный сплит на контроль A и вариант B с оценкой главной и защитной метрик',
    card(12, 10, 296, 134, 12) +
      title(24, 30, 'Случайный сплит A/B-теста', 11) +
      rect(24, 64, 58, 36, 'block', 7) +
      text(53, 81, 'Юзеры', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(53, 92, 'user_id', { size: 7, cls: 'muted', anchor: 'middle' }) +
      path('M85 74l22-14M85 90l22 14', 'stroke-accent') +
      rect(110, 44, 96, 32, 'block', 7) +
      text(158, 59, '50% Контроль A', { size: 8.3, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(158, 70, 'текущая версия', { size: 7, cls: 'muted', anchor: 'middle' }) +
      rect(110, 88, 96, 32, 'accent', 7) +
      text(158, 103, '50% Вариант B', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(158, 114, 'новая гипотеза', { size: 7, cls: 'on-accent', anchor: 'middle' }) +
      path('M209 60l18 14M209 104l18-14', 'stroke-accent') +
      rect(230, 56, 66, 52, 'success', 7) +
      text(263, 76, 'Primary', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(263, 88, '+ Guardrail', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      text(263, 100, '+ SRM ✓', { size: 7.2, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 134, 'Одновременно и полными неделями (7, 14, 21 дн)', { size: 7.6, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-mde-power': ill(
    320,
    158,
    'Расчёт выборки A/B-теста: значимость альфа 5%, мощность 80% и закон квадрата для MDE',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Параметры расчёта выборки', 11) +
      rect(24, 46, 84, 46, 'block', 7) +
      text(66, 66, 'α = 5%', { size: 11, weight: 700, cls: 'danger', anchor: 'middle' }) +
      text(66, 81, 'ложная победа', { size: 7.3, cls: 'muted', anchor: 'middle' }) +
      rect(118, 46, 84, 46, 'block', 7) +
      text(160, 66, 'Power 80%', { size: 10.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 81, 'поймать эффект', { size: 7.3, cls: 'muted', anchor: 'middle' }) +
      rect(212, 46, 84, 46, 'block', 7) +
      text(254, 66, 'MDE', { size: 11, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(254, 81, 'мин. сдвиг', { size: 7.3, cls: 'muted', anchor: 'middle' }) +
      rect(24, 102, 272, 34, 'accent', 8) +
      text(160, 118, 'Закон квадрата: MDE ÷ 2  →  выборка × 4', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 130, 'Всегда проверяй бизнес-смысл доверительного интервала', { size: 7.2, cls: 'on-accent', anchor: 'middle' }),
  ),
  'pm-rollout-ramp': ill(
    320,
    152,
    'Ступенчатая раскатка победившего A/B-теста: от 1% к 10%, 50%, 100% и долгосрочный holdout',
    card(12, 10, 296, 132, 12) +
      title(24, 30, 'Плавный Rollout и Holdout', 11) +
      rect(24, 84, 48, 22, 'block', 5) +
      text(48, 99, '1%', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(80, 72, 54, 34, 'warning', 5) +
      text(107, 93, '10%', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(142, 58, 62, 48, 'accent', 5) +
      text(173, 86, '50%', { size: 9.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(212, 44, 84, 62, 'success', 6) +
      text(254, 72, '100%', { size: 10.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(254, 87, 'чистка флага', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 114, 272, 18, 'block', 5) +
      text(160, 126, 'Holdout 2–5% без новых фич для замера квартального вклада', { size: 7.4, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-payback-timeline': ill(
    320,
    158,
    'Окупаемость CAC Payback Period: вложение минус 420 долларов возвращается по 70 долларов маржи в месяц к 6-му месяцу',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'CAC Payback (маржа $70/мес)', 11) +
      path('M24 88h272', 'stroke-muted') +
      rect(34, 88, 28, 38, 'danger', 3) +
      text(48, 136, 'M0', { size: 7, cls: 'muted', anchor: 'middle' }) +
      text(48, 110, '−420', { size: 6.4, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(76, 88, 24, 30, 'danger', 3) +
      text(88, 136, 'M1', { size: 7, cls: 'muted', anchor: 'middle' }) +
      rect(112, 88, 24, 22, 'warning', 3) +
      text(124, 136, 'M2', { size: 7, cls: 'muted', anchor: 'middle' }) +
      rect(148, 88, 24, 14, 'warning', 3) +
      text(160, 136, 'M3', { size: 7, cls: 'muted', anchor: 'middle' }) +
      rect(184, 88, 24, 8, 'warning', 3) +
      text(196, 136, 'M4', { size: 7, cls: 'muted', anchor: 'middle' }) +
      rect(220, 74, 24, 14, 'success', 3) +
      text(232, 136, 'M6 ✓', { size: 7.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(256, 56, 24, 32, 'success', 3) +
      text(268, 136, 'M9', { size: 7, cls: 'muted', anchor: 'middle' }) +
      text(232, 66, 'Окуп.', { size: 7.4, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(24, 52, 'Ориентир SMB: до 12 мес', { size: 8, cls: 'muted' }),
  ),
  'pm-mrr-bridge': ill(
    320,
    158,
    'Движение MRR: новый и расширенный доход против снижения тарифа и оттока',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Движение MRR и NRR', 11) +
      rect(24, 48, 62, 52, 'accent', 7) +
      text(55, 70, '+New', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(55, 83, 'новые', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(94, 48, 62, 52, 'success', 7) +
      text(125, 70, '+Expand', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(125, 83, 'апселлы', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(164, 48, 62, 52, 'warning', 7) +
      text(195, 70, '−Contract', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(195, 83, 'даунгрейд', { size: 7, cls: 'on-accent', anchor: 'middle' }) +
      rect(234, 48, 62, 52, 'danger', 7) +
      text(265, 70, '−Churn', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(265, 83, 'ушли', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 110, 272, 26, 'block', 6) +
      text(160, 126, 'GRR ≤ 100% (без апселлов)   ·   NRR > 100% = рост базы', { size: 7.6, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'pm-pnl-layers': ill(
    320,
    162,
    'Лестница отчёта P&L: от выручки к валовой прибыли, EBITDA и чистой прибыли',
    card(12, 10, 296, 142, 12) +
      title(24, 30, 'Структура P&L продукта', 11) +
      rect(24, 44, 272, 20, 'accent', 5) +
      text(34, 58, 'Revenue (выручка)', { size: 8.2, weight: 700, cls: 'on-accent' }) +
      text(286, 58, '100%', { size: 8, weight: 700, cls: 'on-accent', anchor: 'end' }) +
      rect(24, 68, 224, 20, 'success', 5) +
      text(34, 82, 'Gross Profit (− COGS)', { size: 8.2, weight: 700, cls: 'on-accent' }) +
      text(238, 82, '75%', { size: 8, weight: 700, cls: 'on-accent', anchor: 'end' }) +
      rect(24, 92, 152, 20, 'warning', 5) +
      text(34, 106, 'EBITDA (− R&D, S&M, G&A)', { size: 7.5, weight: 700, cls: 'on-accent' }) +
      rect(24, 116, 106, 20, 'block', 5) +
      text(34, 130, 'Net Profit (чистая)', { size: 7.5, weight: 700, cls: 'ink' }) +
      rect(144, 116, 152, 20, 'block', 5) +
      text(220, 129, 'Rule of 40: Рост% + Маржа% ≥ 40', { size: 7.2, weight: 700, cls: 'accent', anchor: 'middle' }),
  ),
  'pm-activation-ttv': ill(
    320,
    154,
    'Онбординг и Time to Value: короткий путь к Aha-моменту против длинной формы с потерями',
    card(12, 10, 296, 134, 12) +
      title(24, 30, 'Путь до Aha-момента (TTV)', 11) +
      rect(24, 46, 272, 34, 'block', 7) +
      text(34, 60, 'Долго (много трения):', { size: 7.6, weight: 700, cls: 'danger' }) +
      text(34, 73, '5 слайдов → анкета → почта → карта → пустой экран', { size: 7.3, cls: 'muted' }) +
      rect(24, 90, 272, 38, 'success', 7) +
      text(34, 105, 'Быстрый старт (короткий TTV):', { size: 7.8, weight: 700, cls: 'on-accent' }) +
      text(34, 120, 'Шаблон в 1 клик  →  первый результат  →  Aha ✓', { size: 8, weight: 600, cls: 'on-accent' }),
  ),
  'pm-plg-pls': ill(
    320,
    150,
    'Product-Led Growth и Product-Led Sales: от бесплатного старта к PQL-сигналу и крупному контракту',
    card(12, 10, 296, 130, 12) +
      title(24, 30, 'Воронка PLG + Sales (PLS)', 11) +
      rect(22, 50, 62, 48, 'block', 7) +
      text(53, 72, 'Free /', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(53, 84, 'Rev. Trial', { size: 7.5, cls: 'muted', anchor: 'middle' }) +
      path('M87 74h9', 'stroke-accent') +
      rect(98, 50, 60, 48, 'accent', 7) +
      text(128, 72, 'Aha &', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(128, 84, 'команда', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      path('M161 74h9', 'stroke-accent') +
      rect(172, 50, 56, 48, 'warning', 7) +
      text(200, 72, 'PQL', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(200, 84, 'сигнал', { size: 7.5, cls: 'on-accent', anchor: 'middle' }) +
      path('M231 74h9', 'stroke-accent') +
      rect(242, 50, 56, 48, 'success', 7) +
      text(270, 72, 'Sales', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(270, 84, 'Enterprise', { size: 7, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 122, 'Сейлзы приходят на тёплый спрос внутри продукта', { size: 7.8, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-viral-k': ill(
    320,
    156,
    'Формула K-factor и виральный множитель: при K равном 0.5 покупка 100 клиентов приносит ещё 100 бесплатно',
    card(12, 10, 296, 136, 12) +
      title(24, 30, 'K-factor и множитель трафика', 11) +
      rect(24, 44, 126, 40, 'block', 7) +
      text(87, 62, 'K = i × c', { size: 10.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(87, 75, 'инвайты × конверсия', { size: 7.2, cls: 'muted', anchor: 'middle' }) +
      rect(170, 44, 126, 40, 'block', 7) +
      text(233, 62, 'M = 1 / (1 − K)', { size: 9.8, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(233, 75, 'усилитель при K < 1', { size: 7.2, cls: 'muted', anchor: 'middle' }) +
      rect(24, 94, 272, 38, 'accent', 8) +
      text(160, 111, 'K = 0.5  →  100 платных + 100 бесплатно = 200', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 124, 'Короткий cycle time ускоряет рост сильнее мелких +K', { size: 7.2, cls: 'on-accent', anchor: 'middle' }),
  ),

  // === Section 3 additions ===
  'pm-scrum-kanban': ill(
    320,
    158,
    'Сравнение Scrum и Kanban: спринты с целью против непрерывного потока с лимитами WIP',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Scrum vs Kanban', 11) +
      rect(24, 44, 130, 92, 'block', 8) +
      pill(34, 52, 'Scrum', 'accent') +
      text(34, 82, '• Спринты 1–2 недели', { size: 8, cls: 'ink' }) +
      text(34, 96, '• Ясная цель + демо', { size: 8, cls: 'ink' }) +
      text(34, 110, '• Прогноз: Velocity', { size: 8, cls: 'muted' }) +
      text(34, 124, 'для продуктовых фич', { size: 7.4, cls: 'accent' }) +
      rect(166, 44, 130, 92, 'block', 8) +
      pill(176, 52, 'Kanban', 'success') +
      text(176, 82, '• Непрерывный поток', { size: 8, cls: 'ink' }) +
      text(176, 96, '• Жёсткий лимит WIP', { size: 8, cls: 'ink' }) +
      text(176, 110, '• Cycle / Lead Time', { size: 8, cls: 'muted' }) +
      text(176, 124, 'для поддержки и сбоев', { size: 7.4, cls: 'success' }),
  ),
  'pm-shapeup-hill': ill(
    320,
    158,
    'Диаграмма холма Shape Up: левый склон исследование неизвестных, правый склон понятная реализация',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Hill Chart (Shape Up)', 11) +
      path('M28 110 Q95 36 160 54 Q225 72 292 110', 'stroke-accent') +
      path('M160 46v68', 'stroke-muted') +
      circle(94, 62, 5, 'warning') +
      circle(228, 82, 5, 'success') +
      text(90, 96, 'Подъём:', { size: 8.2, weight: 700, cls: 'warning', anchor: 'middle' }) +
      text(90, 107, 'риски и туман', { size: 7.4, cls: 'muted', anchor: 'middle' }) +
      text(230, 96, 'Спуск:', { size: 8.2, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(230, 107, 'понятный код', { size: 7.4, cls: 'muted', anchor: 'middle' }) +
      rect(24, 116, 272, 22, 'block', 6) +
      text(160, 130, '6 нед цикл (fixed time)  +  2 нед cool-down', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'pm-feature-flags': ill(
    320,
    154,
    'Фича-флаги разделяют деплой и релиз: Dogfooding, Canary, 100% и аварийный Kill Switch',
    card(12, 10, 296, 134, 12) +
      title(24, 30, 'Deploy ≠ Release (флаги)', 11) +
      rect(22, 48, 62, 44, 'block', 7) +
      text(53, 68, 'Deploy', { size: 8.4, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(53, 80, 'флаг OFF', { size: 7.2, cls: 'muted', anchor: 'middle' }) +
      path('M87 70h9', 'stroke-accent') +
      rect(98, 48, 62, 44, 'warning', 7) +
      text(129, 68, 'Dogfood', { size: 8.1, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(129, 80, 'команда', { size: 7.2, cls: 'on-accent', anchor: 'middle' }) +
      path('M163 70h9', 'stroke-accent') +
      rect(174, 48, 58, 44, 'accent', 7) +
      text(203, 68, 'Canary', { size: 8.1, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(203, 80, '1–5%', { size: 7.2, cls: 'on-accent', anchor: 'middle' }) +
      path('M235 70h9', 'stroke-accent') +
      rect(246, 48, 52, 44, 'success', 7) +
      text(272, 68, '100%', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(272, 80, 'очистка', { size: 7, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 102, 272, 28, 'danger', 7) +
      text(160, 119, 'Kill Switch: выключение за 1 сек без пересборки', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),
  'pm-story-formats': ill(
    320,
    158,
    'Форматы User Story и Job Story плюс правило трёх C: Card, Conversation, Confirmation',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'User Story vs Job Story', 11) +
      rect(24, 44, 272, 30, 'block', 7) +
      text(34, 62, 'User: «Как [роль], хочу [действие], чтобы [польза]»', { size: 7.7, weight: 600, cls: 'ink' }) +
      rect(24, 80, 272, 30, 'accent', 7) +
      text(34, 98, 'Job: «Когда [ситуация], хочу [шаг], чтобы [исход]»', { size: 7.7, weight: 700, cls: 'on-accent' }) +
      rect(24, 116, 84, 22, 'block', 5) +
      text(66, 130, 'Card', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      rect(118, 116, 84, 22, 'warning', 5) +
      text(160, 130, 'Conversation', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(212, 116, 84, 22, 'success', 5) +
      text(254, 130, 'Confirmation', { size: 7.8, weight: 700, cls: 'on-accent', anchor: 'middle' }),
  ),
  'pm-gherkin-dod': ill(
    320,
    156,
    'Формат Gherkin Given-When-Then и фильтры качества DoR на входе и DoD на выходе',
    card(12, 10, 296, 136, 12) +
      title(24, 30, 'Acceptance Criteria и DoD', 11) +
      rect(24, 46, 82, 42, 'block', 7) +
      text(65, 65, 'GIVEN', { size: 8.6, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(65, 78, 'контекст', { size: 7.4, cls: 'muted', anchor: 'middle' }) +
      path('M109 67h7', 'stroke-accent') +
      rect(119, 46, 82, 42, 'warning', 7) +
      text(160, 65, 'WHEN', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 78, 'действие', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      path('M204 67h7', 'stroke-accent') +
      rect(214, 46, 82, 42, 'success', 7) +
      text(255, 65, 'THEN', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(255, 78, 'результат', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 98, 130, 34, 'block', 7) +
      text(89, 113, 'DoR (на входе)', { size: 8.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(89, 125, 'макеты и ясность', { size: 7.2, cls: 'muted', anchor: 'middle' }) +
      rect(166, 98, 130, 34, 'block', 7) +
      text(231, 113, 'DoD (на выходе)', { size: 8.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(231, 125, 'тесты · QA · события', { size: 7.2, cls: 'success', anchor: 'middle' }),
  ),
  'pm-edge-states': ill(
    320,
    162,
    'Четыре обязательных состояния экрана в спеке: Empty, Loading, Error и Overflow',
    card(12, 10, 296, 142, 12) +
      title(24, 30, '4 состояния экрана в спеке', 11) +
      rect(24, 44, 130, 40, 'block', 7) +
      text(89, 61, 'Empty State', { size: 8.6, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(89, 74, '0 записей + CTA', { size: 7.4, cls: 'muted', anchor: 'middle' }) +
      rect(166, 44, 130, 40, 'warning', 7) +
      text(231, 61, 'Loading State', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 74, 'скелетон ожидания', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 90, 130, 40, 'danger', 7) +
      text(89, 107, 'Error State', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 120, 'сбой + «Повторить»', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 90, 130, 40, 'accent', 7) +
      text(231, 107, 'Overflow / Edge', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 120, 'длинный текст · 2× тап', { size: 7.1, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 145, '+ Idempotency против двойного списания', { size: 7.5, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-daci-roles': ill(
    320,
    158,
    'Модель принятия решений DACI: Driver, один Approver, Contributors и Informed',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Роли решений DACI', 11) +
      rect(24, 44, 130, 42, 'accent', 7) +
      text(89, 62, 'D · Driver', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 75, 'ведёт к решению', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 44, 130, 42, 'danger', 7) +
      text(231, 62, 'A · Approver (1!)', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 75, 'делает фин. выбор', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 94, 130, 42, 'warning', 7) +
      text(89, 112, 'C · Contributors', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 125, 'дают экспертизу', { size: 7.4, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 94, 130, 42, 'block', 7) +
      text(231, 112, 'I · Informed', { size: 8.8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(231, 125, 'получают итог', { size: 7.4, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-saying-no-flow': ill(
    320,
    146,
    'Четыре шага уважительного отказа от запроса фичи: признать боль, контекст, ясное нет и альтернатива',
    card(12, 10, 296, 126, 12) +
      title(24, 30, 'Формула уважительного «нет»', 11) +
      rect(22, 48, 60, 52, 'block', 7) +
      text(52, 70, '1. Боль', { size: 8.2, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(52, 84, 'услышал', { size: 7.1, cls: 'muted', anchor: 'middle' }) +
      path('M85 74h9', 'stroke-accent') +
      rect(96, 48, 60, 52, 'warning', 7) +
      text(126, 70, '2. Цель', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(126, 84, 'рамки WIP', { size: 7.1, cls: 'on-accent', anchor: 'middle' }) +
      path('M159 74h9', 'stroke-accent') +
      rect(170, 48, 60, 52, 'danger', 7) +
      text(200, 70, '3. «Нет»', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(200, 84, 'сейчас', { size: 7.1, cls: 'on-accent', anchor: 'middle' }) +
      path('M233 74h9', 'stroke-accent') +
      rect(244, 48, 56, 52, 'success', 7) +
      text(272, 70, '4. Путь', { size: 8.1, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(272, 84, 'обход', { size: 7.1, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 120, 'Честный отказ бережёт доверие лучше ложного «позже»', { size: 7.5, cls: 'muted', anchor: 'middle' }),
  ),
  'pm-pyramid-pitch': ill(
    320,
    158,
    'Принцип пирамиды для питча: сверху вывод и запрос, ниже аргументы, в основании факты и риски',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Пирамида сильного питча', 11) +
      rect(92, 42, 136, 26, 'accent', 7) +
      text(160, 59, '1. Вывод и Ask', { size: 8.8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(58, 74, 204, 26, 'warning', 7) +
      text(160, 91, '2. 2–3 главных аргумента и эффект', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 106, 272, 28, 'block', 7) +
      text(160, 124, '3. Факты · альтернативы · риски · срок проверки', { size: 7.9, weight: 600, cls: 'ink', anchor: 'middle' }),
  ),
  'pm-eval-layers': ill(
    320,
    158,
    'Три слоя оценки качества AI-функций: проверки кодом, LLM-as-a-Judge и ручная разметка экспертов',
    card(12, 10, 296, 138, 12) +
      title(24, 30, '3 слоя AI Evals', 11) +
      rect(24, 44, 272, 26, 'success', 7) +
      text(34, 61, '1. Code-based', { size: 8.4, weight: 700, cls: 'on-accent' }) +
      text(286, 61, 'JSON · длина · стоп-слова', { size: 7.4, cls: 'on-accent', anchor: 'end' }) +
      rect(24, 76, 272, 26, 'accent', 7) +
      text(34, 93, '2. LLM-as-a-Judge', { size: 8.4, weight: 700, cls: 'on-accent' }) +
      text(286, 93, 'тон · faithfulness', { size: 7.4, cls: 'on-accent', anchor: 'end' }) +
      rect(24, 108, 272, 26, 'warning', 7) +
      text(34, 125, '3. Human Eval', { size: 8.4, weight: 700, cls: 'on-accent' }) +
      text(286, 125, 'Pass / Fail + калибровка', { size: 7.4, cls: 'on-accent', anchor: 'end' }),
  ),
  'pm-llm-economics': ill(
    320,
    158,
    'Четыре рычага экономии, скорости и безопасности LLM-продукта',
    card(12, 10, 296, 138, 12) +
      title(24, 30, 'Экономика и риски LLM', 11) +
      rect(24, 44, 130, 42, 'accent', 7) +
      text(89, 62, 'Model Routing', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 75, 'простое → дешёвая LLM', { size: 7.2, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 44, 130, 42, 'success', 7) +
      text(231, 62, 'Prompt Caching', { size: 8.6, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 75, 'не платим дважды', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      rect(24, 94, 130, 42, 'warning', 7) +
      text(89, 112, 'Streaming (TTFT)', { size: 8.3, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(89, 125, 'быстрый 1-й токен', { size: 7.3, cls: 'on-accent', anchor: 'middle' }) +
      rect(166, 94, 130, 42, 'danger', 7) +
      text(231, 112, 'Fallback + Limits', { size: 8.2, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(231, 125, 'резерв и rate limit', { size: 7.3, cls: 'on-accent', anchor: 'middle' }),
  ),
};
