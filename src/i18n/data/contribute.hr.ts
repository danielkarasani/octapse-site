// Croatian (hr) strings of /contribute. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/hr.md and src/i18n/GLOSSARY.md.
// Link texts stand in the nominative, so the sentences around {placeholders} are built to take it.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Pomozi poboljšati Octapse',
  description: 'Prijavi pogrešku, predloži ideju, pomozi s prijevodom ili podijeli primjer mape za svoje područje.',
  kicker: 'Sudjeluj',
  h1: 'Pomozi poboljšati Octapse',
  ledeSimple: 'Ne trebaš znati programirati. Pomaže jasna prijava pogreške, bolja riječ na tvom jeziku ili ideja za mapu iz tvog područja.',
  ledeExpert: 'Kôd aplikacije zasad nije javan, pa se pomaže putem prijava (issues), prijevoda i primjera mapa.',
  listLabel: 'Načini pomoći',
  cards: {
    report: {
      h: 'Prijavi pogrešku ili podijeli ideju',
      simpleHtml: 'Nešto ne radi ili ti u Octapseu nešto nedostaje? {issue} na GitHubu. Nemaš GitHub račun? Piši na: {mail}.',
      expertHtml: '{issue}: jedna pogreška ili ideja po prijavi, s koracima, očekivanim i stvarnim ishodom, uređajem i verzijom Octapsea. Najprije pregledaj {issues}. Bez GitHub računa: {mail}.',
    },
    translate: {
      h: 'Pomozi s prijevodom',
      simpleHtml: 'Stranica je dostupna na više jezika (trenutno: {count}). Predloži bolju riječ ili pomozi pokrenuti novi jezik. Za to služi ovo mjesto: {translate}.',
      expertHtml: 'Tekstovi aplikacije i popis pojmova za svaki jezik nalaze se ovdje: {translate} (MIT). Izmjene predlaži kao pull requestove; novi jezici kreću od njegova predloška.',
    },
    folders: {
      h: 'Podijeli ideju za mapu',
      simpleHtml: 'Pokaži kako se Octapse može koristiti u tvom području: nekoliko kratkih bilješki u jednoj mapi, kao što su ovi: {folders}. Dobre ideje mogu im se pridružiti.',
      expertHtml: 'Mala mapa običnih <code>.md</code> datoteka s tvojim vlastitim tekstom, bez ičega privatnog. Priloži je kao <code>.zip</code> novoj prijavi. Za stil pogledaj: {folders}.',
    },
    test: {
      h: 'Isprobaj probne verzije',
      simpleHtml: 'Instaliraj probnu verziju (nalazi se ovdje: {download}) i javi nam što ne radi. Probne verzije još mogu imati nedostataka, zato čuvaj kopiju svoje mape s bilješkama.',
      expertHtml: 'Probne verzije nalaze se ovdje: {download}. Regresije prijavi s verzijom iz Postavke › O Octapseu › Copy version info. Čuvaj sigurnosnu kopiju svoje mape.',
    },
    word: {
      h: 'Reci nekome',
      simpleHtml: 'Poznaješ nekoga čije su bilješke razbacane po mnogo aplikacija? Pošalji mu poveznicu na ovu stranicu.',
      expertHtml: 'Poveznica s tvoje stranice, iz bilješki ili s popisa pomaže drugima pronaći Octapse. Stranica nema gumbe za dijeljenje, pa te ništa ne prati.',
    },
  },
  links: {
    issue: 'Otvori prijavu',
    issues: 'otvorene prijave',
    slot: 'e-adresa projekta (uskoro)',
    support: 'Stranica za pomoć',
    translate: 'repozitorij prijevoda',
    folders: 'primjeri mapa',
    download: 'stranica za preuzimanje',
  },
  endHeadline: 'Hvala ti na pomoći.',
  endSecondary: 'Isprobaj demo',
};
