// Swiss German (Schwiizerdütsch) text of the Contribute page (src/i18n/strings/contribute.ts), same shape as English.
// Drafted by Claude. Address: informal "du", wording without address where natural.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Hilf, Octapse besser z mache',
  description: 'Meld en Fehler, schlag e Idee vor, hilf bim Übersetze oder teil en Biispielordner für dis Fachgebiet.',
  kicker: 'Mitmache',
  h1: 'Hilf, Octapse besser z mache',
  ledeSimple: 'Du muesch kei Code schriibe. En klare Fehlerbericht, es bessers Wort i dinere Sprach oder e Ordner-Idee für dis Fachgebiet hälfed alli.',
  ledeExpert: 'De Code vo de App isch vorerscht privat. Mitmache gaht drum über Issues, Übersetzige und Biispielordner.',
  listLabel: 'Wie du chasch hälfe',
  cards: {
    report: {
      h: 'En Fehler melde oder e Idee teile',
      simpleHtml: 'Öppis lauft nöd, oder du wünschsch dir, dass Octapse öppis cha? {issue} uf GitHub. Kei GitHub-Konto? Schriib a {mail}.',
      expertHtml: '{issue}: en Fehler oder e Idee je Issue, mit de Schritt, was du erwartet häsch, was passiert isch, dim Gerät und de Octapse-Version. Lueg zerscht d {issues} aa. Ohni GitHub-Konto: {mail}.',
    },
    translate: {
      h: 'Hilf bim Übersetze',
      simpleHtml: 'D Websyte git es i {count} Sprache. Schlag im {translate} es bessers Wort vor oder hilf, e neui Sprach aazfange.',
      expertHtml: 'D Text vo de App und e Begriffsliste je Sprach sind im {translate} (MIT). Änderige chömed als Pull Request; e neui Sprach fangt mit de Vorlag det aa.',
    },
    folders: {
      h: 'E Ordner-Idee teile',
      simpleHtml: 'Zeig, wie du Octapse i dim Fachgebiet bruuche würsch: es paar churzi Notize in emne Ordner, wie d {folders}. Gueti Idee chönd dezue cho.',
      expertHtml: 'En chliine Ordner mit eifache <code>.md</code>-Dateie, wo du sälber gschribe häsch, und nüt Privats drin. Häng en als <code>.zip</code> amne neue Issue aa. Für de Stil lueg d {folders} aa.',
    },
    test: {
      h: 'Testversione uusprobiere',
      simpleHtml: 'Installier e Testversion vo de {download} und säg eus, was nöd funktioniert. Testversione chönd no Ecke und Kante ha, drum mach e Kopie vo dim Notizordner.',
      expertHtml: 'Testversione findsch uf de {download}. Meld Regressione mit de Version us Settings › About › Copy version info (d App isch vorerscht uf Änglisch). Mach es Backup vo dim Ordner.',
    },
    word: {
      h: 'Verzell es wiiter',
      simpleHtml: 'Kennsch öpper, wo sini Notize i vile Apps verstreut het? Schick em en Link uf die Websyte.',
      expertHtml: 'En Link vo dinere eigete Syte, dine Notize oder dinere Lischte hilft andere, Octapse z finde. D Websyte het kei Teile-Chnöpf, drum verfolgt dich nüt.',
    },
  },
  links: { issue: 'Mach es Issue uf', issues: 'offene Issues', slot: 'eusi Projekt-E-Mail (chunnt bald)', support: 'Support-Syte', translate: 'Übersetzigs-Repository', folders: 'Biispielordner', download: 'Download-Syte' },
  endHeadline: 'Danke fürs Hälfe.',
  endSecondary: 'Demo uusprobiere',
};
