// Croatian (hr) strings of /guides. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/hr.md (Inbox stays Inbox, vault = spremište) and GLOSSARY.md.
// Link texts stand in the nominative, so the sentences around {placeholders} are built to take it.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Vodiči za Octapse',
  description: 'Imaj bilješke na svakom uređaju, zapiši nešto u jednom koraku ili donesi bilješke iz druge aplikacije.',
  kicker: 'Vodiči',
  h1: 'Vodiči',
  ledeSimple: 'Kratke stranice koje te vode kroz jednu stvar odjednom. Svaka odgovara Octapseu koji možeš preuzeti, pa se vodič pojavljuje tek kad je dio koji objašnjava spreman.',
  ledeExpert: 'Kratke, praktične stranice. Svaka opisuje Octapse onakav kakav je u trenutnom izdanju.',
  allH: 'Svi vodiči',
  migrate: {
    h: 'Dolaziš iz druge aplikacije',
    simple: 'Koristi datoteke koje već imaš ili spremi kopiju svojih bilješki iz druge aplikacije i otvori je.',
    expert: 'Otvori mapu svog spremišta takvu kakva jest ili donesi izvoz u Markdownu.',
  },
  read: 'Čitaj →',
  devices: {
    h: 'Tvoje bilješke na svakom uređaju',
    simple: 'Imaj iste bilješke na mobitelu, tabletu i računalu.',
    expert: 'Drži jednu mapu bilješki na mobitelu, tabletu i računalu.',
  },
  capture: {
    h: 'Brzi zapis',
    simple: 'Zapiši misao u jednom koraku. Ide u jednu bilješku, tvoj Inbox, da je kasnije razvrstaš.',
    expert: 'Upiši misao u svoju Inbox bilješku u jednom koraku.',
  },
  laterSimple: 'Dolazi s verzijom koju objašnjava.',
  laterExpert: 'Objavljuje se s izdanjem koje opisuje.',
  newH: 'Tek upoznaješ Octapse?',
  newHtml: [
    'Najprije pogledaj kakav je osjećaj: {demo} radi u tvom pregledniku, bez instalacije.',
    'Kreni od nečega što već radi: preuzmi jedan od primjera (vidi: {folders}) i otvori ga.',
    'Želiš instalirati? Pomoći će ti {download}: ondje biraš pravu datoteku za svoj uređaj.',
  ],
  links: {
    demo: 'interaktivni demo',
    folders: 'primjeri mapa',
    download: 'stranica za preuzimanje',
  },
  endHeadline: 'Želiš odmah isprobati Octapse?',
  endSecondary: 'Otvori interaktivni demo',
};
