// Croatian (hr) text of /hr/privacy and /hr/legal. Drafted by Claude; not checked by a lawyer (gates.legalDraft);
// the Italian text is the one meant to become binding. Informal "ti"; terms from octapse-translations
// glossary/hr.md and src/i18n/GLOSSARY.md. Link and slot texts stand where their case does not matter.
import type { PrivacyText, LegalText } from '../strings/legal';

export const privacy: PrivacyText = {
  title: 'Privatnost | Octapse',
  description: 'Što aplikacija Octapse i ova stranica rade s podacima.',
  kicker: 'Privatnost',
  h1: 'Privatnost',
  ledeSimple: 'Što se događa s tvojim podacima, najprije jednostavnim riječima. Cijeli tekst slijedi u nastavku.',
  ledeExpert: 'Pravila za aplikaciju i ovu stranicu, a zatim kako ih stranica provodi.',
  aria: 'Pravila privatnosti',
  draft: 'Nacrt: ovaj tekst još nije pregledao pravnik. Obvezujuća će biti talijanska verzija.',
  shortH: 'Ukratko',
  shortLabels: {
    notes: 'Tvoje bilješke ostaju kod tebe.',
    sync: 'Sinkronizacija je tvoj izbor.',
    site: 'Ova stranica ništa ne čuva.',
    host: 'Jedna tvrtka vidi tvoj posjet.',
    ask: 'Možeš pitati.',
  },
  short: {
    notes: 'One su datoteke u mapi koju odabereš na mobitelu ili računalu. Aplikacija nema račun i ništa nam ne šalje.',
    sync: 'Aplikacija šalje tvoje bilješke samo ako uključiš sinkronizaciju, i to samo na poslužitelj koji je upisan.',
    site: 'Bez kolačića, bez praćenja, ništa se ne sprema na tvoj uređaj. Tamna tema i izbor Jednostavno ili Stručno pamte se samo dok je ova kartica otvorena.',
    host: 'Cloudflare isporučuje ove stranice, pa vidi tvoju internetsku adresu, kao i svaki web-hosting.',
    ask: 'Piši nam ako želiš saznati koje podatke o tebi imamo ili ako ih želiš ispraviti ili izbrisati.',
  },
  shortNote: 'Ovaj sažetak pomaže ti čitati tekst u nastavku; mjerodavan je cijeli tekst.',
  fullH: 'Cijeli tekst',
  appH: '1. dio: aplikacija Octapse',
  app: 'Octapse ne prikuplja, ne prenosi i ne dijeli osobne podatke. Nema račun, analitiku, oglase ni izvješća o rušenju. Tvoje bilješke ostaju u mapi koju odabereš; Octapse čita i piše samo ondje, uz vlastiti lokalni međuspremnik i postavke.',
  appFolder: 'Na Androidu su tvoje bilješke u privatnoj pohrani aplikacije ili u mapi koju odabereš. Za mapu koju sam odabereš Androidu treba dopuštenje „Pristup svim datotekama“; Octapse čita i piše samo u toj mapi.',
  appNet: 'Neki izborni dijelovi mogu koristiti internet, na primjer za prikaz pregleda web-poveznice. Svaki je isključen dok ga ne uključiš i povezuje se samo s adresama koje dopustiš.',
  siteH: '2. dio: ova stranica',
  donateHtml: 'Ako odlučiš donirati (vidi: {donate}), plaćanje se obavlja na stranici usluge koju odabereš ({services}), a ne ovdje. Ta usluga prosljeđuje izdavaču ono što ondje upišeš, primjerice ime, e-adresu, iznos i eventualnu poruku; izdavač te podatke koristi samo za vođenje evidencije o plaćanju kako to zakon nalaže. Na stranici svake usluge vrijede njezina vlastita pravila privatnosti.',
  siteHtml: 'Ova stranica ne postavlja kolačiće, ništa ne sprema na tvoj uređaj i ništa ne učitava s drugih stranica. Cloudflare obrađuje tvoju IP adresu kako bi isporučio stranice i zaštitio ih od napada (legitimni interes, čl. 6. st. 1. t. (f) GDPR-a); adresa se čuva samo ograničeno vrijeme, kako opisuju uvjeti privatnosti tvrtke Cloudflare. Prijenosi u SAD temelje se na Okviru za privatnost podataka EU-a i SAD-a.',
  mail: 'Ako nam pišeš e-poštom, tvoju adresu i poruku koristimo samo za odgovor i rješavanje opisanog problema (legitimni interes, čl. 6. st. 1. t. (f) GDPR-a). Na tvoj zahtjev ih brišemo.',
  github: 'Ako nešto prijaviš na GitHubu, tvoja prijava i ime računa ondje su javni i vrijede pravila privatnosti GitHuba.',
  bothH: 'Oba dijela',
  controllerHtml: 'Voditelj obrade: {controller}, {contact}.',
  rights: 'Možeš zatražiti pristup svojim podacima, njihov ispravak ili brisanje te prigovoriti njihovoj obradi. Možeš podnijeti i pritužbu talijanskom nadzornom tijelu Garante per la protezione dei dati personali.',
  techH: 'Tehničke pojedinosti',
  techHtml: [
    'Svaka se stranica šalje s <code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code> i <code>frame-ancestors \'none\'</code>: preglednik učitava skripte, stilove, fontove, slike i okvire samo s ove stranice.',
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> isključuje kameru, mikrofon i lokaciju.',
    'Tema i izbor Jednostavno/Stručno nalaze se u <code>window.name</code> kartice: bez kolačića, bez <code>localStorage</code> ili <code>sessionStorage</code>, ništa se ne zapisuje na disk, a nestaje kad se kartica zatvori.',
    'Izgradnja ne uspijeva ako ijedna stranica učitava datoteku s drugog poslužitelja (<code>scripts/check-budget.mjs</code>); stranica nema skriptu za analitiku ni praćenje.',
    'Primjeri mapa su zip datoteke izgrađene zajedno sa stranicom i posluženi s nje; preuzimanje je običan zahtjev za stranicom.',
  ],
  changed: 'Zadnja izmjena:',
  slots: {
    publisher: 'izdavač',
    contact: 'adresa za kontakt',
    date: 'datum',
  },
  donateLink: 'stranica za donacije',
};

