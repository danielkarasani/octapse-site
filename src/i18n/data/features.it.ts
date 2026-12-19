// Italian text of the four tabs of <FeatureTabs /> and their previews, keyed by the ids of src/data/features.ts,
// which stays the English source and holds order, gates and Beta marks. Every list has the length and order of
// the English one; `named` replaces `html` when gates.appNames is on. Code, syntax and file extensions stay as in
// English; terms follow src/i18n/GLOSSARY.md and the app's Italian term list (Ink = Inchiostro, Planner =
// Pianificatore, Link = link); quotation marks «…».
import type { Feature } from '../../data/features';
import type { FeatureText, Previews } from '../strings/features';

export const tabs: Record<Feature['id'], FeatureText> = {
  notes: {
    label: 'Note e link',
    simple: {
      headline: 'Scrivi le note come pensi.',
      intro: 'Scrivi liberamente, aggiungi titoli e checklist e collega una nota all’altra. Ogni nota è salvata come un normale file di testo in una cartella che scegli tu.',
      bullets: [
        { html: 'Apri una cartella di note che hai già; Octapse lascia ogni file com’era.' },
        { html: 'Trova qualsiasi nota mentre scrivi e rinomina una nota senza rompere i link che puntano a lei.' },
        { html: 'Tabelle, formule matematiche e codice restano ordinati mentre scrivi.' },
        { html: 'Una modalità focus tranquilla nasconde tutto tranne la nota che hai davanti.' },
      ],
    },
    headline: 'Un editor Markdown veloce che rispetta i tuoi file.',
    intro: 'Scrivi in anteprima dal vivo o in Markdown puro, con <code>[[wikilinks]]</code>, <code>![[embeds]]</code> e backlink già inclusi. Dividi i riquadri, spostati da tastiera o passa alla Vista lettura, in sola lettura.',
    bullets: [
      {
        html: 'Apre cartelle Markdown esistenti senza toccare un file; callout, <code>==highlights==</code>, <code>%%comments%%</code> e date con <code>📅</code>.',
        named: 'Apre cartelle Markdown esistenti senza toccare un file, anche quelle di Obsidian, lasciando stare <code>.obsidian/</code>; callout, <code>==highlights==</code>, <code>%%comments%%</code> e date con <code>📅</code>.',
      },
      { html: 'Ricerca mentre scrivi in tutta la cartella, menzioni senza link da trasformare in link, rinomina con modifiche minime ai link e cerca e sostituisci in tutta la cartella, con anteprima.' },
      { html: 'Griglie per tabelle, note a piè di pagina, una barra di copia sui blocchi di codice, incolla intelligente dalle pagine web e formule KaTeX con una barra degli strumenti dedicata.' },
      { html: 'Modalità suggerimenti con <kbd>Ctrl</kbd> <kbd>J</kbd>, modalità focus e finestre separate sul desktop.' },
    ],
    more: [
      { html: 'Front matter YAML conservato esattamente come l’hai scritto.' },
      { html: 'Ricerca che ignora gli accenti e uniforma le grafie tedesche.' },
      { html: 'Rinomina una nota e ogni link verso di lei si aggiorna, con un solo Annulla per tutta la modifica.' },
      { html: 'Singoli file <code>.md</code> aperti direttamente dal file manager.' },
    ],
  },
  tasks: {
    label: 'Attività e pianificatore',
    simple: {
      headline: 'La tua lista di cose da fare vive nelle tue note.',
      intro: 'Metti una casella da spuntare in una nota qualsiasi e Octapse la raccoglie in un’unica lista. Nessuna app separata per le cose da fare, nessun contatore rosso, nessuna insistenza.',
      bullets: [
        { html: 'Dai una scadenza a un’attività e comparirà quel giorno.' },
        { html: 'Metti le attività di oggi nell’ordine che vuoi, con un timer quando ti serve concentrarti.', tag: 'Facoltativo' },
        { html: 'Una bacheca con colonne come «Da fare», «In corso» e «Fatto», se ti piace vedere il lavoro che avanza.', tag: 'Facoltativo' },
        { html: 'Un breve riepilogo settimanale di ciò che hai finito.', tag: 'Facoltativo' },
      ],
    },
    headline: 'Pianificazione semplice, senza serie da mantenere, badge o rigidi blocchi di tempo.',
    intro: 'Octapse legge le attività direttamente dalle tue note e le mostra dove lavori. Nessun contatore rosso dei ritardi, nessun avviso insistente, nessun database separato per le attività.',
    bullets: [
      { html: 'Attività <code>[ ]</code> <code>[/]</code> <code>[x]</code> <code>[-]</code> con <code>@due(…)</code>, <code>📅</code>, <code>@pri(…)</code>, <code>@est(…)</code> e un selettore di data e ora.' },
      { html: 'Una Day Queue ordinata a mano e una vista focus con cronometro o un timer Pomodoro da attivare.', tag: 'Modulo Pianificatore' },
      { html: 'Semplici righe <code>## Time log</code> nella nota del giorno, obiettivi settimanali (quest), una nota di riepilogo settimanale e una heatmap dell’attività di 84 giorni.', tag: 'Modulo Pianificatore' },
      { html: 'Kanban, Eisenhower e Oggi: tre moduli separati, ognuno caricato a pagine dall’indice.', tag: 'Moduli facoltativi' },
    ],
    more: [
      { html: 'Attività ricorrenti, a cadenza fissa o contate da quando le completi.' },
      { html: 'Durate Pomodoro di 25/5, 50/10 o 90/20, mostrate come barra sottile o come anello.', tag: 'Modulo Pianificatore' },
      { html: 'Le colonne Kanban nascono dai tag <code>#status/</code>, con un semplice conteggio del lavoro in corso.', tag: 'Modulo Kanban' },
    ],
  },
  visual: {
    label: 'Pensiero visivo',
    simple: {
      headline: 'Abbozza, disegna e mappa le idee accanto alle note.',
      intro: 'Attiva uno strumento di disegno solo quando un progetto ne ha bisogno. I disegni sono salvati come file normali che si aprono anche con altri programmi.',
      bullets: [
        { html: 'Scrivi a mano e disegna con la penna su un tablet; la mano appoggiata sullo schermo viene ignorata.', tag: 'Facoltativo' },
        { html: 'Una lavagna per diagrammi veloci e bacheche per disporre le idee come carte su un tavolo.', tag: 'Facoltativo' },
        { html: 'Guarda i titoli di una nota come mappa mentale e scopri come le tue note si collegano tra loro.', tag: 'Facoltativo' },
      ],
    },
    headline: 'Schizzi, mappe e diagrammi, salvati accanto alle note.',
    intro: 'Attiva solo lo strumento visivo che ti serve per studio, ricerca o architettura. Ogni bacheca o disegno si salva come testo semplice, JSON o SVG standard.',
    bullets: [
      { html: 'Una tela <code>.ink.svg</code> sensibile alla pressione, con riconoscimento del palmo, gomma, lazo e note incorporate, leggibile in qualsiasi browser.', tag: 'Modulo Inchiostro' },
      {
        html: 'Lavagne in un’isola offline con font inclusi e link alle tue note.',
        named: 'Lavagne compatibili con Excalidraw, in un’isola offline con font inclusi e link alle tue note.',
        tag: 'Modulo Lavagna',
      },
      {
        html: 'Bacheche <code>.canvas</code> con schede Markdown e mappe mentali disegnate dal vivo da una nota, con importazione ed esportazione OPML.',
        named: 'Bacheche <code>.canvas</code> (JSON Canvas) con schede Markdown e mappe mentali disegnate dal vivo da una nota, con importazione ed esportazione OPML e FreeMind.',
        tag: 'Moduli Canvas e Mappa mentale',
      },
      { html: 'Un grafo locale profondo uno o due link e un grafo di tutta la cartella, disposto in un thread in background.', tag: 'Modulo Grafo' },
    ],
    more: [
      { html: 'Ogni modulo visivo parte spento e non carica nulla finché non lo attivi.' },
    ],
  },
  local: {
    label: 'Offline e privacy',
    simple: {
      headline: 'Le tue note restano sul tuo dispositivo.',
      intro: 'Nessun account, nessuna registrazione e nessun tracciamento. Octapse funziona senza internet fin dal primo avvio.',
      bullets: [
        { html: 'Se l’app si chiude mentre salva, la tua nota non si rovina.' },
        { html: 'Le note eliminate finiscono prima in una cartella cestino, e le modifiche grandi si possono annullare.' },
        { html: 'Dalle foto che aggiungi viene tolta la posizione.' },
        { html: 'Trasforma una nota in un PDF ordinato.' },
        { html: 'Tieni allineati i tuoi dispositivi tramite un tuo server, se vuoi.' },
      ],
    },
    headline: 'Nessun account, salvataggi a prova di crash, sincronizzazione facoltativa.',
    intro: 'Tutto funziona offline dal primo avvio. Le funzioni di rete restano spente finché non punti un modulo facoltativo verso il tuo server.',
    bullets: [
      { html: 'Ogni salvataggio scrive un file temporaneo e lo rinomina, testato con un processo terminato a metà salvataggio. Le note eliminate vanno in <code>.trash/</code>; istantanee prima delle modifiche in blocco, con Annulla.' },
      { html: 'Ripristino con anteprima di ogni modifica, e dati di posizione rimossi dalle foto che aggiungi.' },
      {
        html: 'Sincronizzazione via WebDAV e HTTPS con il tuo server: copie di conflitto invece di sovrascritture silenziose, password nel portachiavi di sistema.',
        named: 'Sincronizzazione via WebDAV e HTTPS con il tuo server, per esempio Nextcloud: copie di conflitto invece di sovrascritture silenziose, password nel portachiavi di sistema.',
        tag: 'Modulo Sincronizzazione',
      },
      { html: 'Anteprima Typst ed esportazione in Markdown o in un PDF creato con Typst.', tag: 'Typst ed esportazione' },
    ],
    more: [
      { html: 'Backup <code>.zip</code> pianificati.', tag: 'Modulo Backup' },
      { html: 'Cattura rapida su Android in un solo passaggio.' },
    ],
  },
};

