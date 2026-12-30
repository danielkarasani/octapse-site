// Croatian (hr) strings of /support. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/hr.md and src/i18n/GLOSSARY.md.
// The app's menu names stay English, as on screen, in Croatian quotes. Link texts stand in the nominative.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Pomoć | Octapse',
  description: 'Kako postaviti pitanje ili prijaviti pogrešku.',
  kicker: 'Pomoć',
  h1: 'Pitanja i prijave pogrešaka',
  ledeSimple: 'Zapelo je, nešto ne radi ili imaš ideju? Piši nam. Dovoljna je kratka poruka tvojim riječima.',
  ledeExpert: 'Pitanja, prijave pogrešaka i ideje su dobrodošli. Jedna tema po poruci pomaže nam brže odgovoriti.',
  contact: 'Kontakt',
  howH: 'Kako nam pisati',
  stepsHtml: [
    'Piši na: {mail}.',
    'Opiši što je trebalo biti i što se umjesto toga dogodilo.',
    'Dodaj koji uređaj koristiš, na primjer „mobitel s Androidom 15“ ili „prijenosnik s Fedorom“.',
    'Dodaj verziju Octapsea: otvori „Postavke“, zatim „O Octapseu“, odaberi „Copy version info“ i zalijepi to u poruku.',
  ],
  contactExpertHtml: 'Piši na: {mail}, i navedi uređaj, verziju njegova sustava i verziju Octapsea (Postavke › O Octapseu › Copy version info).',
  replyTime: 'Obično odgovaramo u roku od nekoliko dana.',
  reportH: 'Prijava pogreške koja pomaže',
  report: [
    'Koraci koji dovode do pogreške, počevši od otvaranja aplikacije.',
    'Što se očekivalo i što se umjesto toga dogodilo.',
    'Događa li se to i u novoj, praznoj mapi s bilješkama.',
    'Kod rušenja ili zamrzavanja: otprilike kada se dogodilo i što je aplikacija tada radila.',
  ],
  privacyH: 'Tvoje bilješke ostaju kod tebe',
  privacySimple: 'Molimo ne šalji nam svoje bilješke. Ako nam neka zatreba za pronalazak pogreške, tražit ćemo baš tu jednu bilješku, a iz nje najprije možeš ukloniti sve privatno.',
  privacyExpert: 'Molimo ne šalji nam svoje bilješke, osim ako zatražimo jednu bilješku za reproduciranje pogreške.',
  beforeH: 'Prije nego što pišeš',
  beforeHtml: [
    'Kako prenijeti bilješke i držati ih na svakom uređaju, objašnjavaju {guides}.',
    'Pravu datoteku za svoj uređaj pomoći će ti odabrati {download}.',
    'Kako stvari rade, bez ikakve instalacije, pokazuje {demo}.',
  ],
  beforeExpertHtml: 'Prije nego što pišeš: kako prenijeti bilješke i držati ih na svakom uređaju, objašnjavaju {guides}.',
  translateH: 'Pomozi prevesti Octapse',
  translateSimpleHtml: 'Octapse se prevodi na sve više jezika. Ako ti neka riječ na tvom jeziku zvuči pogrešno ili nespretno, bolju možeš predložiti ovdje: {translate}. Programiranje nije potrebno.',
  translateExpertHtml: 'Tekstovi aplikacije, popis pojmova za svaki jezik i pravila stila nalaze se ovdje: {translate} (MIT). Pogrešan tekst prijavi obrascem „Translation error“ ili izmijeni <code>locales/&lt;code&gt;/</code> i otvori pull request; <code>CONTRIBUTING.md</code> objašnjava kako.',
  links: {
    guides: 'vodiči',
    download: 'stranica za preuzimanje',
    demo: 'interaktivni demo',
    slot: 'adresa za kontakt',
    translate: 'octapse-translations na GitHubu',
  },
};
