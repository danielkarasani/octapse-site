// Bosnian (bs) strings of /contribute. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
// Link texts are inflected for the sentence they sit in; {count} and {mail} follow a word that needs no case.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Pomozi oblikovati Octapse',
  description: 'Prijavi grešku, predloži ideju, pomozi s prijevodom ili podijeli primjer foldera za svoju oblast.',
  kicker: 'Doprinesi',
  h1: 'Pomozi oblikovati Octapse',
  ledeSimple: 'Ne moraš pisati kod. Jasna prijava greške, prikladnija riječ na tvom jeziku ili ideja za folder iz tvoje oblasti, sve to pomaže.',
  ledeExpert: 'Kod aplikacije je za sada privatan, pa se pomaže kroz prijave (issues), prijevode i primjere foldera.',
  listLabel: 'Načini da pomogneš',
  cards: {
    report: {
      h: 'Prijavi grešku ili podijeli ideju',
      simpleHtml: 'Nešto ne radi ili želiš da Octapse nešto može? {issue} na GitHubu. Nemaš GitHub račun? Piši nam: {mail}.',
      expertHtml: '{issue}: jedna greška ili ideja po prijavi, s koracima, onim što je očekivano, onim što se desilo, tvojim uređajem i verzijom aplikacije Octapse. Prvo pogledaj {issues}. Bez GitHub računa: {mail}.',
    },
    translate: {
      h: 'Pomozi s prijevodom',
      simpleHtml: 'Stranica postoji na više jezika (trenutno ukupno: {count}). Predloži prikladniju riječ ili pomozi započeti novi jezik u {translate}.',
      expertHtml: 'Tekstovi aplikacije i lista pojmova za svaki jezik nalaze se u {translate} (MIT). Izmjene predloži kao pull requestove; novi jezici počinju od njegovog šablona.',
    },
    folders: {
      h: 'Podijeli ideju za folder',
      simpleHtml: 'Pokaži kako se Octapse može koristiti u tvojoj oblasti: nekoliko kratkih bilješki u jednom folderu, po uzoru na {folders}. Dobre ideje mogu im se pridružiti.',
      expertHtml: 'Mali folder s običnim <code>.md</code> datotekama, tvojim vlastitim tekstom, bez ičeg privatnog. Priloži ga kao <code>.zip</code> uz novu prijavu. Za stil pogledaj {folders}.',
    },
    test: {
      h: 'Isprobaj testne verzije',
      simpleHtml: 'Na {download} instaliraj testnu verziju i javi nam šta ne radi. Testne verzije još mogu imati grube ivice, zato čuvaj kopiju svog foldera s bilješkama.',
      expertHtml: 'Testne verzije su na {download}. Regresije prijavi s verzijom iz Postavke › O aplikaciji Octapse › Copy version info. Čuvaj sigurnosnu kopiju svog foldera.',
    },
    word: {
      h: 'Reci nekome',
      simpleHtml: 'Znaš nekoga čije su bilješke rasute po mnogo aplikacija? Pošalji vezu do ove stranice.',
      expertHtml: 'Veza s tvoje stranice, iz tvojih bilješki ili s tvoje liste pomaže drugima da pronađu Octapse. Stranica nema dugmad za dijeljenje, pa te ništa ne prati.',
    },
  },
  links: {
    issue: 'Otvori prijavu',
    issues: 'otvorene prijave',
    slot: 'e-adresa projekta (uskoro)',
    support: 'stranica za pomoć',
    translate: 'repozitoriju prijevoda',
    folders: 'primjere foldera',
    download: 'stranici za preuzimanje',
  },
  endHeadline: 'Hvala ti na pomoći.',
  endSecondary: 'Isprobaj demo',
};
