// Swiss German (Schwiizerdütsch) text of <ModulesSandbox /> (src/i18n/strings/modules.ts), same shape as English.
// Drafted by Claude. Address: informal "du", wording without address where natural.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Wähl dini Extras',
  titleExpert: 'Stell din Arbetsbereich zäme: Wähl, was i de Syteleiste erschiint',
  hintSimple: 'Leg en Schalter um und lueg, wie sich s Menü unde änderet',
  hintExpert: 'Leg unde d Schalter um und lueg, wie sich d aktive Menüaasichte live aktualisiered',
  core: 'Notize & Ufgabe',
  coreBadge: 'Kern',
  mods: ['Tagesplaner', 'Kanban & Eisenhower', 'Handschrift', 'Whiteboard', 'Mindmaps', 'Link-Graph'],
  previewAria: 'Simulierti Iiträg i de Syteleiste vom aktive Arbetsbereich',
  previewLabel: 'I de Syteleiste sichtbar:',
  notes: 'Notize',
  tasks: 'Ufgabe',
  explainAria: 'Was jedes Extra macht',
  explain: [
    'd Ufgabe vo hüt uf ere Zitachse, mit emne Timer.',
    'Ufgabe als Charte, wo du zwüsche Spalte verschiebsch, oder sortiert nach dem, was dringend und was wichtig isch.',
    'vo Hand schriibe und zeichne mit emne Tablet-Stift.',
    'e offeni Flächi zum Chäschte und Pfiil skizziere.',
    'd Überschrifte vo ere Notiz, als verzweigti Charte aazeigt.',
    'es Bild dervo, wie dini Notize zämehanged.',
  ],
  statusSimple: 'Im Moment sind nur Notize und To-do-Lischte iigschaltet. Extras, wo uus sind, bliibed us de Menüs duss.',
  statusExpert: 'Jetzt aktiv: nur Notize & Ufgabe. Uusgschalteti Module bliibed i de Menüs versteckt und laded bim Start nüt.',
  active: 'Aktiv: {list}.',
  none: 'Aktiv: nur Notize & Ufgabe.',
};
