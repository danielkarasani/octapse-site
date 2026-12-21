// Spanish (es) strings of <ModulesSandbox /> (the /demo#modules switcher). Drafted by Claude.
// Neutral Spanish, informal "tú"; module names from octapse-translations glossary/es.md, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Elige tus extras',
  titleExpert: 'Arma tu espacio de trabajo: elige qué aparece en la barra lateral',
  hintSimple: 'Mueve un interruptor y mira cómo cambia el menú de abajo',
  hintExpert: 'Usa los interruptores de abajo para ver cómo se actualizan en vivo las vistas activas del menú',
  core: 'Notas y tareas',
  coreBadge: 'Núcleo',
  mods: ['Planificador diario', 'Kanban y Eisenhower', 'Tinta con lápiz', 'Pizarra', 'Mapas mentales', 'Grafo de enlaces'],
  previewAria: 'Elementos simulados de la barra lateral del espacio de trabajo',
  previewLabel: 'Visible en la barra lateral:',
  notes: 'Notas',
  tasks: 'Tareas',
  explainAria: 'Qué hace cada extra',
  explain: [
    'las tareas de hoy en una línea de tiempo, con un temporizador.',
    'tareas como tarjetas que mueves entre columnas, u ordenadas por lo urgente y lo importante.',
    'escritura a mano y dibujo con el lápiz de una tableta.',
    'un espacio abierto para dibujar cuadros y flechas.',
    'los títulos de una nota, mostrados como un mapa.',
    'una imagen de cómo se conectan tus notas.',
  ],
  statusSimple: 'Ahora mismo solo están activadas las notas y las listas de tareas. Los extras desactivados no aparecen en los menús.',
  statusExpert: 'Activo ahora: solo Notas y tareas. Los módulos desactivados no aparecen en los menús y no cargan nada al iniciar.',
  active: 'Activo: {list}.',
  none: 'Activo: solo Notas y tareas.',
};
