// Russian text of /download and <DownloadCards /> (src/i18n/strings/download.ts), same shape as English.
// Drafted by Claude. Address: polite "вы" (lower case), plural imperative.
// Terms: octapse-translations glossary/ru.md first, then src/i18n/GLOSSARY.md.
import type { Download } from '../strings/download';

export const download: Download = {
  title: 'Скачать Octapse для {where}',
  description: 'Octapse для {where}. Заметки остаются обычными файлами Markdown в папке, которую вы выберете.',
  kicker: 'Скачать',
  h1: 'Скачать Octapse',
  ledeSimple: 'Выберите своё устройство ниже. Заметки хранятся в папке, которую вы выберете, а если вы когда-нибудь удалите Octapse, они останутся на месте.',
  ledeExpert: 'Одно приложение для каждой платформы. Заметки хранятся в выбранной вами папке; удаление Octapse оставляет их на месте.',
  platformsH: 'Платформы',
  noticeSimple: 'Пока не готово: кнопки загрузки появятся здесь вместе с первой публичной версией. До тех пор эта страница показывает, что будет доступно.',
  noticeExpert: 'Предварительный просмотр: прямые ссылки на пакеты и контрольные суммы SHA-256 появятся с первым публичным выпуском v0.1.0.',
  pickH: 'Не знаете, что выбрать?',
  androidHtml: '<b>Телефон или планшет на Android:</b> скачайте файл <code>.apk</code> и откройте его на устройстве (Android один раз спросит, разрешить ли это)',
  storeLive: ' или установите Octapse из Google Play.',
  storeSoon: '. Octapse появится и в Google Play.',
  linuxHtml: '<b>Компьютер с Linux:</b> для Fedora — файл <code>.rpm</code>, для Ubuntu и Debian — <code>.deb</code>. Не знаете, какой у вас Linux? Возьмите <code>.AppImage</code>: один файл, который запускается сразу, без установки.',
  elseLabel: 'Другое:',
  notYetWin: 'Windows — позже; Mac, iPhone и iPad — после запуска.',
  notYetApple: 'Mac, iPhone и iPad — после запуска.',
  afterHtml: '<b>После установки:</b> откройте Octapse и выберите папку для заметок или создайте новую. Можно также начать с одной из {folders}.',
  checkSimpleH: 'Необязательно: убедитесь, что файл подлинный',
  checkExpertH: 'Как проверить загруженный файл',
  checkSimpleHtml: 'У каждого файла есть длинный код — контрольная сумма. Если код вашего файла совпадает с опубликованным, файл дошёл целым и без изменений. Большинство может этот шаг пропустить; сами шаги — после переключения на <strong>Эксперт</strong> вверху страницы.',
  checkExpertHtml: 'Сравните SHA-256 файла со значением в <code>SHA256SUMS</code>{sums}. В Linux: <code>sha256sum файл</code>.',
  notes: 'Примечания к выпуску',
  notesFor: ' {tag}',
  endHeadline: 'Уже есть заметки в Markdown?',
  endSub: 'Откройте в Octapse любую существующую папку — без конвертации и импорта файлов.',
  endSimpleHeadline: 'Уже храните заметки в папке?',
  endSimpleSub: 'Откройте папку, которая у вас уже есть. Ничего не конвертируется и никуда не перемещается.',
  endPrimary: 'Попробовать демо',
  endSecondary: 'Как перейти',
  status: {
    available: 'Доступно',
    later: 'Позже',
    planned: 'После запуска',
  },
  yours: 'Ваше устройство',
  laterSimple: 'Позже: Windows 10 и 11, когда версию проверят на настоящих компьютерах.',
  laterExpert: 'Позже: Windows 10 и 11, когда версия пройдёт проверку первого запуска на реальных машинах.',
  minAndroid: 'Android {v} или новее.',
  plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'если не уверены', '.apk': 'телефон или планшет' },
  fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'большинство дистрибутивов', '.apk': 'телефоны и планшеты', '.exe': 'установщик' },
  summaries: {
    linux: 'Для Fedora и других дистрибутивов.',
    android: 'Телефоны и планшеты, в том числе с вводом стилусом. Для папки с заметками вне личного хранилища приложения Android требует разрешение «Доступ ко всем файлам».',
    windows: 'Windows 10 и 11.',
    apple: 'В планах, срок пока не назначен.',
  },
  storeNotes: { android: 'Скоро в Google Play.' },
  getOn: 'Доступно в {store}',
  follow: 'Следить за новыми выпусками',
};

export const foldersLink = 'папок-примеров';
