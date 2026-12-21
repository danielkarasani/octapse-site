// Strings of <ModulesSandbox /> (the /demo#modules switcher) in every language (src/i18n/index.ts).
// `mods` are the six optional modules in switch order; each name is both the switch label and its data-mod /
// data-mp key, and the demo script joins the active names into `active` ({list}). `explain` follows `mods`.
// Module names follow the app's term lists (octapse-translations/glossary).
import type { Dict } from '../index';
import { modules as modules_fr } from '../data/modules.fr';
import { modules as modules_es } from '../data/modules.es';
import { modules as modules_pt } from '../data/modules.pt';
import { modules as modules_pl } from '../data/modules.pl';
import { modules as modules_cs } from '../data/modules.cs';
import { modules as modules_tr } from '../data/modules.tr';
import { modules as modules_ja } from '../data/modules.ja';
import { modules as modules_ru } from '../data/modules.ru';
import { modules as modules_uk } from '../data/modules.uk';
import { modules as modules_sr } from '../data/modules.sr';
import { modules as modules_hr } from '../data/modules.hr';
import { modules as modules_bs } from '../data/modules.bs';
import { modules as modules_gsw } from '../data/modules.gsw';
import { modules as modules_barit } from '../data/modules.bar-it';

export type Modules = {
  titleSimple: string;
  titleExpert: string;
  hintSimple: string;
  hintExpert: string;
  core: string;
  coreBadge: string;
  mods: string[];
  previewAria: string;
  previewLabel: string;
  notes: string;
  tasks: string;
  explainAria: string;
  explain: string[];
  statusSimple: string;
  statusExpert: string;
  active: string; // {list} = active module names, joined by the script
  none: string;
};