export const previews: Previews = {
  cap: 'Anteprima interattiva. Prima del lancio sarà sostituita da schermate reali.',
  notes: {
    treeSimple: 'Weekend a Lisbona',
    treeExpert: 'Riepilogo progetto e sito',
    modes: 'Modifica o lettura',
    edit: { label: 'Modifica', say: 'Vista modifica attiva: Markdown dal vivo in file semplici.' },
    read: { label: 'Sola lettura', say: 'Vista lettura attiva: i link restano cliccabili.' },
    callout: 'Nota',
    calloutSimple: 'Biglietti del treno prenotati; l’hotel è ancora da confermare.',
    tableSimple: [['Voce', 'Costo', 'Stato'], ['Treno', '64 €', 'Prenotato'], ['Hotel', '2 notti', 'Da confermare']],
    calloutExpert: 'Dati energetici e pareggio trimestrale verificati offline.',
    tableExpert: [['Metrica', 'Valore', 'Ambito'], ['Picco FV', '108 kW', 'Energia'], ['Pareggio', '800 pz', 'Economia']],
    hints: 'Demo dei suggerimenti da tastiera',
    keys: [
      { label: 'Apri', say: 'Aperta una nota dall’elenco.' },
      { label: 'Dividi', say: 'Aperta una seconda nota affiancata.' },
      { label: 'Collega', say: 'Inserito un link a un’altra nota.' },
      { label: 'Cerca', say: 'Cerca in tutte le note mentre scrivi' },
    ],
    statusSimple: 'Clicca una lettera per andare dritto a un’azione, o passa a «Sola lettura».',
    statusExpert: 'Clicca un suggerimento di tasto per la navigazione con Ctrl+J, o passa alla modalità «Sola lettura».',
  },
  tasks: {
    views: 'Cambia vista delle attività',
    boardSimple: 'Bacheca',
    prioSimple: 'Priorità',
    add: '+ Aggiungi scheda',
    addCards: ['Verificare obiettivi OEE', 'Inviare bozza di fattura', 'Controllare equilibratura rotore'],
    cols: { next: 'Da fare', doing: 'In corso', done: 'Fatto' },
    cards: { next: ['Rivedere il budget', 'Curva Microgrid'], doing: ['Verifica calcolo trave'], done: ['Traguardi Q1'] },
    eisen: [
      { q: 'Subito', x: 'Rivedere il budget settimanale' },
      { q: 'Pianifica', x: 'Simulazione picco BESS' },
      { q: 'Delega', x: 'Registro cronometro stazione S3' },
      { q: 'Più tardi', x: 'Archiviare vecchi preventivi' },
    ],
    statusSimple: 'Clicca una scheda per farla avanzare, o passa a Priorità.',
    statusExpert: 'Clicca una scheda per spostarla alla colonna successiva, o passa a Eisenhower.',
    added: 'Scheda «{x}» aggiunta.',
    moved: 'Scheda «{x}» spostata in «{col}».',
    done: 'fatto',
    open: 'aperto',
  },
  graph: {
    treeSimple: 'Note collegate',
    treeExpert: 'Grafo locale dei link',
    depth: 'Profondità del grafo',
    one: { label: '1 livello', say: 'Profondità 1: solo link diretti.' },
    two: { label: '2 livelli', say: 'Profondità 2: include le note vicine.' },
    aria: 'Grafo interattivo dei link tra settori',
    nodes: {
      weekly: { label: 'Piano-settimanale', say: 'Piano-settimanale.md · nodo centrale che collega 4 settori' },
      energy: { label: 'Microgrid-PV', say: 'Microgrid-PV.md · 2 link · dispacciamento 120 kWp' },
      beam: { label: 'Calcolo-trave', say: 'Calcolo-trave.md · 2 link · caso di carico con diagrammi di taglio e momento' },
      econ: { label: 'Costi-unitari', say: 'Costi-unitari.md · 2 link · modello di pareggio' },
      ind: { label: 'Bilanciamento', say: 'Assemblaggio-VSM.md · 1 link · linea con takt di 45 s' },
      daily: { label: 'Giorno', say: '2026-12-17.md · 1 link · nota del giorno a profondità 2' },
    },
    statusSimple: 'Clicca una nota per vedere a cosa è collegata.',
    statusExpert: 'Piano-settimanale.md · clicca un nodo o passa tra profondità 1 e 2.',
  },
  modules: {
    settings: 'Impostazioni',
    extras: 'Extra',
    modules: 'Moduli',
    simulate: 'Simula salvataggio',
    steps: ['1/4: Scrive .tmp (originale intatto)', '2/4: Svuota il buffer e fsync()', '3/4: Rinomina atomica .tmp -> .md', '4/4: File intatto (0 scritture parziali).'],
    names: { planner: 'Pianificatore', ink: 'Inchiostro', whiteboard: 'Lavagna', graph: 'Grafo', typst: 'PDF Typst', sync: 'Sincronizzazione' },
    statusSimple: 'Attivi: Pianificatore e Inchiostro. Tocca un interruttore per attivare o disattivare un extra.',
    statusExpert: 'Attivi: Pianificatore, Inchiostro · i moduli spenti non creano tabelle nell’indice.',
    active: 'Attivi: {x} ({n} spenti).',
    none: 'Attivi: solo note e attività (moduli facoltativi spenti).',
    atomic: 'Scrittura atomica pronta: file temporaneo → fsync → rinomina.',
  },
};
