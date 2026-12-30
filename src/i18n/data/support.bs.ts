// Bosnian (bs) strings of /support. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
// {mail} follows a colon; link texts are inflected for the sentence they sit in.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Pomoć | Octapse',
  description: 'Kako postaviti pitanje ili prijaviti grešku.',
  kicker: 'Pomoć',
  h1: 'Pitanja i prijave grešaka',
  ledeSimple: 'Zapelo je, nešto ne radi ili imaš ideju? Piši nam. Dovoljna je kratka poruka tvojim riječima.',
  ledeExpert: 'Pitanja, prijave grešaka i ideje su dobrodošli. Jedna tema po poruci pomaže nam da brže odgovorimo.',
  contact: 'Kontakt',
  howH: 'Kako nam pisati',
  stepsHtml: [
    'Piši nam: {mail}.',
    'Napiši šta je trebalo da se desi i šta se desilo umjesto toga.',
    'Dodaj koji uređaj koristiš, na primjer „telefon s Androidom 15“ ili „laptop s Fedorom“.',
    'Dodaj verziju aplikacije Octapse: otvori „Postavke“, zatim „O aplikaciji Octapse“, odaberi „Copy version info“ i zalijepi to u poruku.',
  ],
  contactExpertHtml: 'Piši nam: {mail}. Navedi svoj uređaj, verziju njegovog sistema i verziju aplikacije Octapse (Postavke › O aplikaciji Octapse › Copy version info).',
  replyTime: 'Obično odgovaramo u roku od nekoliko dana.',
  reportH: 'Prijava greške koja pomaže',
  report: [
    'Koraci koji vode do greške, počevši od otvaranja aplikacije.',
    'Šta je bilo očekivano i šta se desilo umjesto toga.',
    'Da li se to dešava i u novom, praznom folderu s bilješkama.',
    'Kod rušenja ili zamrzavanja: otprilike kada se desilo i šta je aplikacija radila.',
  ],
  privacyH: 'Tvoje bilješke ostaju kod tebe',
  privacySimple: 'Molimo te, ne šalji svoje bilješke. Ako nam neka zatreba da pronađemo grešku, tražit ćemo baš tu jednu bilješku, a iz nje prvo možeš ukloniti sve privatno.',
  privacyExpert: 'Molimo te, ne šalji svoje bilješke, osim ako zatražimo jednu bilješku da reprodukujemo grešku.',
  beforeH: 'Prije nego što pišeš',
  beforeHtml: [
    '{guides} objašnjavaju kako prenijeti bilješke i imati ih na svakom uređaju.',
    '{download} pomaže ti da odabereš pravu datoteku za svoj uređaj.',
    '{demo} pokazuje kako stvari rade, bez instaliranja.',
  ],
  beforeExpertHtml: 'Prije nego što pišeš: {guides} objašnjavaju kako prenijeti bilješke i imati ih na svakom uređaju.',
  translateH: 'Pomozi prevesti Octapse',
  translateSimpleHtml: 'Octapse se prevodi na sve više jezika. Ako ti neka riječ na tvom jeziku zvuči pogrešno ili nespretno, prikladniju možeš predložiti ovdje: {translate}. Programiranje nije potrebno.',
  translateExpertHtml: 'Tekstovi aplikacije, lista pojmova za svaki jezik i pravila stila nalaze se ovdje: {translate} (MIT). Pogrešan tekst prijavi obrascem Translation error ili izmijeni <code>locales/&lt;code&gt;/</code> i otvori pull request; <code>CONTRIBUTING.md</code> objašnjava kako.',
  links: { guides: 'Vodiči', download: 'Stranica za preuzimanje', demo: 'Interaktivni demo', slot: 'adresa za kontakt', translate: 'octapse-translations na GitHubu' },
};
