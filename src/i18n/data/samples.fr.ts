// French text of the example-folder downloads (src/data/samples.ts): the tips, the generated "Commencer ici.md"
// and the board columns of samples/fr/<slug>/. Drafted by Claude; impersonal wording (infinitives), "vous" only
// where a sentence needs it, never "tu"; terms from octapse-translations glossary/fr.md and src/i18n/GLOSSARY.md.
// [[Links]] name the notes in samples/fr/<slug>/ (the card's `files` in folders.fr.ts). App button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Cocher un article dans [[Courses]] : il quitte aussitôt la liste des tâches ouvertes.', 'Ajouter ses propres dates dans [[Dates scolaires]] : écrire le jour dans @due(…) après n’importe quelle ligne.'],
  'trip-to-lisbon': ['Ouvrir [[Jour par jour]] sur le téléphone : tout fonctionne sans réseau, dans l’avion aussi.', 'Dessiner au doigt ou au stylet sur le croquis de l’itinéraire, à la fin de [[Jour par jour]].'],
  recipes: ['Suivre le lien de [[Menu de la semaine]] vers [[Lasagnes]], puis regarder les rétroliens.', 'Décocher un article dans [[Réserves]] : il rejoint les autres articles ouverts dans la liste des tâches.'],
  'health-fitness': ['Ajouter une ligne au tableau de [[Journal sportif]] après la prochaine marche ou course.', 'Ouvrir [[Rappels]] : les tâches répétitives reviennent d’elles-mêmes une fois cochées.'],
  money: ['Remplir [[Budget 2027]] avec ses propres chiffres : le tableau reste lisible en texte brut.', 'Consulter [[Abonnements]] avant chaque date de renouvellement.'],
  wedding: ['Ouvrir [[Tableau]] en tableau Kanban : chaque tâche du mariage est une carte à déplacer de la première à la dernière colonne.', 'Ajouter un invité dans [[Invités]] et donner une échéance à sa réponse.'],
  semester: ['Copier [[Cours 01]] pour chaque nouveau cours.', 'Ouvrir [[Examens]] dans la vue calendrier pour voir les semaines avant chaque examen.'],
  thesis: ['Lier une nouvelle note de lecture à [[Sources]] et la retrouver dans les rétroliens.', 'Exporter [[Chapitre 1]] en PDF quand il est prêt pour le directeur de thèse.'],
  'learning-spanish': ['Rechercher un mot de [[Vocabulaire]] et voir toutes les notes qui l’utilisent.', 'Cocher la tâche du jour dans [[Exercices]] : elle revient demain.'],
  'lesson-plans': ['Copier [[Classe 7B]] pour les autres classes.', 'Ouvrir [[Préparer lundi]] le dimanche soir et cocher au fur et à mesure le lundi matin.'],
  'job-search': ['Ouvrir [[Candidatures]] en tableau Kanban : {jobCols} sont des colonnes.', 'Déplacer une carte dans une autre colonne : seul son tag de statut change dans le fichier.'],
  'small-shop': ['Ouvrir [[Commandes]] : les sachets cadeaux ont une priorité haute.', 'Dessiner sa propre vitrine à côté de celle de [[Commandes]].'],
  clients: ['Ouvrir la matrice d’Eisenhower : les tâches de priorité haute à échéance proche arrivent dans « Do first ».', 'Copier [[Client Rossi]] pour chaque nouveau client.'],
  meetings: ['Écrire la prochaine réunion dans une nouvelle note nommée d’après sa date, comme [[2027-01-12]].', 'Chaque action de chaque note de réunion apparaît dans une seule liste de tâches, sans rien recopier.'],
  novel: ['Activer le mode concentration dans [[Chapitre 03]] : tout le reste s’efface.', 'Cliquer sur le lien vers Teo dans [[Chapitre 03]] pour aller à sa partie dans [[Personnages]].'],
  songwriting: ['Placer l’enregistrement démo à côté de [[Paroles Train de nuit]] et le lier depuis la note.', 'Imprimer [[Setlist]] en gros caractères pour la scène.'],
  'design-portfolio': ['Tracer au stylet sur le croquis d’ambiance de [[Affiches]].', 'Ajouter chaque tour de retours dans [[Retours]], avec la date.'],
  'content-calendar': ['Ouvrir [[Idées]] en tableau Kanban : {contentCols} sont des colonnes entre la première et la dernière.', 'Voir les dates de publication de [[Planning de publication]] dans le calendrier.'],
  'lab-notebook': ['Commencer chaque journée par une nouvelle note nommée d’après la date, comme [[2027-02-03]].', 'La formule de [[Protocole]] s’affiche en maths quand le module de maths est activé.'],
  'bridge-project': ['Ouvrir [[Revue]] en tableau Kanban pour suivre la revue de conception.', 'Les formules de [[Charges]] s’affichent en maths ; le bloc Typst est rendu quand le module Typst est activé.'],
  'side-project': ['Mettre ce dossier dans un dépôt git : chaque modification d’une note apparaît ligne par ligne.', 'Donner une priorité à chaque nouveau bug dans [[Bugs]] : @pri(high), @pri(medium) ou @pri(low).'],
};

export const start: StartText = {
  file: 'Commencer ici.md',
  title: 'Commencer ici : {name}',
  intro: 'Ceci est un dossier d’exemple du site d’Octapse. Chaque fichier est du texte brut, lisible par n’importe quel éditeur.',
  tryH: 'À essayer',
  howH: 'Mode d’emploi',
  how: ['Décompresser le téléchargement.', 'Dans Octapse, ouvrir ce dossier, ou le déplacer dans le dossier déjà utilisé.', 'Modifier, renommer ou supprimer ce que l’on veut. Les notes vous appartiennent.'],
  goodH: 'Bon à savoir',
  dates: 'Les dates sont des exemples situés début 2027. Les remplacer par les vôtres.',
  own: 'Ajouter aussi ses propres fichiers ici, par exemple {own}. Octapse les garde à côté des notes.',
  or: ' ou ',
  extras: 'Tableaux, calendrier, croquis, maths et matrice d’Eisenhower sont des modules facultatifs. Activer ceux que l’on veut dans les réglages (Settings ; l’app est pour l’instant en anglais).',
  all: 'Exemples Octapse',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '« envoyée », « entretien » et « offre »',
  contentCols: '« écrit » et « tourné »',
};
