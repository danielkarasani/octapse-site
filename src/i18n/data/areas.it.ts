// Italian text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Code, syntax and file extensions stay as in English;
// terms follow src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Quotidiano',
    eyebrow: 'Vita personale e pianificazione tranquilla',
    headline: 'Liste della spesa, piani di viaggio, ricette e note giornaliere in un’unica cartella tranquilla.',
    simpleDesc: 'Scrivi liste normali, spunta le cose man mano e tieni foto e ricette offline sul tuo telefono e sul tuo computer, senza account né pubblicità.',
    expertNote: 'Attività Markdown di base (- [ ] / @due), righe aggiunte sotto ## Time log nella nota giornaliera, Day Queue facoltativa e rimozione automatica della posizione EXIF dalle foto.',
    examples: [
      { title: 'Spesa settimanale e commissioni', desc: 'Spunta le voci sul telefono; le righe completate restano ordinate in testo semplice.', file: 'Piano settimanale.md' },
      { title: 'Viaggi e liste bagagli', desc: 'Orari dei treni, mappe e foto offline in un’unica cartella di viaggio.', file: 'Escursione Dolomiti.md' },
      { title: 'Ricette e casa', desc: 'Collega ricette preferite, dosi e promemoria per i lavori di casa.', file: 'Ricette.md' },
    ],
    demoLinks: ['Prova le note quotidiane nella demo'],
  },
  education: {
    tabLabel: 'Istruzione',
    eyebrow: 'Scuole, università e insegnamento',
    headline: 'Appunti delle lezioni, riassunti di lettura e scrittura a mano sul tablet, uno accanto all’altro.',
    simpleDesc: 'Ideale per studenti e insegnanti: tieni ogni corso nella sua cartella, disegna spiegazioni con la penna e prepara schede ordinate offline.',
    expertNote: 'Formule KaTeX renderizzate solo quando servono, anteprime native di Typst .typ (Beta), quaderni .ink.svg sensibili alla pressione e flashcard FSRS-6 in programma.',
    examples: [
      { title: 'Appunti di lezioni e seminari', desc: 'Unisci schemi scritti a tastiera e diagrammi disegnati a mano sul tablet.', file: 'Appunti lezione.md' },
      { title: 'Piani di lezione e programmi', desc: 'Organizza gli argomenti del trimestre, le date dei compiti e schede da stampare.', file: 'Piano del corso.md' },
      { title: 'Ripasso per gli esami', desc: 'Raccogli formule chiave, checklist e sessioni di studio tranquille.', file: 'Preparazione esami.md' },
    ],
    demoLinks: ['Prova gli appunti di studio nella demo'],
  },
  literature: {
    tabLabel: 'Letteratura',
    eyebrow: 'Libri, saggi e studi umanistici',
    headline: 'Leggi a fondo, salva citazioni, collega temi e scrivi bozze lunghe senza distrazioni.',
    simpleDesc: 'Pensato per studiosi di letteratura, scrittori e lettori: capitoli, citazioni con il numero di pagina e legami tra i personaggi restano collegati, in testo semplice che dura.',
    expertNote: '[[wikilink]] bidirezionali, menzioni non collegate trasformate in collegamenti, note a piè di pagina, tabelle GFM, modalità concentrazione e schemi a mappa mentale basati sui titoli.',
    examples: [
      { title: 'Note su libri e articoli', desc: 'Salva citazioni esatte, numeri di pagina e riflessioni fianco a fianco.', file: 'Diario di lettura.md' },
      { title: 'Saggi e manoscritti', desc: 'Nascondi le barre laterali in modalità concentrazione per dedicarti a un solo capitolo.', file: 'Struttura del libro.md' },
      { title: 'Temi e bibliografie', desc: 'Collega autori, motivi e fonti, così le idee restano facili da seguire.', file: 'Mappa letteraria.canvas' },
    ],
    demoLinks: ['Apri la struttura di scrittura', 'Prova la mappa mentale'],
  },
  design: {
    tabLabel: 'Design e arte',
    eyebrow: 'Menti visive, studi e laboratori',
    headline: 'Fissa i riferimenti, abbozza layout con la penna e tieni i brief dei progetti accanto alle tue opere.',
    simpleDesc: 'Disponi immagini, note sui colori e schizzi su tavole visive aperte, mentre i commenti dei clienti e le specifiche di stampa restano scritti in ordine.',
    expertNote: 'Tela .ink.svg infinita per la penna (riconoscimento del palmo, lazo, gomma), tavole .canvas 1.0, lavagna offline come isola separata e rilevamento locale delle foto doppie.',
    examples: [
      { title: 'Moodboard visive', desc: 'Metti schizzi, note e riferimenti insieme su un’unica tavola.', file: 'Moodboard.canvas' },
      { title: 'Bozzetti veloci a penna', desc: 'Abbozza composizioni o loghi in file SVG aperti, visibili ovunque.', file: 'Bozzetti.ink.svg' },
      { title: 'Registro di mostre e studio', desc: 'Tieni traccia dei costi dei materiali, delle misure delle cornici e delle scadenze delle gallerie.', file: 'Brief studio.md' },
    ],
    demoLinks: ['Esplora le tavole visive', 'Prova lavagna e penna'],
  },
  music: {
    tabLabel: 'Musica',
    eyebrow: 'Diari di studio, testi e songwriting',
    headline: 'Testi, giri di accordi, scalette e diari di studio tranquilli, tutto offline.',
    simpleDesc: 'Scrivi le strofe in modo pulito, annota tempo o tonalità a margine, abbozza la struttura dei brani e tieni le note delle prove pronte sul telefono o sul tablet.',
    expertNote: 'Blocchi a spaziatura fissa per allineare gli accordi, timer di concentrazione tranquillo con cronometro e Pomodoro, righe sotto ## Time log ed esportazione PDF offline (Beta).',
    examples: [
      { title: 'Canzoni e accordi', desc: 'Testi, ordine delle strofe e cambi di accordo restano leggibili sul palco.', file: 'Bozza canzone.md' },
      { title: 'Routine di esercizio', desc: 'Annota i brani studiati e gli obiettivi di tempo, senza invadenti contatori di serie.', file: 'Diario di studio.md' },
      { title: 'Scalette e concerti', desc: 'Ordine dei brani, checklist dell’attrezzatura e note sul locale in un’unica cartella.', file: 'Scaletta.md' },
    ],
    demoLinks: ['Apri scrittura e agenda'],
  },
  creative: {
    tabLabel: 'Creatività e media',
    eyebrow: 'Pianificazione dei contenuti, copioni e storytelling',
    headline: 'Pianifica con calma copioni, servizi fotografici, calendari editoriali e post per i social.',
    simpleDesc: 'Porta le idee dalla prima scintilla al pezzo pubblicato, con semplici bacheche di stato, liste di inquadrature e didascalie che non spariscono mai dentro un social.',
    expertNote: 'Bacheche Kanban guidate dai tag #status/, indicatori WIP discreti, matrice di Eisenhower 2x2 per le priorità e storyboard .canvas.',
    examples: [
      { title: 'Calendario editoriale', desc: 'Segui le idee dalla bozza alla programmazione con checklist settimanali.', file: 'Piano contenuti.md' },
      { title: 'Copioni per video e podcast', desc: 'Collega in modo ordinato note di ricerca, timestamp e domande per gli ospiti.', file: 'Episodio 012.md' },
      { title: 'Checklist per le riprese', desc: 'Schemi delle luci, note sulle location e bozze delle didascalie, tutto insieme.', file: 'Lista inquadrature.md' },
    ],
    demoLinks: ['Apri contenuti e Kanban'],
  },
  business: {
    tabLabel: 'Lavoro e carriera',
    eyebrow: 'Note di lavoro, finanze e carriera',
    headline: 'Organizza riunioni, promemoria per i clienti, budget e note di carriera in file che tieni tu.',
    simpleDesc: 'Tieni le azioni delle riunioni, le ipotesi trimestrali, le bozze del portfolio e la preparazione ai colloqui in testo semplice, da salvare e condividere con chiunque.',
    expertNote: 'Modelli di economia unitaria collegati tra loro, Market-BreakEven.ink.svg, cruscotto Oggi, viste attività Kanban/Eisenhower e sincronizzazione WebDAV facoltativa (Beta in programma).',
    examples: [
      { title: 'Riunioni e seguiti', desc: 'Scrivi le azioni in qualsiasi nota di riunione e rivedile in un’unica coda.', file: 'Note clienti.md' },
      { title: 'Economia e promemoria', desc: 'Budget, ipotesi e sintesi chiare delle decisioni restano collegati.', file: 'Economia unitaria.md' },
      { title: 'Carriera e portfolio', desc: 'Cura nel tempo le bozze del CV, le lettere di presentazione e le storie per i colloqui.', file: 'Note carriera.md' },
    ],
    demoLinks: ['Prova economia e business'],
  },
  software: {
    tabLabel: 'Software e informatica',
    eyebrow: 'Sviluppatori, architetti e ricercatori',
    headline: 'Tieni RFC, runbook, bacheche di architettura e specifiche in testo semplice accanto al tuo lavoro.',
    simpleDesc: 'Ricerca veloce da tastiera, blocchi di codice puliti e tavole di diagrammi in file normali che funzionano bene con Git e con qualsiasi editor.',
    expertNote: 'SQLite FTS5 nativo in Rust su 100.000 note, suggerimenti da tastiera con Ctrl+J, salvataggi atomici temp+rename, diff che preservano i byte e grafo locale dei collegamenti.',
    examples: [
      { title: 'Architettura e RFC', desc: 'Versiona le decisioni tecniche come Markdown leggibile accanto ai diagrammi.', file: 'Architettura API.md' },
      { title: 'Runbook operativi', desc: 'Checklist per risolvere i problemi, veloci e ricercabili, del tutto offline.', file: 'Runbook.md' },
      { title: 'Articoli di ricerca', desc: 'Collega benchmark, algoritmi e diagrammi di sistema in un unico grafo.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Apri software e lavagna'],
  },
  engineering: {
    tabLabel: 'Ingegneria',
    eyebrow: 'Energia, meccanica, industria e controllo',
    headline: 'Fogli di dimensionamento, equazioni, verifiche strutturali e schemi vettoriali aperti, tutto insieme.',
    simpleDesc: 'Pensato in tutta la sua profondità per ingegneri e studenti di ingegneria: calcoli, tabelle dei componenti, note Kaizen e diagrammi chiari, leggibili anche tra decenni.',
    expertNote: 'Profondità ingegneristica completa, Tier 1–3: KaTeX + Typst (Beta), diagrammi vettoriali .ink.svg, tabelle dei carichi GFM, Kanban/Eisenhower, grafo locale e diff senza riscritture.',
    examples: [
      { title: 'Energia e microreti', desc: 'Dimensiona insieme impianti fotovoltaici, dispacciamento delle batterie e curve di carico giornaliere.', file: 'Dispacciamento microrete.ink.svg' },
      { title: 'Meccanica e strutture', desc: 'Documenta i diagrammi di taglio e momento flettente delle travi accanto alle verifiche dei materiali.', file: 'Trave SFD BMD.ink.svg' },
      { title: 'Industria e controllo', desc: 'Segui il bilanciamento del takt sulla linea di montaggio, le mappe VSM e la taratura degli anelli PID.', file: 'Anello PID.ink.svg' },
    ],
    demoLinks: ['Dispacciamento energia', 'Trave: SFD e BMD', 'Bilanciamento linea VSM', 'Anello di controllo PID'],
  },
};