export const legal: LegalText = {
  title: 'Pravne napomene | Octapse',
  description: 'Podaci o izdavaču.',
  kicker: 'Pravne napomene',
  h1: 'Pravne napomene',
  ledeSimple: 'Svaka web-stranica mora navesti tko je vodi. Ovo su podaci za Octapse.',
  ledeExpert: 'Podaci o izdavaču propisani talijanskim zakonom (D.Lgs. 70/2003, čl. 7.).',
  aria: 'Izdavač',
  draft: 'Nacrt: ovaj tekst još nije pregledao pravnik. Obvezujuća će biti talijanska verzija (Note legali).',
  labels: {
    publisher: 'Izdavač',
    seat: 'Sjedište',
    address: 'Adresa',
    mail: 'E-pošta',
  },
  slots: {
    publisher: 'izdavač',
    contact: 'adresa za kontakt',
  },
  seat: 'Merano, Južni Tirol, Italija',
  simpleHtml: 'Imaš pitanje o aplikaciji ili nešto ne radi? Kako nas kontaktirati, piše ovdje: {support}. Što se događa s tvojim podacima, piše ovdje: {privacy}.',
  expertHtml: 'Zaštita podataka: {privacy}. Pitanja i prijave pogrešaka: {support}.',
  links: {
    privacy: 'stranica o privatnosti',
    privacyPolicy: 'pravila privatnosti',
    support: 'pomoć',
    supportPage: 'stranica za pomoć',
  },
};
