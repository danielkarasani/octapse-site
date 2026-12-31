// French text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Drafted by Claude; impersonal wording, no "tu" or
// "vous" where avoidable; terms from octapse-translations glossary/fr.md and src/i18n/GLOSSARY.md. Same rules as
// there: card text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
import type { FolderGroup } from '../../data/folders';
import type { FolderText } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: 'Maison et vie quotidienne',
  study: 'Études et enseignement',
  work: 'Travail et commerce',
  creative: 'Création',
  technical: 'Sciences et technique',
};

export const cards: Record<string, FolderText> = {
  // Maison et vie quotidienne
  'home-family': { name: 'Maison et famille', who: 'Foyers', desc: 'Liste de courses partagée, tâches ménagères, dates scolaires et les notes de garantie qu’on ne retrouve jamais.', files: ['Courses.md', 'Tâches ménagères.md', 'Dates scolaires.md', 'Garantie chaudière.pdf'], tool: 'Tâches avec échéance @due' },
  'trip-to-lisbon': { name: 'Voyage à Lisbonne', who: 'Voyageurs', desc: 'Liste de bagages, billets, un programme jour par jour et un croquis de l’itinéraire, lisibles hors ligne dans l’avion.', files: ['Bagages.md', 'Jour par jour.md', 'Billets.pdf', 'Itinéraire.ink.svg'], tool: 'Pièces jointes hors ligne' },
  recipes: { name: 'Recettes', who: 'Cuisine à la maison', desc: 'Plats préférés liés à un menu de la semaine ; les articles non cochés se retrouvent dans la liste des tâches.', files: ['Lasagnes.md', 'Menu de la semaine.md', 'Réserves.md'], tool: 'Liens et rétroliens' },
  'health-fitness': { name: 'Santé et sport', who: 'Tout le monde', desc: 'Journal sportif, questions pour le médecin et rappels de médicaments, qui restent sur votre propre appareil.', files: ['Journal sportif.md', 'Questions pour le médecin.md', 'Rappels.md'], tool: 'Notes du jour' },
  money: { name: 'Argent', who: 'Tout le monde', desc: 'Un budget mensuel, les abonnements à résilier et les papiers des impôts, en privé et hors ligne.', files: ['Budget 2027.md', 'Abonnements.md', 'Impôts.md'], tool: 'Tableaux en texte brut' },
  wedding: { name: 'Mariage', who: 'Organisation d’événements', desc: 'Liste des invités, idées de lieux, un croquis du plan de table et un tableau des tâches jusqu’au grand jour.', files: ['Invités.md', 'Lieux.md', 'Plan de table.ink.svg', 'Tableau.md'], tool: 'Tableau Kanban' },
  // Études et enseignement
  semester: { name: 'Semestre', who: 'Étudiants', desc: 'Une note par cours, les dates d’examen sur une seule liste et des croquis rapides de ce qu’il y avait au tableau.', files: ['Cours 01.md', 'Examens.md', 'Croquis du tableau.ink.svg'], tool: 'Calendrier en grille mensuelle' },
  thesis: { name: 'Thèse', who: 'Étudiants et chercheurs', desc: 'Chapitres, notes de lecture liées aux sources et un échéancier qui garde la date limite en vue.', files: ['Chapitre 1.md', 'Sources.md', 'Échéancier.md'], tool: 'Export en PDF' },
  'learning-spanish': { name: 'Apprendre l’espagnol', who: 'Apprentissage des langues', desc: 'Nouveaux mots, notes de grammaire et une liste de contrôle des exercices quotidiens, le tout retrouvé en un instant par la recherche.', files: ['Vocabulaire.md', 'Grammaire.md', 'Exercices.md'], tool: 'Recherche plein texte' },
  'lesson-plans': { name: 'Préparations de cours', who: 'Enseignants', desc: 'Des préparations par classe, les polycopiés en PDF et la liste de ce qu’il faut préparer avant lundi.', files: ['Classe 7B.md', 'Polycopié.pdf', 'Préparer lundi.md'], tool: 'Planificateur du jour' },
  // Travail et commerce
  'job-search': { name: 'Recherche d’emploi', who: 'Reconversion', desc: 'Les candidatures en cartes qui passent d’envoyée à entretien, avec des notes pour chaque échange.', files: ['Candidatures.md', 'Notes entretiens.md', 'CV.pdf'], tool: 'Colonnes de statut Kanban' },
  'small-shop': { name: 'Petite boutique', who: 'Commerçants', desc: 'Fournisseurs, commandes à passer, changements d’horaires et idées pour la vitrine.', files: ['Fournisseurs.md', 'Commandes.md', 'Idées vitrine.ink.svg'], tool: 'Tâches de toutes les notes' },
  clients: { name: 'Clients', who: 'Indépendants', desc: 'Une note par client, les comptes rendus de réunion et les factures à échéance, triés selon ce qui compte aujourd’hui.', files: ['Client Rossi.md', 'Comptes rendus.md', 'Factures.md'], tool: 'Matrice d’Eisenhower' },
  meetings: { name: 'Réunions', who: 'Équipes et managers', desc: 'Ordres du jour et décisions en texte brut ; les actions deviennent des tâches sans rien recopier.', files: ['2027-01-12.md', 'Décisions.md', 'Actions.md'], tool: 'Day Queue' },
  // Création
  novel: { name: 'Roman', who: 'Écriture', desc: 'Chapitres, personnages et un plan de l’intrigue à réorganiser ; le mode concentration masque tout le reste.', files: ['Chapitre 03.md', 'Personnages.md', 'Intrigue.md'], tool: 'Mode concentration et plan' },
  songwriting: { name: 'Chansons', who: 'Musiciens', desc: 'Paroles, grilles d’accords, setlists et mémos vocaux en pièce jointe, côte à côte.', files: ['Paroles Train de nuit.md', 'Accords.md', 'Setlist.md', 'Démo.m4a'], tool: 'Pièces jointes' },
  'design-portfolio': { name: 'Portfolio de design', who: 'Designers et artistes', desc: 'Descriptions de projets, croquis d’ambiance tracés au stylet et les retours de chaque tour.', files: ['Affiches.md', 'Moodboard.ink.svg', 'Retours.md'], tool: 'Croquis au stylet' },
  'content-calendar': { name: 'Calendrier éditorial', who: 'Créateurs de contenu', desc: 'Idées de vidéos, scripts et un planning de publication hebdomadaire sur un tableau, de l’idée à la mise en ligne.', files: ['Idées.md', 'Script épisode 12.md', 'Planning de publication.md'], tool: 'Kanban et calendrier' },
  // Sciences et technique
  'lab-notebook': { name: 'Cahier de laboratoire', who: 'Scientifiques', desc: 'Entrées d’expérience datées, formules et tableaux de résultats dans des fichiers qui survivent à toute application.', files: ['2027-02-03.md', 'Protocole.md', 'Résultats.md'], tool: 'Maths avec KaTeX' },
  'bridge-project': { name: 'Projet de pont', who: 'Ingénieurs', desc: 'Calculs de charges, croquis à main levée, spécifications et un tableau des tâches pour la revue de conception.', files: ['Charges.md', 'Poutre.ink.svg', 'Spécifications.md', 'Revue.md'], tool: 'Barre de maths et Typst' },
  'side-project': { name: 'Projet perso', who: 'Développeurs', desc: 'Notes d’architecture, extraits de code, une liste de bugs et une liste de contrôle avant publication, sous contrôle de version.', files: ['Architecture.md', 'Bugs.md', 'Version 0.3.md'], tool: 'Fichiers texte dans git' },
};
