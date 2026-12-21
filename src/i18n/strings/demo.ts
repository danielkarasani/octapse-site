// Strings of /demo (the page frame: head, jump strip, "how to try it" steps, section heads and the Endframe) in
// every language (src/i18n/index.ts). The blocks have their own files: workspace.ts, diagrams.ts and those of
// <FieldExplorer />, <ModulesSandbox /> and <AppToolsLab />. Fields ending in Html are rendered with set:html.
// The steps name the labels of the drawn app (Planner, Visuals) as the demo shows them in each language.
import type { Dict } from '../index';
import { demo as demo_fr } from '../data/demo.fr';
import { demo as demo_es } from '../data/demo.es';
import { demo as demo_pt } from '../data/demo.pt';
import { demo as demo_pl } from '../data/demo.pl';
import { demo as demo_cs } from '../data/demo.cs';
import { demo as demo_tr } from '../data/demo.tr';
import { demo as demo_ja } from '../data/demo.ja';
import { demo as demo_ru } from '../data/demo.ru';
import { demo as demo_uk } from '../data/demo.uk';
import { demo as demo_sr } from '../data/demo.sr';
import { demo as demo_hr } from '../data/demo.hr';
import { demo as demo_bs } from '../data/demo.bs';
import { demo as demo_gsw } from '../data/demo.gsw';
import { demo as demo_barit } from '../data/demo.bar-it';

export type Head = { hSimple: string; hExpert: string; subSimple: string; subExpert: string };
export type Demo = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  jumpAria: string;
  jump: [string, string][]; // Simple, Expert label of #workspace, #fields, #modules, #tools-lab
  wsH: string;
  noticeHtml: string;
  stepsAria: string;
  stepsHtml: string[];
  fields: Head;
  modules: Head;
  tools: Head;
  endHeadline: string;
  endSecondary: string;
};

