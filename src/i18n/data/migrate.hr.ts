// Croatian (hr) strings of /migrate, with the app card summaries keyed by slug (English: src/data/apps.ts).
// Drafted by Claude. Informal "ti"; terms from octapse-translations glossary/hr.md (vault = spremište) and
// src/i18n/GLOSSARY.md. {folders} stands after a colon, so its case does not matter.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Prijeđi na Octapse | Ponesi svoje bilješke',
  description: 'Otvori postojeću mapu s Markdown bilješkama takvu kakva jest ili donesi Markdown izvoze iz druge aplikacije.',
  kicker: 'Prelazak',
  h1: 'Donesi svoju mapu. Zadrži svoje datoteke.',
  ledeSimple: 'Octapse čita obične datoteke u mapi koju odabereš. Ako su tvoje bilješke već datoteke, samo otvori tu mapu. Ako su unutar druge aplikacije, najprije spremi njihovu kopiju.',
  ledeExpert: 'Octapse radi s običnim Markdown datotekama u mapi koju odabereš. Nema uvoza ni u što: usmjeri ga na svoje bilješke ili na izvoz iz druge aplikacije.',
  pathsH: 'Dva načina za početak',
  option: 'Mogućnost {n}',
  oneSimpleH: 'Tvoje bilješke već su datoteke',
  oneExpertH: 'Već imaš Markdown datoteke',
  oneSimple: 'Odaberi tu mapu kad se Octapse prvi put pokrene. Octapse ostavlja svaku datoteku kakva jest dok je ne urediš, a tada mijenja samo ono što je upisano.',
  oneExpert: 'Odaberi mapu na zaslonu dobrodošlice. Octapse ne mijenja nijednu datoteku dok je ne urediš, a tada samo ono što je promijenjeno.',
  twoSimpleH: 'Tvoje bilješke su unutar druge aplikacije',
  twoExpertH: 'Tvoje bilješke su u drugoj aplikaciji',
  twoSimple: 'Većina aplikacija za bilješke može spremiti kopiju tvojih bilješki (to se često zove „izvoz“). Odaberi Markdown, spremi kopiju u praznu mapu, a zatim tu mapu otvori u Octapseu. Poveznice i slike dolaze s njima u mjeri u kojoj ih druga aplikacija uključi u kopiju.',
  twoExpert: 'Izvezi ih kao Markdown u praznu mapu, a zatim otvori tu mapu. Mape ostaju mape; poveznice i prilozi i dalje rade ondje gdje ih izvoz zadrži.',
  knowH: 'Dobro je znati',
  knowHtml: [
    'Spremanje kopije ništa ne mijenja u drugoj aplikaciji. Tvoje bilješke ondje ostaju kakve jesu.',
    'Datoteke čiji naziv završava na <code>.md</code> su Markdown: običan tekst s malo oblikovanja, primjerice <code>#</code> ispred naslova.',
    'Ako kopija stigne kao <code>.zip</code> datoteka, najprije je raspakiraj, a zatim otvori mapu unutra.',
    'Želiš se najprije malo osvrnuti? Kreni od jednog od ovih: {folders}.',
  ],
  folders: 'primjeri mapa',
  appsH: 'Dolaziš iz druge aplikacije',
  appsSub: 'Kratki vodiči, svaki provjeren s trenutnim izdanjem.',
  readGuide: 'Pročitaj vodič →',
  summaries: {
    obsidian: 'Otvori mapu svog spremišta takvu kakva jest.',
    logseq: 'Izravno otvori graf temeljen na datotekama.',
    joplin: 'Izvezi kao Markdown, a zatim otvori mapu.',
    upnote: 'Izvezi kao Markdown, a zatim otvori mapu.',
    bear: 'Izvezi bilješke kao Markdown s prilozima.',
    'apple-notes': 'Izvezi kao Markdown ili zalijepi.',
  },
  trademark: 'Svaki navedeni proizvod zaštitni je znak svog vlasnika. Octapse nije povezan ni s jednim od njih.',
  endHeadline: 'Želiš ga isprobati na vlastitoj mapi s bilješkama?',
  endSecondary: 'Istraži sve značajke',
};
