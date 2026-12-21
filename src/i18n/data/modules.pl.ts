// Polish text of the optional-module sandbox (src/i18n/strings/modules.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Wybierz swoje dodatki',
  titleExpert: 'Zbuduj swój obszar roboczy: przełączaj, co widać w panelu bocznym',
  hintSimple: 'Przestaw przełącznik i zobacz, jak zmienia się menu poniżej',
  hintExpert: 'Przełączaj poniżej i obserwuj, jak aktywne widoki menu zmieniają się na żywo',
  core: 'Notatki i zadania',
  coreBadge: 'Rdzeń',
  mods: [
    'Planer dnia',
    'Kanban i Eisenhower',
    'Pismo odręczne',
    'Biała tablica',
    'Mapy myśli',
    'Graf linków',
  ],
  previewAria: 'Symulowane pozycje panelu bocznego aktywnego obszaru roboczego',
  previewLabel: 'Widoczne w panelu bocznym:',
  notes: 'Notatki',
  tasks: 'Zadania',
  explainAria: 'Co robi każdy dodatek',
  explain: [
    'dzisiejsze zadania na osi czasu, z minutnikiem.',
    'zadania jako karty przesuwane między kolumnami albo uporządkowane według tego, co pilne, a co ważne.',
    'pisanie odręczne i rysowanie piórem do tabletu.',
    'wolna przestrzeń do szkicowania prostokątów i strzałek.',
    'nagłówki notatki pokazane jako mapa.',
    'obraz tego, jak łączą się Twoje notatki.',
  ],
  statusSimple: 'Teraz włączone są tylko notatki i listy zadań. Wyłączone dodatki nie pojawiają się w menu.',
  statusExpert: 'Aktywne teraz: tylko notatki i zadania. Wyłączone moduły są ukryte w menu i nic nie ładują przy starcie.',
  active: 'Aktywne: {list}.',
  none: 'Aktywne: tylko notatki i zadania.',
};
