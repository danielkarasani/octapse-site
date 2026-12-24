// Polish text of the Guides page (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Poradniki Octapse',
  description: 'Miej te same notatki na telefonie, tablecie i komputerze. Użyj plików, które już masz, albo zapisz kopię notatek z innej aplikacji i ją otwórz.',
  kicker: 'Poradniki',
  h1: 'Poradniki',
  ledeSimple: 'Krótkie strony, które prowadzą krok po kroku przez jedną rzecz naraz. Każda pasuje do Octapse, które możesz pobrać, więc poradnik pojawia się dopiero wtedy, gdy gotowa jest część, którą wyjaśnia.',
  ledeExpert: 'Krótkie, praktyczne strony. Każda opisuje Octapse w obecnym wydaniu.',
  allH: 'Wszystkie poradniki',
  migrate: {
    h: 'Przenosiny z innej aplikacji',
    simple: 'Użyj plików, które już masz, albo zapisz kopię notatek z innej aplikacji i ją otwórz.',
    expert: 'Otwórz swój folder notatek bez zmian albo przynieś eksport w Markdown.',
  },
  compare: { h: 'Octapse obok innych aplikacji do notatek', text: 'Gdzie {n} innych aplikacji trzyma twoje notatki, jak je synchronizują i co eksportują, ze źródłem do każdego stwierdzenia. Po angielsku.' },
  read: 'Czytaj →',
  devices: {
    h: 'Twoje notatki na każdym urządzeniu',
    simple: 'Miej te same notatki na telefonie, tablecie i komputerze.',
    expert: 'Trzymaj jeden folder notatek na telefonie, tablecie i komputerze.',
  },
  devIntro: 'Twoje notatki to zwykłe pliki, więc przeniesie je każda aplikacja, która utrzymuje taki sam folder na dwóch urządzeniach. Octapse nie wymaga do tego konta.',
  devSteps: ['Na telefonie trzymaj notatki w folderze, który wybierzesz, a nie w prywatnej pamięci aplikacji. Inne aplikacje jej nie widzą.', 'Zainstaluj na obu urządzeniach aplikację do synchronizacji folderów i udostępnij w niej folder notatek.', 'Zacznij od urządzenia, na którym notatki już są. Na drugim zostaw folder pusty, aż synchronizacja się skończy.', 'Otwórz folder w Octapse na obu urządzeniach. Na telefonie Octapse szuka zmian, gdy wracasz do aplikacji lub odświeżasz folder notatek.'],
  devClash: 'Jeśli zmienisz tę samą notatkę na obu urządzeniach jednocześnie, większość aplikacji do synchronizacji zachowa obie wersje jako dwa pliki. Otwórz oba, skopiuj to, co chcesz zachować, i usuń zbędny.',
  devExpertHtml: 'Niech aplikacja do synchronizacji pomija <code>*.octapse-tmp</code> i <code>*.octapse-move</code>, krótkotrwałe pliki z zapisu. Indeks wyszukiwania nigdy nie leży w folderze.',
  newH: 'Pierwszy raz z Octapse?',
  newHtml: [
    'Najpierw zobacz, jak to działa: {demo} uruchamia się w przeglądarce, bez instalowania czegokolwiek.',
    'Zacznij od czegoś, co już działa: pobierz jeden z {folders} i go otwórz.',
    'Chcesz już zainstalować? {download} pomoże wybrać właściwy plik dla Twojego urządzenia.',
  ],
  links: {
    demo: 'interaktywne demo',
    folders: 'przykładowych folderów',
    download: 'Strona pobierania',
  },
  endHeadline: 'Chcesz wypróbować Octapse od razu?',
  endSecondary: 'Otwórz interaktywne demo',
};
