// Serbian (sr, Cyrillic) strings of /contribute. Drafted by Claude.
// Informal "ти"; terms from octapse-translations glossary/sr.md and src/i18n/GLOSSARY.md.
// Link texts stand in the nominative, so the sentences around {placeholders} are built to take it.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Помози да Octapse буде још бољи',
  description: 'Пријави грешку, предложи идеју, помози у превођењу или подели пример фасцикле за своју област.',
  kicker: 'Укључи се',
  h1: 'Помози да Octapse буде још бољи',
  ledeSimple: 'Не мораш да пишеш код. Помаже јасна пријава грешке, боља реч на твом језику или идеја за фасциклу из твоје области.',
  ledeExpert: 'Код апликације је за сада приватан, па помоћ стиже кроз issues, преводе и примере фасцикли.',
  listLabel: 'Начини да помогнеш',
  cards: {
    report: {
      h: 'Пријави грешку или подели идеју',
      simpleHtml: 'Нешто не ради, или желиш да Octapse уме још нешто? {issue} на GitHub-у. Немаш GitHub налог? Пиши на адресу: {mail}.',
      expertHtml: '{issue}: једна грешка или идеја по issue-у, са корацима, очекиваним и стварним исходом, твојим уређајем и верзијом Octapse-а. Прво погледај ову листу: {issues}. Без GitHub налога: {mail}.',
    },
    translate: {
      h: 'Помози у превођењу',
      simpleHtml: 'Сајт постоји на {count} језика. Бољу реч, или помоћ да почне нови језик, можеш да предложиш овде: {translate}.',
      expertHtml: 'Текстови апликације и листа термина за сваки језик налазе се овде: {translate} (MIT). Измене предлажи као pull request-ове; нови језици почињу од његовог шаблона.',
    },
    folders: {
      h: 'Подели идеју за фасциклу',
      simpleHtml: 'Покажи како се Octapse може користити у твојој области: неколико кратких белешки у фасцикли, као што су {folders}. Добре идеје могу да им се придруже.',
      expertHtml: 'Мала фасцикла обичних <code>.md</code> датотека, које су твоје, без ичега приватног. Приложи је као <code>.zip</code> уз нови issue. Стил показују {folders}.',
    },
    test: {
      h: 'Испробај тест верзије',
      simpleHtml: 'Тест верзије нуди {download}. Инсталирај једну и јави нам шта не ради. Тест верзије још могу имати недоречености, зато сачувај копију фасцикле са белешкама.',
      expertHtml: 'Тест верзије нуди {download}. Регресије пријављуј уз верзију из „Settings › About › Copy version info“. Чувај резервну копију своје фасцикле.',
    },
    word: {
      h: 'Реци некоме',
      simpleHtml: 'Знаш некога чије су белешке расуте по много апликација? Пошаљи тој особи везу до овог сајта.',
      expertHtml: 'Веза са твоје странице, из твојих белешки или листе помаже другима да пронађу Octapse. Сајт нема дугмад за дељење, па те ништа не прати.',
    },
  },
  links: { issue: 'Отвори issue', issues: 'отворени issues', slot: 'наш пројектни е-мејл (ускоро)', support: 'страница за помоћ', translate: 'репозиторијум превода', folders: 'примери фасцикли', download: 'страница за преузимање' },
  endHeadline: 'Хвала што помажеш.',
  endSecondary: 'Испробај демо',
};
