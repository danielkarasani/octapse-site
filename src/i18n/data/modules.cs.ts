// Czech (cs) strings of <ModulesSandbox /> (the /demo#modules switcher). Drafted by Claude.
// Informal "ty"; module names from octapse-translations glossary/cs.md, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Vyber si doplňky',
  titleExpert: 'Sestav si pracovní prostor: zvol, co se ukáže v bočním panelu',
  hintSimple: 'Přepni vypínač a sleduj, jak se změní nabídka níže',
  hintExpert: 'Přepínej vypínače níže a sleduj, jak se aktivní zobrazení v nabídce mění naživo',
  core: 'Poznámky a úkoly',
  coreBadge: 'Jádro',
  mods: ['Denní plánovač', 'Kanban a Eisenhower', 'Rukopis perem', 'Tabule', 'Myšlenkové mapy', 'Graf odkazů'],
  previewAria: 'Simulované aktivní položky bočního panelu pracovního prostoru',
  previewLabel: 'Viditelné v bočním panelu:',
  notes: 'Poznámky',
  tasks: 'Úkoly',
  explainAria: 'Co který doplněk dělá',
  explain: [
    'dnešní úkoly na časové ose, s časovačem.',
    'úkoly jako karty, které přesouváš mezi sloupci, nebo seřazené podle toho, co je naléhavé a co důležité.',
    'psaní rukou a kreslení perem na tabletu.',
    'volná plocha na kreslení rámečků a šipek.',
    'nadpisy poznámky zobrazené jako mapa.',
    'obrázek toho, jak spolu tvoje poznámky souvisejí.',
  ],
  statusSimple: 'Právě teď jsou zapnuté jen poznámky a seznamy úkolů. Vypnuté doplňky se v nabídkách neukazují.',
  statusExpert: 'Aktivní teď: jen Poznámky a úkoly. Vypnuté moduly zůstávají skryté v nabídkách a při startu nic nenačítají.',
  active: 'Aktivní: {list}.',
  none: 'Aktivní: jen Poznámky a úkoly.',
};
