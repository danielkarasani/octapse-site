// Strings of the parts every page shares: header, footer, the two-button call to action and the closing band.
// Same keys in every language (src/i18n/index.ts). Terms: src/i18n/GLOSSARY.md.
import type { Dict } from '../index';

export type Chrome = {
  home: string; // aria-label of the logo link
  mainNav: string;
  footNav: string;
  nav: Record<string, string>; // header labels, keyed by the English path
  foot: Record<string, string>; // footer labels, keyed by the English path
  depth: string; // aria-label of the Simple/Expert group
  simple: string;
  expert: string;
  toDark: string;
  toLight: string;
  language: string; // aria-label of the language picker
  langList: string; // footer label before the language links
  donate: string;
  noTrack: string;
  helpTranslate: string; // footer link to site.translateUrl
  and: string; // joins the last two platforms: "Linux and Android"
  download: string; // primary button
  downloadFor: string; // the primary button once the visitor's system is known; {os} is replaced
  tryDemo: string;
  tryInteractive: string;
  allDownloads: string; // followed by the platforms in brackets
  noAccount: string;
  available: string; // closing band kicker, followed by the platforms
  endHeadline: string;
  rail: string; // aria-label of the closing band's list
  railFiles: string;
  railOffline: string;
  railNoAccount: string;
  notes: string[]; // the eight note chips of the closing band's graph
  hintSimple: string; // homepage hero line under the headline
  hintExpert: string;
};

