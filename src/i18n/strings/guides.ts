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
  compare: { h: string; text: string }; // the card of /guides/compare (gates.comparison); {n} = how many other apps
  devIntro: string;
  devSteps: string[];
  devClash: string;
  devExpertHtml: string;
  newH: string;
  newHtml: string[]; // Simple list; hold {demo}, {folders}, {download}
  links: { demo: string; folders: string; download: string };
  endHeadline: string;
  endSecondary: string;
};

export const guides: Dict<Guides> = {
  en: {
    title: 'Octapse guides',
    description: 'Have the same notes on your phone, tablet and computer. Use the files you already have, or save a copy of your notes from another app and open it.',
    kicker: 'Guides',
    h1: 'Guides',
    ledeSimple: 'Short pages that walk you through one thing at a time. Each one matches the Octapse you can download, so a guide appears once the part it explains is ready.',
    ledeExpert: 'Short, practical pages. Each one describes Octapse as it is in the current release.',
    allH: 'All guides',
    migrate: { h: 'Coming from another app', simple: 'Use the files you already have, or save a copy of your notes from another app and open it.', expert: 'Open your vault folder as it is, or bring a Markdown export.' },
    compare: { h: 'Octapse beside other note apps', text: 'Where {n} other note apps keep your notes, how they sync and what they export, with a source for every statement.' },
    read: 'Read →',
    devices: { h: 'Your notes on every device', simple: 'Have the same notes on your phone, tablet and computer.', expert: 'Keep one notes folder on your phone, tablet and computer.' },
    devIntro: 'Your notes are ordinary files, so any app that keeps a folder the same on two devices can carry them. Octapse needs no account for this.',
    devSteps: ['On the phone, keep your notes in a folder you choose, not in the app’s private storage. Other apps cannot see that one.', 'Install a folder-sync app on both devices and let it share the notes folder.', 'Start with the device that already has the notes. On the other one, leave the folder empty until the sync has finished.', 'Open the folder in Octapse on both devices. On the phone, Octapse looks for changes when you come back to the app or refresh the notes folder.'],
    devClash: 'If you change the same note on both devices at the same time, most sync apps keep both versions as two files. Open both, copy over what you want to keep, then delete the extra one.',
    devExpertHtml: 'Let the sync app skip <code>*.octapse-tmp</code> and <code>*.octapse-move</code>, the short-lived files written while saving. The search index is never in the folder.',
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
    description: 'Hab dieselben Notizen auf Handy, Tablet und Computer. Nutze die Dateien, die du schon hast, oder speichere eine Kopie deiner Notizen aus einer anderen App und öffne sie.',
    kicker: 'Anleitungen',
    h1: 'Anleitungen',
    ledeSimple: 'Kurze Seiten, die dich durch eine Sache nach der anderen führen. Jede passt zu dem Octapse, das du herunterladen kannst. Eine Anleitung erscheint also erst, wenn der Teil fertig ist, den sie erklärt.',
    ledeExpert: 'Kurze, praktische Seiten. Jede beschreibt Octapse so, wie es in der aktuellen Version ist.',
    allH: 'Alle Anleitungen',
    migrate: { h: 'Umstieg von einer anderen App', simple: 'Nutze die Dateien, die du schon hast, oder speichere eine Kopie deiner Notizen aus einer anderen App und öffne sie.', expert: 'Öffne deinen bestehenden Notizordner, wie er ist, oder bring einen Markdown-Export mit.' },
    compare: { h: 'Octapse neben anderen Notiz-Apps', text: 'Wo {n} andere Notiz-Apps deine Notizen aufbewahren, wie sie synchronisieren und was sie exportieren, mit einer Quelle zu jeder Aussage. Auf Englisch.' },
    read: 'Lesen →',
    devices: { h: 'Deine Notizen auf jedem Gerät', simple: 'Hab dieselben Notizen auf Handy, Tablet und Computer.', expert: 'Führe einen einzigen Notizordner auf Handy, Tablet und Computer.' },
    devIntro: 'Deine Notizen sind normale Dateien. Deshalb kann jede App sie übertragen, die einen Ordner auf zwei Geräten gleich hält. Octapse braucht dafür kein Konto.',
    devSteps: ['Lege deine Notizen am Handy in einen Ordner, den du auswählst, nicht in den privaten App-Speicher. Den können andere Apps nicht sehen.', 'Installiere auf beiden Geräten eine App, die Ordner synchronisiert, und gib den Notizordner darin frei.', 'Beginne mit dem Gerät, auf dem die Notizen schon liegen. Auf dem anderen bleibt der Ordner leer, bis die Synchronisierung fertig ist.', 'Öffne den Ordner auf beiden Geräten in Octapse. Am Handy sucht Octapse nach Änderungen, wenn du zur App zurückkehrst oder den Notizordner aktualisierst.'],
    devClash: 'Wenn du dieselbe Notiz gleichzeitig auf beiden Geräten änderst, behalten die meisten Sync-Apps beide Fassungen als zwei Dateien. Öffne beide, übernimm, was du behalten willst, und lösche dann die überzählige.',
    devExpertHtml: 'Lass die Sync-App <code>*.octapse-tmp</code> und <code>*.octapse-move</code> auslassen, die kurzlebigen Dateien beim Speichern. Der Suchindex liegt nie im Ordner.',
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
    description: 'Le stesse note sul telefono, sul tablet e sul computer. Usa i file che hai già, oppure salva una copia delle tue note da un’altra app e aprila.',
    kicker: 'Guide',
    h1: 'Guide',
    ledeSimple: 'Pagine brevi che ti accompagnano in una cosa alla volta. Ognuna corrisponde all’Octapse che puoi scaricare, quindi una guida compare quando la parte che spiega è pronta.',
    ledeExpert: 'Pagine brevi e pratiche. Ognuna descrive Octapse com’è nella versione attuale.',
    allH: 'Tutte le guide',
    migrate: { h: 'Da un’altra app', simple: 'Usa i file che hai già, oppure salva una copia delle tue note da un’altra app e aprila.', expert: 'Apri la tua cartella delle note così com’è, oppure porta un’esportazione Markdown.' },
    compare: { h: 'Octapse accanto ad altre app di note', text: 'Dove {n} altre app conservano le tue note, come le sincronizzano e che cosa esportano, con una fonte per ogni affermazione. In inglese.' },
    read: 'Leggi →',
    devices: { h: 'Le tue note su ogni dispositivo', simple: 'Le stesse note sul telefono, sul tablet e sul computer.', expert: 'Tieni un’unica cartella delle note su telefono, tablet e computer.' },
    devIntro: 'Le tue note sono normali file, quindi può trasferirle qualsiasi app che tiene una cartella uguale su due dispositivi. A Octapse non serve un account per questo.',
    devSteps: ['Sul telefono tieni le note in una cartella scelta da te, non nella memoria privata dell’app: le altre app non possono vederla.', 'Installa su entrambi i dispositivi un’app che sincronizza le cartelle e condividi la cartella delle note.', 'Comincia dal dispositivo che ha già le note. Sull’altro lascia la cartella vuota finché la sincronizzazione non è finita.', 'Apri la cartella in Octapse su entrambi i dispositivi. Sul telefono Octapse cerca le modifiche quando torni all’app o aggiorni la cartella delle note.'],
    devClash: 'Se modifichi la stessa nota su entrambi i dispositivi nello stesso momento, quasi tutte le app di sincronizzazione tengono le due versioni come due file. Aprili, copia ciò che vuoi tenere e poi elimina quello in più.',
    devExpertHtml: 'Fai ignorare all’app di sincronizzazione <code>*.octapse-tmp</code> e <code>*.octapse-move</code>, i file temporanei del salvataggio. L’indice di ricerca non è mai nella cartella.',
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
    description: 'Të njëjtat shënime në telefon, tablet dhe kompjuter. Përdorni skedarët që keni tashmë, ose ruani një kopje të shënimeve tuaja nga një aplikacion tjetër dhe hapeni.',
    kicker: 'Udhëzuesit',
    h1: 'Udhëzuesit',
    ledeSimple: 'Faqe të shkurtra që ju udhëheqin hap pas hapi, një gjë në një kohë. Secila përputhet me Octapse që mund të shkarkoni, ndaj një udhëzues shfaqet kur pjesa që shpjegon është gati.',
    ledeExpert: 'Faqe të shkurtra dhe praktike. Secila e përshkruan Octapse ashtu siç është në versionin aktual.',
    allH: 'Të gjithë udhëzuesit',
    migrate: { h: 'Nga një aplikacion tjetër', simple: 'Përdorni skedarët që keni tashmë, ose ruani një kopje të shënimeve tuaja nga një aplikacion tjetër dhe hapeni.', expert: 'Hapni dosjen e shënimeve tuaja ashtu siç është, ose sillni një eksportim Markdown.' },
    compare: { h: 'Octapse pranë aplikacioneve të tjera të shënimeve', text: 'Ku i ruajnë shënimet e tua {n} aplikacione të tjera, si i sinkronizojnë dhe çfarë eksportojnë, me burim për çdo pohim. Në anglisht.' },
    read: 'Lexoni →',
    devices: { h: 'Shënimet tuaja në çdo pajisje', simple: 'Të njëjtat shënime në telefon, tablet dhe kompjuter.', expert: 'Mbani një dosje të vetme shënimesh në telefon, tablet dhe kompjuter.' },
    devIntro: 'Shënimet tuaja janë skedarë të zakonshëm, prandaj mund t’i bartë çdo aplikacion që e mban një dosje njësoj në dy pajisje. Octapse nuk kërkon llogari për këtë.',
    devSteps: ['Në telefon, mbajini shënimet në një dosje që e zgjidhni vetë, jo në hapësirën private të aplikacionit. Atë nuk e shohin aplikacionet e tjera.', 'Instaloni në të dyja pajisjet një aplikacion që sinkronizon dosje dhe ndani me të dosjen e shënimeve.', 'Filloni me pajisjen që i ka tashmë shënimet. Në tjetrën, lëreni dosjen bosh derisa të mbarojë sinkronizimi.', 'Hapeni dosjen në Octapse në të dyja pajisjet. Në telefon, Octapse kërkon ndryshime kur ktheheni te aplikacioni ose rifreskoni dosjen e shënimeve.'],
    devClash: 'Nëse e ndryshoni të njëjtin shënim në të dyja pajisjet në të njëjtën kohë, shumica e aplikacioneve të sinkronizimit i ruajnë të dy versionet si dy skedarë. Hapini, kopjoni çfarë doni të mbani dhe pastaj fshijeni atë të tepërt.',
    devExpertHtml: 'Bëni që aplikacioni i sinkronizimit t’i anashkalojë <code>*.octapse-tmp</code> dhe <code>*.octapse-move</code>, skedarët e përkohshëm të ruajtjes. Indeksi i kërkimit nuk është kurrë në dosje.',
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
    description: '手机、平板和电脑上都有同样的笔记。直接使用你已有的文件，或者从其他应用保存一份笔记副本，再打开它。',
    kicker: '指南',
    h1: '指南',
    ledeSimple: '简短的页面，一次带你完成一件事。每篇指南都对应你能下载的 Octapse，所以它讲解的部分准备好之后，指南才会出现。',
    ledeExpert: '简短、实用的页面。每篇都按当前版本描述 Octapse。',
    allH: '全部指南',
    migrate: { h: '从其他应用迁移', simple: '直接使用你已有的文件，或者从其他应用保存一份笔记副本，再打开它。', expert: '按原样打开你的笔记库文件夹，或者带上一份 Markdown 导出。' },
    compare: { h: 'Octapse 与其他笔记应用', text: '另外 {n} 款笔记应用把笔记存在哪里、如何同步、能导出什么，每条说明都附来源。英文页面。' },
    read: '阅读 →',
    devices: { h: '在每台设备上使用你的笔记', simple: '手机、平板和电脑上都有同样的笔记。', expert: '在手机、平板和电脑上保留同一个笔记文件夹。' },
    devIntro: '你的笔记是普通文件，因此任何能让两台设备上的文件夹保持一致的应用都可以传送它们。Octapse 不需要为此注册账号。',
    devSteps: ['在手机上，把笔记放在你自己选择的文件夹里，不要放在应用的私有存储中，因为其他应用看不到那里。', '在两台设备上安装一款文件夹同步应用，并共享笔记文件夹。', '从已有笔记的那台设备开始。在另一台设备上，先让文件夹保持为空，直到同步完成。', '在两台设备上用 Octapse 打开该文件夹。在手机上，当你回到应用或刷新笔记文件夹时，Octapse 会查找更改。'],
    devClash: '如果你同时在两台设备上修改同一篇笔记，大多数同步应用会把两个版本保存为两个文件。打开它们，复制要保留的内容，然后删除多余的那个。',
    devExpertHtml: '让同步应用忽略 <code>*.octapse-tmp</code> 和 <code>*.octapse-move</code>，它们是保存时短暂存在的文件。搜索索引从不放在该文件夹中。',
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
