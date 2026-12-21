// Polish text of the screenshot gallery (src/i18n/strings/gallery.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Zrzuty ekranu aplikacji',
  desktop: {
    aria: 'Ramka zastępcza na prawdziwy zrzut ekranu Octapse z komputera z Linuxem',
    badge: 'Miejsce na zrzut z komputera',
    note: 'Linux (Fedora KDE) · jasny i ciemny',
    title: 'Komputer · Linux',
    caption: 'Drzewo plików, spokojny edytor notatek, zadania i opcjonalne panele, gdy pojawi się ostateczny interfejs.',
  },
  tablet: {
    aria: 'Ramka zastępcza na prawdziwy zrzut ekranu z tabletu z Androidem, z notatkami i pismem odręcznym',
    badge: 'Miejsce na zdjęcie tabletu',
    note: 'Tablet z Androidem · notatki i pismo odręczne',
    title: 'Tablet · Android i rysik',
    caption: 'Notatki obok siebie, widok do czytania i notesy z pismem odręcznym czułym na nacisk.',
  },
  phone: {
    aria: 'Ramka zastępcza na prawdziwy zrzut ekranu Octapse z telefonu z Androidem',
    badge: 'Miejsce na zrzut z telefonu',
    note: 'Android · szybkie notatki',
    title: 'Telefon · Android',
    caption: 'Zapisywanie jednym kciukiem, listy kontrolne w „Dziś” i spokojne czytanie offline.',
  },
  statusHtml: '<strong>Projekt w toku:</strong> aplikacja wciąż zyskuje nowe funkcje, a jej ostateczny wygląd jest dopracowywany. Te ramki zastąpią prawdziwe zrzuty ekranu z Linuxa i Androida.',
  roadmap: 'Zobacz plan rozwoju',
  features: 'Poznaj funkcje',
  migrate: 'Przenieś swój folder',
};
