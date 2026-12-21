// Croatian (hr) strings of /demo. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/hr.md and src/i18n/GLOSSARY.md.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Interaktivni demo | Octapse',
  description: 'Isprobaj izravno u pregledniku radni prostor Octapsea, 6 mapa po područjima, prekidače izbornih modula u bočnoj traci i ugrađene radne alate.',
  kicker: 'Interaktivni demo',
  h1: 'Isprobaj Octapse u pregledniku.',
  ledeSimple: 'Oponašana kopija aplikacije s primjerom mape bilješki. Slobodno klikaj: ništa od onoga što ovdje napraviš ne sprema se i ništa se ne instalira.',
  ledeExpert: 'Prođi kroz bilješke iz svakodnevice, studija, pisanja, razvoja softvera, inženjerstva i financija, isprobaj uključivanje i isključivanje izbornih modula te šest ugrađenih alata. Prije izlaska ove pretpregledne slike zamijenit će stvarne snimke zaslona aplikacije.',
  jumpAria: 'Skoči na dio demoa',
  jump: [['Aplikacija', 'Radni prostor'], ['Primjeri mapa', 'Po području'], ['Dodaci', 'Izborni moduli'], ['Praktični alati', 'Radni alati']],
  wsH: 'Interaktivni pretpregled radnog prostora',
  noticeHtml: 'Ovo je prikaz jednostavnim riječima. Za formate datoteka, prečace i specifikacije prebaci na <strong>Stručno</strong> na vrhu stranice.',
  stepsAria: 'Kako isprobati',
  stepsHtml: [
    '<b>Odaberi bilješku</b> s popisa bilješki, na primjer tjedni plan ili nacrt knjige.',
    '<b>Označi kvačicu.</b> Isti se zadatak ažurira u Planeru i u samoj datoteci.',
    '<b>Promijeni prikaz</b> na vrhu: „Planer“ prikazuje današnji popis i mjerač vremena, „Vizualno“ prikazuje crteže i mape.',
  ],
  fields: {
    hSimple: 'Jedna mapa za svaki dio tvog života',
    hExpert: 'Pogledaj kako različiti projekti organiziraju mapu',
    subSimple: 'Odaberi područje i pogledaj što takva mapa sadrži, a zatim otvori njezinu bilješku u aplikaciji iznad.',
    subExpert: 'Odaberi područje, pogledaj što ostaje u njegovoj mapi i otvori je izravno u pretpregledu radnog prostora iznad.',
  },
  modules: {
    hSimple: 'Uključi samo dodatke koje želiš',
    hExpert: 'Isprobaj uključivanje i isključivanje izbornih modula',
    subSimple: 'Octapse počinje s bilješkama i popisima zadataka. Sve ostalo je dodatak koji uključuješ po želji, pa izbornici ostaju kratki.',
    subExpert: 'Pomiči prekidače i pogledaj kako izbornici ostaju pregledni dok ne uključiš neki alat.',
  },
  tools: {
    hSimple: 'Mali alati za svakodnevne poslove',
    hExpert: 'Isprobaj uživo 6 radnih alata',
    subSimple: 'Odluči što je na redu prvo, napravi uredan PDF, sigurno preimenuj, zaštiti svoje fotografije i brzo nešto zapiši.',
    subExpert: 'Rangiranje u parovima, izvoz u PDF putem Typsta, planirani citati u PDF-u, skupno preimenovanje s poništavanjem, sigurnosne kopije s uklanjanjem EXIF podataka radi privatnosti i brzi zapis.',
  },
  endHeadline: 'Želiš li ga isprobati na vlastitoj mapi?',
  endSecondary: 'Istraži sve značajke',
};