export const demo: Dict<Demo> = {
  en: {
    title: 'Interactive Demo | Octapse',
    description: 'Try the Octapse workspace, 6 field folders, optional sidebar module switches, and built-in workflow tools directly in your browser.',
    kicker: 'Interactive demo',
    h1: 'Try Octapse in your browser.',
    ledeSimple: 'A pretend copy of the app with a sample folder of notes. Click around: nothing you do here is saved, and nothing is installed.',
    ledeExpert: 'Click through everyday, study, writing, software, engineering, and finance notes, toggle optional modules, and test six built-in tools. Real app captures replace these previews before launch.',
    jumpAria: 'Jump to demo section',
    jump: [['The app', 'Workspace'], ['Example folders', 'By field'], ['Extras', 'Optional modules'], ['Handy tools', 'Workflow tools']],
    wsH: 'Interactive workspace preview',
    noticeHtml: 'This is the plain-English view. For file formats, shortcuts and specifications, switch to <strong>Expert</strong> at the top of the page.',
    stepsAria: 'How to try it',
    stepsHtml: [
      '<b>Pick a note</b> from the list of notes, for example the weekly plan or the book outline.',
      '<b>Tick a box.</b> The same task updates in the Planner and in the file itself.',
      '<b>Switch the view</b> at the top: Planner shows today’s list and a timer, Visuals shows drawings and maps.',
    ],
    fields: {
      hSimple: 'One folder for each part of your life',
      hExpert: 'See how different projects organise a folder',
      subSimple: 'Pick an area to see what such a folder holds, then open its note in the app above.',
      subExpert: 'Pick an area to see what stays in its folder and open it directly in the workspace preview above.',
    },
    modules: {
      hSimple: 'Turn on only the extras you want',
      hExpert: 'Test turning optional modules on or off',
      subSimple: 'Octapse starts with notes and to-do lists. Everything else is an extra you switch on, so the menus stay short.',
      subExpert: 'Flip switches to see how menus stay uncluttered until you enable a tool.',
    },
    tools: {
      hSimple: 'Small tools for everyday chores',
      hExpert: 'Try 6 workflow tools live',
      subSimple: 'Decide what comes first, make a tidy PDF, rename safely, protect your photos and jot things down fast.',
      subExpert: 'Pairwise ranking, Typst PDF export, planned PDF citations, bulk rename with undo, EXIF privacy backups, and quick capture.',
    },
    endHeadline: 'Ready to try it on your own folder?',
    endSecondary: 'Explore all features',
  },
  de: {
    title: 'Interaktive Demo | Octapse',
    description: 'Probier den Arbeitsbereich von Octapse, 6 Fachordner, optionale Module in der Seitenleiste und eingebaute Werkzeuge direkt im Browser aus.',
    kicker: 'Interaktive Demo',
    h1: 'Probier Octapse im Browser aus.',
    ledeSimple: 'Eine Nachbildung der App mit einem Beispielordner voller Notizen. Klick dich durch: Nichts davon wird gespeichert, und nichts wird installiert.',
    ledeExpert: 'Klick dich durch Notizen aus Alltag, Studium, Schreiben, Software, Technik und Finanzen, schalte optionale Module um und teste sechs eingebaute Werkzeuge. Echte Aufnahmen der App ersetzen diese Vorschauen vor dem Start.',
    jumpAria: 'Zu einem Abschnitt der Demo springen',
    jump: [['Die App', 'Arbeitsbereich'], ['Beispielordner', 'Nach Fachgebiet'], ['Extras', 'Optionale Module'], ['Praktische Werkzeuge', 'Workflow-Werkzeuge']],
    wsH: 'Interaktive Vorschau des Arbeitsbereichs',
    noticeHtml: 'Das ist die einfache Ansicht. Für Dateiformate, Tastenkürzel und Spezifikationen wechsle oben auf der Seite zu <strong>Experte</strong>.',
    stepsAria: 'So probierst du es aus',
    stepsHtml: [
      '<b>Wähl eine Notiz</b> aus der Liste, zum Beispiel den Wochenplan oder die Buchgliederung.',
      '<b>Hak ein Kästchen ab.</b> Dieselbe Aufgabe ändert sich im Planer und in der Datei selbst.',
      '<b>Wechsle oben die Ansicht:</b> „Planer“ zeigt die Liste für heute und einen Timer, „Grafik“ zeigt Zeichnungen und Mindmaps.',
    ],
    fields: {
      hSimple: 'Ein Ordner für jeden Bereich deines Lebens',
      hExpert: 'So ordnen verschiedene Projekte ihren Ordner',
      subSimple: 'Wähl einen Bereich, sieh dir an, was in so einem Ordner liegt, und öffne dann seine Notiz oben in der App.',
      subExpert: 'Wähl einen Bereich, um zu sehen, was in seinem Ordner bleibt, und öffne ihn direkt oben in der Vorschau des Arbeitsbereichs.',
    },
    modules: {
      hSimple: 'Schalte nur die Extras ein, die du willst',
      hExpert: 'Optionale Module ein- und ausschalten',
      subSimple: 'Octapse startet mit Notizen und To-do-Listen. Alles andere ist ein Extra zum Einschalten, so bleiben die Menüs kurz.',
      subExpert: 'Leg die Schalter um und sieh, wie die Menüs aufgeräumt bleiben, bis du ein Werkzeug einschaltest.',
    },
    tools: {
      hSimple: 'Kleine Werkzeuge für alltägliche Aufgaben',
      hExpert: '6 Workflow-Werkzeuge live ausprobieren',
      subSimple: 'Entscheide, was zuerst kommt, mach ein ordentliches PDF, benenne sicher um, schütz deine Fotos und notier Dinge schnell.',
      subExpert: 'Paarweises Ranking, PDF-Export mit Typst, geplante PDF-Zitate, Massenumbenennung mit Rückgängig, Backups mit EXIF-Datenschutz und Schnellerfassung.',
    },
    endHeadline: 'Bereit, es mit deinem eigenen Ordner zu probieren?',
    endSecondary: 'Alle Funktionen ansehen',
  },
  it: {
    title: 'Demo interattiva | Octapse',
    description: 'Prova nel browser l’area di lavoro di Octapse, 6 cartelle di settore, i moduli facoltativi della barra laterale e gli strumenti integrati.',
    kicker: 'Demo interattiva',
    h1: 'Prova Octapse nel browser.',
    ledeSimple: 'Una copia finta dell’app con una cartella di note di esempio. Clicca dove vuoi: qui non si salva niente e non si installa niente.',
    ledeExpert: 'Esplora note di vita quotidiana, studio, scrittura, software, ingegneria e finanza, attiva o disattiva i moduli facoltativi e prova sei strumenti integrati. Prima del lancio queste anteprime lasciano il posto ad acquisizioni reali dell’app.',
    jumpAria: 'Vai a una sezione della demo',
    jump: [['L’app', 'Area di lavoro'], ['Cartelle di esempio', 'Per settore'], ['Extra', 'Moduli facoltativi'], ['Strumenti utili', 'Strumenti di lavoro']],
    wsH: 'Anteprima interattiva dell’area di lavoro',
    noticeHtml: 'Questa è la vista semplice. Per formati di file, scorciatoie e specifiche, passa a <strong>Esperto</strong> in cima alla pagina.',
    stepsAria: 'Come provarla',
    stepsHtml: [
      '<b>Scegli una nota</b> dall’elenco, per esempio il piano settimanale o la scaletta del libro.',
      '<b>Spunta una casella.</b> La stessa attività si aggiorna nel Pianificatore e nel file stesso.',
      '<b>Cambia vista</b> in alto: «Pianificatore» mostra la lista di oggi e un timer, «Grafica» mostra disegni e mappe mentali.',
    ],
    fields: {
      hSimple: 'Una cartella per ogni parte della tua vita',
      hExpert: 'Come progetti diversi organizzano una cartella',
      subSimple: 'Scegli un ambito per vedere cosa contiene una cartella così, poi apri la sua nota nell’app qui sopra.',
      subExpert: 'Scegli un ambito per vedere cosa resta nella sua cartella e aprilo direttamente nell’anteprima dell’area di lavoro qui sopra.',
    },
    modules: {
      hSimple: 'Attiva solo gli extra che vuoi',
      hExpert: 'Prova ad attivare e disattivare i moduli facoltativi',
      subSimple: 'Octapse parte con note e liste di cose da fare. Tutto il resto è un extra da attivare, così i menu restano brevi.',
      subExpert: 'Muovi gli interruttori e guarda come i menu restano in ordine finché non attivi uno strumento.',
    },
    tools: {
      hSimple: 'Piccoli strumenti per le faccende di ogni giorno',
      hExpert: 'Prova dal vivo 6 strumenti di lavoro',
      subSimple: 'Decidi cosa viene prima, crea un PDF ordinato, rinomina senza rischi, proteggi le tue foto e annota le cose al volo.',
      subExpert: 'Classifica a coppie, esportazione PDF con Typst, citazioni PDF in programma, rinomina in blocco con annullamento, backup con privacy EXIF e cattura rapida.',
    },
    endHeadline: 'Vuoi provarla sulla tua cartella?',
    endSecondary: 'Scopri tutte le funzioni',
  },
  sq: {
    title: 'Demo interaktive | Octapse',
    description: 'Provoni në shfletues hapësirën e punës së Octapse, 6 dosje sipas fushës, modulet opsionale të shiritit anësor dhe veglat e integruara të punës.',
    kicker: 'Demo interaktive',
    h1: 'Provoni Octapse në shfletues.',
    ledeSimple: 'Një kopje e rreme e aplikacionit me një dosje shembull me shënime. Klikoni ku të doni: asgjë që bëni këtu nuk ruhet dhe asgjë nuk instalohet.',
    ledeExpert: 'Shfletoni shënime për jetën e përditshme, studimet, shkrimin, software-in, inxhinierinë dhe financat, ndizni ose fikni modulet opsionale dhe provoni gjashtë vegla të integruara. Para nisjes këto parapamje do t’i zëvendësojnë pamje reale të aplikacionit.',
    jumpAria: 'Shkoni te një pjesë e demos',
    jump: [['Aplikacioni', 'Hapësira e punës'], ['Dosje shembull', 'Sipas fushës'], ['Shtesat', 'Module opsionale'], ['Vegla të dobishme', 'Vegla pune']],
    wsH: 'Parapamje interaktive e hapësirës së punës',
    noticeHtml: 'Kjo është pamja e thjeshtë. Për formatet e skedarëve, shkurtoret dhe specifikimet, kaloni te <strong>Ekspert</strong> në krye të faqes.',
    stepsAria: 'Si ta provoni',
    stepsHtml: [
      '<b>Zgjidhni një shënim</b> nga lista e shënimeve, për shembull planin javor ose strukturën e librit.',
      '<b>Shënoni një kutizë.</b> E njëjta detyrë përditësohet në Planifikues dhe në vetë skedarin.',
      '<b>Ndërroni pamjen</b> lart: „Planifikuesi“ tregon listën e sotme dhe një kohëmatës, „Grafika“ tregon vizatime dhe harta mendore.',
    ],
    fields: {
      hSimple: 'Një dosje për çdo pjesë të jetës suaj',
      hExpert: 'Si e organizojnë një dosje projekte të ndryshme',
      subSimple: 'Zgjidhni një fushë për të parë çfarë mban një dosje e tillë, pastaj hapni shënimin e saj në aplikacionin më lart.',
      subExpert: 'Zgjidhni një fushë për të parë çfarë mbetet në dosjen e saj dhe hapeni drejtpërdrejt në parapamjen e hapësirës së punës më lart.',
    },
    modules: {
      hSimple: 'Ndizni vetëm shtesat që doni',
      hExpert: 'Provoni të ndizni ose të fikni modulet opsionale',
      subSimple: 'Octapse nis me shënime dhe lista detyrash. Gjithçka tjetër është një shtesë që e ndizni vetë, kështu menytë mbeten të shkurtra.',
      subExpert: 'Lëvizni çelësat për të parë si menytë mbeten të rregullta derisa të aktivizoni një vegël.',
    },
    tools: {
      hSimple: 'Vegla të vogla për punët e përditshme',
      hExpert: 'Provoni drejtpërdrejt 6 vegla pune',
      subSimple: 'Vendosni çfarë vjen e para, krijoni një PDF të rregullt, riemërtoni pa rrezik, mbroni fotot tuaja dhe shënoni gjërat shpejt.',
      subExpert: 'Renditje në çifte, eksportim PDF me Typst, citime PDF të planifikuara, riemërtim në masë me zhbërje, kopje rezervë me privatësi EXIF dhe shënim i shpejtë.',
    },
    endHeadline: 'Gati ta provoni me dosjen tuaj?',
    endSecondary: 'Shihni të gjitha veçoritë',
  },
  zh: {
    title: '交互式演示 | Octapse',
    description: '直接在浏览器里试用 Octapse 的工作区、6 个领域文件夹、侧边栏可选模块开关和内置的工作流工具。',
    kicker: '交互式演示',
    h1: '在浏览器里试试 Octapse。',
    ledeSimple: '这是应用的一个仿制版，带一个示例笔记文件夹。随便点点：这里的操作都不会保存，也不会安装任何东西。',
    ledeExpert: '浏览日常、学习、写作、软件、工程和财务笔记，开关可选模块，试用六个内置工具。发布前，这些预览会换成真实的应用截图。',
    jumpAria: '跳到演示的某个部分',
    jump: [['应用', '工作区'], ['示例文件夹', '按领域'], ['附加功能', '可选模块'], ['实用工具', '工作流工具']],
    wsH: '交互式工作区预览',
    noticeHtml: '这是通俗易懂的视图。想看文件格式、快捷键和规格说明，请在页面顶部切换到<strong>专家</strong>。',
    stepsAria: '怎么试用',
    stepsHtml: [
      '从笔记列表里<b>选一条笔记</b>，比如每周计划或书稿大纲。',
      '<b>勾选一个复选框。</b>同一个任务会在“日程”和文件本身里一起更新。',
      '在顶部<b>切换视图</b>：“日程”显示今天的清单和计时器，“可视化”显示绘图和思维导图。',
    ],
    fields: {
      hSimple: '生活的每个方面，各有一个文件夹',
      hExpert: '看看不同项目怎样组织文件夹',
      subSimple: '选一个领域，看看这样的文件夹里放了什么，再到上方的应用里打开它的笔记。',
      subExpert: '选一个领域，查看它的文件夹里保存了什么，并直接在上方的工作区预览中打开。',
    },
    modules: {
      hSimple: '只开启你需要的附加功能',
      hExpert: '试试开启或关闭可选模块',
      subSimple: 'Octapse 一开始只有笔记和待办清单。其他都是可以自己开启的附加功能，所以菜单始终简短。',
      subExpert: '拨动开关，看看在你启用某个工具之前，菜单如何保持简洁。',
    },
    tools: {
      hSimple: '应对日常琐事的小工具',
      hExpert: '现场试用 6 个工作流工具',
      subSimple: '决定先做什么，生成整洁的 PDF，放心地重命名，保护你的照片，快速记下想法。',
      subExpert: '两两排名、Typst PDF 导出、计划中的 PDF 引用、可撤销的批量重命名、带 EXIF 隐私保护的备份，以及速记。',
    },
    endHeadline: '准备好用你自己的文件夹试试了吗？',
    endSecondary: '查看全部功能',
  },
  fr: demo_fr,
  es: demo_es,
  pt: demo_pt,
  pl: demo_pl,
  cs: demo_cs,
  tr: demo_tr,
  ja: demo_ja,
  ru: demo_ru,
  uk: demo_uk,
  sr: demo_sr,
  hr: demo_hr,
  bs: demo_bs,
  gsw: demo_gsw,
  'bar-it': demo_barit,
};
