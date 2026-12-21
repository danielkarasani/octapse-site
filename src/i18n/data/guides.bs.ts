// Bosnian (bs) strings of /guides. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Vodiči za Octapse',
  description: 'Imaj svoje bilješke na svakom uređaju, zapiši nešto u jednom koraku ili donesi bilješke iz druge aplikacije.',
  kicker: 'Vodiči',
  h1: 'Vodiči',
  ledeSimple: 'Kratke stranice koje te vode kroz jednu stvar odjednom. Svaka odgovara verziji aplikacije Octapse koju možeš preuzeti, pa se vodič pojavi tek kad je spreman dio koji objašnjava.',
  ledeExpert: 'Kratke, praktične stranice. Svaka opisuje Octapse onakav kakav je u trenutnom izdanju.',
  allH: 'Svi vodiči',
  migrate: {
    h: 'Prelazak iz druge aplikacije',
    simple: 'Koristi datoteke koje već imaš ili sačuvaj kopiju bilješki iz druge aplikacije i otvori je.',
    expert: 'Otvori folder svog spremišta takav kakav jeste ili donesi Markdown izvoz.',
  },
  read: 'Čitaj →',
  devices: {
    h: 'Tvoje bilješke na svakom uređaju',
    simple: 'Imaj iste bilješke na telefonu, tabletu i računaru.',
    expert: 'Drži jedan folder s bilješkama na telefonu, tabletu i računaru.',
  },
  capture: {
    h: 'Brzi unos',
    simple: 'Zapiši misao u jednom koraku. Ide u jednu bilješku, tvoj Inbox, da je kasnije razvrstaš.',
    expert: 'Upiši misao u svoju Inbox bilješku u jednom koraku.',
  },
  laterSimple: 'Stiže s verzijom koju objašnjava.',
  laterExpert: 'Objavljuje se s izdanjem koje opisuje.',
  newH: 'Tek upoznaješ Octapse?',
  newHtml: [
    'Prvo vidi kakav je osjećaj: {demo} radi u tvom pregledniku, bez instaliranja.',
    'Počni od nečega što već radi: preuzmi jedan od {folders} i otvori ga.',
    'Želiš instalirati? {download} pomaže ti da odabereš pravu datoteku za svoj uređaj.',
  ],
  links: { demo: 'interaktivni demo', folders: 'primjera foldera', download: 'Stranica za preuzimanje' },
  endHeadline: 'Želiš odmah isprobati Octapse?',
  endSecondary: 'Otvori interaktivni demo',
};
