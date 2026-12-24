// Bosnian (bs) strings of /guides. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Vodiči za Octapse',
  description: 'Imaj iste bilješke na telefonu, tabletu i računaru. Koristi datoteke koje već imaš ili sačuvaj kopiju bilješki iz druge aplikacije i otvori je.',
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
  compare: { h: 'Octapse uz druge aplikacije za bilješke', text: 'Gdje drugih {n} aplikacija čuva tvoje bilješke, kako ih sinhronizuju i šta izvoze, s izvorom za svaku tvrdnju. Na engleskom.' },
  read: 'Čitaj →',
  devices: {
    h: 'Tvoje bilješke na svakom uređaju',
    simple: 'Imaj iste bilješke na telefonu, tabletu i računaru.',
    expert: 'Drži jedan folder s bilješkama na telefonu, tabletu i računaru.',
  },
  devIntro: 'Tvoje bilješke su obični fajlovi, pa ih može prenijeti svaka aplikacija koja održava isti folder na dva uređaja. Octapse za to ne treba račun.',
  devSteps: ['Na telefonu drži bilješke u folderu koji odabereš, a ne u privatnoj memoriji aplikacije. Nju druge aplikacije ne vide.', 'Na oba uređaja instaliraj aplikaciju koja sinhronizuje foldere i podijeli folder s bilješkama.', 'Počni od uređaja na kojem bilješke već postoje. Na drugom ostavi folder prazan dok se sinhronizacija ne završi.', 'Otvori folder u Octapseu na oba uređaja. Na telefonu Octapse traži promjene kad se vratiš u aplikaciju ili osvježiš folder s bilješkama.'],
  devClash: 'Ako istu bilješku promijeniš na oba uređaja istovremeno, većina aplikacija za sinhronizaciju čuva obje verzije kao dva fajla. Otvori oba, kopiraj šta želiš zadržati, pa obriši višak.',
  devExpertHtml: 'Neka aplikacija za sinhronizaciju preskače <code>*.octapse-tmp</code> i <code>*.octapse-move</code>, kratkotrajne fajlove pri spremanju. Indeks pretrage nikad nije u folderu.',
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
