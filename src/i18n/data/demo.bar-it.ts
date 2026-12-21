// South Tyrolean (Südtirolerisch) text of /demo (src/i18n/strings/demo.ts), same shape as English.
// Drafted by Claude. Address: informal "du", lower case.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Interaktive Demo | Octapse',
  description: 'Probier den Arbeitsbereich va Octapse, 6 Fachordner, optionale Module in der Seitenleiste und eingebaute Werkzeuge direkt im Browser aus.',
  kicker: 'Interaktive Demo',
  h1: 'Probier Octapse im Browser aus.',
  ledeSimple: 'A Nachbildung va der App mit an Beispielordner voller Notizn. Klick dich durch: Nix davon werd gspeichert, und nix werd installiert.',
  ledeExpert: 'Klick dich durch Notizn aus Alltog, Studium, Schreibn, Software, Technik und Finanzen, schalt optionale Module um und test sechs eingebaute Werkzeuge. Echte Aufnahmen va der App ersetzn die Vorschauen vor dem Start.',
  jumpAria: 'Zu an Abschnitt va der Demo springen',
  jump: [['Die App', 'Arbeitsbereich'], ['Beispielordner', 'Noch Fachgebiet'], ['Extras', 'Optionale Module'], ['Praktische Werkzeuge', 'Workflow-Werkzeuge']],
  wsH: 'Interaktive Vorschau vom Arbeitsbereich',
  noticeHtml: 'Des isch die einfache Ansicht. Fir Dateiformate, Tastenkürzel und Spezifikationen wechsl obn auf der Seite zu <strong>Experte</strong>.',
  stepsAria: 'So probiersch es aus',
  stepsHtml: [
    '<b>Wähl a Notiz</b> aus der Liste, zum Beispiel den Wochnplan oder die Buchgliederung.',
    '<b>Hak a Kastl ab.</b> Die gleiche Aufgobe ändert sich im Planer und in der Datei selber.',
    '<b>Wechsl obn die Ansicht:</b> „Planer“ zeigt die Liste fir heit und an Timer, „Grafik“ zeigt Zeichnungen und Mindmaps.',
  ],
  fields: {
    hSimple: 'A Ordner fir jeden Bereich va deinem Lebn',
    hExpert: 'So ordnen verschiedene Projekte ihren Ordner',
    subSimple: 'Wähl an Bereich, schau, wos in so an Ordner liegt, und öffne donn seine Notiz obn in der App.',
    subExpert: 'Wähl an Bereich, um zu sehn, wos in seinem Ordner bleibt, und öffne ihn direkt obn in der Vorschau vom Arbeitsbereich.',
  },
  modules: {
    hSimple: 'Schalt nur die Extras ein, die du willsch',
    hExpert: 'Optionale Module ein- und ausschaltn',
    subSimple: 'Octapse startet mit Notizn und To-do-Listen. Olles andere isch a Extra zum Einschaltn, so bleibn die Menüs kurz.',
    subExpert: 'Leg die Schalter um und schau, wia die Menüs aufgräumt bleibn, bis du a Werkzeug einschaltsch.',
  },
  tools: {
    hSimple: 'Kleine Werkzeuge fir alltägliche Sochn',
    hExpert: '6 Workflow-Werkzeuge live ausprobiern',
    subSimple: 'Entscheid, wos zerst kimmp, moch a ordentliches PDF, benenn sicher um, schütz deine Fotos und notier Sochn schnell.',
    subExpert: 'Paarweises Ranking, PDF-Export mit Typst, geplante PDF-Zitate, Massenumbenennung mit Rückgängig, Backups mit EXIF-Datenschutz und Schnellerfassung.',
  },
  endHeadline: 'Bereit, es mit deinem eigenen Ordner zu probiern?',
  endSecondary: 'Olle Funktionen anschaun',
};
