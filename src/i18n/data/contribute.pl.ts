// Polish text of the Contribute page (src/i18n/strings/contribute.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Pomóż rozwijać Octapse',
  description: 'Zgłoś błąd, zaproponuj pomysł, pomóż w tłumaczeniu albo udostępnij przykładowy folder ze swojej dziedziny.',
  kicker: 'Współpraca',
  h1: 'Pomóż rozwijać Octapse',
  ledeSimple: 'Nie musisz umieć programować. Pomaga jasne zgłoszenie błędu, trafniejsze słowo w Twoim języku albo pomysł na folder z Twojej dziedziny.',
  ledeExpert: 'Kod aplikacji jest na razie prywatny, więc pomoc odbywa się przez zgłoszenia (issues), tłumaczenia i przykładowe foldery.',
  listLabel: 'Sposoby pomocy',
  cards: {
    report: {
      h: 'Zgłoś błąd lub podziel się pomysłem',
      simpleHtml: 'Coś nie działa albo chcesz, żeby Octapse coś potrafiło? {issue} na GitHubie. Nie masz konta na GitHubie? Napisz na {mail}.',
      expertHtml: '{issue}: jeden błąd lub pomysł na zgłoszenie, z krokami, oczekiwanym i faktycznym wynikiem, urządzeniem i wersją Octapse. Najpierw sprawdź {issues}. Bez konta na GitHubie: {mail}.',
    },
    translate: {
      h: 'Pomóż tłumaczyć',
      simpleHtml: 'Strona jest dostępna w {count} językach. Zaproponuj trafniejsze słowo albo pomóż zacząć nowy język w {translate}.',
      expertHtml: 'Teksty aplikacji i lista terminów dla każdego języka są w {translate} (MIT). Zmiany zgłaszaj jako pull requesty; nowe języki zaczynają się od jego szablonu.',
    },
    folders: {
      h: 'Podziel się pomysłem na folder',
      simpleHtml: 'Pokaż, jak można używać Octapse w Twojej dziedzinie: kilka krótkich notatek w folderze, jak {folders}. Dobre pomysły mogą do nich dołączyć.',
      expertHtml: 'Mały folder zwykłych plików <code>.md</code>, napisanych przez Ciebie, bez niczego prywatnego. Dołącz go jako <code>.zip</code> do nowego zgłoszenia. Styl pokazują {folders}.',
    },
    test: {
      h: 'Wypróbuj wersje testowe',
      simpleHtml: 'Zainstaluj wersję testową dostępną na {download} i daj znać, co się psuje. Wersje testowe mogą mieć jeszcze niedoróbki, więc zrób kopię swojego folderu notatek.',
      expertHtml: 'Wersje testowe są na {download}. Regresje zgłaszaj z wersją z Ustawienia › O Octapse › Copy version info. Miej kopię zapasową swojego folderu.',
    },
    word: {
      h: 'Powiedz komuś',
      simpleHtml: 'Znasz kogoś, kto ma notatki rozrzucone po wielu aplikacjach? Wyślij tej osobie link do tej strony.',
      expertHtml: 'Link z Twojej strony, notatek albo listy pomaga innym znaleźć Octapse. Strona nie ma przycisków udostępniania, więc nic Cię nie śledzi.',
    },
  },
  links: {
    issue: 'Otwórz zgłoszenie',
    issues: 'otwarte zgłoszenia',
    slot: 'nasz projektowy adres e-mail (wkrótce)',
    support: 'Strona pomocy',
    translate: 'repozytorium tłumaczeń',
    folders: 'przykładowe foldery',
    download: 'stronie pobierania',
  },
  endHeadline: 'Dziękujemy za pomoc.',
  endSecondary: 'Wypróbuj demo',
};
