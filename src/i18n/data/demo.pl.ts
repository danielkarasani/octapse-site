// Polish text of the Demo page (src/i18n/strings/demo.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Interaktywne demo | Octapse',
  description: 'Wypróbuj w przeglądarce obszar roboczy Octapse, 6 folderów z różnych dziedzin, przełączniki opcjonalnych modułów panelu bocznego i wbudowane narzędzia do pracy.',
  kicker: 'Interaktywne demo',
  h1: 'Wypróbuj Octapse w przeglądarce.',
  ledeSimple: 'Udawana kopia aplikacji z przykładowym folderem notatek. Klikaj śmiało: nic, co tu zrobisz, nie zostanie zapisane i nic się nie instaluje.',
  ledeExpert: 'Przejrzyj notatki codzienne, do nauki, pisania, programowania, inżynierii i finansów, przełączaj opcjonalne moduły i przetestuj sześć wbudowanych narzędzi. Przed premierą te podglądy zastąpią prawdziwe zrzuty z aplikacji.',
  jumpAria: 'Przejdź do sekcji demo',
  jump: [
    ['Aplikacja', 'Obszar roboczy'],
    ['Przykładowe foldery', 'Według dziedziny'],
    ['Dodatki', 'Opcjonalne moduły'],
    ['Przydatne narzędzia', 'Narzędzia do pracy'],
  ],
  wsH: 'Interaktywny podgląd obszaru roboczego',
  noticeHtml: 'To jest widok prosty. Formaty plików, skróty i specyfikacje zobaczysz po przełączeniu na <strong>Ekspert</strong> u góry strony.',
  stepsAria: 'Jak to wypróbować',
  stepsHtml: [
    '<b>Wybierz notatkę</b> z listy notatek, na przykład plan tygodnia albo konspekt książki.',
    '<b>Zaznacz pole wyboru.</b> To samo zadanie zmienia się w Planerze i w samym pliku.',
    '<b>Zmień widok</b> u góry: „Planer” pokazuje dzisiejszą listę i minutnik, „Wizualizacje” pokazują rysunki i mapy.',
  ],
  fields: {
    hSimple: 'Jeden folder na każdą część życia',
    hExpert: 'Zobacz, jak różne projekty porządkują folder',
    subSimple: 'Wybierz dziedzinę, żeby zobaczyć, co zawiera taki folder, a potem otwórz jego notatkę w aplikacji powyżej.',
    subExpert: 'Wybierz dziedzinę, żeby zobaczyć, co zostaje w jej folderze, i otwórz go od razu w podglądzie obszaru roboczego powyżej.',
  },
  modules: {
    hSimple: 'Włącz tylko te dodatki, których chcesz',
    hExpert: 'Przetestuj włączanie i wyłączanie opcjonalnych modułów',
    subSimple: 'Octapse zaczyna od notatek i list zadań. Wszystko inne to dodatek do włączenia, więc menu zostają krótkie.',
    subExpert: 'Przełączaj przełączniki i zobacz, że menu pozostają uporządkowane, dopóki nie włączysz danego narzędzia.',
  },
  tools: {
    hSimple: 'Małe narzędzia do codziennych spraw',
    hExpert: 'Wypróbuj na żywo 6 narzędzi do pracy',
    subSimple: 'Ustal, co jest najważniejsze, zrób schludny PDF, bezpiecznie zmieniaj nazwy, chroń swoje zdjęcia i szybko coś zanotuj.',
    subExpert: 'Ranking parami, eksport PDF przez Typst, planowane cytaty w PDF, masowa zmiana nazw z cofaniem, kopie zapasowe z ochroną prywatności EXIF i szybka notatka.',
  },
  endHeadline: 'Chcesz wypróbować na własnym folderze?',
  endSecondary: 'Poznaj wszystkie funkcje',
};
