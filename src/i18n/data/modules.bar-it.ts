// South Tyrolean (Südtirolerisch) text of the optional-module switches (src/i18n/strings/modules.ts), same shape as English.
// Drafted by Claude. Address: informal "du", lower case.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Wähl deine Extras',
  titleExpert: 'Stell deinen Arbeitsbereich zusammen: schalt um, wos in der Seitenleiste auftaucht',
  hintSimple: 'Leg an Schalter um und schau zu, wia sich des Menü drunter ändert',
  hintExpert: 'Leg die Schalter untn um und schau, wia sich die aktiven Menüansichten live ändern',
  core: 'Notizn & Aufgobn',
  coreBadge: 'Kern',
  mods: ['Togesplaner', 'Kanban & Eisenhower', 'Handschrift', 'Whiteboard', 'Mindmaps', 'Link-Graph'],
  previewAria: 'Simulierte aktive Einträge va der Seitenleiste',
  previewLabel: 'In der Seitenleiste zu sehn:',
  notes: 'Notizn',
  tasks: 'Aufgobn',
  explainAria: 'Wos jedes Extra mocht',
  explain: [
    'die Aufgobn va heit auf ana Zeitleiste, mit Timer.',
    'Aufgobn als Karten, die du zwischen Spalten verschiebsch, oder sortiert noch dringend und wichtig.',
    'Schreibn und Zeichnen mit dem Tablet-Stift.',
    'a freie Fläche, um Kästen und Pfeile zu skizziern.',
    'die Überschriften va ana Notiz, als Karte gzeigt.',
    'a Bild davon, wia deine Notizn zusammenhängen.',
  ],
  statusSimple: 'Grad sein nur Notizn und To-do-Listen an. Extras, die aus sein, bleibn aus die Menüs draußen.',
  statusExpert: 'Jetz aktiv: nur Notizn & Aufgobn. Ausgschaltete Module bleibn in die Menüs versteckt und ladn beim Start nix.',
  active: 'Aktiv: {list}.',
  none: 'Aktiv: nur Notizn & Aufgobn.',
};
