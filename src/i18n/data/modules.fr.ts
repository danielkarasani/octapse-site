// French text of <ModulesSandbox /> (src/i18n/strings/modules.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first (module names), then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Choisir ses extras',
  titleExpert: 'Composer l’espace de travail : choisir ce qui apparaît dans la barre latérale',
  hintSimple: 'Basculer un interrupteur et regarder le menu ci-dessous changer',
  hintExpert: 'Basculer les interrupteurs ci-dessous pour voir les vues actives du menu se mettre à jour en direct',
  core: 'Notes et tâches',
  coreBadge: 'Noyau',
  mods: ['Planificateur du jour', 'Kanban et Eisenhower', 'Écriture manuscrite', 'Tableau blanc', 'Cartes mentales', 'Graphe des liens'],
  previewAria: 'Éléments simulés de la barre latérale de l’espace de travail actif',
  previewLabel: 'Visible dans la barre latérale :',
  notes: 'Notes',
  tasks: 'Tâches',
  explainAria: 'Ce que fait chaque extra',
  explain: [
    'les tâches du jour sur une frise, avec un minuteur.',
    'les tâches sous forme de cartes à déplacer entre colonnes, ou triées selon ce qui est urgent et ce qui est important.',
    'écrire à la main et dessiner avec un stylet de tablette.',
    'un espace ouvert pour dessiner des cases et des flèches.',
    'les titres d’une note, affichés sous forme de carte.',
    'une image de la façon dont vos notes sont reliées.',
  ],
  statusSimple: 'Pour l’instant, seules les notes et les listes de tâches sont activées. Les extras éteints restent hors des menus.',
  statusExpert: 'Actif : Notes et tâches uniquement. Les modules éteints restent cachés dans les menus et ne chargent rien au démarrage.',
  active: 'Actif : {list}.',
  none: 'Actif : Notes et tâches uniquement.',
};
