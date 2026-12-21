// Strings of /guides in every language (src/i18n/index.ts). Fields ending in Html may hold <a> and are rendered with
// set:html; {demo}, {folders} and {download} are links, filled in by the page. The per-app guides under
// /guides/coming-from/ stay English. Terms: the app's glossary, then src/i18n/GLOSSARY.md.
import type { Dict } from '../index';
import { guides as guides_fr } from '../data/guides.fr';
import { guides as guides_es } from '../data/guides.es';
import { guides as guides_pt } from '../data/guides.pt';
import { guides as guides_pl } from '../data/guides.pl';
import { guides as guides_cs } from '../data/guides.cs';
import { guides as guides_tr } from '../data/guides.tr';
import { guides as guides_ja } from '../data/guides.ja';
import { guides as guides_ru } from '../data/guides.ru';
import { guides as guides_uk } from '../data/guides.uk';
import { guides as guides_sr } from '../data/guides.sr';
import { guides as guides_hr } from '../data/guides.hr';
import { guides as guides_bs } from '../data/guides.bs';
import { guides as guides_gsw } from '../data/guides.gsw';
import { guides as guides_barit } from '../data/guides.bar-it';

export type Card = { h: string; simple: string; expert: string };

export type Guides = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  allH: string; // screen-reader heading of the cards
  migrate: Card;
  read: string;
  devices: Card;
  capture: Card;
  laterSimple: string; // under a guide that is not published yet
  laterExpert: string;
  newH: string;
  newHtml: string[]; // Simple list; hold {demo}, {folders}, {download}
  links: { demo: string; folders: string; download: string };
  endHeadline: string;
  endSecondary: string;
};

