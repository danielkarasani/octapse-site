// Polish text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Drafted by Claude; informal "ty", impersonal wording
// where it reads naturally; terms from octapse-translations glossary/pl.md and src/i18n/GLOSSARY.md. Same rules as
// there: card text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
import type { FolderGroup } from '../../data/folders';
import type { FolderText, FoldersUi } from '../strings/folders';

export const ui: Omit<FoldersUi, 'groups' | 'cards'> = {
  legend: 'Pokaż przykładowe foldery dla',
  all: 'Wszystkie {n}',
  gridLabel: 'Przykładowe foldery',
  filesLabel: 'Przykładowe pliki w folderze „{name}”',
  getLabel: 'Przykładowy folder „{name}”: pobierz plik .zip', // begins with the visible text (axe: label-content-name-mismatch)
  get: 'Przykładowy folder',
  kindNote: 'Notatka (.md)',
  kindSketch: 'Szkic',
  kindAttachment: 'Załącznik',
  samplesSimple: 'Do każdej karty jest gotowy przykładowy folder z prawdziwymi notatkami. Rozpakuj go, otwórz w Octapse i urządź po swojemu.',
  samplesExpertHtml: 'Każdy przykładowy folder korzysta z własnej składni Octapse: zadania z <code>@due</code>, <code>@pri</code> i <code>@recur</code>, notatki tablic Kanban z kolumnami <code>#status/</code>, matematyka i szkice <code>.ink.svg</code>. Załączniki dodaje się samodzielnie.',
  getAll: 'Pobierz wszystkie przykłady: {n} (.zip)',
};

export const groups: Record<FolderGroup, string> = {
  life: 'Dom i codzienność',
  study: 'Studia i nauczanie',
  work: 'Praca i biznes',
  creative: 'Twórczość',
  technical: 'Nauki ścisłe i technika',
};

