// Bosnian (bs) strings of <ModulesSandbox /> (the /demo#modules switcher). Drafted by Claude.
// Informal "ti"; module names from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Odaberi svoje dodatke',
  titleExpert: 'Složi svoj radni prostor: biraj šta se prikazuje u bočnom panelu',
  hintSimple: 'Pomjeri prekidač i gledaj kako se meni ispod mijenja',
  hintExpert: 'Pomjeri prekidače ispod i gledaj kako se aktivni prikazi menija ažuriraju uživo',
  core: 'Bilješke i zadaci',
  coreBadge: 'Jezgro',
  mods: ['Dnevni planer', 'Kanban i Eisenhower', 'Rukopis olovkom', 'Bijela tabla', 'Mape uma', 'Graf veza'],
  previewAria: 'Simulirane stavke bočnog panela aktivnog radnog prostora',
  previewLabel: 'Vidljivo u bočnom panelu:',
  notes: 'Bilješke',
  tasks: 'Zadaci',
  explainAria: 'Šta radi svaki dodatak',
  explain: [
    'današnji zadaci na vremenskoj liniji, s tajmerom.',
    'zadaci kao kartice koje pomjeraš između kolona, ili poredani po tome šta je hitno, a šta važno.',
    'pisanje rukom i crtanje olovkom za tablet.',
    'otvoren prostor za skiciranje kutija i strelica.',
    'naslovi bilješke, prikazani kao mapa.',
    'slika toga kako su tvoje bilješke povezane.',
  ],
  statusSimple: 'Trenutno su uključene samo bilješke i liste zadataka. Isključeni dodaci ostaju izvan menija.',
  statusExpert: 'Trenutno aktivno: samo Bilješke i zadaci. Isključeni moduli ostaju skriveni u menijima i ne učitavaju ništa pri pokretanju.',
  active: 'Aktivno: {list}.',
  none: 'Aktivno: samo Bilješke i zadaci.',
};
