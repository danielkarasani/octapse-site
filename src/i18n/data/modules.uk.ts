// Ukrainian text of <ModulesSandbox /> (src/i18n/strings/modules.ts), same shape as English.
// Drafted by Claude. Address: formal plural "ви", lower case. Module names follow the app's glossary/uk.md.
// Terms: octapse-translations glossary/uk.md first, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Виберіть свої додатки',
  hintSimple: 'Перемкніть перемикач і подивіться, як зміниться меню нижче',
  core: 'Нотатки й завдання',
  coreBadge: 'Ядро',
  mods: [
    'Планувальник дня',
    'Канбан і Ейзенхауер',
    'Рукописне введення',
    'Біла дошка',
    'Ментальні карти',
    'Граф посилань',
  ],
  previewAria: 'Імітація активних пунктів бічної панелі робочого простору',
  previewLabel: 'Видно на бічній панелі:',
  notes: 'Нотатки',
  tasks: 'Завдання',
  explainAria: 'Що робить кожен додаток',
  explain: [
    'завдання на сьогодні на шкалі часу, з таймером.',
    'завдання як картки, які ви переміщуєте між колонками, або впорядковані за терміновістю і важливістю.',
    'рукописний текст і малювання стилусом планшета.',
    'вільний простір, щоб малювати блоки й стрілки.',
    'заголовки нотатки у вигляді карти.',
    'наочна картина того, як пов’язані ваші нотатки.',
  ],
  statusSimple: 'Зараз увімкнено лише нотатки і списки справ. Вимкнені додатки не з’являються в меню.',
  active: 'Активно: {list}.',
  none: 'Активно: лише нотатки й завдання.',
};
