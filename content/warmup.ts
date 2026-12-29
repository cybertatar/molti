import type { ProfessionId, SectionId } from './types';

/**
 * Разминка — первая сессия новичка: вопросы из всех разделов профессии, чтобы за 5 минут было видно,
 * что внутри. Берём визуальные и интерактивные вопросы, понятные без подготовки.
 */
export const warmupPool: Record<SectionId, string[]> = {
  ux: [
    'h-031', // кнопка удаления аккаунта рядом с «Сохранить»
    'h-033', // файл без статуса загрузки
    'h-035', // сообщение об ошибке пароля
    'h-038', // индикатор долгой загрузки
    'l-033', // закон Фиттса
    'l-037', // главная кнопка под большим пальцем
    'uw-008', // поле, где легко ошибиться
    'uw-014', // пустой поиск
    'vd-021', // карточка с иерархией и без
    'dp-007', // confirmshaming в попапе
    'up-002', // преждевременная валидация почты
    'ai-017', // AI-агент списал деньги без подтверждения
  ],
  guidelines: [
    'a-011', // таб-бар по HIG
    'a-016', // кнопки в алерте iOS
    'm-005', // нижняя навигация Material
    'm-014', // снэкбар после удаления
    'w-008', // информация только цветом
    'w-016', // видимый фокус
    'w-047', // ссылка «тут»
  ],
  figma: [
    'fc-001', // экземпляр в панели слоёв
    'fp-001', // boolean-свойство
    'fl-022', // gap в автолейауте
    'fl-023', // выравнивание по базовой линии
    'ds-018', // элемент выбивается из дизайн-системы
  ],
  'qa-base': ['qaf-005', 'qaf-009', 'qap-005', 'qat-002', 'qab-001'],
  'qa-design': ['qaw-001', 'qaw-009', 'qad-005', 'qaa-005', 'qas-001'],
  'qa-practice': ['qam-001', 'qasec-001', 'qasec-009', 'qapa-009', 'qaau-005'],
  'pm-discovery': ['pmf-014', 'pmf-027', 'pmd-002', 'pmd-014', 'pmm-002'],
  'pm-analytics': ['pmmet-014', 'pmmet-027', 'pmexp-027', 'pmue-002', 'pmgr-001'],
  'pm-delivery': ['pmdel-027', 'pmdoc-002', 'pmst-002', 'pmai-002', 'pmai-014'],
  'da-base': ['daf-001', 'daf-002', 'daf-003'],
  'da-sql': ['dasq-001', 'dasq-002', 'dasq-003'],
  'da-metrics-bi': ['dapm-001', 'dapm-002', 'dapm-003'],
  'da-stats-ab': ['dast-001', 'dast-002', 'dast-003'],
  'da-code-infra': ['dapy-001', 'dapy-002', 'dapy-003'],
};

/** Сколько вопросов разминки берём из каждого раздела UX (для обратной совместимости) */
export const WARMUP_SHARE: Record<'ux' | 'guidelines' | 'figma', number> = { ux: 4, guidelines: 3, figma: 3 };

/** Сколько вопросов разминки берём из каждого раздела по профессии, в сумме — 10 */
export const WARMUP_SHARE_BY_PROFESSION: Record<ProfessionId, Partial<Record<SectionId, number>>> = {
  ux: { ux: 4, guidelines: 3, figma: 3 },
  qa: { 'qa-base': 4, 'qa-design': 3, 'qa-practice': 3 },
  pm: { 'pm-discovery': 4, 'pm-analytics': 3, 'pm-delivery': 3 },
  analytics: { 'da-base': 2, 'da-sql': 2, 'da-metrics-bi': 2, 'da-stats-ab': 2, 'da-code-infra': 2 },
};
