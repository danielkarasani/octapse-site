// Russian text of the parts every page shares (src/i18n/strings/chrome.ts), same shape as English.
// Drafted by Claude. Address: polite "вы" (lower case), plural imperative where a sentence addresses the reader.
// Terms: octapse-translations glossary/ru.md first, then src/i18n/GLOSSARY.md.
import type { Chrome } from '../strings/chrome';

export const chrome: Chrome = {
  home: 'Octapse, главная страница',
  mainNav: 'Главное меню',
  footNav: 'Нижнее меню',
  nav: { '/features': 'Возможности', '/demo': 'Демо', '/download': 'Скачать', '/migrate': 'Переход', '/roadmap': 'План развития' },
  foot: {
    '/features': 'Возможности', '/demo': 'Интерактивное демо', '/download': 'Скачать', '/migrate': 'Переход', '/roadmap': 'План развития', '/whats-new': 'Что нового', '/guides': 'Руководства', '/support': 'Помощь', '/contribute': 'Участие', '/privacy': 'Конфиденциальность', '/legal': 'Правовая информация',
  },
  depth: 'Глубина объяснений',
  simple: 'Просто',
  expert: 'Эксперт',
  toDark: 'Включить тёмную тему',
  toLight: 'Включить светлую тему',
  language: 'Язык',
  langList: 'Язык',
  donate: 'Поддержать проект',
  noTrack: 'Этот сайт не использует cookie и не отслеживает посетителей.',
  helpTranslate: 'Помочь с переводом Octapse',
  fixTranslation: 'Нашли ошибку в переводе? Сообщите нам на GitHub',
  draftNote: 'Этот перевод ещё не проверен носителем языка.',
  and: 'и',
  download: 'Скачать',
  downloadPlanned: 'Планируемые загрузки',
  downloadFor: 'Скачать для {os}',
  tryDemo: 'Попробовать демо',
  tryInteractive: 'Попробовать интерактивное демо',
  allDownloads: 'Все загрузки',
  noAccount: 'Без учётной записи, работает офлайн',
  available: 'Доступно для',
  comingTo: 'Готовится для',
  endHeadline: 'Ваши заметки в вашей папке — и они останутся вашими.',
  rail: 'Основные гарантии',
  railFiles: 'Обычные файлы, которые принадлежат вам',
  railOffline: 'Работает офлайн',
  railNoAccount: 'Без учётной записи и без отслеживания',
  notes: ['План недели.md', 'Поездка в Лиссабон', 'Диплом.md', 'Рецепты', 'Клиенты.md', 'Планы уроков', 'Лабораторный журнал', 'Черновик романа'],
  hintSimple: 'Простой вид. Технические подробности — после переключения на «Эксперт» вверху страницы.',
  hintExpert: 'Вид для экспертов: спецификации, PKM, Канбан, Эйзенхауэр и устройство файлов до байта. Проще: переключитесь на «Просто» вверху страницы.',
};
