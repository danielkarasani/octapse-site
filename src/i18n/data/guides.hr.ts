// Croatian (hr) strings of /guides. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/hr.md (Inbox stays Inbox, vault = spremište) and GLOSSARY.md.
// Link texts stand in the nominative, so the sentences around {placeholders} are built to take it.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Vodiči za Octapse',
  description: 'Imaj iste bilješke na mobitelu, tabletu i računalu. Koristi datoteke koje već imaš ili spremi kopiju svojih bilješki iz druge aplikacije i otvori je.',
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
  compare: { h: 'Octapse uz druge aplikacije za bilješke', text: 'Gdje drugih {n} aplikacija čuva tvoje bilješke, kako ih sinkroniziraju i što izvoze, s izvorom za svaku tvrdnju. Na engleskom.' },
  read: 'Čitaj →',
  devices: {
    h: 'Tvoje bilješke na svakom uređaju',
    simple: 'Imaj iste bilješke na mobitelu, tabletu i računalu.',
    expert: 'Drži jednu mapu bilješki na mobitelu, tabletu i računalu.',
  },
  devIntro: 'Tvoje su bilješke obične datoteke, pa ih može prenijeti svaka aplikacija koja održava istu mapu na dva uređaja. Octapse za to ne treba račun.',
  devSteps: ['Na mobitelu drži bilješke u mapi koju odabereš, a ne u privatnoj pohrani aplikacije. Nju druge aplikacije ne vide.', 'Na oba uređaja instaliraj aplikaciju koja sinkronizira mape i podijeli mapu s bilješkama.', 'Počni od uređaja na kojem bilješke već postoje. Na drugom ostavi mapu praznu dok sinkronizacija ne završi.', 'Otvori mapu u Octapseu na oba uređaja. Na mobitelu Octapse traži promjene kad se vratiš u aplikaciju ili osvježiš mapu s bilješkama.'],
  devClash: 'Ako istu bilješku promijeniš na oba uređaja istodobno, većina aplikacija za sinkronizaciju čuva obje verzije kao dvije datoteke. Otvori obje, kopiraj što želiš zadržati, pa izbriši višak.',
  devExpertHtml: 'Neka aplikacija za sinkronizaciju preskače <code>*.octapse-tmp</code> i <code>*.octapse-move</code>, kratkotrajne datoteke pri spremanju. Indeks pretraživanja nikad nije u mapi.',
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