export const modules: Dict<Modules> = {
  en: {
    titleSimple: 'Choose your extras',
    titleExpert: 'Build your workspace: toggle what shows in your sidebar',
    hintSimple: 'Flip a switch and watch the menu below change',
    hintExpert: 'Flip switches below to see active menu views update live',
    core: 'Notes & tasks',
    coreBadge: 'Core',
    mods: ['Day planner', 'Kanban & Eisenhower', 'Stylus ink', 'Whiteboard', 'Mind maps', 'Link graph'],
    previewAria: 'Simulated active workspace sidebar items',
    previewLabel: 'Visible in sidebar:',
    notes: 'Notes',
    tasks: 'Tasks',
    explainAria: 'What each extra does',
    explain: [
      'today’s tasks on a timeline, with a timer.',
      'tasks as cards you move between columns, or sorted by what is urgent and what is important.',
      'handwriting and drawing with a tablet pen.',
      'an open space to sketch boxes and arrows.',
      'the headings of a note, shown as a map.',
      'a picture of how your notes connect.',
    ],
    statusSimple: 'Right now only notes and to-do lists are on. Extras that are off stay out of the menus.',
    statusExpert: 'Active now: Notes & tasks only. Off modules stay hidden from menus and load nothing at start.',
    active: 'Active: {list}.',
    none: 'Active: Notes & tasks only.',
  },
  de: {
    titleSimple: 'Wähle deine Extras',
    titleExpert: 'Stell deinen Arbeitsbereich zusammen: schalte um, was in der Seitenleiste erscheint',
    hintSimple: 'Leg einen Schalter um und sieh zu, wie sich das Menü darunter ändert',
    hintExpert: 'Leg die Schalter unten um und sieh, wie sich die aktiven Menüansichten live ändern',
    core: 'Notizen & Aufgaben',
    coreBadge: 'Kern',
    mods: ['Tagesplaner', 'Kanban & Eisenhower', 'Handschrift', 'Whiteboard', 'Mindmaps', 'Link-Graph'],
    previewAria: 'Simulierte aktive Einträge der Seitenleiste',
    previewLabel: 'In der Seitenleiste sichtbar:',
    notes: 'Notizen',
    tasks: 'Aufgaben',
    explainAria: 'Was jedes Extra macht',
    explain: [
      'die Aufgaben von heute auf einer Zeitleiste, mit Timer.',
      'Aufgaben als Karten, die du zwischen Spalten verschiebst, oder sortiert nach dringend und wichtig.',
      'Schreiben und Zeichnen mit dem Tablet-Stift.',
      'eine freie Fläche, um Kästen und Pfeile zu skizzieren.',
      'die Überschriften einer Notiz, als Karte gezeigt.',
      'ein Bild davon, wie deine Notizen zusammenhängen.',
    ],
    statusSimple: 'Gerade sind nur Notizen und To-do-Listen an. Extras, die aus sind, bleiben aus den Menüs heraus.',
    statusExpert: 'Jetzt aktiv: nur Notizen & Aufgaben. Ausgeschaltete Module bleiben in den Menüs verborgen und laden beim Start nichts.',
    active: 'Aktiv: {list}.',
    none: 'Aktiv: nur Notizen & Aufgaben.',
  },
  it: {
    titleSimple: 'Scegli i tuoi extra',
    titleExpert: 'Componi il tuo spazio di lavoro: scegli cosa compare nella barra laterale',
    hintSimple: 'Gira un interruttore e guarda cambiare il menu qui sotto',
    hintExpert: 'Usa gli interruttori qui sotto per vedere le viste attive del menu aggiornarsi dal vivo',
    core: 'Note & attività',
    coreBadge: 'Base',
    mods: ['Pianificatore giornaliero', 'Kanban & Eisenhower', 'Inchiostro', 'Lavagna', 'Mappe mentali', 'Grafo dei link'],
    previewAria: 'Voci attive simulate della barra laterale',
    previewLabel: 'Visibili nella barra laterale:',
    notes: 'Note',
    tasks: 'Attività',
    explainAria: 'Cosa fa ogni extra',
    explain: [
      'le attività di oggi su una linea del tempo, con un timer.',
      'attività come schede da spostare tra colonne, oppure ordinate per urgenza e importanza.',
      'scrittura a mano e disegno con la penna del tablet.',
      'uno spazio libero per disegnare riquadri e frecce.',
      'i titoli di una nota, mostrati come una mappa.',
      'un’immagine di come si collegano le tue note.',
    ],
    statusSimple: 'Ora sono attive solo le note e le liste di cose da fare. Gli extra spenti restano fuori dai menu.',
    statusExpert: 'Attivo ora: solo note & attività. I moduli spenti restano nascosti nei menu e non caricano nulla all’avvio.',
    active: 'Attivi: {list}.',
    none: 'Attivo: solo note & attività.',
  },
  sq: {
    titleSimple: 'Zgjidhni shtesat tuaja',
    titleExpert: 'Ndërtoni hapësirën tuaj të punës: zgjidhni çfarë shfaqet në shiritin anësor',
    hintSimple: 'Lëvizni një çelës dhe shihni si ndryshon menyja më poshtë',
    hintExpert: 'Lëvizni çelësat më poshtë për të parë pamjet aktive të menysë të përditësohen menjëherë',
    core: 'Shënime dhe detyra',
    coreBadge: 'Bazë',
    mods: ['Planifikuesi i ditës', 'Kanban dhe Eisenhower', 'Shkrim me dorë', 'Tabelë e bardhë', 'Harta mendore', 'Grafi i lidhjeve'],
    previewAria: 'Elemente të simuluara aktive të shiritit anësor',
    previewLabel: 'Të dukshme në shiritin anësor:',
    notes: 'Shënimet',
    tasks: 'Detyrat',
    explainAria: 'Çfarë bën secila shtesë',
    explain: [
      'detyrat e sotme në një vijë kohore, me kohëmatës.',
      'detyrat si karta që i lëvizni mes kolonave, ose të renditura sipas asaj që është urgjente dhe asaj që është e rëndësishme.',
      'shkrim me dorë dhe vizatim me lapsin e tabletit.',
      'një hapësirë e lirë për të skicuar kuti dhe shigjeta.',
      'titujt e një shënimi, të shfaqur si hartë.',
      'një pamje se si lidhen shënimet tuaja.',
    ],
    statusSimple: 'Tani janë ndezur vetëm shënimet dhe listat e detyrave. Shtesat e fikura nuk shfaqen në menytë.',
    statusExpert: 'Aktive tani: vetëm shënime dhe detyra. Modulet e çaktivizuara mbeten të fshehura nga menytë dhe nuk ngarkojnë asgjë në nisje.',
    active: 'Aktive: {list}.',
    none: 'Aktive: vetëm shënime dhe detyra.',
  },
  zh: {
    titleSimple: '选择你的附加功能',
    titleExpert: '搭建你的工作区：切换侧边栏中显示的内容',
    hintSimple: '拨动一个开关，看看下面的菜单怎么变',
    hintExpert: '拨动下面的开关，看菜单中启用的视图实时更新',
    core: '笔记与任务',
    coreBadge: '核心',
    mods: ['日程', '看板与四象限', '手写', '白板', '思维导图', '关系图谱'],
    previewAria: '模拟的工作区侧边栏启用项',
    previewLabel: '侧边栏中可见：',
    notes: '笔记',
    tasks: '任务',
    explainAria: '每个附加功能的作用',
    explain: [
      '把今天的任务排在时间轴上，带计时器。',
      '任务变成卡片，在列之间移动，或按紧急和重要来分类。',
      '用平板的笔手写和绘图。',
      '一块空白区域，用来画方框和箭头。',
      '把一条笔记的标题显示成一张图。',
      '一张图，显示你的笔记如何彼此相连。',
    ],
    statusSimple: '现在只开着笔记和待办清单。关掉的附加功能不会出现在菜单里。',
    statusExpert: '当前启用：仅笔记与任务。关闭的模块不出现在菜单中，启动时也不加载任何内容。',
    active: '已启用：{list}。',
    none: '已启用：仅笔记与任务。',
  },
  fr: modules_fr,
  es: modules_es,
  pt: modules_pt,
  pl: modules_pl,
  cs: modules_cs,
  tr: modules_tr,
  ja: modules_ja,
  ru: modules_ru,
  uk: modules_uk,
  sr: modules_sr,
  hr: modules_hr,
  bs: modules_bs,
  gsw: modules_gsw,
  'bar-it': modules_barit,
};
