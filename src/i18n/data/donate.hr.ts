// Croatian (hr) text of /hr/donate. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/hr.md and src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Podrži | Octapse',
  description: 'Kako podržati rad na Octapseu iznosom koji odabereš.',
  kicker: 'Podrži',
  h1: 'Podrži rad na Octapseu',
  lede: 'Ako ti Octapse pomaže, možeš podržati njegov razvoj iznosom koji odabereš.',
  chooseH: 'Odaberi uslugu',
  notes: {
    kofi: 'Jednokratni dar, račun nije potreban.',
    stripe: 'Putem Stripea, račun nije potreban. Ondje se mogu pojaviti i drugi načini plaćanja uobičajeni u tvojoj zemlji.',
    githubsponsors: 'Jednokratno ili mjesečno, s tvojim GitHub računom. GitHub ne zadržava dio osobnih sponzorstava.',
    buymeacoffee: 'Jednokratni dar, račun nije potreban.',
    paypal: 'Putem tvog PayPal računa.',
    liberapay: 'Redoviti darovi putem europske neprofitne organizacije; ondje se registriraš.',
  },
  labels: {
    stripe: 'Kartica · Apple Pay · Google Pay',
  },
  bankHtml: 'Radije bankovnom uplatom? Piši na: {mail}, a bankovne podatke dobit ćeš e-poštom.',
  payNote: 'Plaćanje se obavlja na stranici same usluge, gdje biraš iznos. Octapse nikada ne vidi tvoje podatke o plaćanju.',
  nothingBack: 'Ništa se ne daje zauzvrat i ništa se u aplikaciji ne mijenja: nema značke, nema dodatne značajke, nema imena u zahvalama. Aplikacija ne zna tko je darovao.',
  otherH: 'Drugi načini pomoći',
  tell: 'Reci nekome kome bi se mogao svidjeti.',
  reportHtml: 'Prijavi pogrešku ili podijeli ideju (vidi: {support}).',
  translateHtml: 'Pomozi prevesti Octapse: {translate}.',
  thanks: 'Hvala svima koji podržavaju Octapse.',
  privacyHtml: 'Usluga koju odabereš prosljeđuje izdavaču ono što ondje upišeš, primjerice ime, e-adresu, iznos i eventualnu poruku. Pojedinosti: {privacy}.',
  links: {
    support: 'stranica podrške',
    translate: 'octapse-translations na GitHubu',
    privacy: 'privatnost',
  },
};
