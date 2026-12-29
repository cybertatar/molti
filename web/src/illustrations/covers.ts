/** Только обложки треков для главного экрана (22 маленькие карточки), без иллюстраций вопросов и уроков. */
import { badge, button, card, circle, field, finger, icon, ill, lines, path, rect, screen, text, title, type Illustration } from './kit';
import { trackArt } from './tracks';

export { toSvg, type Illustration } from './kit';

const diamond = (cx: number, cy: number, r: number) => `M${cx} ${cy - r}l${r} ${r}-${r} ${r}-${r}-${r}z`;
const instanceGlyph = (x: number, y: number) => path(diamond(x + 8, y + 8, 6), 'stroke-accent');
const mainGlyph = (x: number, y: number) =>
  path([diamond(x + 8, y + 3.5, 3), diamond(x + 3.5, y + 8, 3), diamond(x + 12.5, y + 8, 3), diamond(x + 8, y + 12.5, 3)].join(''), 'accent');
const swatch = (x: number, y: number, fill: string, hex: string) =>
  `<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="${fill}" class="wf-swatch"/>` + text(x + 20, y + 11, hex, { size: 10, cls: 'ink' });
const iosSwitch = (x: number, y: number, on = true) => rect(x, y, 34, 20, on ? 'success' : 'block', 10) + circle(on ? x + 24 : x + 10, y + 10, 8, 'card');
const fab = (x: number, y: number, size = 40) => rect(x, y, size, size, 'tonal', size * 0.3) + icon('plus', x + size / 2 - 8, y + size / 2 - 8, 16, 'stroke-on-tonal');
const searchForm = (x: number, y: number, w: number, label = true) =>
  field(x, y, w - 30, 24, { label: label ? 'Поиск по сайту' : undefined, placeholder: 'Найти…' }) + rect(x + w - 26, y, 26, 24, 'accent', 6) + icon('search', x + w - 20, y + 5, 14, 'stroke-on-accent');

const aiUxTrackArt: Record<string, Illustration> = {
  'track-ai-ux': ill(
    320,
    112,
    '',
    screen(18, 12, 148, 88, 12) +
      icon('sparkle', 30, 24, 16, 'stroke-accent') +
      lines(54, 26, [92, 74], 10, 5) +
      rect(30, 56, 48, 16, 'block', 8) +
      rect(84, 56, 58, 16, 'accent', 8) +
      lines(30, 80, [110], 8, 4) +
      card(184, 16, 118, 80, 12) +
      icon('check', 196, 28, 14, 'stroke-success') +
      lines(216, 32, [70], 8, 5) +
      button(196, 58, 94, 24, 'Подтвердить'),
  ),
};

