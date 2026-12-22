// Bosnian (bs) strings of /donate. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Doniraj | Octapse',
  description: 'Kako podržati rad na aplikaciji Octapse, iznosom koji biraš.',
  kicker: 'Doniraj',
  h1: 'Podrži rad na aplikaciji Octapse',
  lede: 'Ako ti Octapse pomaže, možeš podržati njegov razvoj iznosom koji biraš.',
  chooseH: 'Odaberi uslugu',
  notes: {
    kofi: 'Jednokratan poklon, bez računa.',
    stripe: 'Preko Stripea, bez računa. Tamo se mogu pojaviti i drugi načini plaćanja koji se koriste u tvojoj zemlji.',
    githubsponsors: 'Jednokratno ili mjesečno, s tvojim GitHub računom. GitHub ne zadržava udio od ličnih sponzorstava.',
    buymeacoffee: 'Jednokratan poklon, bez računa.',
    paypal: 'Preko tvog PayPal računa.',
    liberapay: 'Ponavljajući pokloni preko evropske neprofitne organizacije; tamo se registruješ.',
  },
  labels: { stripe: 'Kartica · Apple Pay · Google Pay' },
  bankHtml: 'Više voliš bankovnu uplatu? Piši nam: {mail}. Bankovne podatke dobit ćeš e-mailom.',
  payNote: 'Plaćanje se obavlja na stranici same usluge, gdje biraš iznos. Octapse nikad ne vidi tvoje podatke o plaćanju.',
  nothingBack: 'Zauzvrat se ništa ne daje i u aplikaciji se ništa ne mijenja: nema značke, nema dodatne funkcije, nema imena u zahvalama. Aplikacija ne zna ko je donirao.',
  otherH: 'Drugi načini pomoći',
  tell: 'Reci nekome kome bi se mogao svidjeti.',
  reportHtml: 'Prijavi grešku ili podijeli ideju na {support}.',
  translateHtml: 'Pomozi prevesti Octapse: {translate}.',
  thanks: 'Hvala svima koji podržavaju Octapse.',
  privacyHtml: 'Usluga koju odabereš prosljeđuje izdavaču ono što tamo uneseš, na primjer ime, e-adresu, iznos i eventualnu poruku. Detalji: {privacy}.',
  links: { support: 'stranici podrške', translate: 'octapse-translations na GitHubu', privacy: 'privatnost' },
};
