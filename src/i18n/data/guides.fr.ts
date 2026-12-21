// French text of /guides (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Guides d’Octapse',
  description: 'Garder ses notes sur tous ses appareils, capturer en une étape ou reprendre les notes d’une autre app.',
  kicker: 'Guides',
  h1: 'Guides',
  ledeSimple: 'De courtes pages qui expliquent une chose à la fois. Chacune correspond à l’Octapse téléchargeable : un guide paraît dès que la partie qu’il explique est prête.',
  ledeExpert: 'Des pages courtes et pratiques. Chacune décrit Octapse tel qu’il est dans la version actuelle.',
  allH: 'Tous les guides',
  migrate: { h: 'Venir d’une autre app', simple: 'Utiliser les fichiers que vous avez déjà, ou enregistrer une copie de vos notes depuis une autre app et l’ouvrir.', expert: 'Ouvrir le dossier de votre coffre tel quel, ou reprendre un export Markdown.' },
  read: 'Lire →',
  devices: { h: 'Vos notes sur tous vos appareils', simple: 'Avoir les mêmes notes sur le téléphone, la tablette et l’ordinateur.', expert: 'Garder un seul dossier de notes sur le téléphone, la tablette et l’ordinateur.' },
  capture: { h: 'Capture rapide', simple: 'Noter une idée en une étape. Elle va dans une seule note, votre boîte d’entrée, à trier plus tard.', expert: 'Écrire une idée dans la note de boîte d’entrée en une étape.' },
  laterSimple: 'Arrive avec la version qu’il explique.',
  laterExpert: 'Publié avec la version qu’il décrit.',
  newH: 'Vous découvrez Octapse ?',
  newHtml: [
    'Voir d’abord à quoi cela ressemble : la {demo} tourne dans le navigateur, sans rien à installer.',
    'Partir de quelque chose qui fonctionne déjà : télécharger un des {folders} et l’ouvrir.',
    'Passer à l’installation ? La {download} aide à choisir le bon fichier pour votre appareil.',
  ],
  links: { demo: 'démo interactive', folders: 'dossiers d’exemple', download: 'page de téléchargement' },
  endHeadline: 'Envie d’essayer Octapse tout de suite ?',
  endSecondary: 'Ouvrir la démo interactive',
};
