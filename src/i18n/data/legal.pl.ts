// Polish text of the Privacy and Legal notice pages (src/i18n/strings/legal.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal where natural. Not checked by a lawyer; Italian binds.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { LegalText, PrivacyText } from '../strings/legal';

export const privacy: PrivacyText = {
  title: 'Prywatność | Octapse',
  description: 'Co aplikacja i strona Octapse robią z danymi.',
  kicker: 'Prywatność',
  h1: 'Prywatność',
  ledeSimple: 'Co dzieje się z Twoimi danymi, najpierw prostymi słowami. Pełny tekst jest poniżej.',
  ledeExpert: 'Zasady dla aplikacji i tej strony, a następnie opis, jak strona ich przestrzega.',
  aria: 'Polityka prywatności',
  draft: 'Wersja robocza: ten tekst nie został jeszcze sprawdzony przez prawnika. Wiążąca będzie wersja włoska.',
  shortH: 'W skrócie',
  shortLabels: {
    notes: 'Twoje notatki zostają u Ciebie.',
    sync: 'Synchronizacja to Twój wybór.',
    site: 'Ta strona niczego nie przechowuje.',
    host: 'Jedna firma widzi Twoją wizytę.',
    ask: 'Możesz zapytać.',
  },
  short: {
    notes: 'To pliki w folderze, który wybierasz na telefonie lub komputerze. Aplikacja nie ma konta i niczego do nas nie wysyła.',
    sync: 'Aplikacja wysyła notatki tylko wtedy, gdy włączysz synchronizację, i tylko na serwer, który podasz.',
    site: 'Bez plików cookie, bez śledzenia, nic nie jest zapisywane na Twoim urządzeniu. Tryb ciemny oraz wybór „Prosto” lub „Ekspert” są pamiętane tylko, dopóki ta karta jest otwarta.',
    host: 'Te strony dostarcza Cloudflare, więc widzi Twój adres internetowy, jak każdy hosting.',
    ask: 'Napisz do nas, aby dowiedzieć się, jakie dane o Tobie mamy, albo poprosić o ich poprawienie lub usunięcie.',
  },
  shortNote: 'To podsumowanie pomaga czytać tekst poniżej; liczy się pełny tekst.',
  fullH: 'Pełny tekst',
  appH: 'Część 1: aplikacja Octapse',
  app: 'Octapse nie zbiera, nie przesyła ani nie udostępnia danych osobowych. Nie ma konta, statystyk, reklam ani raportowania awarii. Notatki zostają w wybranym przez Ciebie folderze; Octapse czyta i zapisuje tylko tam oraz w swojej lokalnej pamięci podręcznej i ustawieniach.',
  appFolder: 'Na Androidzie notatki leżą w prywatnej pamięci aplikacji albo w folderze, który wybierasz. Dla wybranego folderu Android wymaga uprawnienia „Dostęp do wszystkich plików”; Octapse czyta i zapisuje tylko w tym folderze.',
  appNet: 'Niektóre opcjonalne części mogą korzystać z internetu, na przykład by pokazać podgląd odnośnika. Każda jest wyłączona, dopóki jej nie włączysz, i łączy się tylko z adresami, na które pozwolisz.',
  siteH: 'Część 2: ta strona',
  donateHtml: 'Jeśli zdecydujesz się wesprzeć projekt ze {donate}, płatność odbywa się na stronie wybranego serwisu ({services}), nie tutaj. Ten serwis przekazuje wydawcy to, co tam wpiszesz, na przykład imię i nazwisko, adres e-mail, kwotę i ewentualną wiadomość; wydawca używa tych danych wyłącznie do prowadzenia ewidencji płatności, jak wymaga tego prawo. Na stronie każdego serwisu obowiązuje jego własna polityka prywatności.',
  siteHtml: 'Ta strona nie ustawia plików cookie, niczego nie zapisuje na Twoim urządzeniu i niczego nie ładuje z innych stron. Cloudflare przetwarza Twój adres IP, aby dostarczać strony i chronić przed atakami (prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO); jest on przechowywany tylko przez ograniczony czas, jak opisują to zasady prywatności Cloudflare. Przekazywanie danych do USA opiera się na ramach ochrony danych UE-USA (EU-US Data Privacy Framework).',
  mail: 'Jeśli napiszesz do nas e-mail, użyjemy Twojego adresu i wiadomości tylko po to, by odpowiedzieć i usunąć opisany problem (prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO). Na Twoją prośbę je usuniemy.',
  github: 'Jeśli zgłosisz coś na GitHubie, Twoje zgłoszenie i nazwa konta są tam publiczne i obowiązuje polityka prywatności GitHuba.',
  bothH: 'Obie części',
  controllerHtml: 'Administrator danych: {controller}, {contact}.',
  rights: 'Możesz zażądać dostępu do swoich danych, ich sprostowania lub usunięcia oraz sprzeciwić się ich przetwarzaniu. Możesz też złożyć skargę do Garante per la protezione dei dati personali.',
  techH: 'Szczegóły techniczne',
  techHtml: [
    'Każda strona jest wysyłana z <code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code> i <code>frame-ancestors \'none\'</code>: przeglądarka ładuje skrypty, style, czcionki, obrazy i ramki wyłącznie z tej strony.',
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> wyłącza kamerę, mikrofon i lokalizację.',
    'Motyw i wybór „Prosto”/„Ekspert” są przechowywane w <code>window.name</code> karty: bez pliku cookie, bez <code>localStorage</code> i <code>sessionStorage</code>, nic nie trafia na dysk, znika po zamknięciu karty.',
    'Budowanie strony kończy się błędem, jeśli którakolwiek strona ładuje plik z innego hosta (<code>scripts/check-budget.mjs</code>); strona nie ma skryptów statystyk ani śledzenia.',
    'Przykładowe foldery to pliki zip budowane razem ze stroną i z niej serwowane; pobranie takiego pliku to zwykłe żądanie strony.',
  ],
  changed: 'Ostatnia zmiana:',
  slots: {
    publisher: 'wydawca',
    contact: 'adres kontaktowy',
    date: 'data',
  },
  donateLink: 'strony wsparcia',
};

export const legal: LegalText = {
  title: 'Nota prawna | Octapse',
  description: 'Dane wydawcy.',
  kicker: 'Nota prawna',
  h1: 'Nota prawna',
  ledeSimple: 'Każda strona internetowa musi podawać, kto ją prowadzi. Oto te dane dla Octapse.',
  ledeExpert: 'Informacje o wydawcy wymagane przez prawo włoskie (D.Lgs. 70/2003, art. 7).',
  aria: 'Wydawca',
  draft: 'Wersja robocza: ten tekst nie został jeszcze sprawdzony przez prawnika. Wiążąca będzie wersja włoska (Note legali).',
  labels: {
    publisher: 'Wydawca',
    seat: 'Siedziba',
    address: 'Adres',
    mail: 'E-mail',
  },
  slots: {
    publisher: 'wydawca',
    contact: 'adres kontaktowy',
  },
  seat: 'Merano, Południowy Tyrol, Włochy',
  simpleHtml: 'Masz pytanie o aplikację albo coś nie działa? Na {support} jest napisane, jak się z nami skontaktować. Co dzieje się z Twoimi danymi, opisuje {privacy}.',
  expertHtml: 'Ochrona danych: {privacy}. Pytania i zgłoszenia błędów: {support}.',
  links: {
    privacy: 'strona prywatności',
    privacyPolicy: 'polityka prywatności',
    support: 'pomoc',
    supportPage: 'stronie pomocy',
  },
};
