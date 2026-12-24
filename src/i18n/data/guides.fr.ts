// French text of /guides (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Guides d’Octapse',
  description: 'Avoir les mêmes notes sur le téléphone, la tablette et l’ordinateur. Utiliser les fichiers que vous avez déjà, ou enregistrer une copie de vos notes depuis une autre app et l’ouvrir.',
  kicker: 'Guides',
  h1: 'Guides',
  ledeSimple: 'De courtes pages qui expliquent une chose à la fois. Chacune correspond à l’Octapse téléchargeable : un guide paraît dès que la partie qu’il explique est prête.',
  ledeExpert: 'Des pages courtes et pratiques. Chacune décrit Octapse tel qu’il est dans la version actuelle.',
  allH: 'Tous les guides',
  migrate: { h: 'Venir d’une autre app', simple: 'Utiliser les fichiers que vous avez déjà, ou enregistrer une copie de vos notes depuis une autre app et l’ouvrir.', expert: 'Ouvrir le dossier de votre coffre tel quel, ou reprendre un export Markdown.' },
  compare: { h: 'Octapse à côté d’autres apps de notes', text: 'Où {n} autres apps gardent tes notes, comment elles les synchronisent et ce qu’elles exportent, avec une source pour chaque affirmation. En anglais.' },
  read: 'Lire →',
  devices: { h: 'Vos notes sur tous vos appareils', simple: 'Avoir les mêmes notes sur le téléphone, la tablette et l’ordinateur.', expert: 'Garder un seul dossier de notes sur le téléphone, la tablette et l’ordinateur.' },
  devIntro: 'Vos notes sont des fichiers ordinaires : toute app qui garde un dossier identique sur deux appareils peut les transporter. Octapse ne demande aucun compte pour cela.',
  devSteps: ['Sur le téléphone, gardez vos notes dans un dossier que vous choisissez, pas dans le stockage privé de l’app : les autres apps ne le voient pas.', 'Installez sur les deux appareils une app qui synchronise des dossiers et partagez-y le dossier de notes.', 'Commencez par l’appareil qui contient déjà les notes. Sur l’autre, laissez le dossier vide jusqu’à la fin de la synchronisation.', 'Ouvrez le dossier dans Octapse sur les deux appareils. Sur le téléphone, Octapse cherche les changements quand vous revenez dans l’app ou actualisez le dossier de notes.'],
  devClash: 'Si vous modifiez la même note sur les deux appareils en même temps, la plupart des apps de synchronisation gardent les deux versions dans deux fichiers. Ouvrez-les, recopiez ce que vous voulez garder, puis supprimez le fichier en trop.',
  devExpertHtml: 'Faites ignorer à l’app de synchronisation <code>*.octapse-tmp</code> et <code>*.octapse-move</code>, les fichiers éphémères écrits pendant l’enregistrement. L’index de recherche n’est jamais dans le dossier.',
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
