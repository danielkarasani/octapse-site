// Ukrainian text of the parts every page shares (src/i18n/strings/chrome.ts), same shape as English.
// Drafted by Claude. Address: formal plural "ви", lower case; infinitives and impersonal wording where natural.
// Terms: octapse-translations glossary/uk.md first, then src/i18n/GLOSSARY.md.
import type { Chrome } from '../strings/chrome';

export const chrome: Chrome = {
  home: 'Octapse, головна сторінка',
  mainNav: 'Головне меню',
  footNav: 'Нижній колонтитул',
  nav: { '/features': 'Можливості', '/demo': 'Демо', '/download': 'Завантажити', '/migrate': 'Перехід', '/roadmap': 'План розвитку' },
  foot: {
    '/features': 'Можливості', '/demo': 'Інтерактивне демо', '/download': 'Завантажити', '/migrate': 'Перехід', '/roadmap': 'План розвитку', '/whats-new': 'Що нового', '/guides': 'Посібники', '/support': 'Підтримка', '/contribute': 'Долучитися', '/privacy': 'Приватність', '/legal': 'Правова інформація',
  },
  depth: 'Рівень пояснень',
  simple: 'Просто',
  expert: 'Експерт',
  toDark: 'Увімкнути темну тему',
  toLight: 'Увімкнути світлу тему',
  language: 'Мова',
  langList: 'Мова',
  donate: 'Пожертвувати',
  noTrack: 'Цей сайт не використовує файли cookie і не стежить за відвідувачами.',
  helpTranslate: 'Допомогти перекласти Octapse',
  fixTranslation: 'Знайшли помилку в перекладі? Повідомте нам на GitHub',
  draftNote: 'Цей переклад ще не перевірив носій мови.',
  and: 'і',
  download: 'Завантажити',
  downloadPlanned: 'Заплановані завантаження',
  downloadFor: 'Завантажити для {os}',
  tryDemo: 'Спробувати демо',
  tryInteractive: 'Спробувати інтерактивне демо',
  allDownloads: 'Усі завантаження',
  noAccount: 'Без облікового запису, працює офлайн',
  available: 'Доступно для',
  comingTo: 'Готується для',
  endHeadline: 'Ваші нотатки у вашій папці, щоб вони й надалі належали вам.',
  rail: 'Основні гарантії',
  railFiles: 'Звичайні файли, що належать вам',
  railOffline: 'Працює офлайн',
  railNoAccount: 'Без облікового запису і без стеження',
  notes: ['План тижня.md', 'Поїздка до Лісабона', 'Дипломна робота.md', 'Рецепти', 'Клієнти.md', 'Плани уроків', 'Лабораторний журнал', 'Чернетка роману'],
  hintSimple: 'Простий виклад. Технічні подробиці — у режимі «Експерт» угорі сторінки.',
  hintExpert: 'Режим для експертів: специфікації, PKM, Kanban, Eisenhower і подробиці файлів до байта. Простіше пояснення — у режимі «Просто» вгорі сторінки.',
};
