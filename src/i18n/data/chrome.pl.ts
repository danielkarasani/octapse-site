// Polish text of the parts every page shares (src/i18n/strings/chrome.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Chrome } from '../strings/chrome';

export const chrome: Chrome = {
  home: 'Octapse, strona główna',
  mainNav: 'Menu główne',
  footNav: 'Stopka',
  nav: { '/features': 'Funkcje', '/demo': 'Demo', '/download': 'Pobierz', '/migrate': 'Przenosiny', '/roadmap': 'Plan rozwoju' },
  foot: {
    '/features': 'Funkcje', '/demo': 'Interaktywne demo', '/download': 'Pobierz', '/migrate': 'Przenosiny', '/roadmap': 'Plan rozwoju', '/whats-new': 'Co nowego', '/guides': 'Poradniki', '/support': 'Pomoc', '/contribute': 'Współpraca', '/privacy': 'Prywatność', '/legal': 'Nota prawna',
  },
  depth: 'Poziom wyjaśnień',
  simple: 'Prosto',
  expert: 'Ekspert',
  toDark: 'Przełącz na ciemny motyw',
  toLight: 'Przełącz na jasny motyw',
  language: 'Język',
  langList: 'Język',
  donate: 'Wesprzyj',
  noTrack: 'Ta strona nie używa plików cookie ani śledzenia.',
  helpTranslate: 'Pomóż tłumaczyć Octapse',
  fixTranslation: 'Widzisz błąd w tym tłumaczeniu? Daj nam znać na GitHubie',
  draftNote: 'To tłumaczenie nie zostało jeszcze sprawdzone przez rodzimego użytkownika języka.',
  and: 'i',
  download: 'Pobierz',
  downloadPlanned: 'Planowane pliki do pobrania',
  downloadFor: 'Pobierz na {os}',
  tryDemo: 'Wypróbuj demo',
  tryInteractive: 'Wypróbuj interaktywne demo',
  allDownloads: 'Wszystkie pliki do pobrania',
  noAccount: 'Bez konta, działa offline',
  available: 'Dostępne na',
  comingTo: 'W przygotowaniu na',
  endHeadline: 'Twoje notatki, w Twoim folderze, tak by zostały Twoje.',
  rail: 'Podstawowe gwarancje',
  railFiles: 'Zwykłe pliki, które należą do Ciebie',
  railOffline: 'Działa offline',
  railNoAccount: 'Bez konta i bez śledzenia',
  notes: ['Plan tygodnia.md', 'Wyjazd do Lizbony', 'Praca dyplomowa.md', 'Przepisy', 'Klienci.md', 'Konspekty lekcji', 'Dziennik laboratoryjny', 'Szkic powieści'],
  hintSimple: 'Widok prosty. Szczegóły techniczne znajdziesz po przełączeniu na „Ekspert” u góry strony.',
  hintExpert: 'Widok eksperta: specyfikacje, PKM, Kanban, Eisenhower i szczegóły plików co do bajtu. Prostszy język: przełącz na „Prosto” u góry strony.',
};
