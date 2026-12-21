// French text of /support (src/i18n/strings/support.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md. App labels stay English.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Support d’Octapse',
  description: 'Comment poser une question ou signaler un bug.',
  kicker: 'Support',
  h1: 'Questions et rapports de bug',
  ledeSimple: 'Un blocage, quelque chose qui ne fonctionne pas, ou une idée ? Écrivez-nous. Un court message avec vos propres mots suffit.',
  ledeExpert: 'Questions, rapports de bug et idées sont les bienvenus. Un sujet par message nous aide à répondre plus vite.',
  contact: 'Contact',
  howH: 'Comment nous écrire',
  stepsHtml: [
    'Écrire à {mail}.',
    'Dire ce que vous vouliez faire et ce qui s’est passé à la place.',
    'Indiquer l’appareil utilisé, par exemple « téléphone sous Android 15 » ou « portable sous Fedora ».',
    'Ajouter la version d’Octapse : ouvrir « Settings », puis « About », choisir « Copy version info » (l’app est pour l’instant en anglais) et la coller dans le message.',
  ],
  contactExpertHtml: 'Écrire à {mail} en indiquant l’appareil, la version de son système et la version d’Octapse (Settings › About › Copy version info).',
  replyTime: 'Nous répondons en général sous quelques jours.',
  reportH: 'Un rapport de bug utile',
  report: [
    'Les étapes qui mènent au bug, à partir de l’ouverture de l’app.',
    'Ce que vous attendiez et ce qui s’est passé à la place.',
    'Si cela arrive aussi dans un nouveau dossier de notes vide.',
    'Pour un plantage ou un blocage : à peu près quand c’est arrivé, et ce que faisait l’app.',
  ],
  privacyH: 'Vos notes restent chez vous',
  privacySimple: 'Merci de ne pas envoyer vos notes. Si nous en avons besoin d’une pour trouver un bug, nous demanderons cette note précise, et vous pourrez d’abord en retirer tout ce qui est privé.',
  privacyExpert: 'Merci de ne pas envoyer vos notes, sauf si nous demandons une note pour reproduire un bug.',
  beforeH: 'Avant d’écrire',
  beforeHtml: [
    'Les {guides} expliquent comment reprendre ses notes et les garder sur tous ses appareils.',
    'La {download} aide à choisir le bon fichier pour votre appareil.',
    'La {demo} montre comment tout fonctionne, sans rien à installer.',
  ],
  beforeExpertHtml: 'Avant d’écrire : les {guides} expliquent comment reprendre ses notes et les garder sur tous ses appareils.',
  translateH: 'Aider à traduire Octapse',
  translateSimpleHtml: 'Octapse est en cours de traduction dans d’autres langues. Si un mot sonne faux ou maladroit dans la vôtre, vous pouvez en proposer un plus juste sur {translate}. Aucune programmation nécessaire.',
  translateExpertHtml: 'Les textes de l’app, une liste de termes par langue et les règles de style se trouvent dans {translate} (MIT). Signaler un texte erroné avec le formulaire de ticket « Translation error », ou modifier <code>locales/&lt;code&gt;/</code> et ouvrir une pull request ; <code>CONTRIBUTING.md</code> explique comment faire.',
  links: { guides: 'guides', download: 'page de téléchargement', demo: 'démo interactive', slot: 'adresse de contact', translate: 'octapse-translations sur GitHub' },
};
