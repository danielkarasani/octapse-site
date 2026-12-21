// Strings of /migrate in every language (src/i18n/index.ts). Fields ending in Html may hold <code> and <a> and are
// rendered with set:html; {folders} is the link to the example folders, filled in by the page. The app cards
// (gates.appNames) take name and English summary from src/data/apps.ts; German, Italian, Albanian and Chinese summaries sit here,
// keyed by slug. The per-app guide pages stay English. Terms: the app's glossary, then src/i18n/GLOSSARY.md.
import type { Dict } from '../index';
import { migrate as migrate_fr } from '../data/migrate.fr';
import { migrate as migrate_es } from '../data/migrate.es';
import { migrate as migrate_pt } from '../data/migrate.pt';
import { migrate as migrate_pl } from '../data/migrate.pl';
import { migrate as migrate_cs } from '../data/migrate.cs';
import { migrate as migrate_tr } from '../data/migrate.tr';
import { migrate as migrate_ja } from '../data/migrate.ja';
import { migrate as migrate_ru } from '../data/migrate.ru';
import { migrate as migrate_uk } from '../data/migrate.uk';
import { migrate as migrate_sr } from '../data/migrate.sr';
import { migrate as migrate_hr } from '../data/migrate.hr';
import { migrate as migrate_bs } from '../data/migrate.bs';
import { migrate as migrate_gsw } from '../data/migrate.gsw';
import { migrate as migrate_barit } from '../data/migrate.bar-it';

export type Migrate = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  pathsH: string; // screen-reader heading of the two cards
  option: string; // card label, {n} = 1 or 2
  oneSimpleH: string;
  oneExpertH: string;
  oneSimple: string;
  oneExpert: string;
  twoSimpleH: string;
  twoExpertH: string;
  twoSimple: string;
  twoExpert: string;
  knowH: string;
  knowHtml: string[]; // Simple "Good to know" list; the last holds {folders}
  folders: string; // link text of {folders}
  appsH: string;
  appsSub: string;
  readGuide: string;
  summaries: Record<string, string>; // card text by app slug; English: src/data/apps.ts
  trademark: string; // English: trademarkNotice in src/data/apps.ts
  endHeadline: string;
  endSecondary: string;
};