export const chrome: Dict<Chrome> = {
  en: {
    home: 'Octapse, home',
    mainNav: 'Main',
    footNav: 'Footer',
    nav: { '/features': 'Features', '/demo': 'Demo', '/download': 'Download', '/migrate': 'Migrate', '/roadmap': 'Roadmap' },
    foot: {
      '/features': 'Features', '/demo': 'Interactive demo', '/download': 'Download', '/migrate': 'Migrate', '/roadmap': 'Roadmap', '/whats-new': "What's new", '/guides': 'Guides', '/support': 'Support', '/contribute': 'Contribute', '/privacy': 'Privacy', '/legal': 'Legal notice',
    },
    depth: 'Explanation depth',
    simple: 'Simple',
    expert: 'Expert',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    language: 'Language',
    langList: 'Language',
    donate: 'Donate',
    noTrack: 'This site uses no cookies and no tracking.',
    helpTranslate: 'Help translate Octapse',
    and: 'and',
    download: 'Download',
    downloadFor: 'Download for {os}',
    tryDemo: 'Try live demo',
    tryInteractive: 'Try interactive demo',
    allDownloads: 'All downloads',
    noAccount: 'No account, works offline',
    available: 'Available for',
    endHeadline: 'Your notes, in your folder, built to stay yours.',
    rail: 'Core guarantees',
    railFiles: 'Plain files you own',
    railOffline: 'Works offline',
    railNoAccount: 'No account or tracking',
    notes: ['Week plan.md', 'Trip to Lisbon', 'Thesis.md', 'Recipes', 'Clients.md', 'Lesson plans', 'Lab notebook', 'Novel draft'],
    hintSimple: 'Plain-English view. For the technical details, switch to Expert at the top of the page.',
    hintExpert: 'Expert view: specifications, PKM, Kanban, Eisenhower, and byte-level file details. Switch to Simple at the top for plain English.',
  },
  de: {
    home: 'Octapse, Startseite',
    mainNav: 'Hauptmenü',
    footNav: 'Fußzeile',
    nav: { '/features': 'Funktionen', '/demo': 'Demo', '/download': 'Download', '/migrate': 'Umsteigen', '/roadmap': 'Roadmap' },
    foot: {
      '/features': 'Funktionen', '/demo': 'Interaktive Demo', '/download': 'Download', '/migrate': 'Umsteigen', '/roadmap': 'Roadmap', '/whats-new': 'Neuigkeiten', '/guides': 'Anleitungen', '/support': 'Support', '/contribute': 'Mitmachen', '/privacy': 'Datenschutz', '/legal': 'Impressum',
    },
    depth: 'Erklärtiefe',
    simple: 'Einfach',
    expert: 'Experte',
    toDark: 'Zum dunklen Design wechseln',
    toLight: 'Zum hellen Design wechseln',
    language: 'Sprache',
    langList: 'Sprache',
    donate: 'Spenden',
    noTrack: 'Diese Website verwendet keine Cookies und kein Tracking.',
    helpTranslate: 'Hilf beim Übersetzen von Octapse',
    and: 'und',
    download: 'Herunterladen',
    downloadFor: 'Für {os} herunterladen',
    tryDemo: 'Demo ausprobieren',
    tryInteractive: 'Interaktive Demo ausprobieren',
    allDownloads: 'Alle Downloads',
    noAccount: 'Kein Konto, funktioniert offline',
    available: 'Erhältlich für',
    endHeadline: 'Deine Notizen, in deinem Ordner. Und sie bleiben deine.',
    rail: 'Grundsätze',
    railFiles: 'Einfache Dateien, die dir gehören',
    railOffline: 'Funktioniert offline',
    railNoAccount: 'Kein Konto, kein Tracking',
    notes: ['Wochenplan.md', 'Reise nach Lissabon', 'Masterarbeit.md', 'Rezepte', 'Kunden.md', 'Unterrichtsplanung', 'Laborbuch', 'Romanentwurf'],
    hintSimple: 'Einfache Ansicht. Für die technischen Details oben auf Experte wechseln.',
    hintExpert: 'Expertenansicht: Spezifikationen, PKM, Kanban, Eisenhower und Details bis aufs Byte in der Datei. Oben auf Einfach wechseln für leicht verständliche Worte.',
  },
  it: {
    home: 'Octapse, pagina iniziale',
    mainNav: 'Menu principale',
    footNav: 'Piè di pagina',
    nav: { '/features': 'Funzioni', '/demo': 'Demo', '/download': 'Download', '/migrate': 'Migrazione', '/roadmap': 'Roadmap' },
    foot: {
      '/features': 'Funzioni', '/demo': 'Demo interattiva', '/download': 'Download', '/migrate': 'Migrazione', '/roadmap': 'Roadmap', '/whats-new': 'Novità', '/guides': 'Guide', '/support': 'Assistenza', '/contribute': 'Contribuire', '/privacy': 'Privacy', '/legal': 'Note legali',
    },
    depth: 'Livello di spiegazione',
    simple: 'Semplice',
    expert: 'Esperto',
    toDark: 'Passa al tema scuro',
    toLight: 'Passa al tema chiaro',
    language: 'Lingua',
    langList: 'Lingua',
    donate: 'Donare',
    noTrack: 'Questo sito non usa cookie né tracciamento.',
    helpTranslate: 'Aiuta a tradurre Octapse',
    and: 'e',
    download: 'Scarica',
    downloadFor: 'Scarica per {os}',
    tryDemo: 'Prova la demo',
    tryInteractive: 'Prova la demo interattiva',
    allDownloads: 'Tutti i download',
    noAccount: 'Nessun account, funziona offline',
    available: 'Disponibile per',
    endHeadline: 'Le tue note, nella tua cartella. E restano tue.',
    rail: 'Garanzie di base',
    railFiles: 'File semplici, tuoi',
    railOffline: 'Funziona offline',
    railNoAccount: 'Nessun account, nessun tracciamento',
    notes: ['Piano settimanale.md', 'Viaggio a Lisbona', 'Tesi.md', 'Ricette', 'Clienti.md', 'Piani di lezione', 'Quaderno di laboratorio', 'Bozza del romanzo'],
    hintSimple: 'Vista semplice. Per i dettagli tecnici, passa a Esperto in cima alla pagina.',
    hintExpert: 'Vista per esperti: specifiche, PKM, Kanban, Eisenhower e dettagli dei file fino al singolo byte. Passa a Semplice in cima alla pagina per parole semplici.',
  },
  sq: {
    home: 'Octapse, faqja kryesore',
    mainNav: 'Menyja kryesore',
    footNav: 'Fundi i faqes',
    nav: { '/features': 'Veçoritë', '/demo': 'Demo', '/download': 'Shkarkimi', '/migrate': 'Kalimi', '/roadmap': 'Plani' },
    foot: {
      '/features': 'Veçoritë', '/demo': 'Demo interaktive', '/download': 'Shkarkimi', '/migrate': 'Kalimi', '/roadmap': 'Plani', '/whats-new': 'Çfarë ka të re', '/guides': 'Udhëzuesit', '/support': 'Ndihma', '/contribute': 'Kontribuoni', '/privacy': 'Privatësia', '/legal': 'Njoftim ligjor',
    },
    depth: 'Thellësia e shpjegimit',
    simple: 'E thjeshtë',
    expert: 'Ekspert',
    toDark: 'Kalo te tema e errët',
    toLight: 'Kalo te tema e çelët',
    language: 'Gjuha',
    langList: 'Gjuha',
    donate: 'Dhuroni',
    noTrack: 'Ky sajt nuk përdor as cookies, as gjurmim.',
    helpTranslate: 'Ndihmoni në përkthimin e Octapse',
    and: 'dhe',
    download: 'Shkarko',
    downloadFor: 'Shkarko për {os}',
    tryDemo: 'Provo demon',
    tryInteractive: 'Provo demon interaktive',
    allDownloads: 'Të gjitha shkarkimet',
    noAccount: 'Pa llogari, punon edhe pa internet',
    available: 'Në dispozicion për',
    endHeadline: 'Shënimet tuaja, në dosjen tuaj. Dhe mbeten tuajat.',
    rail: 'Garancitë bazë',
    railFiles: 'Skedarë të thjeshtë, që janë tuajt',
    railOffline: 'Punon edhe pa internet',
    railNoAccount: 'Pa llogari, pa gjurmim',
    notes: ['Plani javor.md', 'Udhëtim në Lisbonë', 'Teza.md', 'Receta', 'Klientët.md', 'Plane mësimore', 'Fletore laboratori', 'Skicë romani'],
    hintSimple: 'Pamje e thjeshtë. Për detajet teknike, kaloni te „Ekspert“ në krye të faqes.',
    hintExpert: 'Pamje për ekspertë: specifikime, PKM, Kanban, Eisenhower dhe detaje të skedarëve deri te bajti. Kaloni te „E thjeshtë“ në krye të faqes për fjalë të thjeshta.',
  },
  zh: {
    home: 'Octapse，首页',
    mainNav: '主菜单',
    footNav: '页脚',
    nav: { '/features': '功能', '/demo': '演示', '/download': '下载', '/migrate': '迁移', '/roadmap': '路线图' },
    foot: {
      '/features': '功能', '/demo': '交互式演示', '/download': '下载', '/migrate': '迁移', '/roadmap': '路线图', '/whats-new': '更新内容', '/guides': '指南', '/support': '支持', '/contribute': '参与', '/privacy': '隐私', '/legal': '法律声明',
    },
    depth: '讲解深度',
    simple: '简单',
    expert: '专家',
    toDark: '切换到深色主题',
    toLight: '切换到浅色主题',
    language: '语言',
    langList: '语言',
    donate: '捐助',
    noTrack: '本网站不使用 Cookie，也不做任何跟踪。',
    helpTranslate: '帮助翻译 Octapse',
    and: '和',
    download: '下载',
    downloadFor: '下载 {os} 版',
    tryDemo: '试用在线演示',
    tryInteractive: '试用交互式演示',
    allDownloads: '全部下载',
    noAccount: '无需账号，离线可用',
    available: '适用于',
    endHeadline: '你的笔记，在你的文件夹里，始终属于你。',
    rail: '核心保证',
    railFiles: '普通文件，归你所有',
    railOffline: '离线可用',
    railNoAccount: '无需账号，没有跟踪',
    notes: ['每周计划.md', '里斯本之旅', '论文.md', '菜谱', '客户.md', '教案', '实验记录本', '小说草稿'],
    hintSimple: '简单视图。想看技术细节，请在页面顶部切换到“专家”。',
    hintExpert: '专家视图：规格说明、PKM、看板、四象限，以及精确到字节的文件细节。想看通俗说明，请在页面顶部切换到“简单”。',
  },
};

/** "Linux and Android" or "Linux, Android and Windows" in the page's language. */
export const platformList = (lang: keyof typeof chrome, windows: boolean) =>
  windows ? `Linux, Android ${chrome[lang].and} Windows` : `Linux ${chrome[lang].and} Android`;
