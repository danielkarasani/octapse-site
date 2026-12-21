// French text of the Contribute page (src/i18n/strings/contribute.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Aider à améliorer Octapse',
  description: 'Signaler un bug, proposer une idée, aider à traduire ou partager un dossier d’exemple pour votre domaine.',
  kicker: 'Contribuer',
  h1: 'Aider à améliorer Octapse',
  ledeSimple: 'Pas besoin d’écrire du code. Un rapport de bug clair, un mot plus juste dans votre langue ou une idée de dossier pour votre domaine, tout cela aide.',
  ledeExpert: 'Le code de l’app reste privé pour l’instant : l’aide passe donc par les tickets, les traductions et les dossiers d’exemple.',
  listLabel: 'Façons d’aider',
  cards: {
    report: {
      h: 'Signaler un bug ou partager une idée',
      simpleHtml: 'Quelque chose ne fonctionne pas, ou il manque quelque chose à Octapse ? {issue} sur GitHub. Pas de compte GitHub ? Écrire à {mail}.',
      expertHtml: '{issue} : un bug ou une idée par ticket, avec les étapes, le résultat attendu, ce qui s’est passé, l’appareil et la version d’Octapse. Consulter d’abord les {issues}. Sans compte GitHub : {mail}.',
    },
    translate: {
      h: 'Aider à traduire',
      simpleHtml: 'Le site existe en {count} langues. Proposer un mot plus juste, ou aider à lancer une nouvelle langue, dans le {translate}.',
      expertHtml: 'Les textes de l’app et une liste de termes par langue se trouvent dans le {translate} (MIT). Les modifications se proposent par pull request ; une nouvelle langue part de son modèle.',
    },
    folders: {
      h: 'Partager une idée de dossier',
      simpleHtml: 'Montrer comment vous utiliseriez Octapse dans votre domaine : quelques notes courtes dans un dossier, comme les {folders}. Les bonnes idées peuvent les rejoindre.',
      expertHtml: 'Un petit dossier de simples fichiers <code>.md</code>, écrits par vous, sans rien de privé. À joindre en <code>.zip</code> à un nouveau ticket. Voir les {folders} pour le style.',
    },
    test: {
      h: 'Essayer les versions de test',
      simpleHtml: 'Installer une version de test depuis la {download} et nous dire ce qui ne marche pas. Les versions de test peuvent encore avoir des défauts : gardez une copie de votre dossier de notes.',
      expertHtml: 'Les versions de test sont sur la {download}. Signaler les régressions avec la version tirée de Settings › About › Copy version info (l’app est pour l’instant en anglais). Garder une sauvegarde du dossier.',
    },
    word: {
      h: 'En parler autour de soi',
      simpleHtml: 'Vous connaissez quelqu’un dont les notes sont éparpillées dans plusieurs apps ? Envoyez-lui un lien vers ce site.',
      expertHtml: 'Un lien depuis votre propre page, vos notes ou une liste aide d’autres personnes à trouver Octapse. Le site n’a pas de boutons de partage, donc rien ne vous suit.',
    },
  },
  links: { issue: 'Ouvrir un ticket', issues: 'tickets ouverts', slot: 'notre adresse e-mail du projet (bientôt)', support: 'page Support', translate: 'dépôt des traductions', folders: 'dossiers d’exemple', download: 'page Téléchargement' },
  endHeadline: 'Merci pour votre aide.',
  endSecondary: 'Essayer la démo',
};
