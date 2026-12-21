// Bosnian (bs) strings of /demo. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Interaktivni demo | Octapse',
  description: 'Isprobaj radni prostor aplikacije Octapse, 6 foldera iz različitih oblasti, prekidače za opcionalne module u bočnom panelu i ugrađene radne alate direktno u pregledniku.',
  kicker: 'Interaktivni demo',
  h1: 'Isprobaj Octapse u pregledniku.',
  ledeSimple: 'Prividna kopija aplikacije s primjerom foldera s bilješkama. Slobodno klikni bilo gdje: ništa od ovoga se ne sprema i ništa se ne instalira.',
  ledeExpert: 'Prođi kroz bilješke za svakodnevicu, studij, pisanje, softver, inženjerstvo i finansije, uključi ili isključi opcionalne module i isprobaj šest ugrađenih alata. Prije izlaska ove preglede zamijenit će stvarni snimci aplikacije.',
  jumpAria: 'Skoči na dio demoa',
  jump: [
    ['Aplikacija', 'Radni prostor'],
    ['Primjeri foldera', 'Po oblastima'],
    ['Dodaci', 'Opcionalni moduli'],
    ['Korisni alati', 'Radni alati'],
  ],
  wsH: 'Interaktivni pregled radnog prostora',
  noticeHtml: 'Ovo je prikaz jednostavnim riječima. Za formate datoteka, prečice i specifikacije prebaci na <strong>Stručno</strong> na vrhu stranice.',
  stepsAria: 'Kako isprobati',
  stepsHtml: [
    '<b>Odaberi bilješku</b> s liste bilješki, na primjer sedmični plan ili kostur knjige.',
    '<b>Označi kvadratić.</b> Isti zadatak se mijenja i u Planeru i u samoj datoteci.',
    '<b>Promijeni prikaz</b> na vrhu: „Planer“ pokazuje današnju listu i tajmer, „Vizuali“ pokazuju crteže i mape.',
  ],
  fields: {
    hSimple: 'Po jedan folder za svaki dio tvog života',
    hExpert: 'Pogledaj kako različiti projekti organizuju folder',
    subSimple: 'Odaberi oblast da vidiš šta takav folder sadrži, a zatim otvori njegovu bilješku u aplikaciji iznad.',
    subExpert: 'Odaberi oblast da vidiš šta ostaje u njenom folderu i otvori ga direktno u pregledu radnog prostora iznad.',
  },
  modules: {
    hSimple: 'Uključi samo dodatke koje želiš',
    hExpert: 'Isprobaj uključivanje i isključivanje opcionalnih modula',
    subSimple: 'Octapse počinje s bilješkama i listama zadataka. Sve ostalo je dodatak koji uključiš po želji, pa meniji ostaju kratki.',
    subExpert: 'Pomjeri prekidače i vidi kako meniji ostaju pregledni dok ne uključiš neki alat.',
  },
  tools: {
    hSimple: 'Mali alati za svakodnevne obaveze',
    hExpert: 'Isprobaj 6 radnih alata uživo',
    subSimple: 'Odluči šta je prvo, napravi uredan PDF, sigurno preimenuj datoteke, zaštiti svoje fotografije i brzo nešto zapiši.',
    subExpert: 'Rangiranje u parovima, izvoz u PDF preko Typsta, planirani citati iz PDF-a, masovno preimenovanje s poništavanjem, sigurnosne kopije s uklanjanjem EXIF podataka i brzi unos.',
  },
  endHeadline: 'Želiš li isprobati na svom folderu?',
  endSecondary: 'Pogledaj sve funkcije',
};
