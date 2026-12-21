// Croatian (hr) strings of <ScreenshotGallery />: the three placeholder frames, the status note and its links.
// Drafted by Claude. Informal "ti"; terms from octapse-translations glossary/hr.md and src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Snimke zaslona aplikacije',
  desktop: {
    aria: 'Okvir koji čuva mjesto za stvarnu snimku zaslona Octapsea na Linux računalu',
    badge: 'Mjesto za snimku računala',
    note: 'Linux (Fedora KDE) · svijetla i tamna tema',
    title: 'Računalo · Linux',
    caption: 'Stablo datoteka, miran uređivač bilješki, zadaci i izborna okna, čim izađe konačno sučelje.',
  },
  tablet: {
    aria: 'Okvir koji čuva mjesto za stvarnu snimku zaslona Android tableta s bilješkama i rukopisom olovkom',
    badge: 'Mjesto za fotografiju tableta',
    note: 'Android tablet · bilješke i rukopis olovkom',
    title: 'Tablet · Android i olovka',
    caption: 'Bilješke jedna uz drugu, prikaz za čitanje i bilježnice za rukopis osjetljive na pritisak.',
  },
  phone: {
    aria: 'Okvir koji čuva mjesto za stvarnu snimku zaslona Octapsea na Android mobitelu',
    badge: 'Mjesto za mobitel',
    note: 'Android · brze bilješke',
    title: 'Mobitel · Android',
    caption: 'Brzi zapis jednim palcem, popisi za Danas i mirno čitanje izvan mreže.',
  },
  statusHtml: '<strong>Dizajn u izradi:</strong> aplikacija još dobiva značajke, a njezin se konačni izgled dorađuje. Stvarne snimke zaslona s Linuxa i Androida zamijenit će ove okvire.',
  roadmap: 'Pogledaj plan razvoja',
  features: 'Istraži značajke',
  migrate: 'Prebaci svoju mapu',
};
