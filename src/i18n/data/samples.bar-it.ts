// South Tyrolean text of the example-folder downloads (src/data/samples.ts): the tips, the generated "Do fongsch on.md"
// and the board columns of samples/bar-it/<slug>/. Drafted by Claude; informal "du"; spelling and terms from
// octapse-translations glossary/bar-IT.md and src/i18n/GLOSSARY.md.
// [[Links]] name the notes in samples/bar-it/<slug>/ (the card's `files` in folders.bar-it.ts). App button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Hak an Punkt in [[Einkaufn]] ab: Er verschwindet sofort aus der Liste mit die offenen Aufgobn.', 'Trag deine eigenen Termine in [[Schultermine]] ein: Schreib den Tog in @due(…) hinter a beliebige Zeile.'],
  'trip-to-lisbon': ['Öffne [[Tog-fir-Tog]] am Handy: Es geht ohne Empfang, auch im Flugzeug.', 'Zeichne mit dem Finger oder an Stift auf die Routenskizze am End va [[Tog-fir-Tog]].'],
  recipes: ['Folg dem Link va [[Essensplan]] zu [[Lasagne]] und schau dir donn die Backlinks on.', 'Nimm in [[Vorrat]] an Hakn weg: Der Punkt landet bei die anderen offenen Aufgobn.'],
  'health-fitness': ['Füg noch deinem nächstn Spaziergang oder Lauf a Zeile zur Tabelle in [[Trainingstogebuch]] dazu.', 'Öffne [[Erinnerungen]]: Aufgobn, de sich wiederholn, kemmen noch dem Abhakn va selber zruck.'],
  money: ['Trag deine eigenen Zahln in [[Budget-2027]] ein: Die Tabelle bleibt als einfacher Text lesbar.', 'Schau vor jedem Verlängerungstermin in [[Abos]].'],
  wedding: ['Öffne [[Board]] als Board: Jede Hochzeitsaufgobe isch a Karte, de du va der erstn bis zur letztn Spalte schiebsch.', 'Füg in [[Gäste]] an Gast dazu und gib der Antwort a Fälligkeitsdatum.'],
  semester: ['Kopier [[Vorlesung-01]] fir jede neue Vorlesung.', 'Öffne [[Prüfungen]] in der Kalenderansicht, donn siehsch du die Wochn vor jeder Prüfung.'],
  thesis: ['Verlink a neue Lesenotiz mit [[Quelln]] und schau sie dir in die Backlinks on.', 'Exportier [[Kapitel-1]] als PDF, sobald es fir deine Betreuung fertig isch.'],
  'learning-spanish': ['Such noch an Wort aus [[Vokabln]] und schau dir jede Notiz on, de es verwendet.', 'Hak die tägliche Aufgobe in [[Übung]] ab: Morgn isch sie wieder do.'],
  'lesson-plans': ['Kopier [[Klasse-7B]] fir deine anderen Klassn.', 'Öffne [[Vorbereitung-Montog]] am Sonntogabend und hak am Montog in der Fruah ab.'],
  'job-search': ['Öffne [[Bewerbungen]] als Board: {jobCols} sein Spalten.', 'Schieb a Karte in a andere Spalte: In der Datei ändert sich nur ihr Status-Tag.'],
  'small-shop': ['Öffne [[Bestellungen]]: Die Gschenksackln hobn hohe Priorität.', 'Skizzier dein eigenes Schaufenster neben dem in [[Bestellungen]].'],
  clients: ['Öffne die Eisenhower-Matrix: Aufgobn mit hoher Priorität und nahem Datum landn in „Do first“.', 'Kopier [[Kunde-Rossi]] fir jeden neuen Kundn.'],
  meetings: ['Schreib die nächste Besprechung als neue Notiz mit ihrem Datum als Nomen, wia [[2027-01-12]].', 'Jeder offene Punkt aus jeder Besprechungsnotiz steht in oaner Aufgobnliste, gonz ohne Kopiern.'],
  novel: ['Schalt in [[Kapitel-03]] den Fokusmodus ein: Olles andere tritt zruck.', 'Klick in [[Kapitel-03]] auf den Link zu Teo, donn springsch du zu seinem Teil in [[Figurn]].'],
  songwriting: ['Leg die Demoaufnahme neben [[Text-Nachtzug]] und verlink sie aus der Notiz.', 'Druck [[Setlist]] in großer Schrift fir die Bühne aus.'],
  'design-portfolio': ['Zeichne mit an Stift iber die Stimmungsskizze in [[Plakatserie]].', 'Trag jede Feedbackrunde mit Datum in [[Feedback]] ein.'],
  'content-calendar': ['Öffne [[Ideen]] als Board: {contentCols} sein Spalten zwischen der erstn und der letztn.', 'Schau dir die Termine zum Veröffentlichn aus [[Veröffentlichungsplan]] im Kalender on.'],
  'lab-notebook': ['Fong jeden Tog mit ana neuen Notiz on, mit dem Datum als Nomen, wia [[2027-02-03]].', 'Die Formel in [[Protokoll]] erscheint als Mathe, wenn des Mathe-Modul on isch.'],
  'bridge-project': ['Öffne [[Prüfung]] als Board, donn konnsch du die Entwurfsprüfung verfolgn.', 'Die Formeln in [[Lastn]] erscheinen als Mathe; der Typst-Block wird dargstellt, wenn des Typst-Modul on isch.'],
  'side-project': ['Leg den Ordner in a Git-Repository: Jede Änderung an ana Notiz siehsch du Zeile fir Zeile.', 'Gib jedem neuen Fehler in [[Fehler]] a Priorität: @pri(high), @pri(medium) oder @pri(low).'],
};

export const start: StartText = {
  file: 'Do fongsch on.md',
  title: 'Do fongsch on: {name}',
  intro: 'Des isch a Beispielordner va der Octapse-Website. Jede Datei drin isch einfacher Text, den jeder Editor öffnen konn.',
  tryH: 'Probier des aus',
  howH: 'So nutzsch du ihn',
  how: ['Pack den Download aus.', 'Öffne den Ordner in Octapse oder verschieb ihn in den Ordner, den du schun nutzt.', 'Änder, benenn um oder lösch, wos du willsch. Die Notizn ghörn dir.'],
  goodH: 'Guat zu wissn',
  dates: 'Die Daten sein Beispiele aus dem Frühjohr 2027. Ersetz sie durch deine eigenen.',
  own: 'Leg auch deine eigenen Dateien do her, zum Beispiel {own}. Octapse hebt sie neben die Notizn auf.',
  or: ' oder ',
  extras: 'Boards, Kalender, Skizzen, Mathe und die Eisenhower-Matrix sein Module, de du noch Wunsch einschaltesch. Des geht in die Einstellungen (Settings; die App isch vorerst auf Englisch).',
  all: 'Octapse-Beispiele',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '„gschickt“, „interview“ und „angebot“',
  contentCols: '„gschriebn“ und „gdreht“',
};
