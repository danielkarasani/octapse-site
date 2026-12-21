// Ukrainian text of /download and <DownloadCards /> (src/i18n/strings/download.ts), same shape as English.
// Drafted by Claude. Address: formal plural "ви", lower case; imperative plural for instructions.
// Terms: octapse-translations glossary/uk.md first, then src/i18n/GLOSSARY.md.
import type { Download } from '../strings/download';

export const download: Download = {
  title: 'Завантажити Octapse для {where}',
  description: 'Octapse для {where}. Нотатки лишаються звичайними файлами Markdown у папці, яку ви вибираєте.',
  kicker: 'Завантажити',
  h1: 'Завантажити Octapse',
  ledeSimple: 'Виберіть нижче свій пристрій. Нотатки лишаються в папці, яку ви вибрали, і якщо колись ви видалите Octapse, вони залишаться на місці.',
  ledeExpert: 'Один застосунок для кожної платформи. Нотатки лишаються у вибраній папці; видалення Octapse залишає їх на місці.',
  platformsH: 'Платформи',
  noticeSimple: 'Ще не готово: кнопки завантаження з’являться тут разом із першою публічною версією. А доти ця сторінка показує, що буде доступно.',
  noticeExpert: 'Попередній перегляд до випуску: прямі посилання на пакети й контрольні суми SHA-256 з’являться з першим публічним випуском v0.1.0.',
  pickH: 'Не знаєте, який файл потрібен?',
  androidHtml: '<b>Телефон або планшет з Android:</b> візьміть файл <code>.apk</code> і відкрийте його на пристрої (Android один раз запитає, чи дозволити це)',
  storeLive: ' або встановіть Octapse з Google Play.',
  storeSoon: '. Octapse також з’явиться в Google Play.',
  linuxHtml: '<b>Комп’ютер з Linux:</b> для Fedora — файл <code>.rpm</code>, для Ubuntu і Debian — <code>.deb</code>. Не знаєте, який у вас Linux? Візьміть <code>.AppImage</code>: один файл, який запускається одразу, без встановлення.',
  elseLabel: 'Інше:',
  notYetWin: 'Windows з’явиться пізніше; Mac, iPhone і iPad — після запуску.',
  notYetApple: 'Mac, iPhone і iPad з’являться після запуску.',
  afterHtml: '<b>Після встановлення:</b> відкрийте Octapse і виберіть папку для нотаток або створіть нову. Можна також почати з одного з {folders}.',
  checkSimpleH: 'Необов’язково: переконатися, що файл справжній',
  checkExpertH: 'Як перевірити завантажений файл',
  checkSimpleHtml: 'До кожного файлу є довгий код — контрольна сума. Якщо код вашого файлу збігається з опублікованим, файл надійшов повністю і без змін. Більшість людей може це пропустити; кроки — у режимі <strong>Експерт</strong> угорі сторінки.',
  checkExpertHtml: 'Порівняйте SHA-256 файлу зі значенням у <code>SHA256SUMS</code>{sums}. У Linux: <code>sha256sum файл</code>.',
  notes: 'Примітки до випуску',
  notesFor: ' для {tag}',
  endHeadline: 'Уже маєте нотатки в Markdown?',
  endSub: 'Вкажіть Octapse будь-яку наявну папку, без перетворення чи імпорту файлів.',
  endSimpleHeadline: 'Уже зберігаєте нотатки в папці?',
  endSimpleSub: 'Відкрийте папку, яка вже є. Нічого не перетворюється і нічого не переміщується.',
  endPrimary: 'Спробувати демо',
  endSecondary: 'Як перейти',
  status: {
    available: 'Доступно',
    later: 'Пізніше',
    planned: 'Після запуску',
  },
  yours: 'Ваш пристрій',
  laterSimple: 'Пізніше: Windows 10 і 11, коли застосунок перевірять на справжніх комп’ютерах.',
  laterExpert: 'Пізніше: Windows 10 і 11, коли застосунок пройде перевірку першого запуску на реальних машинах.',
  minAndroid: 'Android {v} або новіший.',
  plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'якщо не впевнені', '.apk': 'телефон або планшет' },
  fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'більшість дистрибутивів', '.apk': 'телефони й планшети', '.exe': 'інсталятор' },
  summaries: {
    linux: 'Для Fedora та інших дистрибутивів.',
    android: 'Телефони й планшети, зокрема з введенням стилусом. Для папки з нотатками поза закритим сховищем застосунку Android потрібен дозвіл «Доступ до всіх файлів».',
    windows: 'Windows 10 і 11.',
    apple: 'Заплановано, дати ще немає.',
  },
  storeNotes: { android: 'Незабаром у Google Play.' },
  getOn: 'Завантажити з {store}',
  follow: 'Стежити за новими випусками',
};

export const foldersLink = 'прикладів папок';