export const migrate: Dict<Migrate> = {
  en: {
    title: 'Switch to Octapse | Bring your notes',
    description: 'Open an existing Markdown notes folder as it is, or bring Markdown exports from another app.',
    kicker: 'Migrate',
    h1: 'Bring your folder. Keep your files.',
    ledeSimple: 'Octapse reads ordinary files in a folder you choose. If your notes are already files, just open that folder. If they live inside another app, save a copy of them first.',
    ledeExpert: 'Octapse works on plain Markdown files in a folder you choose. There is nothing to import into: point it at your notes, or at an export from another app.',
    pathsH: 'Two ways in',
    option: 'Option {n}',
    oneSimpleH: 'Your notes are already files',
    oneExpertH: 'You already have Markdown files',
    oneSimple: 'Choose that folder when Octapse starts for the first time. Octapse leaves every file as it is until you edit it, and then changes only what you typed.',
    oneExpert: 'Pick the folder on the Welcome screen. Octapse changes no file until you edit one, and then only what you changed.',
    twoSimpleH: 'Your notes are inside another app',
    twoExpertH: 'Your notes are in another app',
    twoSimple: 'Most note apps can save a copy of your notes (often called “export”). Choose Markdown, save the copy into an empty folder, then open that folder in Octapse. Links and pictures come along as far as the other app includes them in the copy.',
    twoExpert: 'Export them as Markdown into an empty folder, then open that folder. Folders stay folders; links and attachments keep working where the export keeps them.',
    knowH: 'Good to know',
    knowHtml: [
      'Saving a copy changes nothing in the other app. Your notes there stay as they are.',
      'Files whose names end in <code>.md</code> are Markdown: ordinary text with a little formatting, such as <code>#</code> in front of a heading.',
      'If the copy arrives as a <code>.zip</code> file, unzip it first, then open the folder inside.',
      'Want to look around first? Start from one of the {folders}.',
    ],
    folders: 'example folders',
    appsH: 'Coming from another app',
    appsSub: 'Short guides, each checked against the current release.',
    readGuide: 'Read the guide →',
    summaries: {},
    trademark: 'Each named product is a trademark of its owner. Octapse is not affiliated with any of them.',
    endHeadline: 'Ready to try it on your own notes folder?',
    endSecondary: 'Explore all features',
  },
  de: {
    title: 'Umsteigen auf Octapse | Nimm deine Notizen mit',
    description: 'Öffne einen bestehenden Markdown-Notizordner so, wie er ist, oder bring Markdown-Exporte aus einer anderen App mit.',
    kicker: 'Umsteigen',
    h1: 'Bring deinen Ordner mit. Behalte deine Dateien.',
    ledeSimple: 'Octapse liest gewöhnliche Dateien in einem Ordner deiner Wahl. Sind deine Notizen schon Dateien, öffne einfach diesen Ordner. Stecken sie in einer anderen App, speichere zuerst eine Kopie davon.',
    ledeExpert: 'Octapse arbeitet mit einfachen Markdown-Dateien in einem Ordner deiner Wahl. Importiert wird nichts: Zeig Octapse deine Notizen oder einen Export aus einer anderen App.',
    pathsH: 'Zwei Wege zu Octapse',
    option: 'Option {n}',
    oneSimpleH: 'Deine Notizen sind schon Dateien',
    oneExpertH: 'Du hast schon Markdown-Dateien',
    oneSimple: 'Wähl diesen Ordner, wenn Octapse zum ersten Mal startet. Octapse lässt jede Datei, wie sie ist, bis du sie bearbeitest, und ändert dann nur, was du getippt hast.',
    oneExpert: 'Wähl den Ordner im Startbildschirm (Welcome). Octapse ändert keine Datei, bis du eine bearbeitest, und dann nur, was du geändert hast.',
    twoSimpleH: 'Deine Notizen stecken in einer anderen App',
    twoExpertH: 'Deine Notizen sind in einer anderen App',
    twoSimple: 'Die meisten Notiz-Apps können eine Kopie deiner Notizen speichern (oft „Export“ genannt). Wähl Markdown, speichere die Kopie in einen leeren Ordner und öffne diesen Ordner dann in Octapse. Links und Bilder kommen mit, soweit die andere App sie in die Kopie aufnimmt.',
    twoExpert: 'Exportiere sie als Markdown in einen leeren Ordner und öffne dann diesen Ordner. Ordner bleiben Ordner; Links und Anhänge funktionieren weiter, soweit der Export sie erhält.',
    knowH: 'Gut zu wissen',
    knowHtml: [
      'Eine Kopie zu speichern ändert nichts in der anderen App. Deine Notizen dort bleiben, wie sie sind.',
      'Dateien, deren Name auf <code>.md</code> endet, sind Markdown: gewöhnlicher Text mit ein wenig Formatierung, etwa <code>#</code> vor einer Überschrift.',
      'Kommt die Kopie als <code>.zip</code>-Datei, entpacke sie zuerst und öffne dann den Ordner darin.',
      'Willst du dich erst umsehen? Fang mit einem der {folders} an.',
    ],
    folders: 'Beispielordner',
    appsH: 'Umstieg von einer anderen App',
    appsSub: 'Kurze Anleitungen, jede mit der aktuellen Version geprüft.',
    readGuide: 'Anleitung lesen (Englisch) →',
    summaries: {
      obsidian: 'Öffne deinen Notizordner so, wie er ist.',
      logseq: 'Öffne einen dateibasierten Graphen direkt.',
      joplin: 'Exportiere als Markdown und öffne dann den Ordner.',
      upnote: 'Exportiere als Markdown und öffne dann den Ordner.',
      bear: 'Exportiere Notizen als Markdown mit Anhängen.',
      'apple-notes': 'Exportiere als Markdown oder füge den Text ein.',
    },
    trademark: 'Jedes genannte Produkt ist eine Marke seines Inhabers. Octapse ist mit keinem von ihnen verbunden.',
    endHeadline: 'Bereit, es mit deinem eigenen Notizordner auszuprobieren?',
    endSecondary: 'Alle Funktionen entdecken',
  },
  it: {
    title: 'Passa a Octapse | Porta con te le tue note',
    description: 'Apri così com’è una cartella di note Markdown che hai già, oppure porta le esportazioni Markdown da un’altra app.',
    kicker: 'Migrazione',
    h1: 'Porta la tua cartella. Tieni i tuoi file.',
    ledeSimple: 'Octapse legge file normali in una cartella che scegli tu. Se le tue note sono già file, apri semplicemente quella cartella. Se sono dentro un’altra app, salvane prima una copia.',
    ledeExpert: 'Octapse lavora su file Markdown semplici in una cartella che scegli tu. Non c’è nulla da importare: indicagli le tue note, o un’esportazione da un’altra app.',
    pathsH: 'Due modi per iniziare',
    option: 'Opzione {n}',
    oneSimpleH: 'Le tue note sono già file',
    oneExpertH: 'Hai già dei file Markdown',
    oneSimple: 'Scegli quella cartella quando avvii Octapse per la prima volta. Octapse lascia ogni file com’è finché non lo modifichi, e poi cambia solo ciò che hai scritto.',
    oneExpert: 'Scegli la cartella nella schermata iniziale (Welcome). Octapse non cambia nessun file finché non ne modifichi uno, e poi solo ciò che hai cambiato.',
    twoSimpleH: 'Le tue note sono dentro un’altra app',
    twoExpertH: 'Le tue note sono in un’altra app',
    twoSimple: 'La maggior parte delle app per le note può salvare una copia delle tue note (spesso chiamata «esportazione»). Scegli Markdown, salva la copia in una cartella vuota, poi apri quella cartella in Octapse. Link e immagini arrivano anche loro, nella misura in cui l’altra app li include nella copia.',
    twoExpert: 'Esportale in Markdown in una cartella vuota, poi apri quella cartella. Le cartelle restano cartelle; link e allegati continuano a funzionare dove l’esportazione li conserva.',
    knowH: 'Buono a sapersi',
    knowHtml: [
      'Salvare una copia non cambia nulla nell’altra app. Le tue note lì restano come sono.',
      'I file il cui nome finisce con <code>.md</code> sono Markdown: testo normale con un po’ di formattazione, come <code>#</code> davanti a un titolo.',
      'Se la copia arriva come file <code>.zip</code>, prima estraila, poi apri la cartella che contiene.',
      'Vuoi prima dare un’occhiata? Parti da una delle {folders}.',
    ],
    folders: 'cartelle di esempio',
    appsH: 'Da un’altra app',
    appsSub: 'Guide brevi, ognuna verificata sulla versione attuale.',
    readGuide: 'Leggi la guida (in inglese) →',
    summaries: {
      obsidian: 'Apri la cartella del tuo vault così com’è.',
      logseq: 'Apri direttamente un grafo basato su file.',
      joplin: 'Esporta in Markdown, poi apri la cartella.',
      upnote: 'Esporta in Markdown, poi apri la cartella.',
      bear: 'Esporta le note in Markdown con gli allegati.',
      'apple-notes': 'Esporta in Markdown, oppure incolla.',
    },
    trademark: 'Ogni prodotto citato è un marchio del rispettivo titolare. Octapse non è affiliato a nessuno di essi.',
    endHeadline: 'Vuoi provarlo con la tua cartella delle note?',
    endSecondary: 'Scopri tutte le funzioni',
  },
  sq: {
    title: 'Kaloni në Octapse | Merrni shënimet me vete',
    description: 'Hapni ashtu siç është një dosje ekzistuese me shënime Markdown, ose sillni eksportime Markdown nga një aplikacion tjetër.',
    kicker: 'Kalimi',
    h1: 'Sillni dosjen tuaj. Mbani skedarët tuaj.',
    ledeSimple: 'Octapse lexon skedarë të zakonshëm në një dosje që zgjidhni ju. Nëse shënimet tuaja janë tashmë skedarë, thjesht hapni atë dosje. Nëse ndodhen brenda një aplikacioni tjetër, ruani fillimisht një kopje të tyre.',
    ledeExpert: 'Octapse punon me skedarë të thjeshtë Markdown në një dosje që zgjidhni ju. Nuk ka ku të importohet asgjë: drejtojeni te shënimet tuaja, ose te një eksportim nga një aplikacion tjetër.',
    pathsH: 'Dy mënyra për të nisur',
    option: 'Mundësia {n}',
    oneSimpleH: 'Shënimet tuaja janë tashmë skedarë',
    oneExpertH: 'Keni tashmë skedarë Markdown',
    oneSimple: 'Zgjidhni atë dosje kur e nisni Octapse për herë të parë. Octapse e lë çdo skedar ashtu siç është derisa ta redaktoni, dhe pastaj ndryshon vetëm atë që keni shkruar.',
    oneExpert: 'Zgjidhni dosjen në ekranin e mirëseardhjes (Welcome). Octapse nuk ndryshon asnjë skedar derisa të redaktoni një, dhe pastaj vetëm atë që keni ndryshuar.',
    twoSimpleH: 'Shënimet tuaja janë brenda një aplikacioni tjetër',
    twoExpertH: 'Shënimet tuaja janë në një aplikacion tjetër',
    twoSimple: 'Shumica e aplikacioneve të shënimeve mund të ruajnë një kopje të shënimeve tuaja (shpesh quhet „eksportim“). Zgjidhni Markdown, ruajeni kopjen në një dosje bosh, pastaj hapeni atë dosje në Octapse. Lidhjet dhe figurat vijnë bashkë me to, për aq sa aplikacioni tjetër i përfshin në kopje.',
    twoExpert: 'Eksportojini si Markdown në një dosje bosh, pastaj hapni atë dosje. Dosjet mbeten dosje; lidhjet dhe bashkëngjitjet vazhdojnë të punojnë aty ku eksportimi i ruan.',
    knowH: 'Mirë ta dini',
    knowHtml: [
      'Ruajtja e një kopjeje nuk ndryshon asgjë në aplikacionin tjetër. Shënimet tuaja atje mbeten siç janë.',
      'Skedarët, emri i të cilëve mbaron me <code>.md</code>, janë Markdown: tekst i zakonshëm me pak formatim, si <code>#</code> para një titulli.',
      'Nëse kopja vjen si skedar <code>.zip</code>, fillimisht shpaketojeni, pastaj hapni dosjen që ndodhet brenda.',
      'Doni të hidhni një sy më parë? Nisni nga një prej {folders}.',
    ],
    folders: 'dosjeve shembull',
    appsH: 'Nga një aplikacion tjetër',
    appsSub: 'Udhëzues të shkurtër, secili i kontrolluar me versionin aktual.',
    readGuide: 'Lexoni udhëzuesin (në anglisht) →',
    summaries: {
      obsidian: 'Hapni dosjen e shënimeve tuaja ashtu siç është.',
      logseq: 'Hapni drejtpërdrejt një graf të bazuar në skedarë.',
      joplin: 'Eksportoni si Markdown, pastaj hapni dosjen.',
      upnote: 'Eksportoni si Markdown, pastaj hapni dosjen.',
      bear: 'Eksportoni shënimet si Markdown me bashkëngjitjet.',
      'apple-notes': 'Eksportoni si Markdown, ose ngjitini.',
    },
    trademark: 'Çdo produkt i përmendur është markë tregtare e pronarit të vet. Octapse nuk është i lidhur me asnjërin prej tyre.',
    endHeadline: 'Gati ta provoni me dosjen tuaj të shënimeve?',
    endSecondary: 'Shihni të gjitha veçoritë',
  },
  zh: {
    title: '换用 Octapse | 带上你的笔记',
    description: '按原样打开现有的 Markdown 笔记文件夹，或者带上其他应用的 Markdown 导出。',
    kicker: '迁移',
    h1: '带上你的文件夹，保留你的文件。',
    ledeSimple: 'Octapse 读取你所选文件夹里的普通文件。如果你的笔记本来就是文件，直接打开那个文件夹就行。如果它们在另一个应用里，先保存一份副本。',
    ledeExpert: 'Octapse 处理你所选文件夹里的纯 Markdown 文件。不存在“导入到哪里”：把它指向你的笔记，或指向其他应用的导出即可。',
    pathsH: '两种开始方式',
    option: '方式 {n}',
    oneSimpleH: '你的笔记已经是文件',
    oneExpertH: '你已经有 Markdown 文件',
    oneSimple: '第一次启动 Octapse 时选择那个文件夹。在你编辑之前，Octapse 不会改动任何文件；编辑之后，也只改动你输入的内容。',
    oneExpert: '在欢迎页（Welcome）选择文件夹。在你编辑某个文件之前，Octapse 不会改动任何文件；编辑之后，也只改动你修改的部分。',
    twoSimpleH: '你的笔记在另一个应用里',
    twoExpertH: '你的笔记在另一个应用里',
    twoSimple: '大多数笔记应用都能保存一份笔记副本（通常叫“导出”）。选择 Markdown，把副本保存到一个空文件夹，然后在 Octapse 里打开这个文件夹。链接和图片会一起带过来，前提是另一个应用把它们放进了副本。',
    twoExpert: '把笔记以 Markdown 格式导出到一个空文件夹，然后打开这个文件夹。文件夹仍是文件夹；导出保留了的链接和附件，都能照常使用。',
    knowH: '小提示',
    knowHtml: [
      '保存副本不会改动另一个应用里的任何东西。你在那里的笔记保持原样。',
      '文件名以 <code>.md</code> 结尾的文件就是 Markdown：带少量格式的普通文本，例如标题前面的 <code>#</code>。',
      '如果副本是一个 <code>.zip</code> 文件，先解压，再打开里面的文件夹。',
      '想先四处看看？从一个{folders}开始。',
    ],
    folders: '示例文件夹',
    appsH: '从其他应用迁移',
    appsSub: '简短的指南，每篇都已按当前版本核对。',
    readGuide: '阅读指南（英文）→',
    summaries: {
      obsidian: '按原样打开你的笔记库文件夹。',
      logseq: '直接打开基于文件的图谱。',
      joplin: '导出为 Markdown，然后打开文件夹。',
      upnote: '导出为 Markdown，然后打开文件夹。',
      bear: '将笔记连同附件导出为 Markdown。',
      'apple-notes': '导出为 Markdown，或直接粘贴。',
    },
    trademark: '文中提到的每个产品都是其所有者的商标。Octapse 与它们均无关联。',
    endHeadline: '准备好用你自己的笔记文件夹试试了吗？',
    endSecondary: '浏览全部功能',
  },
  fr: migrate_fr,
  es: migrate_es,
  pt: migrate_pt,
  pl: migrate_pl,
  cs: migrate_cs,
  tr: migrate_tr,
  ja: migrate_ja,
  ru: migrate_ru,
  uk: migrate_uk,
  sr: migrate_sr,
  hr: migrate_hr,
  bs: migrate_bs,
  gsw: migrate_gsw,
  'bar-it': migrate_barit,
};
