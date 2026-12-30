// Polish text of the Support page (src/i18n/strings/support.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Pomoc | Octapse',
  description: 'Jak zadać pytanie lub zgłosić błąd.',
  kicker: 'Pomoc',
  h1: 'Pytania i zgłoszenia błędów',
  ledeSimple: 'Nie wiesz, co dalej, coś nie działa albo masz pomysł? Napisz do nas. Wystarczy krótka wiadomość własnymi słowami.',
  ledeExpert: 'Pytania, zgłoszenia błędów i pomysły są mile widziane. Jedna sprawa na wiadomość pomaga nam szybciej odpowiedzieć.',
  contact: 'Kontakt',
  howH: 'Jak do nas napisać',
  stepsHtml: [
    'Napisz na {mail}.',
    'Opisz, co próbujesz zrobić i co dzieje się zamiast tego.',
    'Dodaj, jakiego urządzenia używasz, na przykład „telefon z Androidem 15” albo „laptop z Fedorą”.',
    'Dodaj wersję Octapse: otwórz „Ustawienia”, potem „O Octapse”, wybierz „Copy version info” i wklej to do wiadomości.',
  ],
  contactExpertHtml: 'Napisz na {mail} i podaj urządzenie, wersję jego systemu oraz wersję Octapse (Ustawienia › O Octapse › Copy version info).',
  replyTime: 'Zwykle odpowiadamy w ciągu kilku dni.',
  reportH: 'Zgłoszenie błędu, które pomaga',
  report: [
    'Kroki prowadzące do błędu, zaczynając od otwarcia aplikacji.',
    'Czego się spodziewano i co stało się zamiast tego.',
    'Czy błąd występuje też w nowym, pustym folderze notatek.',
    'Przy awarii lub zawieszeniu: mniej więcej kiedy to się stało i co aplikacja wtedy robiła.',
  ],
  privacyH: 'Twoje notatki zostają u Ciebie',
  privacySimple: 'Prosimy, nie wysyłaj nam swoich notatek. Jeśli do znalezienia błędu będzie potrzebna któraś z nich, poprosimy o tę jedną notatkę, a Ty możesz najpierw usunąć z niej wszystko, co prywatne.',
  privacyExpert: 'Prosimy, nie wysyłaj notatek, chyba że poprosimy o jedną notatkę do odtworzenia błędu.',
  beforeH: 'Zanim napiszesz',
  beforeHtml: [
    'Jak przenieść notatki i mieć je na każdym urządzeniu, wyjaśniają {guides}.',
    'Właściwy plik dla Twojego urządzenia pomoże wybrać {download}.',
    'Jak wszystko działa, pokazuje {demo}, bez instalowania czegokolwiek.',
  ],
  beforeExpertHtml: 'Zanim napiszesz: jak przenieść notatki i mieć je na każdym urządzeniu, wyjaśniają {guides}.',
  translateH: 'Pomóż tłumaczyć Octapse',
  translateSimpleHtml: 'Octapse jest tłumaczone na kolejne języki. Jeśli jakieś słowo w Twoim języku brzmi źle lub niezręcznie, możesz zaproponować trafniejsze w {translate}. Nie trzeba umieć programować.',
  translateExpertHtml: 'Teksty aplikacji, lista terminów dla każdego języka i zasady stylu są w {translate} (MIT). Błędny tekst zgłoś formularzem zgłoszenia Translation error albo zmień <code>locales/&lt;code&gt;/</code> i otwórz pull request; <code>CONTRIBUTING.md</code> wyjaśnia jak.',
  links: {
    guides: 'poradniki',
    download: 'strona pobierania',
    demo: 'interaktywne demo',
    slot: 'adres kontaktowy',
    translate: 'octapse-translations na GitHubie',
  },
};
