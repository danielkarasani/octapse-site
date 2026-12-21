// Russian text of the screenshot gallery (src/i18n/strings/gallery.ts), same shape as English.
// Drafted by Claude. Address: polite "вы" (lower case); mostly labels.
// Terms: octapse-translations glossary/ru.md first, then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Снимки экрана приложения',
  desktop: {
    aria: 'Рамка-заполнитель для настоящего снимка экрана Octapse на рабочем столе Linux',
    badge: 'Место для снимка экрана компьютера',
    note: 'Linux (Fedora KDE) · светлая и тёмная тема',
    title: 'Компьютер · Linux',
    caption: 'Дерево файлов, спокойный редактор заметок, задачи и дополнительные панели — когда выйдет окончательный интерфейс.',
  },
  tablet: {
    aria: 'Рамка-заполнитель для настоящего снимка экрана планшета на Android с заметками и рукописным вводом стилусом',
    badge: 'Место для фото планшета',
    note: 'Планшет на Android · заметки и рукописный ввод',
    title: 'Планшет · Android и стилус',
    caption: 'Заметки рядом друг с другом, режим чтения и тетради с рукописным вводом, чувствительным к нажиму.',
  },
  phone: {
    aria: 'Рамка-заполнитель для настоящего снимка экрана Octapse на телефоне с Android',
    badge: 'Место для снимка телефона',
    note: 'Android · быстрые заметки',
    title: 'Телефон · Android',
    caption: 'Быстрые заметки одним пальцем, списки на сегодня и спокойное чтение офлайн.',
  },
  statusHtml: '<strong>Дизайн в работе:</strong> у приложения ещё появляются функции, а его окончательный вид дорабатывается. Эти рамки заменят настоящие снимки экрана с Linux и Android.',
  roadmap: 'План развития',
  features: 'Все возможности',
  migrate: 'Перенести свою папку',
};