export const cards: Record<string, FolderText> = {
  // Dom i codzienność
  'home-family': { name: 'Dom i rodzina', who: 'Gospodarstwa domowe', desc: 'Wspólna lista zakupów, obowiązki domowe, terminy szkolne i notatki o gwarancji, których nigdy nie można znaleźć.', files: ['Zakupy.md', 'Obowiązki domowe.md', 'Terminy szkolne.md', 'Gwarancja kotła.pdf'], tool: 'Zadania z terminem @due' },
  'trip-to-lisbon': { name: 'Wyjazd do Lizbony', who: 'Podróżni', desc: 'Lista rzeczy do spakowania, bilety, plan dzień po dniu i szkic trasy, czytelne offline w samolocie.', files: ['Pakowanie.md', 'Dzień po dniu.md', 'Bilety.pdf', 'Trasa.ink.svg'], tool: 'Załączniki offline' },
  recipes: { name: 'Przepisy', who: 'Domowa kuchnia', desc: 'Ulubione dania połączone z tygodniowym jadłospisem; niezaznaczone pozycje trafiają na listę zadań.', files: ['Lasagne.md', 'Jadłospis.md', 'Spiżarnia.md'], tool: 'Linki i linki zwrotne' },
  'health-fitness': { name: 'Zdrowie i sport', who: 'Każdy', desc: 'Dziennik treningów, pytania do lekarza i przypomnienia o lekach, które zostają na Twoim własnym urządzeniu.', files: ['Dziennik treningów.md', 'Pytania do lekarza.md', 'Przypomnienia.md'], tool: 'Notatki dzienne' },
  money: { name: 'Pieniądze', who: 'Każdy', desc: 'Miesięczny budżet, subskrypcje do anulowania i dokumenty podatkowe, prywatnie i offline.', files: ['Budżet 2027.md', 'Subskrypcje.md', 'Dokumenty podatkowe.md'], tool: 'Tabele w zwykłym tekście' },
  wedding: { name: 'Ślub', who: 'Organizacja wydarzeń', desc: 'Lista gości, pomysły na salę, szkic rozsadzenia i tablica zadań od dziś do wielkiego dnia.', files: ['Goście.md', 'Sale weselne.md', 'Plan stołów.ink.svg', 'Tablica.md'], tool: 'Tablica Kanban' },
  // Studia i nauczanie
  semester: { name: 'Semestr', who: 'Studenci', desc: 'Jedna notatka na wykład, terminy egzaminów na jednej liście i szybkie szkice tego, co było na tablicy.', files: ['Wykład 01.md', 'Egzaminy.md', 'Szkic z tablicy.ink.svg'], tool: 'Kalendarz w siatce miesiąca' },
  thesis: { name: 'Praca dyplomowa', who: 'Studenci i badacze', desc: 'Rozdziały, notatki z lektur połączone ze źródłami i harmonogram, w którym termin oddania jest zawsze na widoku.', files: ['Rozdział 1.md', 'Źródła.md', 'Harmonogram.md'], tool: 'Eksport do PDF' },
  'learning-spanish': { name: 'Nauka hiszpańskiego', who: 'Uczący się języków', desc: 'Nowe słowa, notatki z gramatyki i codzienna lista ćwiczeń, a wyszukiwanie znajduje wszystko w mgnieniu oka.', files: ['Słownictwo.md', 'Gramatyka.md', 'Ćwiczenia.md'], tool: 'Wyszukiwanie pełnotekstowe' },
  'lesson-plans': { name: 'Plany lekcji', who: 'Nauczyciele', desc: 'Plany dla każdej klasy, karty pracy w PDF i lista tego, co przygotować przed poniedziałkiem.', files: ['Klasa 7B.md', 'Karta pracy.pdf', 'Przygotowanie na poniedziałek.md'], tool: 'Planer dnia' },
  // Praca i biznes
  'job-search': { name: 'Szukanie pracy', who: 'Zmieniający zawód', desc: 'Zgłoszenia jako karty, które przechodzą od wysłanych do rozmowy, z notatkami z każdej rozmowy.', files: ['Zgłoszenia.md', 'Notatki z rozmów.md', 'CV.pdf'], tool: 'Kolumny statusu Kanban' },
  'small-shop': { name: 'Mały sklep', who: 'Właściciele sklepów', desc: 'Dostawcy, zamówienia do złożenia, zmiany godzin otwarcia i pomysły na witrynę.', files: ['Dostawcy.md', 'Zamówienia.md', 'Pomysły na witrynę.ink.svg'], tool: 'Zadania ze wszystkich notatek' },
  clients: { name: 'Klienci', who: 'Freelancerzy', desc: 'Jedna notatka na klienta, notatki ze spotkań i faktury do zapłaty, uporządkowane według tego, co dziś ważne.', files: ['Klient Rossi.md', 'Notatki ze spotkań.md', 'Faktury.md'], tool: 'Macierz Eisenhowera' },
  meetings: { name: 'Spotkania', who: 'Zespoły i kierownicy', desc: 'Porządki spotkań i decyzje w zwykłym tekście; ustalenia stają się zadaniami bez przepisywania.', files: ['2027-01-12.md', 'Decyzje.md', 'Zadania.md'], tool: 'Day Queue' },
  // Twórczość
  novel: { name: 'Powieść', who: 'Piszący', desc: 'Rozdziały, postacie i plan fabuły, który można przestawiać; tryb skupienia ukrywa całą resztę.', files: ['Rozdział 03.md', 'Postacie.md', 'Fabuła.md'], tool: 'Tryb skupienia i konspekt' },
  songwriting: { name: 'Piosenki', who: 'Muzycy', desc: 'Teksty, rozpiski akordów, setlisty i notatki głosowe jako załączniki, wszystko obok siebie.', files: ['Tekst Nocny pociąg.md', 'Akordy.md', 'Setlista.md', 'Demo.m4a'], tool: 'Załączniki' },
  'design-portfolio': { name: 'Portfolio projektowe', who: 'Projektanci i artyści', desc: 'Opisy projektów, szkice nastroju rysowane rysikiem i uwagi z każdej rundy.', files: ['Seria plakatów.md', 'Moodboard.ink.svg', 'Uwagi.md'], tool: 'Szkice rysikiem' },
  'content-calendar': { name: 'Kalendarz treści', who: 'Twórcy', desc: 'Pomysły na filmy, scenariusze i tygodniowy plan publikacji na jednej tablicy, od pomysłu do premiery.', files: ['Pomysły.md', 'Scenariusz odcinka 12.md', 'Plan publikacji.md'], tool: 'Kanban i kalendarz' },
  // Nauki ścisłe i technika
  'lab-notebook': { name: 'Dziennik laboratoryjny', who: 'Naukowcy', desc: 'Datowane wpisy z doświadczeń, wzory i tabele wyników w plikach, które przetrwają każdą aplikację.', files: ['2027-02-03.md', 'Protokół.md', 'Wyniki.md'], tool: 'Matematyka z KaTeX' },
  'bridge-project': { name: 'Projekt mostu', who: 'Inżynierowie', desc: 'Obliczenia obciążeń, szkice odręczne, specyfikacja i tablica zadań do przeglądu projektu.', files: ['Obciążenia.md', 'Belka.ink.svg', 'Specyfikacja.md', 'Przegląd.md'], tool: 'Pasek matematyki i Typst' },
  'side-project': { name: 'Projekt po godzinach', who: 'Programiści', desc: 'Notatki o architekturze, fragmenty kodu, lista błędów i lista kontrolna wydania pod kontrolą wersji.', files: ['Architektura.md', 'Błędy.md', 'Wydanie 0.3.md'], tool: 'Zwykłe pliki w git' },
};
