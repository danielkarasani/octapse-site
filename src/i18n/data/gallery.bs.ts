// Bosnian (bs) strings of <ScreenshotGallery />. Drafted by Claude.
// Informal "ti"; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Snimci ekrana aplikacije',
  desktop: {
    aria: 'Okvir za stvarni snimak ekrana aplikacije Octapse na Linux računaru',
    badge: 'Mjesto za snimak ekrana računara',
    note: 'Linux (Fedora KDE) · svijetla i tamna',
    title: 'Računar · Linux',
    caption: 'Stablo datoteka, miran uređivač bilješki, zadaci i opcionalni paneli, kad izađe konačni izgled.',
  },
  tablet: {
    aria: 'Okvir za stvarni snimak ekrana Android tableta s bilješkama i rukopisom olovkom',
    badge: 'Mjesto za fotografiju tableta',
    note: 'Android tablet · bilješke i rukopis olovkom',
    title: 'Tablet · Android i olovka',
    caption: 'Bilješke jedna pored druge, prikaz za čitanje i bilježnice za rukopis osjetljive na pritisak.',
  },
  phone: {
    aria: 'Okvir za stvarni snimak ekrana aplikacije Octapse na Android telefonu',
    badge: 'Mjesto za telefon',
    note: 'Android · brze bilješke',
    title: 'Telefon · Android',
    caption: 'Brzi unos jednim palcem, liste zadataka za Danas i mirno čitanje bez interneta.',
  },
  statusHtml: '<strong>Dizajn je u izradi:</strong> aplikacija još dobija funkcije, a njen konačni izgled se dorađuje. Stvarni snimci ekrana s Linuxa i Androida zamijenit će ove okvire.',
  roadmap: 'Pogledaj plan razvoja',
  features: 'Pogledaj funkcije',
  migrate: 'Prenesi svoj folder',
};
