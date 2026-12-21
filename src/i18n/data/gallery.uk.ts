// Ukrainian text of the screenshot gallery (src/i18n/strings/gallery.ts), same shape as English.
// Drafted by Claude. Address: formal plural "ви", lower case; labels need no address.
// Terms: octapse-translations glossary/uk.md first, then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Знімки екрана застосунку',
  desktop: {
    aria: 'Рамка-заповнювач для справжнього знімка екрана Octapse на комп’ютері з Linux',
    badge: 'Місце для знімка з комп’ютера',
    note: 'Linux (Fedora KDE) · світла й темна тема',
    title: 'Комп’ютер · Linux',
    caption: 'Дерево файлів, спокійний редактор нотаток, завдання та необов’язкові панелі, щойно вийде остаточний інтерфейс.',
  },
  tablet: {
    aria: 'Рамка-заповнювач для справжнього знімка екрана планшета з Android з нотатками й рукописним введенням стилусом',
    badge: 'Місце для фото планшета',
    note: 'Планшет з Android · нотатки й рукописне введення',
    title: 'Планшет · Android і стилус',
    caption: 'Нотатки поруч, режим читання і рукописні зошити з урахуванням сили натиску.',
  },
  phone: {
    aria: 'Рамка-заповнювач для справжнього знімка екрана Octapse на телефоні з Android',
    badge: 'Місце для знімка з телефона',
    note: 'Android · швидкі нотатки',
    title: 'Телефон · Android',
    caption: 'Записи однією рукою, списки «Сьогодні» і спокійне читання офлайн.',
  },
  statusHtml: '<strong>Дизайн у роботі:</strong> застосунок ще отримує нові функції, а його остаточний вигляд допрацьовується. Справжні знімки екрана з Linux і Android замінять ці рамки.',
  roadmap: 'Переглянути план розвитку',
  features: 'Усі можливості',
  migrate: 'Перейти зі своєю папкою',
};
