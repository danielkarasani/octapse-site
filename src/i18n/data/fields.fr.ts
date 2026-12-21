// French text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Note names follow the workspace preview (Plan-semaine.md, Thermodynamique-L04.md, Plan-du-livre.md,
// Architecture-API.md); diagram files keep their names. Address: impersonal and infinitive, never "tu".
// Terms: the app's glossary/fr.md (écriture manuscrite, carte mentale, tableau blanc, canevas).
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Quotidien et personnel',
    label: 'Quotidien et personnel',
    sTitle: 'Organiser sa semaine, ses voyages et ses repas au même endroit.',
    sDesc: 'Écrire des listes de courses, des listes de bagages et un petit journal. Cocher une tâche dans n’importe quelle note, et elle apparaît aussi comme faite dans la liste du jour.',
    sModules: ['Notes et listes de tâches', 'Planificateur du jour', 'Photos privées'],
    title: 'Organiser plans de la semaine, voyages, recettes et journaux de temps quotidiens en texte simple.',
    desc: 'Écrire listes de contrôle, notes de courses et journaux en Markdown simple. Cocher une tâche dans n’importe quelle note la reporte dans la file Aujourd’hui et dans le ## Time log du jour.',
    modules: ['Cœur : notes et tâches', 'Planificateur du jour', 'Photos privées'],
    jumps: ['Ouvrir Plan-semaine.md en aperçu'],
  },
  study: {
    tab: 'Études et recherche',
    label: 'Études et recherche',
    sTitle: 'Garder ensemble notes de cours, croquis et sources de la thèse.',
    sDesc: 'Taper ses notes à côté d’un dessin fait au stylet sur tablette, disposer ses sources sur un tableau et transformer un chapitre en PDF soigné, le tout sans internet.',
    sModules: ['Notes et maths', 'Dessin au stylet', 'PDF soignés (Bêta)'],
    title: 'Garder ensemble équations de cours, croquis au stylet sur tablette et sources de la thèse.',
    desc: 'Taper ses notes de cours à côté de schémas .ink.svg sensibles à la pression, cartographier la littérature sur des tableaux .canvas et exporter des PDF Typst propres, entièrement hors ligne.',
    modules: ['Cœur + maths', 'Écriture manuscrite', 'PDF Typst (Bêta)'],
    jumps: ['Ouvrir Thermodynamique-L04.md'],
  },
  writing: {
    tab: 'Travail et écriture',
    label: 'Travail, écriture et création',
    sTitle: 'Planifier ses chapitres, suivre ses réunions et écrire sans distraction.',
    sDesc: 'Écrire un long manuscrit ou un brief d’équipe, faire passer les actions d’une colonne à l’autre sur un tableau, et voir les titres des chapitres sous forme de carte.',
    sModules: ['Écrire sans distraction', 'Tableaux', 'Cartes mentales'],
    title: 'Structurer ses chapitres, gérer les actions de réunion et écrire au calme en mode concentration.',
    desc: 'Rédiger de longs manuscrits ou des briefs d’équipe, déplacer les actions dans les colonnes Kanban #status/ et examiner la structure en direct dans la vue carte mentale.',
    modules: ['Mode concentration', 'Tableaux Kanban', 'Cartes mentales'],
    jumps: ['Ouvrir Plan-du-livre.md', 'Ouvrir la vue carte mentale'],
  },
  dev: {
    tab: 'Logiciel et dev',
    label: 'Logiciel et architecture',
    sTitle: 'Garder plans, modes d’emploi et schémas à côté du code.',
    sDesc: 'Écrire des notes avec des exemples de code, relier par leur nom les notes qui vont ensemble, et esquisser sur un tableau blanc comment s’assemblent les parties d’un système.',
    sModules: ['Notes', 'Tableau blanc', 'Carte des liens'],
    title: 'Garder RFC, runbooks locaux et croquis d’architecture juste à côté du code.',
    desc: 'Écrire des notes d’architecture claires avec des blocs de code, relier les modules avec des [[wikilinks]] et esquisser des schémas de système dans l’îlot hors ligne du tableau blanc.',
    modules: ['Cœur en .md simple', 'Tableau blanc', 'Graphe local'],
    jumps: ['Ouvrir Architecture-API.md', 'Ouvrir la vue tableau blanc'],
  },
  energy: {
    tab: 'Ingénierie',
    label: 'Énergie, mécanique, industrie et automatique',
    sTitle: 'Calculs, dessins et listes de contrôle pour un projet d’ingénierie.',
    sDesc: 'Garder formules, tableaux de mesures et notes d’amélioration à côté des dessins, enregistrés comme des fichiers image ordinaires qui s’ouvrent dans n’importe quel navigateur.',
    sModules: ['Notes et maths', 'Dessin au stylet', 'Tableau d’épingles et tableaux'],
    title: 'Réunir dans un seul dossier dimensionnement de micro-réseau, charges de poutre, équilibrage du takt et boucles PID.',
    desc: 'Ranger fonctions de transfert, tableaux de structure et notes Kaizen de la ligne d’assemblage à côté de schémas .ink.svg ouverts et vérifiés, lisibles dans dix ans.',
    modules: ['Cœur : notes + maths', 'Écriture manuscrite', 'Canevas et Kanban'],
    jumps: ['Pilotage de l’énergie', 'Moment de la poutre', 'Équilibrage de ligne', 'Boucle PID'],
  },
  econ: {
    tab: 'Économie et finance',
    label: 'Économie et finance',
    sTitle: 'Relier hypothèses budgétaires, modèles de coûts et notes de recherche.',
    sDesc: 'Relier ses sources par leur nom, calculer quand un projet commence à se rembourser, structurer un article sous forme de carte et partager un rapport propre.',
    sModules: ['Notes liées', 'Cartes mentales', 'PDF soignés (Bêta)'],
    title: 'Relier hors ligne hypothèses trimestrielles, modèles de seuil de rentabilité et notes de recherche.',
    desc: 'Relier les sources avec des [[wikilinks]], modéliser la sensibilité coût-volume-profit, structurer des articles dans la vue carte mentale et exporter des rapports clients propres.',
    modules: ['Cœur : wikilinks', 'Cartes mentales', 'PDF Typst (Bêta)'],
    jumps: ['Ouvrir Market-BreakEven.ink.svg'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Cas d’usage par domaine',
  fileNames: { 'Weekly-Plan.md': 'Plan-semaine.md', 'Thermodynamics-L04.md': 'Thermodynamique-L04.md', 'Lecture-Sketch.ink.svg': 'Croquis-de-cours.ink.svg', 'Book-Outline.md': 'Plan-du-livre.md', 'Product-Launch.md': 'Lancement-produit.md', 'API-Architecture.md': 'Architecture-API.md' },
  filesH: 'Fichiers du dossier',
  toolsH: 'Outils utilisés',
  fields,
};