const darkPatternsTrackArt: Record<string, Illustration> = {
  'track-dark-patterns': ill(
    320,
    112,
    '',
    screen(18, 12, 134, 88, 12) +
      button(30, 28, 110, 26, 'ПРИНЯТЬ') +
      text(85, 74, 'нет, я глупый', { size: 8, cls: 'muted', anchor: 'middle' }) +
      // Противовес: предупреждение и честный выбор
      circle(188, 56, 20, 'danger') +
      text(188, 62, '!', { size: 20, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      card(224, 18, 78, 76, 10) +
      button(234, 30, 58, 22, 'Да', 'secondary', 6) +
      button(234, 58, 58, 22, 'Нет', 'secondary', 6),
  ),
};

const figmaTrackArt: Record<string, Illustration> = {
  'track-figma-components': ill(
    320,
    112,
    '',
    card(24, 22, 92, 68, 10) +
      mainGlyph(32, 30) +
      button(38, 56, 64, 22, 'Купить') +
      [0, 1, 2].map((i) => path(`M120 56C150 56 156 ${24 + i * 32} 186 ${24 + i * 32}`, 'dash-accent', 'fill="none"')).join('') +
      [0, 1, 2]
        .map((i) => card(190, 12 + i * 32, 104, 26, 8) + instanceGlyph(196, 17 + i * 32) + button(220, 16 + i * 32, 66, 18, ['Купить', 'Оплатить', 'Купить'][i]))
        .join(''),
  ),
  'track-figma-props': ill(
    320,
    112,
    '',
    card(24, 14, 272, 86, 10) +
      text(40, 36, 'Size', { size: 10 }) +
      rect(112, 22, 96, 20, 'field', 5) +
      text(120, 36, 'Large', { size: 10, cls: 'ink' }) +
      text(40, 64, 'Show icon', { size: 10 }) +
      rect(112, 52, 34, 18, 'accent', 9) +
      circle(137, 61, 6.5, 'card') +
      text(40, 90, 'Label', { size: 10 }) +
      rect(112, 78, 96, 18, 'field', 5) +
      text(120, 91, 'Купить', { size: 10, cls: 'ink' }) +
      button(222, 44, 62, 28, 'Купить'),
  ),
  'track-figma-auto-layout': ill(
    320,
    112,
    '',
    rect(40, 22, 240, 68, 'tonal', 10) +
      [0, 1, 2].map((i) => rect(56 + i * 74, 36, 60, 40, 'card', 8)).join('') +
      [0, 1].map((i) => path(`M${118 + i * 74} 56h10`, 'stroke-accent-bold')).join('') +
      path('M40 56h14', 'stroke-accent') +
      path('M266 56h14', 'stroke-accent') +
      text(160, 106, 'gap · padding · fill', { size: 9, anchor: 'middle' }),
  ),
  'track-figma-variables': ill(
    320,
    112,
    '',
    card(24, 14, 272, 86, 10) +
      text(40, 34, 'Light', { size: 10, weight: 600, cls: 'ink' }) +
      text(176, 34, 'Dark', { size: 10, weight: 600, cls: 'ink' }) +
      path('M24 42H296', 'divider') +
      [0, 1].map((i) => swatch(40, 52 + i * 24, ['#ffffff', '#2b6fd6'][i], ['bg/surface', 'action'][i])).join('') +
      [0, 1].map((i) => swatch(176, 52 + i * 24, ['#1c1c1e', '#4c8dff'][i], ['bg/surface', 'action'][i])).join(''),
  ),
};

const handoffResponsiveTrackArt: Record<string, Illustration> = {
  'track-handoff-responsive': ill(
    320,
    112,
    '',
    // Десктоп
    screen(18, 14, 152, 84, 10) +
      rect(28, 26, 40, 60, 'block', 5) +
      rect(74, 26, 40, 60, 'block', 5) +
      rect(120, 26, 40, 60, 'accent', 5) +
      // Стрелка перехода
      path('M182 56H212M206 50l6 6-6 6', 'stroke-bold', 'fill="none"') +
      // Мобильный
      screen(224, 10, 74, 92, 12) +
      rect(234, 22, 54, 20, 'block', 5) +
      rect(234, 48, 54, 20, 'block', 5) +
      rect(234, 74, 54, 18, 'accent', 5),
  ),
};

const infoArchitectureTrackArt: Record<string, Illustration> = {
  'track-info-architecture': ill(
    320,
    112,
    '',
    rect(120, 14, 80, 22, 'accent', 6) +
      text(160, 28, 'Главная', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M160 36V52M58 52H262M58 52V66M160 52V66M262 52V66', 'stroke-bold', 'fill="none"') +
      [24, 126, 228].map((x) => rect(x, 66, 68, 28, 'block', 6) + lines(x + 10, 76, [48, 34], 8, 4)).join(''),
  ),
};

const motionUxTrackArt: Record<string, Illustration> = {
  'track-motion-ux': ill(
    320,
    112,
    '',
    // График ease-out слева
    path('M28 88V24M28 88H136', 'stroke', 'fill="none"') +
      path('M28 88 C34 30, 72 28, 132 28', 'stroke-accent', 'fill="none" stroke-width="2.5"') +
      circle(132, 28, 4.5, 'accent') +
      // Раскадровка движения справа
      rect(176, 36, 36, 44, 'block', 8) +
      rect(218, 28, 40, 52, 'card', 8) +
      rect(264, 20, 40, 60, 'accent', 8),
  ),
};

const platformTrackArt: Record<string, Illustration> = {
  'track-hig': ill(
    320,
    112,
    '',
    screen(118, 6, 84, 104, 16) +
      rect(146, 12, 28, 8, 'ink-shape', 4) +
      lines(128, 30, [50, 64, 40], 10, 5) +
      rect(128, 78, 64, 22, 'glass', 11) +
      [0, 1, 2].map((i) => circle(141 + i * 19, 89, 3.5, i === 0 ? 'accent' : 'ink-shape')).join('') +
      iosSwitch(36, 46) +
      text(54, 86, 'SF', { size: 20, weight: 800, cls: 'ink', anchor: 'middle' }) +
      rect(236, 38, 60, 36, 'card', 10) +
      text(266, 61, 'Cancel', { size: 9, cls: 'accent', anchor: 'middle' }),
  ),
  'track-material': ill(
    320,
    112,
    '',
    fab(40, 36, 44) +
      rect(116, 30, 90, 56, 'tonal', 28) +
      circle(161, 58, 14, 'accent') +
      rect(230, 24, 30, 30, 'accent', 4) +
      rect(268, 24, 30, 30, 'accent-soft', 15) +
      rect(230, 62, 30, 30, 'tonal', 10) +
      path('M268 92l15-30 15 30z', 'warning-shape') +
      text(161, 104, 'Material 3', { size: 9, anchor: 'middle' }),
  ),
};

const productMetricsTrackArt: Record<string, Illustration> = {
  'track-product-metrics': ill(
    320,
    112,
    '',
    // Воронка слева
    rect(22, 18, 112, 16, 'accent', 4) +
      rect(34, 40, 88, 16, 'accent', 4) +
      rect(48, 62, 60, 16, 'success', 4) +
      rect(60, 84, 36, 14, 'success', 4) +
      // A/B карточки справа
      card(164, 16, 62, 80, 8) +
      text(195, 44, 'A', { size: 16, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(195, 72, '12%', { size: 10, cls: 'muted', anchor: 'middle' }) +
      card(236, 16, 62, 80, 8) +
      text(267, 44, 'B', { size: 16, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(267, 72, '16% ↑', { size: 10, weight: 700, cls: 'success', anchor: 'middle' }),
  ),
};

const prototypingTrackArt: Record<string, Illustration> = {
  'track-figma-prototyping': ill(
    320,
    112,
    '',
    screen(28, 12, 64, 92, 10) +
      rect(38, 74, 44, 14, 'accent', 4) +
      screen(226, 12, 64, 92, 10) +
      lines(236, 28, [44, 36, 40], 10, 5) +
      path('M82 81C150 81 150 40 222 40', 'stroke-accent-bold', 'fill="none"') +
      circle(82, 81, 4, 'accent') +
      path('M216 35l7 5-7 5', 'stroke-accent-bold', 'fill="none"') +
      rect(124, 52, 72, 20, 'tonal', 10) +
      text(160, 66, 'On tap', { size: 9, weight: 600, cls: 'ink', anchor: 'middle' }),
  ),
};

const researchTrackArt: Record<string, Illustration> = {
  'track-usability-testing': ill(
    320,
    112,
    '',
    screen(24, 10, 64, 96, 10) +
      lines(34, 26, [44, 30]) +
      rect(34, 70, 44, 14, 'accent', 4) +
      finger(60, 78, 1.1) +
      card(104, 22, 76, 30, 12) +
      `<path d="M116 52l-6 10 14-10" class="wf-card"/>` +
      text(142, 41, 'Хм, где…', { size: 10, cls: 'ink', anchor: 'middle' }) +
      card(204, 14, 96, 86, 8) +
      [0, 1, 2].map((i) => icon(i < 2 ? 'check' : 'close', 212, 24 + i * 22, 14, i < 2 ? 'stroke-success' : 'stroke-danger') + rect(232, 29 + i * 22, [52, 40, 46][i], 5, 'block', 2.5)).join('') +
      text(252, 94, '5 из 5', { size: 9, anchor: 'middle' }),
  ),
};

const systemsTrackArt: Record<string, Illustration> = {
  'track-design-systems': ill(
    320,
    112,
    '',
    circle(40, 56, 14, 'accent') +
      path('M64 56h16M76 52l4 4-4 4', 'stroke-bold', 'fill="none"') +
      searchForm(92, 44, 86, false) +
      path('M188 56h16M200 52l4 4-4 4', 'stroke-bold', 'fill="none"') +
      card(214, 18, 92, 76, 10) +
      circle(228, 32, 6, 'accent') +
      [240, 262].map((x) => rect(x, 30, 16, 5, 'block', 2.5)).join('') +
      lines(224, 48, [70, 52], 9) +
      button(224, 68, 72, 18, ''),
  ),
};

const uiPatternsTrackArt: Record<string, Illustration> = {
  'track-ui-patterns': ill(
    320,
    112,
    '',
    screen(18, 12, 132, 88, 12) +
      field(30, 28, 108, 20, { value: 'Поиск…' }) +
      rect(30, 56, 46, 16, 'accent', 8) +
      rect(82, 56, 56, 16, 'block', 8) +
      lines(30, 80, [96], 8, 5) +
      card(168, 14, 134, 84, 12) +
      lines(182, 28, [88, 106], 11, 5) +
      button(182, 62, 106, 24, 'Отправить'),
  ),
};

const uxResearchTrackArt: Record<string, Illustration> = {
  'track-ux-research': ill(
    320,
    112,
    '',
    // Диалоговые пузыри интервью слева
    rect(18, 16, 112, 32, 'accent', 10) +
      lines(30, 27, [76, 54], 8, 4) +
      rect(34, 58, 112, 32, 'block', 10) +
      lines(46, 69, [82, 58], 8, 4) +
      // Кривая CJM справа
      card(164, 14, 138, 84, 10) +
      path('M180 62 L212 42 L248 74 L286 38', 'stroke-accent', 'fill="none" stroke-width="2.5"') +
      circle(180, 62, 4, 'accent') +
      circle(212, 42, 4, 'success') +
      circle(248, 74, 4.5, 'danger') +
      circle(286, 38, 4, 'success'),
  ),
};

const visualTrackArt: Record<string, Illustration> = {
  'track-visual-design': ill(
    320,
    112,
    '',
    card(24, 14, 84, 84, 12) +
      text(66, 72, 'Aa', { size: 36, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(120, 14, 84, 84, 12) +
      ['accent', 'success', 'warning-shape', 'danger'].map((c, i) => circle(144 + (i % 2) * 36, 38 + Math.floor(i / 2) * 36, 12, c)).join('') +
      card(216, 14, 84, 84, 12) +
      [0, 1, 2].map((i) => rect(228 + i * 22, 26, 16, 60, 'accent-soft', 3)).join(''),
  ),
};

const wcagTrackArt: Record<string, Illustration> = {
  'track-wcag': ill(
    320,
    112,
    '',
    `<rect x="24" y="22" width="72" height="72" rx="14" fill="#17171c"/><text x="60" y="68" font-size="30" font-weight="800" text-anchor="middle" fill="#ffffff">Aa</text>` +
      text(60, 108, '17.9 : 1', { size: 9, anchor: 'middle' }) +
      rect(122, 40, 84, 36, 'focus-ring', 14) +
      button(127, 45, 74, 26, 'Tab ⇥', 'primary', 10) +
      circle(260, 58, 30, 'card') +
      path('M236 58c8-12 40-12 48 0-8 12-40 12-48 0z', 'stroke-bold', 'fill="none"') +
      circle(260, 58, 6, 'ink-shape'),
  ),
};

const writingTrackArt: Record<string, Illustration> = {
  'track-ux-writing': ill(
    320,
    112,
    '',
    card(20, 18, 132, 58, 12) +
      `<path d="M44 76l-8 14 20-14" class="wf-card"/>` +
      text(34, 42, 'Не удалось оплатить', { size: 10, weight: 700, cls: 'ink' }) +
      lines(34, 52, [104, 80], 9) +
      field(170, 22, 130, 26, { value: 'Анна' }) +
      rect(204, 28, 1.6, 14, 'accent', 0) +
      button(170, 60, 130, 30, 'Оплатить 2 490 ₽'),
  ),
};

const roadmapTracksArt: Record<string, Illustration> = {
  'track-design-process': ill(
    320,
    112,
    '',
    // Два ромба Double Diamond
    path('M44 56L100 22L156 56L100 90Z', 'stroke-accent') +
      path('M164 56L220 22L276 56L220 90Z', 'stroke-accent') +
      circle(44, 56, 4, 'accent') +
      circle(160, 56, 5, 'accent') +
      circle(276, 56, 4, 'success') +
      text(100, 60, 'Проблема', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(220, 60, 'Решение', { size: 10, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'track-wireframing-flows': ill(
    320,
    112,
    '',
    card(22, 26, 66, 60, 10) +
      lines(32, 42, [44, 34], 9) +
      path('M88 56H122', 'stroke-accent') +
      path('M148 32L174 56L148 80L122 56Z', 'tonal') +
      text(148, 60, '?', { size: 13, weight: 700, cls: 'accent', anchor: 'middle' }) +
      path('M174 56H204V36H226M174 56H204V76H226', 'stroke-accent') +
      card(226, 18, 72, 34, 8) +
      lines(236, 32, [48], 8) +
      card(226, 60, 72, 34, 8) +
      lines(236, 74, [42], 8),
  ),
  'track-portfolio-critique': ill(
    320,
    112,
    '',
    card(20, 16, 170, 80, 12) +
      rect(32, 28, 56, 36, 'tonal', 6) +
      text(98, 40, 'UX-кейс', { size: 11, weight: 700, cls: 'ink' }) +
      lines(98, 50, [76, 60], 9) +
      rect(32, 72, 66, 16, 'success', 8) +
      text(65, 83, 'Итог +18%', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      card(204, 24, 96, 64, 12) +
      text(216, 44, 'Ревью', { size: 10, weight: 700, cls: 'accent' }) +
      lines(216, 54, [68, 52], 9),
  ),
};

const pill = (x: number, y: number, label: string, cls: string) => {
  const w = Math.max(34, label.length * 5.8 + 14);
  return rect(x, y, w, 16, cls, 5) + text(x + w / 2, y + 11.2, label, { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' });
};

const qaTrackArt: Record<string, Illustration> = {
  'track-qa-fundamentals': ill(
    320,
    112,
    '',
    card(18, 12, 134, 88, 12) +
      `<polygon points="85,22 60,52 110,52" class="wf-warning"/>` +
      `<polygon points="56,57 114,57 128,74 42,74" class="wf-accent"/>` +
      `<polygon points="38,79 132,79 144,94 26,94" class="wf-success"/>` +
      card(168, 16, 134, 80, 12) +
      pill(180, 28, 'ISTQB 4.0', 'accent') +
      lines(180, 60, [104, 84], 10, 5),
  ),
  'track-qa-test-design': ill(
    320,
    112,
    '',
    card(18, 14, 284, 84, 12) +
      rect(34, 42, 68, 18, 'danger', 5) +
      text(68, 55, '17', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(108, 42, 104, 18, 'success', 5) +
      text(160, 55, '18 .. 65', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(218, 42, 68, 18, 'danger', 5) +
      text(252, 55, '66', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(160, 82, 'EP · BVA · Tables · States', { size: 9.5, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'track-qa-docs-bugs': ill(
    320,
    112,
    '',
    screen(18, 12, 168, 88, 12) +
      pill(30, 24, '500', 'danger') +
      text(72, 36, 'POST /pay', { size: 10, weight: 700, cls: 'ink' }) +
      pill(30, 54, '200', 'success') +
      text(72, 66, 'GET /cart', { size: 10, cls: 'muted' }) +
      card(200, 16, 102, 80, 12) +
      pill(212, 28, 'BUG #42', 'warning') +
      lines(212, 58, [74, 58], 10, 5),
  ),
  'track-qa-web-http': ill(
    320,
    112,
    '',
    card(18, 14, 284, 84, 12) +
      pill(30, 28, '2xx', 'success') +
      pill(78, 28, '3xx', 'accent') +
      pill(126, 28, '4xx', 'warning') +
      pill(174, 28, '5xx', 'danger') +
      pill(226, 28, 'CORS', 'accent') +
      text(160, 74, 'HTTP · Headers · Cookies · JWT', { size: 9.5, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'track-qa-devtools': ill(
    320,
    112,
    '',
    screen(18, 12, 284, 88, 12) +
      rect(18, 12, 284, 22, 'block', 10) +
      text(30, 27, 'Elements   Console   [Network]   App', { size: 8.6, weight: 700, cls: 'ink' }) +
      rect(30, 44, 120, 12, 'success', 4) +
      rect(30, 62, 180, 12, 'warning', 4) +
      rect(30, 80, 230, 12, 'danger', 4),
  ),
  'track-qa-api-testing': ill(
    320,
    112,
    '',
    screen(18, 12, 152, 88, 12) +
      pill(30, 24, 'POST', 'accent') +
      text(76, 36, '/v1/orders', { size: 9.2, weight: 700, cls: 'ink' }) +
      lines(30, 56, [112, 92, 74], 10, 5) +
      card(184, 16, 118, 80, 12) +
      pill(196, 28, '201 OK', 'success') +
      text(196, 64, 'JSON Schema', { size: 9.5, weight: 700, cls: 'ink' }) +
      text(196, 80, 'OpenAPI ✓', { size: 8.5, cls: 'success', weight: 600 }),
  ),
  'track-qa-sql-db': ill(
    320,
    112,
    '',
    card(18, 16, 124, 80, 10) +
      pill(28, 26, 'users', 'accent') +
      lines(28, 56, [90, 74], 10, 5) +
      path('M142 56h36', 'stroke-accent') +
      card(178, 16, 124, 80, 10) +
      pill(188, 26, 'orders', 'success') +
      lines(188, 56, [90, 74], 10, 5),
  ),
  'track-qa-agile-process': ill(
    320,
    112,
    '',
    card(18, 14, 134, 38, 8) +
      text(85, 37, 'Q2 · BDD', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(168, 14, 134, 38, 8) +
      text(235, 37, 'Q3 · Exploratory', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(18, 60, 134, 38, 8) +
      text(85, 83, 'Q1 · Unit', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(168, 60, 134, 38, 8) +
      text(235, 83, 'Q4 · Perf/Sec', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'track-qa-mobile': ill(
    320,
    112,
    '',
    rect(112, 10, 96, 92, 'screen', 14) +
      rect(122, 22, 76, 18, 'warning', 5) +
      text(160, 34, 'Call!', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      lines(124, 52, [70, 54], 10, 5) +
      rect(124, 78, 72, 14, 'accent', 5),
  ),
  'track-qa-security': ill(
    320,
    112,
    '',
    card(18, 16, 284, 80, 12) +
      pill(30, 30, 'XSS', 'danger') +
      pill(84, 30, 'CSRF', 'warning') +
      pill(144, 30, 'SQLi', 'danger') +
      pill(200, 30, 'IDOR', 'accent') +
      text(160, 74, 'OWASP Top 10 · WSTG', { size: 9.5, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'track-qa-perf-a11y': ill(
    320,
    112,
    '',
    card(18, 16, 144, 80, 10) +
      path('M30 78 L58 70 L86 42 L114 70 L148 76', 'stroke-danger') +
      text(90, 34, 'p95 / Spike', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      card(178, 16, 124, 80, 10) +
      rect(194, 42, 92, 28, 'field-focus', 6) +
      text(240, 60, 'WCAG 2.2', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'track-qa-automation': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      pill(30, 28, 'Playwright', 'success') +
      pill(128, 28, 'POM', 'accent') +
      pill(188, 28, 'CI/CD', 'warning') +
      text(30, 72, "expect(btn).toBeVisible();", { size: 9.2, weight: 700, cls: 'success' }),
  ),
};

const pmTrackArt: Record<string, Illustration> = {
  'track-pm-fundamentals': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      circle(66, 56, 22, 'accent') +
      text(66, 59, 'UX', { size: 9.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      circle(102, 56, 22, 'success') +
      text(102, 59, 'Tech', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      circle(84, 38, 18, 'warning') +
      text(84, 41, 'PM', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      pill(150, 32, 'Outcome', 'success') +
      pill(150, 60, '4 risks', 'accent') +
      pill(222, 46, 'PMF', 'warning'),
  ),
  'track-pm-discovery': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      rect(34, 28, 74, 20, 'accent', 6) +
      text(71, 41, 'Outcome', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M71 48v10M48 58h46M48 58v8M94 58v8', 'stroke-accent') +
      rect(28, 66, 40, 18, 'block', 5) +
      rect(74, 66, 40, 18, 'block', 5) +
      pill(144, 30, 'JTBD', 'accent') +
      pill(198, 30, 'OST', 'success') +
      pill(144, 58, 'Interviews', 'warning') +
      pill(226, 58, 'RAT', 'block'),
  ),
  'track-pm-prioritization': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      pill(32, 30, 'RICE', 'accent') +
      pill(84, 30, 'ICE', 'success') +
      pill(128, 30, 'Kano', 'warning') +
      rect(32, 58, 108, 18, 'block', 6) +
      rect(32, 58, 86, 18, 'accent', 6) +
      text(75, 70, 'Now', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(152, 58, 70, 18, 'success', 6) +
      text(187, 70, 'Next', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      rect(232, 58, 56, 18, 'block', 6) +
      text(260, 70, 'Later', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }),
  ),
  'track-pm-market': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      circle(84, 56, 30, 'block') +
      circle(84, 62, 22, 'accent') +
      circle(84, 68, 13, 'success') +
      text(84, 38, 'TAM', { size: 8, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(84, 51, 'SAM', { size: 7.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(84, 71, 'SOM', { size: 7, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      pill(144, 30, 'GTM', 'accent') +
      pill(194, 30, 'Pricing', 'success') +
      pill(144, 58, 'Positioning', 'warning'),
  ),
  'track-pm-metrics': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      pill(32, 28, 'North Star', 'accent') +
      pill(116, 28, 'AARRR', 'success') +
      path('M36 80 L76 66 L116 70 L166 48 L216 52 L274 34', 'stroke-accent-bold', 'fill="none"') +
      circle(166, 48, 4, 'accent') +
      circle(274, 34, 4, 'success'),
  ),
  'track-pm-experiments': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      card(32, 28, 108, 56, 8) +
      text(86, 48, 'Variant A', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(86, 68, '12.1%', { size: 13, weight: 700, cls: 'muted', anchor: 'middle' }) +
      card(156, 28, 108, 56, 8) +
      text(210, 48, 'Variant B', { size: 9, weight: 700, cls: 'ink', anchor: 'middle' }) +
      text(210, 68, '14.8%', { size: 13, weight: 700, cls: 'success', anchor: 'middle' }) +
      pill(226, 20, 'p < 0.05', 'accent'),
  ),
  'track-pm-unit-econ': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      rect(40, 56, 54, 28, 'danger', 5) +
      text(67, 50, 'CAC', { size: 9, weight: 700, cls: 'danger', anchor: 'middle' }) +
      rect(112, 28, 54, 56, 'success', 5) +
      text(139, 23, 'LTV', { size: 9, weight: 700, cls: 'success', anchor: 'middle' }) +
      pill(192, 32, 'LTV > 3x CAC', 'accent') +
      pill(192, 58, 'Payback', 'warning'),
  ),
  'track-pm-growth': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      circle(88, 56, 26, 'field-focus') +
      path('M88 30 A26 26 0 1 1 63 64', 'stroke-accent-bold', 'fill="none"') +
      text(88, 59, 'Loop', { size: 9.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(144, 30, 'Activation', 'success') +
      pill(144, 58, 'PLG', 'accent') +
      pill(196, 58, 'Viral K', 'warning'),
  ),
  'track-pm-delivery': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      card(32, 28, 76, 56, 7) +
      text(70, 44, 'To Do', { size: 8.5, weight: 700, cls: 'muted', anchor: 'middle' }) +
      rect(42, 52, 56, 10, 'block', 3) +
      rect(42, 66, 44, 10, 'block', 3) +
      card(122, 28, 76, 56, 7) +
      text(160, 44, 'Doing', { size: 8.5, weight: 700, cls: 'accent', anchor: 'middle' }) +
      rect(132, 52, 56, 14, 'accent', 4) +
      card(212, 28, 76, 56, 7) +
      text(250, 44, 'Done', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      rect(222, 52, 56, 10, 'success', 3) +
      rect(222, 66, 56, 10, 'success', 3),
  ),
  'track-pm-docs': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      card(32, 26, 118, 60, 7) +
      text(44, 42, 'PRD', { size: 10, weight: 700, cls: 'ink' }) +
      lines(44, 52, [86, 74, 60], 9, 4) +
      pill(174, 30, 'User Story', 'accent') +
      pill(174, 58, 'AC / Given-When', 'success'),
  ),
  'track-pm-stakeholders': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      rect(34, 28, 66, 26, 'warning', 5) +
      rect(104, 28, 66, 26, 'accent', 5) +
      rect(34, 58, 66, 26, 'block', 5) +
      rect(104, 58, 66, 26, 'success', 5) +
      text(137, 44, 'Manage', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      pill(194, 30, 'Align', 'accent') +
      pill(194, 58, 'Say No', 'danger'),
  ),
  'track-pm-ai-products': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      icon('sparkle', 34, 30, 18, 'stroke-accent') +
      pill(62, 30, 'Prompt', 'accent') +
      pill(128, 30, 'RAG', 'success') +
      pill(184, 30, 'Evals', 'warning') +
      lines(34, 60, [140, 98], 10, 5) +
      pill(212, 58, 'LLM Ops', 'block'),
  ),
};

const daTrackArt: Record<string, Illustration> = {
  'track-da-fundamentals': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      pill(30, 30, 'Ask', 'accent') +
      path('M76 42 H92', 'stroke-accent') +
      pill(94, 30, 'Clean', 'warning') +
      path('M150 42 H166', 'stroke-accent') +
      pill(168, 30, 'Analyze', 'success') +
      path('M232 42 H248', 'stroke-accent') +
      pill(250, 30, 'Act', 'accent') +
      text(160, 74, 'CRISP-DM · Business Question -> Decision', { size: 9, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
  'track-da-data-modeling': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      card(30, 28, 84, 56, 7) +
      text(72, 44, 'users', { size: 9, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(42, 60, 'PK id', { size: 8, weight: 600, cls: 'ink' }) +
      text(42, 74, 'email', { size: 8, weight: 500, cls: 'muted' }) +
      path('M114 56 H148', 'stroke-accent-bold') +
      text(131, 49, '1:N', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      card(148, 28, 84, 56, 7) +
      text(190, 44, 'orders', { size: 9, weight: 700, cls: 'success', anchor: 'middle' }) +
      text(160, 60, 'PK id', { size: 8, weight: 600, cls: 'ink' }) +
      text(160, 74, 'FK user_id', { size: 8, weight: 600, cls: 'warning' }) +
      pill(242, 44, 'DQ', 'success'),
  ),
  'track-da-spreadsheets': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      card(32, 28, 134, 56, 6) +
      path('M32 46 H166 M32 64 H166 M76 28 V84 M120 28 V84', 'stroke-muted') +
      text(54, 40, 'A', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(98, 40, 'B', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(143, 40, 'C', { size: 8, weight: 700, cls: 'muted', anchor: 'middle' }) +
      rect(77, 47, 42, 16, 'field-focus', 3) +
      pill(182, 30, 'XLOOKUP', 'accent') +
      pill(182, 58, 'Pivot Table', 'success'),
  ),
  'track-da-sql-core': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      text(34, 40, 'SELECT city, COUNT(*)', { size: 9.5, weight: 700, cls: 'accent' }) +
      text(34, 56, 'FROM orders', { size: 9.5, weight: 600, cls: 'ink' }) +
      text(34, 72, 'WHERE amount > 0', { size: 9.5, weight: 600, cls: 'muted' }) +
      pill(206, 30, 'GROUP BY', 'success') +
      pill(206, 58, 'HAVING', 'warning'),
  ),
  'track-da-sql-joins': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      circle(80, 56, 24, 'accent') +
      circle(108, 56, 24, 'success') +
      text(68, 59, 'L', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(120, 59, 'R', { size: 10, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      pill(152, 30, 'LEFT JOIN', 'accent') +
      pill(226, 30, 'CTE', 'warning') +
      pill(152, 58, 'UNION ALL', 'success') +
      pill(232, 58, 'EXISTS', 'block'),
  ),
  'track-da-sql-advanced': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      pill(32, 28, 'OVER (PARTITION BY ...)', 'accent') +
      card(32, 54, 152, 30, 6) +
      text(108, 72, 'LAG · LEAD · ROW_NUMBER', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      pill(202, 28, 'EXPLAIN', 'warning') +
      pill(202, 58, 'Index', 'success'),
  ),
  'track-da-product-metrics': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      rect(34, 28, 118, 14, 'accent', 4) +
      rect(48, 46, 90, 14, 'success', 4) +
      rect(64, 64, 58, 14, 'warning', 4) +
      text(93, 38, '100%', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(93, 56, '42%', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      text(93, 74, '18%', { size: 8, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      pill(174, 30, 'North Star', 'accent') +
      pill(174, 58, 'Retention', 'success'),
  ),
  'track-da-cohorts-econ': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      rect(34, 30, 22, 14, 'accent', 3) +
      rect(60, 30, 22, 14, 'accent', 3) +
      rect(86, 30, 22, 14, 'success', 3) +
      rect(112, 30, 22, 14, 'block', 3) +
      rect(34, 48, 22, 14, 'accent', 3) +
      rect(60, 48, 22, 14, 'success', 3) +
      rect(86, 48, 22, 14, 'block', 3) +
      rect(34, 66, 22, 14, 'accent', 3) +
      rect(60, 66, 22, 14, 'warning', 3) +
      pill(160, 30, 'LTV / CAC', 'success') +
      pill(160, 58, 'Payback', 'warning') +
      pill(226, 58, 'ROMI', 'accent'),
  ),
  'track-da-viz': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      rect(38, 60, 16, 22, 'block', 3) +
      rect(62, 46, 16, 36, 'block', 3) +
      rect(86, 30, 16, 52, 'accent', 3) +
      rect(110, 52, 16, 30, 'block', 3) +
      path('M32 82 H134', 'stroke-muted') +
      pill(154, 30, 'Signal > Noise', 'accent') +
      pill(154, 58, '0 Baseline', 'success'),
  ),
  'track-da-bi-dashboards': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      card(32, 26, 62, 26, 6) +
      text(63, 43, 'KPI', { size: 9, weight: 700, cls: 'accent', anchor: 'middle' }) +
      card(102, 26, 62, 26, 6) +
      text(133, 43, '+12%', { size: 9, weight: 700, cls: 'success', anchor: 'middle' }) +
      card(32, 58, 132, 28, 6) +
      path('M42 78 L68 68 L96 74 L126 64 L154 70', 'stroke-accent-bold', 'fill="none"') +
      pill(182, 30, 'Filters', 'warning') +
      pill(182, 58, 'Self-Service', 'accent'),
  ),
  'track-da-stats-core': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      path('M32 78 C58 78 72 30 96 30 C120 30 134 78 160 78', 'stroke-accent-bold', 'fill="none"') +
      path('M96 30 V80', 'stroke-success') +
      text(96, 25, 'mu', { size: 8.5, weight: 700, cls: 'success', anchor: 'middle' }) +
      pill(178, 30, 'CLT & CI', 'accent') +
      pill(178, 58, 'Median', 'warning') +
      pill(236, 58, 'p95', 'block'),
  ),
  'track-da-ab-design': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      card(32, 30, 68, 52, 7) +
      text(66, 50, '50% A', { size: 10, weight: 700, cls: 'muted', anchor: 'middle' }) +
      text(66, 68, 'Control', { size: 8, weight: 600, cls: 'muted', anchor: 'middle' }) +
      card(112, 30, 68, 52, 7) +
      text(146, 50, '50% B', { size: 10, weight: 700, cls: 'accent', anchor: 'middle' }) +
      text(146, 68, 'Variant', { size: 8, weight: 600, cls: 'accent', anchor: 'middle' }) +
      pill(196, 30, 'MDE', 'warning') +
      pill(196, 58, 'Power 80%', 'success'),
  ),
  'track-da-ab-analysis': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      pill(32, 30, 't-test', 'accent') +
      pill(88, 30, 'Bootstrap', 'success') +
      pill(168, 30, 'CUPED', 'warning') +
      path('M36 74 H146', 'stroke-muted') +
      circle(92, 74, 4, 'accent') +
      path('M66 74 H118', 'stroke-accent-bold') +
      text(92, 65, '95% CI', { size: 8, weight: 700, cls: 'accent', anchor: 'middle' }) +
      pill(174, 58, 'p < 0.05', 'success'),
  ),
  'track-da-python-pandas': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      text(34, 42, "df.groupby('city')", { size: 9.5, weight: 700, cls: 'accent' }) +
      text(46, 58, ".agg(rev=('amt','sum'))", { size: 9, weight: 600, cls: 'ink' }) +
      text(46, 74, ".reset_index()", { size: 9, weight: 600, cls: 'muted' }) +
      pill(224, 30, 'Pandas', 'success') +
      pill(224, 58, 'Series', 'warning'),
  ),
  'track-da-dwh-tracking': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      rect(32, 38, 52, 36, 'block', 6) +
      text(58, 59, 'OLTP', { size: 8.5, weight: 700, cls: 'ink', anchor: 'middle' }) +
      path('M84 56 H112', 'stroke-accent-bold') +
      rect(112, 38, 52, 36, 'warning', 6) +
      text(138, 59, 'dbt', { size: 9, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      path('M164 56 H192', 'stroke-accent-bold') +
      rect(192, 38, 54, 36, 'accent', 6) +
      text(219, 59, 'OLAP', { size: 8.5, weight: 700, cls: 'on-accent', anchor: 'middle' }) +
      pill(254, 44, 'BI', 'success'),
  ),
  'track-da-business-cases': ill(
    320,
    112,
    '',
    screen(18, 16, 284, 80, 12) +
      pill(32, 30, 'RCA', 'danger') +
      path('M76 42 H98', 'stroke-accent') +
      pill(100, 30, 'Segment', 'warning') +
      path('M166 42 H188', 'stroke-accent') +
      pill(190, 30, 'Insight', 'success') +
      text(160, 74, 'Drop -> Hypothesis -> Recommendation', { size: 9, weight: 600, cls: 'muted', anchor: 'middle' }),
  ),
};

export const trackCovers: Record<string, Illustration> = {
  ...trackArt,
  ...aiUxTrackArt,
  ...daTrackArt,
  ...darkPatternsTrackArt,
  ...figmaTrackArt,
  ...handoffResponsiveTrackArt,
  ...infoArchitectureTrackArt,
  ...motionUxTrackArt,
  ...platformTrackArt,
  ...pmTrackArt,
  ...productMetricsTrackArt,
  ...prototypingTrackArt,
  ...qaTrackArt,
  ...researchTrackArt,
  ...roadmapTracksArt,
  ...systemsTrackArt,
  ...uiPatternsTrackArt,
  ...uxResearchTrackArt,
  ...visualTrackArt,
  ...wcagTrackArt,
  ...writingTrackArt,
};
