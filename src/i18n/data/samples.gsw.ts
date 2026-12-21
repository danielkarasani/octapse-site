// Swiss German (Schwiizerdütsch) text of the example-folder downloads (src/data/samples.ts): the tips, the generated
// "Da aafange.md" and the board columns of samples/gsw/<slug>/. Drafted by Claude; informal "du" (imperatives in the
// singular); spelling and terms from octapse-translations glossary/gsw.md and src/i18n/GLOSSARY.md.
// [[Links]] name the notes in samples/gsw/<slug>/ (the card's `files` in folders.gsw.ts). App button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Hak en Punkt i [[Iichaufe]] ab: Er verschwindet sofort us de Lischte vo de offene Ufgabe.', 'Träg dini eigete Termin i [[Schueltermin]] ii: Schriib de Tag i @due(…) hinder e Zile.'],
  'trip-to-lisbon': ['Öffne [[Tag-für-Tag]] uf em Handy: Es gaht au ohni Empfang, sogar im Flugzüg.', 'Zeichne mit em Finger oder em Stift uf d Routeskizze am Änd vo [[Tag-für-Tag]].'],
  recipes: ['Folg em Link vo [[Ässensplan]] zu [[Lasagne]] und lueg dir dänn d Rückverwiis aa.', 'Nimm i [[Vorrat]] en Hake weg: De Punkt landet bi de andere offene Ufgabe.'],
  'health-fitness': ['Füeg nach em nächschte Spaziergang oder Lauf e Zile i d Tabälle i [[Trainingstagebuech]] ii.', 'Öffne [[Erinnerige]]: Wiederkehrendi Ufgabe chömed vo sälber zrugg, wänn du sie abghakt häsch.'],
  money: ['Träg dini eigete Zahle i [[Budget-2027]] ii: D Tabälle bliibt als eifache Text läsbar.', 'Lueg vor jedem Verlängerigstermin i [[Abos]].'],
  wedding: ['Öffne [[Board]] als Board: Jedi Hochzitsufgab isch e Charte, wo du vo de erschte bis zur letschte Spalte schiebsch.', 'Füeg i [[Gäscht]] en Gascht dezue und gib de Antwort es Fälligkeitsdatum.'],
  semester: ['Kopier [[Vorlesig-01]] für jedi neui Vorlesig.', 'Öffne [[Prüefige]] i de Kaländeransicht, dänn gsehsch d Wuche vor jeder Prüefig.'],
  thesis: ['Verlink e neui Läsnotiz mit [[Quälle]] und lueg sie i de Rückverwiis aa.', 'Exportier [[Kapitel-1]] als PDF, sobald es für dini Betreuig parat isch.'],
  'learning-spanish': ['Suech es Wort us [[Wörtli]] und lueg, weli Notize es alles bruuched.', 'Hak d täglich Ufgab i [[Üebig]] ab: Morn chunnt sie wieder.'],
  'lesson-plans': ['Kopier [[Klass-7B]] für dini andere Klasse.', 'Öffne [[Vorbereitig-Mäntig]] am Sunntigabig und hak am Mäntigmorge d Pünkt ab.'],
  'job-search': ['Öffne [[Bewerbige]] als Board: {jobCols} sind Spalte.', 'Verschieb e Charte in e anderi Spalte: I de Datei ändert sich nur ires Status-Tag.'],
  'small-shop': ['Öffne [[Bstellige]]: D Gschänktüte händ hohi Priorität.', 'Skizzier dis eiget Schaufänschter näbe dem i [[Bstellige]].'],
  clients: ['Öffne d Eisenhower-Matrix: Ufgabe mit hoher Priorität und nahem Datum landed i «Do first».', 'Kopier [[Kund-Rossi]] für jede neue Kund.'],
  meetings: ['Schriib di nächscht Bsprächig als neui Notiz, benännt nach irem Datum, wie [[2027-01-12]].', 'Jede offe Punkt us jeder Bsprächigsnotiz staht i einere Ufgabelischte, ganz ohni Kopiere.'],
  novel: ['Schalt i [[Kapitel-03]] de Fokusmodus ii: Alles anderi tritt zrugg.', 'Klick i [[Kapitel-03]] uf de Link zum Teo, dänn springsch zu sim Teil i [[Figure]].'],
  songwriting: ['Leg d Demoufnahm näbe [[Text-Nachtzug]] und verlink sie us de Notiz.', 'Druck [[Setlist]] i grosser Schrift für d Bühni us.'],
  'design-portfolio': ['Zeichne mit em Stift über d Stimmigsskizze i [[Plakatserie]].', 'Träg jedi Feedbackrundi mit em Datum i [[Feedback]] ii.'],
  'content-calendar': ['Öffne [[Ideä]] als Board: {contentCols} sind Spalte zwüsche de erschte und de letschte.', 'Lueg d Veröffentlichigsdate vo [[Veröffentlichigsplan]] im Kaländer aa.'],
  'lab-notebook': ['Fang jede Tag mit ere neue Notiz aa, benännt nach em Datum, wie [[2027-02-03]].', 'D Formle i [[Protokoll]] wird als Mathe aazeigt, wänn s Mathe-Modul iigschalte isch.'],
  'bridge-project': ['Öffne [[Prüefig]] als Board, dänn chasch d Entwurfsprüefig verfolge.', 'D Formle i [[Laschte]] wärded als Mathe aazeigt; de Typst-Block wird grenderet, wänn s Typst-Modul iigschalte isch.'],
  'side-project': ['Leg de Ordner in es git-Repository: Jedi Änderig a ere Notiz gsehsch Zile für Zile.', 'Gib jedem neue Fähler i [[Fähler]] e Priorität: @pri(high), @pri(medium) oder @pri(low).'],
};

export const start: StartText = {
  file: 'Da aafange.md',
  title: 'Da aafange: {name}',
  intro: 'Das isch en Biispielordner vo de Octapse-Website. Jedi Datei drin isch eifache Text, wo jede Editor cha öffne.',
  tryH: 'Probier das us',
  howH: 'So bruuchsch ihn',
  how: ['Pack de Download us.', 'Öffne de Ordner in Octapse oder verschieb ihn i de Ordner, wo du scho bruuchsch.', 'Änder, benänn um oder lösch, was du wotsch. D Notize ghöred dir.'],
  goodH: 'Guet z wüsse',
  dates: 'D Date sind Biispiel vo Aafang 2027. Ersetz sie dur dini eigete.',
  own: 'Leg au dini eigete Dateie da ane, zum Biispiel {own}. Octapse bhaltet sie näbe de Notize.',
  or: ' oder ',
  extras: 'Boards, Kaländer, Skizze, Mathe und d Eisenhower-Matrix sind Module, wo du nach Wunsch iischaltisch. Das gaht i de Iistellige (Settings; d App isch vorerscht uf Änglisch).',
  all: 'Octapse-Biispiel',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '«gschickt», «interview» und «aagebot»',
  contentCols: '«gschribe» und «dreht»',
};
