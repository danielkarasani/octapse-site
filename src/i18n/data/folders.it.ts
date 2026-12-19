// Italian text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Same rules as there: card text at most 25 words,
// file extensions unchanged, `tool` shown in Expert mode only. Terms: src/i18n/GLOSSARY.md.
import type { FolderGroup } from '../../data/folders';
import type { FolderText } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: 'Casa e vita',
  study: 'Studio e insegnamento',
  work: 'Lavoro e affari',
  creative: 'Creatività',
  technical: 'Scienza e tecnica',
};

export const cards: Record<string, FolderText> = {
  // Casa e vita
  'home-family': { name: 'Casa e famiglia', who: 'Famiglie', desc: 'Lista della spesa condivisa, faccende, date della scuola e le note di garanzia che non trovi mai.', files: ['Spesa.md', 'Faccende.md', 'Date scuola.md', 'Garanzia caldaia.pdf'], tool: 'Attività con date @due' },
  'trip-to-lisbon': { name: 'Viaggio a Lisbona', who: 'Chi viaggia', desc: 'Lista bagagli, biglietti, un piano giorno per giorno e uno schizzo del percorso, leggibili offline anche in aereo.', files: ['Lista bagagli.md', 'Giorno per giorno.md', 'Biglietti.pdf', 'Percorso.ink.svg'], tool: 'Allegati offline' },
  recipes: { name: 'Ricette', who: 'Chi cucina a casa', desc: 'Piatti preferiti collegati a un menù settimanale; la lista della spesa si compone da sola con le voci non spuntate.', files: ['Lasagne.md', 'Menù settimanale.md', 'Dispensa.md'], tool: 'Collegamenti e collegamenti in entrata' },
  'health-fitness': { name: 'Salute e fitness', who: 'Per tutti', desc: 'Diario degli allenamenti, domande per il medico e promemoria per i farmaci che restano sul tuo dispositivo.', files: ['Diario allenamenti.md', 'Domande medico.md', 'Promemoria.md'], tool: 'Note giornaliere' },
  money: { name: 'Soldi', who: 'Per tutti', desc: 'Un budget mensile, abbonamenti da disdire e documenti per le tasse, privati e offline.', files: ['Budget 2027.md', 'Abbonamenti.md', 'Documenti tasse.md'], tool: 'Tabelle in testo semplice' },
  wedding: { name: 'Matrimonio', who: 'Chi organizza eventi', desc: 'Lista degli invitati, idee per la location, uno schizzo dei tavoli e una bacheca di cose da fare fino al grande giorno.', files: ['Invitati.md', 'Location.md', 'Tavoli.ink.svg', 'Bacheca.md'], tool: 'Bacheca Kanban' },
  // Studio e insegnamento
  semester: { name: 'Semestre', who: 'Studenti', desc: 'Una nota per lezione, le date degli esami in una sola lista e schizzi veloci di ciò che c’era alla lavagna.', files: ['Lezione 01.md', 'Esami.md', 'Schizzo lavagna.ink.svg'], tool: 'Calendario a griglia mensile' },
  thesis: { name: 'Tesi', who: 'Studenti e ricercatori', desc: 'Capitoli, note di lettura collegate alle fonti e una tabella di marcia che tiene d’occhio la scadenza.', files: ['Capitolo 1.md', 'Fonti.md', 'Tabella di marcia.md'], tool: 'Esportazione in PDF' },
  'learning-spanish': { name: 'Imparare lo spagnolo', who: 'Chi impara una lingua', desc: 'Parole nuove, note di grammatica e una checklist di esercizio quotidiano, tutto ricercabile in un attimo.', files: ['Vocaboli.md', 'Grammatica.md', 'Esercizio.md'], tool: 'Ricerca a testo completo' },
  'lesson-plans': { name: 'Piani di lezione', who: 'Insegnanti', desc: 'Piani per ogni classe, schede in PDF e una lista di cosa preparare prima di lunedì.', files: ['Classe 7B.md', 'Scheda.pdf', 'Preparare lunedì.md'], tool: 'Agenda giornaliera' },
  // Lavoro e affari
  'job-search': { name: 'Ricerca di lavoro', who: 'Chi cambia lavoro', desc: 'Candidature come schede che passano da “inviata” a “colloquio”, con note per ogni conversazione.', files: ['Candidature.md', 'Note colloqui.md', 'CV.pdf'], tool: 'Colonne di stato Kanban' },
  'small-shop': { name: 'Piccolo negozio', who: 'Chi ha un negozio', desc: 'Fornitori, ordini da fare, cambi di orario e idee per la vetrina.', files: ['Fornitori.md', 'Ordini.md', 'Idee vetrina.ink.svg'], tool: 'Attività da tutte le note' },
  clients: { name: 'Clienti', who: 'Liberi professionisti', desc: 'Una nota per cliente, verbali delle riunioni e fatture in scadenza, ordinati per ciò che conta oggi.', files: ['Cliente Rossi.md', 'Verbali.md', 'Fatture.md'], tool: 'Matrice di Eisenhower' },
  meetings: { name: 'Riunioni', who: 'Team e responsabili', desc: 'Ordini del giorno e decisioni in testo semplice; i punti da fare diventano attività senza copiarli.', files: ['2027-01-12.md', 'Decisioni.md', 'Azioni.md'], tool: 'Day Queue' },
  // Creatività
  novel: { name: 'Romanzo', who: 'Chi scrive', desc: 'Capitoli, personaggi e una trama da riordinare a piacere; la modalità concentrazione nasconde tutto il resto.', files: ['Capitolo 03.md', 'Personaggi.md', 'Trama.md'], tool: 'Modalità concentrazione e struttura' },
  songwriting: { name: 'Canzoni', who: 'Musicisti', desc: 'Testi, giri di accordi, scalette e memo vocali allegati, tutto fianco a fianco.', files: ['Testo Treno di notte.md', 'Accordi.md', 'Scaletta.md', 'Demo.m4a'], tool: 'Allegati' },
  'design-portfolio': { name: 'Portfolio di design', who: 'Designer e artisti', desc: 'Schede dei progetti, schizzi d’atmosfera fatti con la penna e i commenti di ogni revisione.', files: ['Serie di poster.md', 'Moodboard.ink.svg', 'Commenti.md'], tool: 'Schizzi con la penna' },
  'content-calendar': { name: 'Calendario editoriale', who: 'Chi crea contenuti', desc: 'Idee per video, copioni e un piano settimanale delle pubblicazioni su una bacheca, dall’idea al post pubblicato.', files: ['Idee.md', 'Copione ep12.md', 'Piano pubblicazioni.md'], tool: 'Kanban e calendario' },
  // Scienza e tecnica
  'lab-notebook': { name: 'Quaderno di laboratorio', who: 'Chi fa ricerca', desc: 'Esperimenti datati, formule e tabelle dei risultati in file che sopravvivono a qualsiasi app.', files: ['2027-02-03.md', 'Protocollo.md', 'Risultati.md'], tool: 'Matematica con KaTeX' },
  'bridge-project': { name: 'Progetto ponte', who: 'Ingegneri', desc: 'Calcoli dei carichi, schizzi a mano, specifiche e una bacheca di attività per la revisione del progetto.', files: ['Carichi.md', 'Trave.ink.svg', 'Specifiche.md', 'Revisione.md'], tool: 'Barra della matematica e Typst' },
  'side-project': { name: 'Progetto personale', who: 'Chi programma', desc: 'Note di architettura, frammenti di codice, una lista di bug e una checklist di release sotto controllo di versione.', files: ['Architettura.md', 'Bug.md', 'Release.md'], tool: 'File semplici in git' },
};
