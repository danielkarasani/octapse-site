// Polish text of the Guides page (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Poradniki Octapse',
  description: 'Miej notatki na każdym urządzeniu, zapisuj myśli jednym krokiem albo przenieś notatki z innej aplikacji.',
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
  read: 'Czytaj →',
  devices: {
    h: 'Twoje notatki na każdym urządzeniu',
    simple: 'Miej te same notatki na telefonie, tablecie i komputerze.',
    expert: 'Trzymaj jeden folder notatek na telefonie, tablecie i komputerze.',
  },
  capture: {
    h: 'Szybka notatka',
    simple: 'Zapisz myśl jednym krokiem. Trafia do jednej notatki, Twojej skrzynki, żeby uporządkować ją później.',
    expert: 'Zapisz myśl w notatce skrzynki jednym krokiem.',
  },
  laterSimple: 'Pojawi się razem z wersją, którą opisuje.',
  laterExpert: 'Publikowany razem z wydaniem, które opisuje.',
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
