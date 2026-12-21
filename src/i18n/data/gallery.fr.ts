// French text of <ScreenshotGallery /> (src/i18n/strings/gallery.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Captures d’écran de l’app',
  desktop: {
    aria: 'Cadre réservé à une vraie capture d’écran d’Octapse sur un ordinateur Linux',
    badge: 'Emplacement capture ordinateur',
    note: 'Linux (Fedora KDE) · clair et sombre',
    title: 'Ordinateur · Linux',
    caption: 'Arborescence des fichiers, éditeur de notes sobre, tâches et volets facultatifs, une fois l’interface finale publiée.',
  },
  tablet: {
    aria: 'Cadre réservé à une vraie capture d’écran sur tablette Android, avec des notes et de l’écriture manuscrite au stylet',
    badge: 'Emplacement photo tablette',
    note: 'Tablette Android · notes et écriture manuscrite au stylet',
    title: 'Tablette · Android et stylet',
    caption: 'Notes côte à côte, mode lecture et carnets d’écriture manuscrite sensibles à la pression.',
  },
  phone: {
    aria: 'Cadre réservé à une vraie capture d’écran d’Octapse sur téléphone Android',
    badge: 'Emplacement téléphone',
    note: 'Android · notes rapides',
    title: 'Téléphone · Android',
    caption: 'Capture d’une seule main, listes de la vue Aujourd’hui et lecture tranquille hors ligne.',
  },
  statusHtml: '<strong>Design en cours :</strong> l’app gagne encore des fonctions et son aspect final est en train d’être affiné. De vraies captures d’écran sous Linux et Android remplaceront ces cadres.',
  roadmap: 'Voir la feuille de route',
  features: 'Découvrir les fonctions',
  migrate: 'Changer de dossier',
};
