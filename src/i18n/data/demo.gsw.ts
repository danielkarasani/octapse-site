// Swiss German (Schwiizerdütsch) text of the /demo page frame (src/i18n/strings/demo.ts), same shape as English.
// Drafted by Claude. Address: informal "du", wording without address where natural.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Interaktivi Demo | Octapse',
  description: 'Probier de Arbetsbereich vo Octapse, 6 Ordner für verschideni Fachgebiet, optionali Module i de Syteleiste und iibauti Wärchzüg diräkt im Browser uus.',
  kicker: 'Interaktivi Demo',
  h1: 'Probier Octapse im Browser uus.',
  ledeSimple: 'E gspilti Kopie vo de App mit emne Biispielordner voll Notize. Klick dich dure: Nüt, wo du da machsch, wird gspeicheret, und nüt wird installiert.',
  ledeExpert: 'Klick dich dur Notize zu Alltag, Studium, Schriibe, Software, Ingenieurwese und Finanze, schalt optionali Module ii und uus und teste sechs iibauti Wärchzüg. Vor em Start ersetzed echti Uufnahme vo de App die Vorschaue.',
  jumpAria: 'Zu eme Abschnitt vo de Demo springe',
  jump: [['D App', 'Arbetsbereich'], ['Biispielordner', 'Nach Fachgebiet'], ['Extras', 'Optionali Module'], ['Nützlichi Wärchzüg', 'Workflow-Wärchzüg']],
  wsH: 'Interaktivi Vorschau vom Arbetsbereich',
  noticeHtml: 'Das isch di eifach Aasicht. Für Dateiformat, Tastekürzel und Spezifikatione obe uf de Syte uf <strong>Expert</strong> wächsle.',
  stepsAria: 'So probiersch es uus',
  stepsHtml: [
    '<b>Wähl e Notiz</b> us de Lischte, zum Biispiel de Wucheplan oder d Gliderig vom Buech.',
    '<b>Hak es Chäschtli ab.</b> Di glich Ufgab änderet sich im Planer und i de Datei sälber.',
    '<b>Wächsle obe d Aasicht:</b> «Planer» zeigt d Lischte für hüt und en Timer, «Grafik» zeigt Zeichnige und Mindmaps.',
  ],
  fields: {
    hSimple: 'En Ordner für jede Teil vo dim Läbe',
    hExpert: 'Lueg, wie verschideni Projekt en Ordner organisiered',
    subSimple: 'Wähl es Gebiet und lueg, was i so emne Ordner isch. Dänn öffne sini Notiz i de App obe.',
    subExpert: 'Wähl es Gebiet, lueg, was i sim Ordner bliibt, und öffne en diräkt i de Vorschau vom Arbetsbereich obe.',
  },
  modules: {
    hSimple: 'Schalt nur d Extras ii, wo du wotsch',
    hExpert: 'Teste, wie optionali Module ii- und uusgschaltet wärded',
    subSimple: 'Octapse fangt mit Notize und To-do-Lischte aa. Alles anderi isch es Extra zum Iischalte, so bliibed d Menüs churz.',
    subExpert: 'Leg d Schalter um und lueg, wie d Menüs uufgrumt bliibed, bis du es Wärchzüg iischaltisch.',
  },
  tools: {
    hSimple: 'Chliini Wärchzüg für de Alltag',
    hExpert: '6 Workflow-Wärchzüg live uusprobiere',
    subSimple: 'Entscheide, was zerscht chunnt, mach es suubers PDF, nänn Dateie sicher um, schütz dini Fotos und schriib Sache schnäll uf.',
    subExpert: 'Paarwiises Ranking, PDF-Export mit Typst, planti PDF-Zitat, Massenumbenänne mit Rückgängig, EXIF-Dateschutz-Backups und Schnällnotiz.',
  },
  endHeadline: 'Parat, zum es mit dim eigete Ordner uuszprobiere?',
  endSecondary: 'Alli Funktione aaluege',
};
