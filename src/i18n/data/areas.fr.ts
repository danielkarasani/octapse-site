// French text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Drafted by Claude. Address: impersonal and infinitive, "vous"
// only where a sentence needs it, never "tu". Terms: the app's glossary/fr.md and src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Quotidien',
    eyebrow: 'Vie personnelle et organisation sereine',
    headline: 'Listes de courses, projets de voyage, recettes et notes du jour, dans un seul dossier tranquille.',
    simpleDesc: 'Écrire des listes ordinaires, cocher au fur et à mesure, et garder photos et recettes hors ligne sur son propre téléphone et son ordinateur, sans compte ni publicité.',
    expertNote: 'Tâches Markdown de base (- [ ] / @due), lignes ajoutées sous ## Time log dans la note du jour, Day Queue en option et suppression automatique de la position EXIF des photos.',
    examples: [
      { title: 'Courses et petites tâches de la semaine', desc: 'Cocher les articles sur le téléphone ; les lignes terminées restent nettes, en texte simple.', file: 'Plan-semaine.md' },
      { title: 'Voyages et listes de bagages', desc: 'Garder horaires de train, cartes et photos hors ligne dans un dossier de voyage.', file: 'Randonnée-Dolomites.md' },
      { title: 'Recettes et maison', desc: 'Relier recettes préférées, quantités et rappels pour les travaux.', file: 'Recettes.md' },
    ],
    demoLinks: ['Essayer les notes du quotidien dans la démo'],
  },
  education: {
    tabLabel: 'Enseignement',
    eyebrow: 'Écoles, universités et enseignement',
    headline: 'Notes de cours, résumés de lecture et écriture manuscrite sur tablette, côte à côte.',
    simpleDesc: 'Pensé pour les élèves, les étudiants et les enseignants : chaque matière dans son dossier, des explications dessinées au stylet et des fiches propres préparées hors ligne.',
    expertNote: 'Formules KaTeX rendues seulement quand il le faut, aperçus Typst .typ natifs (Bêta), cahiers .ink.svg sensibles à la pression et cartes de révision FSRS-6 prévues.',
    examples: [
      { title: 'Notes de cours et de séminaire', desc: 'Associer des plans tapés au clavier à des schémas dessinés à la main sur tablette.', file: 'Notes-de-cours.md' },
      { title: 'Plans de cours et programmes', desc: 'Organiser les thèmes du trimestre, les dates des devoirs et des fiches à imprimer.', file: 'Plan-du-cours.md' },
      { title: 'Révisions d’examen', desc: 'Rassembler formules clés, listes de contrôle et séances d’étude au calme.', file: 'Préparation-examen.md' },
    ],
    demoLinks: ['Essayer les notes d’étude dans la démo'],
  },
  literature: {
    tabLabel: 'Littérature',
    eyebrow: 'Livres, essais et sciences humaines',
    headline: 'Lire en profondeur, garder des citations, relier des thèmes et écrire de longs brouillons sans désordre.',
    simpleDesc: 'Conçu pour les chercheurs en littérature, les auteurs et les lecteurs : chapitres, citations avec leur page et liens entre personnages restent reliés, en texte simple et durable.',
    expertNote: '[[wikilinks]] dans les deux sens, mentions non liées transformées en liens, notes de bas de page, tableaux GFM, mode concentration et plans en carte mentale construits à partir des titres.',
    examples: [
      { title: 'Notes de livres et d’articles', desc: 'Garder citations exactes, numéros de page et réflexions côte à côte.', file: 'Journal-de-lecture.md' },
      { title: 'Essais et manuscrits', desc: 'Masquer les barres latérales en mode concentration pour se consacrer à un seul chapitre.', file: 'Plan-du-livre.md' },
      { title: 'Thèmes et bibliographies', desc: 'Relier auteurs, motifs et sources pour suivre facilement le fil des idées.', file: 'Carte-littéraire.canvas' },
    ],
    demoLinks: ['Ouvrir le plan d’écriture', 'Essayer la vue carte mentale'],
  },
  design: {
    tabLabel: 'Design et art',
    eyebrow: 'Esprits visuels, ateliers et créateurs',
    headline: 'Épingler des références, esquisser des mises en page au stylet et garder les briefs de projet près des œuvres.',
    simpleDesc: 'Disposer images, notes de couleur et croquis rapides sur des tableaux visuels ouverts, tandis que les retours des clients et les specs d’impression restent bien notés.',
    expertNote: 'Canevas infini .ink.svg pour le stylet (rejet de la paume, lasso, gomme), tableaux .canvas 1.0 et tableau blanc hors ligne en îlot séparé.',
    examples: [
      { title: 'Planches d’ambiance', desc: 'Réunir croquis, notes et cadres de référence sur un même tableau.', file: 'Moodboard.canvas' },
      { title: 'Croquis rapides au stylet', desc: 'Ébaucher compositions ou logos dans des fichiers SVG ouverts, lisibles partout.', file: 'Vignettes.ink.svg' },
      { title: 'Journal d’atelier et d’expositions', desc: 'Suivre le coût des matériaux, les formats d’encadrement et les échéances des galeries.', file: 'Brief-atelier.md' },
    ],
    demoLinks: ['Explorer les tableaux visuels', 'Essayer le tableau blanc et l’écriture manuscrite'],
  },
  music: {
    tabLabel: 'Musique',
    eyebrow: 'Journaux de travail, paroles et écriture de chansons',
    headline: 'Garder paroles, grilles d’accords, setlists et journaux de travail tranquilles hors ligne.',
    simpleDesc: 'Écrire les couplets proprement, noter le tempo ou la tonalité dans la marge, esquisser la structure des morceaux et garder les notes de répétition prêtes sur le téléphone ou la tablette.',
    expertNote: 'Blocs à chasse fixe pour aligner les grilles d’accords, minuteur de concentration discret avec chronomètre et Pomodoro, lignes ## Time log et export PDF hors ligne (Bêta).',
    examples: [
      { title: 'Chansons et accords', desc: 'Paroles, ordre des couplets et changements d’accords restent lisibles sur scène.', file: 'Ébauche-chanson.md' },
      { title: 'Routines de travail', desc: 'Noter les morceaux travaillés et les objectifs de tempo, sans compteur de séries envahissant.', file: 'Journal-de-travail.md' },
      { title: 'Setlists et concerts', desc: 'Ordre des morceaux, listes de matériel et notes sur la salle, dans un seul dossier.', file: 'Setlist.md' },
    ],
    demoLinks: ['Ouvrir l’écriture et le Planificateur'],
  },
  creative: {
    tabLabel: 'Création et médias',
    eyebrow: 'Planification de contenus, scripts et narration',
    headline: 'Planifier sereinement scripts, séances photo, calendriers éditoriaux et publications pour les réseaux sociaux.',
    simpleDesc: 'Faire passer les idées de la première étincelle à la pièce publiée, avec de simples tableaux d’état, des listes de plans et des légendes qui ne disparaissent jamais dans un réseau social.',
    expertNote: 'Tableaux Kanban pilotés par les tags #status/, indicateurs WIP discrets, matrice d’Eisenhower 2x2 pour les priorités et storyboards .canvas.',
    examples: [
      { title: 'Calendrier éditorial', desc: 'Suivre les idées du brouillon à la date prévue, avec des listes de contrôle hebdomadaires.', file: 'Plan-de-contenu.md' },
      { title: 'Scripts de vidéos et de podcasts', desc: 'Relier proprement notes de recherche, horodatages et questions pour les invités.', file: 'Épisode-012.md' },
      { title: 'Listes de contrôle de tournage', desc: 'Garder ensemble schémas d’éclairage, notes de repérage et brouillons de légendes.', file: 'Liste-des-plans.md' },
    ],
    demoLinks: ['Ouvrir les contenus et le Kanban'],
  },
  business: {
    tabLabel: 'Entreprise et carrière',
    eyebrow: 'Notes de travail, finances et carrière',
    headline: 'Organiser réunions, notes clients, budgets et notes de carrière dans des fichiers qui restent à soi.',
    simpleDesc: 'Garder les actions de réunion, les hypothèses trimestrielles, les brouillons de portfolio et la préparation d’entretiens en texte simple, facile à sauvegarder et à partager avec n’importe qui.',
    expertNote: 'Modèles de coût unitaire liés entre eux, Market-BreakEven.ink.svg, tableau de bord Aujourd’hui, vues de tâches Kanban/Eisenhower et synchronisation WebDAV en option (Bêta prévue).',
    examples: [
      { title: 'Réunions et suivis', desc: 'Écrire les actions dans n’importe quelle note de réunion et les passer en revue dans une seule file.', file: 'Notes-clients.md' },
      { title: 'Économie et notes de synthèse', desc: 'Garder liés budgets, hypothèses et résumés clairs des décisions.', file: 'Économie-unitaire.md' },
      { title: 'Carrière et portfolios', desc: 'Tenir à jour brouillons de CV, lettres de motivation et récits pour les entretiens.', file: 'Notes-carrière.md' },
    ],
    demoLinks: ['Essayer l’économie et l’entreprise'],
  },
  software: {
    tabLabel: 'Logiciel et informatique',
    eyebrow: 'Développeurs, architectes et chercheurs',
    headline: 'Garder RFC, runbooks, tableaux d’architecture et specs en texte simple à côté du travail.',
    simpleDesc: 'Recherche rapide au clavier, blocs de code propres et tableaux de schémas dans des fichiers ordinaires, qui fonctionnent bien avec Git et n’importe quel éditeur.',
    expertNote: 'SQLite FTS5 natif en Rust sur 100 000 notes, aides clavier avec Ctrl+J, enregistrements atomiques temp+rename, diffs qui préservent chaque octet et graphe local des liens.',
    examples: [
      { title: 'Architecture et RFC', desc: 'Versionner les décisions techniques en Markdown lisible, à côté des schémas.', file: 'Architecture-API.md' },
      { title: 'Runbooks d’exploitation', desc: 'Des listes de dépannage rapides et faciles à rechercher, entièrement hors ligne.', file: 'Runbooks.md' },
      { title: 'Travaux de recherche', desc: 'Relier benchmarks, algorithmes et schémas de système dans un même graphe.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Ouvrir le logiciel et le tableau blanc'],
  },
  engineering: {
    tabLabel: 'Ingénierie',
    eyebrow: 'Énergie, mécanique, industrie et automatique',
    headline: 'Réunir feuilles de dimensionnement, équations, vérifications de structure et schémas vectoriels ouverts.',
    simpleDesc: 'Conçu en profondeur pour les ingénieurs et les étudiants en ingénierie : réunir calculs, tableaux de composants, notes Kaizen et schémas clairs, encore lisibles des décennies plus tard.',
    expertNote: 'Profondeur d’ingénierie complète : KaTeX + Typst (Bêta), schémas vectoriels .ink.svg, tableaux de charges GFM, Kanban/Eisenhower, graphe local et diffs sans réécriture.',
    examples: [
      { title: 'Énergie et micro-réseaux', desc: 'Dimensionner ensemble champs photovoltaïques, pilotage des batteries et courbes de charge journalières.', file: 'Pilotage-micro-réseau.ink.svg' },
      { title: 'Mécanique et structures', desc: 'Documenter les diagrammes d’effort tranchant et de moment fléchissant des poutres à côté des vérifications des matériaux.', file: 'Poutre-SFD-BMD.ink.svg' },
      { title: 'Industrie et automatique', desc: 'Suivre l’équilibrage du takt sur la ligne d’assemblage, les cartes VSM et le réglage des boucles PID.', file: 'Boucle-PID.ink.svg' },
    ],
    demoLinks: ['Pilotage de l’énergie', 'Poutre : SFD et BMD', 'Équilibrage de ligne VSM', 'Boucle de régulation PID'],
  },
};

export const areasUi: AreasUi = { tablist: 'Domaines d’application', technical: 'Note technique :', folder: 'Dossier {area}', svgCore: 'Core', svgDocs: 'Docs', svgNotes: 'Notes', texts: areas };
