// Bosnian (bs) strings of /migrate, with the app card summaries keyed by slug (English: src/data/apps.ts).
// Drafted by Claude. Informal "ti"; terms from octapse-translations glossary/bs.md (vault = spremište) and
// src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Pređi na Octapse | Ponesi svoje bilješke',
  description: 'Otvori postojeći folder s Markdown bilješkama takav kakav jeste ili donesi Markdown izvoz iz druge aplikacije.',
  kicker: 'Prelazak',
  h1: 'Donesi svoj folder. Zadrži svoje datoteke.',
  ledeSimple: 'Octapse čita obične datoteke u folderu koji odabereš. Ako su tvoje bilješke već datoteke, samo otvori taj folder. Ako su u nekoj drugoj aplikaciji, prvo sačuvaj njihovu kopiju.',
  ledeExpert: 'Octapse radi s običnim Markdown datotekama u folderu koji odabereš. Nema baze u koju se uvozi: usmjeri ga na svoje bilješke ili na izvoz iz druge aplikacije.',
  pathsH: 'Dva načina za početak',
  option: 'Opcija {n}',
  oneSimpleH: 'Tvoje bilješke su već datoteke',
  oneExpertH: 'Već imaš Markdown datoteke',
  oneSimple: 'Odaberi taj folder kad prvi put pokreneš Octapse. Octapse ostavlja svaku datoteku onakvu kakva jeste dok je ne urediš, a onda mijenja samo ono što je upisano.',
  oneExpert: 'Odaberi folder na ekranu dobrodošlice. Octapse ne mijenja nijednu datoteku dok neku ne urediš, a onda samo ono što je izmijenjeno.',
  twoSimpleH: 'Tvoje bilješke su u drugoj aplikaciji',
  twoExpertH: 'Tvoje bilješke su u drugoj aplikaciji',
  twoSimple: 'Većina aplikacija za bilješke može sačuvati kopiju tvojih bilješki (često se to zove „izvoz“). Odaberi Markdown, sačuvaj kopiju u prazan folder, a zatim taj folder otvori u aplikaciji Octapse. Veze i slike dolaze u onoj mjeri u kojoj ih druga aplikacija uključi u kopiju.',
  twoExpert: 'Izvezi ih kao Markdown u prazan folder, a zatim otvori taj folder. Folderi ostaju folderi; veze i prilozi rade tamo gdje ih izvoz zadrži.',
  knowH: 'Dobro je znati',
  knowHtml: [
    'Čuvanje kopije ništa ne mijenja u drugoj aplikaciji. Tvoje bilješke tamo ostaju kakve jesu.',
    'Datoteke čija se imena završavaju na <code>.md</code> su Markdown: običan tekst s malo oblikovanja, na primjer <code>#</code> ispred naslova.',
    'Ako kopija stigne kao <code>.zip</code> datoteka, prvo je raspakuj, a zatim otvori folder unutra.',
    'Želiš prvo malo razgledati? Počni od jednog od {folders}.',
  ],
  folders: 'primjera foldera',
  appsH: 'Prelazak iz druge aplikacije',
  appsSub: 'Kratki vodiči, svaki provjeren na trenutnom izdanju.',
  readGuide: 'Pročitaj vodič →',
  summaries: {
    obsidian: 'Otvori folder svog spremišta takav kakav jeste.',
    logseq: 'Direktno otvori graf zasnovan na datotekama.',
    joplin: 'Izvezi kao Markdown, a zatim otvori folder.',
    upnote: 'Izvezi kao Markdown, a zatim otvori folder.',
    bear: 'Izvezi bilješke kao Markdown s prilozima.',
    'apple-notes': 'Izvezi kao Markdown ili zalijepi tekst.',
  },
  trademark: 'Svaki navedeni proizvod je zaštitni znak svog vlasnika. Octapse nije povezan ni s jednim od njih.',
  endHeadline: 'Želiš isprobati na svom folderu s bilješkama?',
  endSecondary: 'Pogledaj sve funkcije',
};
