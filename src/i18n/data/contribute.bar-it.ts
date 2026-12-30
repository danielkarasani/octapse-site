// South Tyrolean (Südtirolerisch) text of /contribute (src/i18n/strings/contribute.ts), same shape as English.
// Drafted by Claude. Address: informal "du", lower case.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Hilf mit, Octapse besser zu mochn',
  description: 'Meld an Fehler, schlag a Idee vor, hilf beim Übersetzn oder teil an Beispielordner fir dein Fach.',
  kicker: 'Mitmochn',
  h1: 'Hilf mit, Octapse besser zu mochn',
  ledeSimple: 'Du musch nit programmiern kennen. A klare Fehlermeldung, a besseres Wort in deiner Sprache oder a Ordneridee fir dein Fach helfn schun.',
  ledeExpert: 'Der Code va der App isch vorerst privat. Mithelfn geat iber Issues, Übersetzungen und Beispielordner.',
  listLabel: 'Wege zum Mithelfn',
  cards: {
    report: {
      h: 'Fehler meldn oder Idee teiln',
      simpleHtml: 'Eppes geat nit, oder du tatsch dir eppes va Octapse wünschn? {issue} auf GitHub. Koa GitHub-Konto? Schreib an {mail}.',
      expertHtml: '{issue}: a Fehler oder a Idee je Issue, mit die Schritte, wos du erwartet hosch, wos passiert isch, deinem Gerät und der Octapse-Version. Schau zerst bei die {issues} noch. Ohne GitHub-Konto: {mail}.',
    },
    translate: {
      h: 'Beim Übersetzn helfn',
      simpleHtml: 'Die Website gibt’s in {count} Sprachen. Schlag im {translate} a besseres Wort vor oder hilf, a neue Sprache onzufongen.',
      expertHtml: 'Die Texte va der App und a Begriffsliste je Sprache liegn im {translate} (MIT). Änderungen kemmen als Pull Request; a neue Sprache fongt mit der Vorlage do on.',
    },
    folders: {
      h: 'A Ordneridee teiln',
      simpleHtml: 'Zeig, wia du Octapse in deinem Fach nutzn tatsch: a paar kurze Notizn in an Ordner, wia die {folders}. Guate Ideen kennen dazuakemmen.',
      expertHtml: 'A kleiner Ordner mit einfachen <code>.md</code>-Dateien, va dir gschriebn, ohne Privates. Häng ihn als <code>.zip</code> an a neues Issue. Den Stil zeign die {folders}.',
    },
    test: {
      h: 'Testversionen ausprobiern',
      simpleHtml: 'Installier a Testversion va der {download} und sog ins, wos nit geat. Testversionen kennen no Ecken und Kanten hobn, also bhalt a Kopie va deinem Notizordner.',
      expertHtml: 'Testversionen gibt’s auf der {download}. Meld Rückschritte mit der Version aus Einstellungen › Iber Octapse › Copy version info. Bhalt a Sicherung va deinem Ordner.',
    },
    word: {
      h: 'Weitersogn',
      simpleHtml: 'Du kennsch wen, dem seine Notizn iber viele Apps verstreut sein? Schick ihm oder ihr an Link zu der Seite.',
      expertHtml: 'A Link va deiner eigenen Seite, deine Notizn oder deiner Liste hilft andere, Octapse zu findn. Die Seite hot koane Teiln-Knöpfe, also verfolgt dich nix.',
    },
  },
  links: { issue: 'Öffne a Issue', issues: 'offenen Issues', slot: 'insere Projekt-E-Mail (kimmp glei)', support: 'Hilf-Seite', translate: 'Übersetzungs-Repository', folders: 'Beispielordner', download: 'Download-Seite' },
  endHeadline: 'Danke, dass du mithilfsch.',
  endSecondary: 'Demo ausprobiern',
};
