// Croatian (hr) strings of <ModulesSandbox /> (the /demo#modules switcher). Drafted by Claude.
// Informal "ti"; module names from octapse-translations glossary/hr.md, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Odaberi svoje dodatke',
  titleExpert: 'Složi svoj radni prostor: odaberi što se prikazuje u bočnoj traci',
  hintSimple: 'Pomakni prekidač i pogledaj kako se izbornik ispod mijenja',
  hintExpert: 'Pomiči prekidače ispod i gledaj kako se aktivni prikazi izbornika ažuriraju uživo',
  core: 'Bilješke i zadaci',
  coreBadge: 'Jezgra',
  mods: ['Dnevni planer', 'Kanban i Eisenhower', 'Rukopis olovkom', 'Bijela ploča', 'Mentalne mape', 'Graf poveznica'],
  previewAria: 'Simulirane stavke bočne trake aktivnog radnog prostora',
  previewLabel: 'Vidljivo u bočnoj traci:',
  notes: 'Bilješke',
  tasks: 'Zadaci',
  explainAria: 'Što radi koji dodatak',
  explain: [
    'današnji zadaci na vremenskoj crti, s mjeračem vremena.',
    'zadaci kao kartice koje premještaš između stupaca ili poredane prema tome što je hitno, a što važno.',
    'pisanje rukom i crtanje olovkom za tablet.',
    'otvoren prostor za skiciranje okvira i strelica.',
    'naslovi bilješke prikazani kao mapa.',
    'slika toga kako su tvoje bilješke povezane.',
  ],
  statusSimple: 'Trenutno su uključeni samo bilješke i popisi zadataka. Isključeni dodaci ne pojavljuju se u izbornicima.',
  statusExpert: 'Trenutno aktivno: samo bilješke i zadaci. Isključeni moduli skriveni su u izbornicima i pri pokretanju ništa ne učitavaju.',
  active: 'Aktivno: {list}.',
  none: 'Aktivno: samo bilješke i zadaci.',
};
