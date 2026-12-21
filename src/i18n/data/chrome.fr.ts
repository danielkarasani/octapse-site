// French text of the parts every page shares (src/i18n/strings/chrome.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { Chrome } from '../strings/chrome';

export const chrome: Chrome = {
  home: 'Octapse, accueil',
  mainNav: 'Menu principal',
  footNav: 'Pied de page',
  nav: { '/features': 'Fonctions', '/demo': 'Démo', '/download': 'Téléchargement', '/migrate': 'Migrer', '/roadmap': 'Feuille de route' },
  foot: {
    '/features': 'Fonctions', '/demo': 'Démo interactive', '/download': 'Téléchargement', '/migrate': 'Migrer', '/roadmap': 'Feuille de route', '/whats-new': 'Nouveautés', '/guides': 'Guides', '/support': 'Support', '/contribute': 'Contribuer', '/privacy': 'Confidentialité', '/legal': 'Mentions légales',
  },
  depth: 'Niveau d’explication',
  simple: 'Simple',
  expert: 'Expert',
  toDark: 'Passer au thème sombre',
  toLight: 'Passer au thème clair',
  language: 'Langue',
  langList: 'Langue',
  donate: 'Faire un don',
  noTrack: 'Ce site n’utilise ni cookies ni pistage.',
  helpTranslate: 'Aider à traduire Octapse',
  fixTranslation: 'Une erreur dans cette traduction ? Signalez-la sur GitHub',
  draftNote: 'Cette traduction n’a pas encore été relue par une personne de langue maternelle.',
  and: 'et',
  download: 'Télécharger',
  downloadPlanned: 'Téléchargements prévus',
  downloadFor: 'Télécharger pour {os}',
  tryDemo: 'Essayer la démo',
  tryInteractive: 'Essayer la démo interactive',
  allDownloads: 'Tous les téléchargements',
  noAccount: 'Sans compte, fonctionne hors ligne',
  available: 'Disponible pour',
  comingTo: 'À venir pour',
  endHeadline: 'Vos notes, dans votre dossier, faites pour rester à vous.',
  rail: 'Garanties de base',
  railFiles: 'De simples fichiers qui vous appartiennent',
  railOffline: 'Fonctionne hors ligne',
  railNoAccount: 'Ni compte ni pistage',
  notes: ['Plan-semaine.md', 'Voyage à Lisbonne', 'Mémoire.md', 'Recettes', 'Clients.md', 'Préparations de cours', 'Cahier de laboratoire', 'Brouillon de roman'],
  hintSimple: 'Vue simple. Pour les détails techniques, passer à Expert en haut de la page.',
  hintExpert: 'Vue experte : spécifications, PKM, Kanban, Eisenhower et détails des fichiers à l’octet près. Passer à Simple en haut de la page pour des mots simples.',
};