export const guides: Dict<Guides> = {
  en: {
    title: 'Octapse guides',
    description: 'Keep your notes on every device, capture in one step, or bring notes from another app.',
    kicker: 'Guides',
    h1: 'Guides',
    ledeSimple: 'Short pages that walk you through one thing at a time. Each one matches the Octapse you can download, so a guide appears once the part it explains is ready.',
    ledeExpert: 'Short, practical pages. Each one describes Octapse as it is in the current release.',
    allH: 'All guides',
    migrate: { h: 'Coming from another app', simple: 'Use the files you already have, or save a copy of your notes from another app and open it.', expert: 'Open your vault folder as it is, or bring a Markdown export.' },
    read: 'Read →',
    devices: { h: 'Your notes on every device', simple: 'Have the same notes on your phone, tablet and computer.', expert: 'Keep one notes folder on your phone, tablet and computer.' },
    capture: { h: 'Quick capture', simple: 'Write down a thought in one step. It goes into one note, your inbox, to sort out later.', expert: 'Write a thought into your inbox note in one step.' },
    laterSimple: 'Comes with the version it explains.',
    laterExpert: 'Published with the release that it describes.',
    newH: 'New to Octapse?',
    newHtml: [
      'See how it feels first: the {demo} runs in your browser, with nothing to install.',
      'Start from something that already works: download one of the {folders} and open it.',
      'Ready to install? The {download} helps you pick the right file for your device.',
    ],
    links: { demo: 'interactive demo', folders: 'example folders', download: 'download page' },
    endHeadline: 'Want to try Octapse right now?',
    endSecondary: 'Open interactive demo',
  },
  de: {
    title: 'Octapse-Anleitungen',
    description: 'Hab deine Notizen auf jedem Gerät, erfasse Gedanken in einem Schritt oder bring Notizen aus einer anderen App mit.',
    kicker: 'Anleitungen',
    h1: 'Anleitungen',
    ledeSimple: 'Kurze Seiten, die dich durch eine Sache nach der anderen führen. Jede passt zu dem Octapse, das du herunterladen kannst. Eine Anleitung erscheint also erst, wenn der Teil fertig ist, den sie erklärt.',
    ledeExpert: 'Kurze, praktische Seiten. Jede beschreibt Octapse so, wie es in der aktuellen Version ist.',
    allH: 'Alle Anleitungen',
    migrate: { h: 'Umstieg von einer anderen App', simple: 'Nutze die Dateien, die du schon hast, oder speichere eine Kopie deiner Notizen aus einer anderen App und öffne sie.', expert: 'Öffne deinen bestehenden Notizordner, wie er ist, oder bring einen Markdown-Export mit.' },
    read: 'Lesen →',
    devices: { h: 'Deine Notizen auf jedem Gerät', simple: 'Hab dieselben Notizen auf Handy, Tablet und Computer.', expert: 'Führe einen einzigen Notizordner auf Handy, Tablet und Computer.' },
    capture: { h: 'Schnellerfassung', simple: 'Schreib einen Gedanken in einem Schritt auf. Er landet in einer einzigen Notiz, deinem Eingang, und du sortierst ihn später.', expert: 'Erfasse einen Gedanken in einem Schritt in deiner Eingangsnotiz.' },
    laterSimple: 'Kommt mit der Version, die sie erklärt.',
    laterExpert: 'Erscheint mit dem Release, das sie beschreibt.',
    newH: 'Neu bei Octapse?',
    newHtml: [
      'Sieh dir zuerst an, wie es sich anfühlt: Die {demo} läuft in deinem Browser, ganz ohne Installation.',
      'Starte mit etwas, das schon funktioniert: Lade einen der {folders} herunter und öffne ihn.',
      'Bereit zum Installieren? Die {download} hilft dir, die richtige Datei für dein Gerät zu wählen.',
    ],
    links: { demo: 'interaktive Demo', folders: 'Beispielordner', download: 'Download-Seite' },
    endHeadline: 'Willst du Octapse gleich ausprobieren?',
    endSecondary: 'Interaktive Demo öffnen',
  },
  it: {
    title: 'Guide di Octapse',
    description: 'Tieni le note su ogni dispositivo, cattura un pensiero in un solo passaggio o porta le note da un’altra app.',
    kicker: 'Guide',
    h1: 'Guide',
    ledeSimple: 'Pagine brevi che ti accompagnano in una cosa alla volta. Ognuna corrisponde all’Octapse che puoi scaricare, quindi una guida compare quando la parte che spiega è pronta.',
    ledeExpert: 'Pagine brevi e pratiche. Ognuna descrive Octapse com’è nella versione attuale.',
    allH: 'Tutte le guide',
    migrate: { h: 'Da un’altra app', simple: 'Usa i file che hai già, oppure salva una copia delle tue note da un’altra app e aprila.', expert: 'Apri la tua cartella delle note così com’è, oppure porta un’esportazione Markdown.' },
    read: 'Leggi →',
    devices: { h: 'Le tue note su ogni dispositivo', simple: 'Le stesse note sul telefono, sul tablet e sul computer.', expert: 'Tieni un’unica cartella delle note su telefono, tablet e computer.' },
    capture: { h: 'Cattura rapida', simple: 'Scrivi un pensiero in un solo passaggio. Finisce in una sola nota, la Posta in arrivo, da sistemare dopo.', expert: 'Cattura un pensiero nella nota Posta in arrivo in un solo passaggio.' },
    laterSimple: 'Arriva con la versione che spiega.',
    laterExpert: 'Pubblicata con la release che descrive.',
    newH: 'Prima volta con Octapse?',
    newHtml: [
      'Prima scopri come funziona: la {demo} gira nel browser, senza installare nulla.',
      'Parti da qualcosa che funziona già: scarica una delle {folders} e aprila.',
      'Vuoi installarlo? La {download} ti aiuta a scegliere il file giusto per il tuo dispositivo.',
    ],
    links: { demo: 'demo interattiva', folders: 'cartelle di esempio', download: 'pagina di download' },
    endHeadline: 'Vuoi provare Octapse subito?',
    endSecondary: 'Apri la demo interattiva',
  },
  sq: {
    title: 'Udhëzuesit e Octapse',
    description: 'Mbani shënimet tuaja në çdo pajisje, shkruani shpejt një mendim me një hap, ose sillni shënime nga një aplikacion tjetër.',
    kicker: 'Udhëzuesit',
    h1: 'Udhëzuesit',
    ledeSimple: 'Faqe të shkurtra që ju udhëheqin hap pas hapi, një gjë në një kohë. Secila përputhet me Octapse që mund të shkarkoni, ndaj një udhëzues shfaqet kur pjesa që shpjegon është gati.',
    ledeExpert: 'Faqe të shkurtra dhe praktike. Secila e përshkruan Octapse ashtu siç është në versionin aktual.',
    allH: 'Të gjithë udhëzuesit',
    migrate: { h: 'Nga një aplikacion tjetër', simple: 'Përdorni skedarët që keni tashmë, ose ruani një kopje të shënimeve tuaja nga një aplikacion tjetër dhe hapeni.', expert: 'Hapni dosjen e shënimeve tuaja ashtu siç është, ose sillni një eksportim Markdown.' },
    read: 'Lexoni →',
    devices: { h: 'Shënimet tuaja në çdo pajisje', simple: 'Të njëjtat shënime në telefon, tablet dhe kompjuter.', expert: 'Mbani një dosje të vetme shënimesh në telefon, tablet dhe kompjuter.' },
    capture: { h: 'Shënim i shpejtë', simple: 'Shkruani një mendim me një hap të vetëm. Shkon në një shënim të vetëm, në kutinë hyrëse, për ta rregulluar më vonë.', expert: 'Hidhni shpejt një mendim në shënimin e kutisë hyrëse me një hap.' },
    laterSimple: 'Vjen bashkë me versionin që shpjegon.',
    laterExpert: 'Publikohet me versionin që përshkruan.',
    newH: 'I ri në Octapse?',
    newHtml: [
      'Shihni fillimisht si duket: {demo} punon në shfletuesin tuaj, pa instaluar asgjë.',
      'Nisni nga diçka që punon tashmë: shkarkoni një nga {folders} dhe hapeni.',
      'Gati për instalim? Shihni {download}: ju ndihmon të zgjidhni skedarin e duhur për pajisjen tuaj.',
    ],
    links: { demo: 'demoja interaktive', folders: 'dosjet shembull', download: 'faqen e shkarkimit' },
    endHeadline: 'Doni ta provoni Octapse tani?',
    endSecondary: 'Hapni demon interaktive',
  },
  zh: {
    title: 'Octapse 指南',
    description: '在每台设备上使用你的笔记，一步完成速记，或从其他应用迁移笔记。',
    kicker: '指南',
    h1: '指南',
    ledeSimple: '简短的页面，一次带你完成一件事。每篇指南都对应你能下载的 Octapse，所以它讲解的部分准备好之后，指南才会出现。',
    ledeExpert: '简短、实用的页面。每篇都按当前版本描述 Octapse。',
    allH: '全部指南',
    migrate: { h: '从其他应用迁移', simple: '直接使用你已有的文件，或者从其他应用保存一份笔记副本，再打开它。', expert: '按原样打开你的笔记库文件夹，或者带上一份 Markdown 导出。' },
    read: '阅读 →',
    devices: { h: '在每台设备上使用你的笔记', simple: '手机、平板和电脑上都有同样的笔记。', expert: '在手机、平板和电脑上保留同一个笔记文件夹。' },
    capture: { h: '速记', simple: '一步写下一个想法。它会进入同一条笔记，也就是你的收集箱，之后再整理。', expert: '一步把想法写进你的收集箱笔记。' },
    laterSimple: '随它讲解的那个版本一起推出。',
    laterExpert: '随它描述的版本一同发布。',
    newH: '第一次用 Octapse？',
    newHtml: [
      '先看看用起来怎么样：{demo}在浏览器里运行，无需安装任何东西。',
      '从现成可用的内容开始：下载一个{folders}并打开它。',
      '准备好安装了？{download}帮你为自己的设备选对文件。',
    ],
    links: { demo: '交互式演示', folders: '示例文件夹', download: '下载页面' },
    endHeadline: '想现在就试试 Octapse？',
    endSecondary: '打开交互式演示',
  },
  fr: guides_fr,
  es: guides_es,
  pt: guides_pt,
  pl: guides_pl,
  cs: guides_cs,
  tr: guides_tr,
  ja: guides_ja,
  ru: guides_ru,
  uk: guides_uk,
  sr: guides_sr,
  hr: guides_hr,
  bs: guides_bs,
  gsw: guides_gsw,
  'bar-it': guides_barit,
};
