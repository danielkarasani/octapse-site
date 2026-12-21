// French text of the Demo page (src/i18n/strings/demo.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Démo interactive | Octapse',
  description: 'Essayer l’espace de travail d’Octapse, 6 dossiers par domaine, les interrupteurs des modules facultatifs de la barre latérale et les outils intégrés, directement dans le navigateur.',
  kicker: 'Démo interactive',
  h1: 'Essayer Octapse dans le navigateur.',
  ledeSimple: 'Une copie factice de l’app avec un dossier de notes d’exemple. Cliquez partout : rien de ce que vous faites ici n’est enregistré, et rien n’est installé.',
  ledeExpert: 'Parcourir des notes du quotidien, d’études, d’écriture, de logiciel, d’ingénierie et de finance, activer ou désactiver des modules facultatifs et tester six outils intégrés. De vraies captures de l’app remplaceront ces aperçus avant le lancement.',
  jumpAria: 'Aller à une section de la démo',
  jump: [['L’app', 'Espace de travail'], ['Dossiers d’exemple', 'Par domaine'], ['Extras', 'Modules facultatifs'], ['Outils pratiques', 'Outils de travail']],
  wsH: 'Aperçu interactif de l’espace de travail',
  noticeHtml: 'Ceci est la vue simple. Pour les formats de fichier, les raccourcis et les spécifications, passer à <strong>Expert</strong> en haut de la page.',
  stepsAria: 'Comment l’essayer',
  stepsHtml: [
    '<b>Choisir une note</b> dans la liste des notes, par exemple le plan de la semaine ou le plan du livre.',
    '<b>Cocher une case.</b> La même tâche change dans le Planificateur et dans le fichier lui-même.',
    '<b>Changer de vue</b> en haut : le Planificateur montre la liste du jour et un minuteur, la vue visuelle montre les dessins et les cartes.',
  ],
  fields: {
    hSimple: 'Un dossier pour chaque partie de votre vie',
    hExpert: 'Comment différents projets organisent un dossier',
    subSimple: 'Choisir un domaine pour voir ce que contient un tel dossier, puis ouvrir sa note dans l’app ci-dessus.',
    subExpert: 'Choisir un domaine pour voir ce qui reste dans son dossier et l’ouvrir directement dans l’aperçu de l’espace de travail ci-dessus.',
  },
  modules: {
    hSimple: 'N’activer que les extras voulus',
    hExpert: 'Tester l’activation des modules facultatifs',
    subSimple: 'Octapse commence avec des notes et des listes de tâches. Tout le reste est un extra à activer, ainsi les menus restent courts.',
    subExpert: 'Basculer les interrupteurs pour voir comment les menus restent épurés tant qu’un outil n’est pas activé.',
  },
  tools: {
    hSimple: 'De petits outils pour les tâches de tous les jours',
    hExpert: 'Essayer 6 outils de travail en direct',
    subSimple: 'Décider ce qui passe en premier, faire un PDF soigné, renommer sans risque, protéger ses photos et noter quelque chose en vitesse.',
    subExpert: 'Classement par paires, export PDF avec Typst, citations PDF prévues, renommage en masse avec annulation, sauvegardes de confidentialité EXIF et capture rapide.',
  },
  endHeadline: 'Envie de l’essayer sur votre propre dossier ?',
  endSecondary: 'Découvrir toutes les fonctions',
};
