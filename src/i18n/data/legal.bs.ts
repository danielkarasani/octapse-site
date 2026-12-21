// Bosnian (bs) strings of /privacy and /legal. Drafted by Claude; not checked by a lawyer (the Italian text binds).
// Informal "ti"; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
// Placeholders stand after a colon or as an apposition, so no case ending depends on them.
import type { PrivacyText, LegalText } from '../strings/legal';

export const privacy: PrivacyText = {
  title: 'Privatnost | Octapse',
  description: 'Šta aplikacija Octapse i ova web-stranica rade s podacima.',
  kicker: 'Privatnost',
  h1: 'Privatnost',
  ledeSimple: 'Šta se dešava s tvojim podacima, prvo jednostavnim riječima. Cijeli tekst slijedi ispod.',
  ledeExpert: 'Pravila za aplikaciju i ovu web-stranicu, a zatim kako ih web-stranica provodi.',
  aria: 'Pravila privatnosti',
  draft: 'Nacrt: ovaj tekst još nije pregledao pravnik. Obavezujuća će biti italijanska verzija.',
  shortH: 'Ukratko',
  shortLabels: {
    notes: 'Tvoje bilješke ostaju kod tebe.',
    sync: 'Sinhronizacija je tvoj izbor.',
    site: 'Ova web-stranica ništa ne čuva.',
    host: 'Jedna kompanija vidi tvoju posjetu.',
    ask: 'Možeš pitati.',
  },
  short: {
    notes: 'One su datoteke u folderu koji odabereš na telefonu ili računaru. Aplikacija nema račun i ništa nam ne šalje.',
    sync: 'Samo ako je uključiš, aplikacija šalje tvoje bilješke, i to samo na server koji je unesen.',
    site: 'Bez kolačića, bez praćenja, ništa se ne sprema na tvoj uređaj. Tamni način i izbor „Jednostavno“ ili „Stručno“ pamte se samo dok je ova kartica otvorena.',
    host: 'Cloudflare isporučuje ove stranice, pa vidi tvoju internet-adresu, kao i svaki web-hosting.',
    ask: 'Piši nam da saznaš koje podatke o tebi imamo, ili da ih ispravimo ili obrišemo.',
  },
  shortNote: 'Ovaj sažetak pomaže da pročitaš tekst ispod; važeći je cijeli tekst.',
  fullH: 'Cijeli tekst',
  appH: 'Dio 1: Aplikacija Octapse',
  app: 'Octapse ne prikuplja, ne prenosi i ne dijeli lične podatke. Nema račun, analitiku, oglase ni izvještaje o padovima. Tvoje bilješke ostaju u folderu koji odabereš; Octapse čita i piše samo tamo, uz svoj lokalni keš i postavke.',
  appFolder: 'Na Androidu su tvoje bilješke u privatnoj pohrani aplikacije ili u folderu koji odabereš. Za folder koji sam odabereš Android traži dozvolu „Pristup svim datotekama“; Octapse čita i piše samo u tom folderu.',
  appSync: 'Dozvolu za internet koristi samo modul za sinhronizaciju, kad ga uključiš, i samo da pošalje bilješke na server koji je unesen.',
  siteH: 'Dio 2: Ova web-stranica',
  donateHtml: 'Ako odlučiš donirati preko {donate}, plaćanje se obavlja na stranici usluge koju odabereš ({services}), ne ovdje. Ta usluga prosljeđuje izdavaču ono što tamo uneseš, na primjer ime, e-adresu, iznos i eventualnu poruku; izdavač to koristi samo za evidenciju plaćanja kako zakon zahtijeva. Na stranici svake usluge važe njena pravila privatnosti.',
  siteHtml: 'Ova stranica ne postavlja kolačiće, ništa ne sprema na tvoj uređaj i ništa ne učitava s drugih stranica. Cloudflare obrađuje tvoju IP adresu da isporuči stranice i zaštiti ih od napada (legitimni interes, GDPR čl. 6(1)(f)); rok čuvanja: {retention}. Prijenosi u SAD oslanjaju se na okvir EU-US Data Privacy Framework.',
  bothH: 'Oba dijela',
  controllerHtml: 'Rukovalac podacima: {controller}, {contact}.',
  rights: 'Možeš zatražiti pristup svojim podacima, njihovu ispravku ili brisanje i usprotiviti se njihovoj obradi. Možeš podnijeti i pritužbu tijelu Garante per la protezione dei dati personali.',
  techH: 'Tehnički detalji',
  techHtml: [
    'Svaka stranica se šalje s <code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code> i <code>frame-ancestors \'none\'</code>: preglednik učitava skripte, stilove, fontove, slike i okvire samo s ove stranice.',
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> isključuje kameru, mikrofon i lokaciju.',
    'Tema i izbor „Jednostavno“/„Stručno“ čuvaju se u <code>window.name</code> kartice: bez kolačića, bez <code>localStorage</code> ili <code>sessionStorage</code>, ništa se ne piše na disk, nestaje kad se kartica zatvori.',
    'Izgradnja stranice ne uspijeva ako ijedna stranica učitava datoteku s drugog hosta (<code>scripts/check-budget.mjs</code>); stranica nema skriptu za analitiku ni praćenje.',
    'Primjeri foldera su zip datoteke napravljene zajedno sa stranicom i posluženi s nje; preuzimanje je običan zahtjev za stranicu.',
  ],
  changed: 'Posljednja izmjena:',
  slots: { retention: 'rok čuvanja', publisher: 'izdavač', contact: 'adresa za kontakt', date: 'datum' },
  donateLink: 'stranice za donacije',
};

export const legal: LegalText = {
  title: 'Pravne informacije | Octapse',
  description: 'Podaci o izdavaču.',
  kicker: 'Pravne informacije',
  h1: 'Pravne informacije',
  ledeSimple: 'Svaka web-stranica mora reći ko je vodi. Ovo su podaci za Octapse.',
  ledeExpert: 'Podaci o izdavaču koje zahtijeva italijanski zakon (D.Lgs. 70/2003, čl. 7).',
  aria: 'Izdavač',
  draft: 'Nacrt: ovaj tekst još nije pregledao pravnik. Obavezujuća će biti italijanska verzija (Note legali).',
  labels: { publisher: 'Izdavač', address: 'Adresa', mail: 'E-mail' },
  slots: { publisher: 'izdavač', address: 'adresa sjedišta', contact: 'adresa za kontakt' },
  simpleHtml: 'Imaš pitanje o aplikaciji ili nešto ne radi? Kako nas kontaktirati, piše na {support}. Šta se dešava s tvojim podacima, piše na {privacy}.',
  expertHtml: 'Zaštita podataka: {privacy}. Pitanja i prijave grešaka: {support}.',
  links: { privacy: 'stranici o privatnosti', privacyPolicy: 'pravila privatnosti', support: 'podrška', supportPage: 'stranici podrške' },
};
