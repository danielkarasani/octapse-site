// Polish text of the example-folder downloads (src/data/samples.ts): the tips, the generated "Zacznij tutaj.md"
// and the board columns of samples/pl/<slug>/. Drafted by Claude; informal "ty" (imperatives), no gendered forms
// addressed to the reader; terms from octapse-translations glossary/pl.md and src/i18n/GLOSSARY.md.
// [[Links]] name the notes in samples/pl/<slug>/ (the card's `files` in folders.pl.ts). App button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Zaznacz pozycję w notatce [[Zakupy]]: od razu znika z listy otwartych zadań.', 'Dopisz własne daty w notatce [[Terminy szkolne]]: wpisz dzień w @due(…) na końcu dowolnego wiersza.'],
  'trip-to-lisbon': ['Otwórz [[Dzień po dniu]] na telefonie: działa bez zasięgu, także w samolocie.', 'Rysuj palcem albo rysikiem po szkicu trasy na końcu notatki [[Dzień po dniu]].'],
  recipes: ['Przejdź linkiem z notatki [[Jadłospis]] do notatki [[Lasagne]], a potem obejrzyj linki zwrotne.', 'Odznacz coś w notatce [[Spiżarnia]]: pozycja dołącza do pozostałych otwartych pozycji na liście zadań.'],
  'health-fitness': ['Po następnym spacerze albo biegu dodaj wiersz do tabeli w notatce [[Dziennik treningów]].', 'Otwórz [[Przypomnienia]]: powtarzające się zadania po zaznaczeniu same wracają.'],
  money: ['Wpisz własne liczby w notatce [[Budżet 2027]]: tabela pozostaje czytelna jako zwykły tekst.', 'Zajrzyj do notatki [[Subskrypcje]] przed każdą datą odnowienia.'],
  wedding: ['Otwórz notatkę [[Tablica]] jako tablicę Kanban: każde zadanie ślubne to karta, którą przesuwasz od pierwszej do ostatniej kolumny.', 'Dodaj gościa w notatce [[Goście]] i ustaw termin na odpowiedź.'],
  semester: ['Skopiuj [[Wykład 01]] dla każdego nowego wykładu.', 'Otwórz [[Egzaminy]] w widoku kalendarza, żeby zobaczyć tygodnie przed każdym egzaminem.'],
  thesis: ['Połącz nową notatkę z lektury z notatką [[Źródła]] i zobacz ją w linkach zwrotnych.', 'Wyeksportuj [[Rozdział 1]] do PDF, gdy będzie gotowy dla promotora.'],
  'learning-spanish': ['Wyszukaj słowo z notatki [[Słownictwo]] i zobacz wszystkie notatki, które go używają.', 'Zaznacz codzienne zadanie w notatce [[Ćwiczenia]]: jutro wróci.'],
  'lesson-plans': ['Skopiuj notatkę [[Klasa 7B]] dla pozostałych klas.', 'Otwórz [[Przygotowanie na poniedziałek]] w niedzielę wieczorem i odhaczaj punkty w poniedziałek rano.'],
  'job-search': ['Otwórz [[Zgłoszenia]] jako tablicę Kanban: {jobCols} to kolumny.', 'Przesuń kartę do innej kolumny: w pliku zmienia się tylko jej tag statusu.'],
  'small-shop': ['Otwórz [[Zamówienia]]: torebki prezentowe mają wysoki priorytet.', 'Naszkicuj własną witrynę obok tej w notatce [[Zamówienia]].'],
  clients: ['Otwórz macierz Eisenhowera: zadania z wysokim priorytetem i bliskim terminem trafiają do „Do first”.', 'Skopiuj notatkę [[Klient Rossi]] dla każdego nowego klienta.'],
  meetings: ['Zapisz następne spotkanie jako nową notatkę nazwaną jego datą, na przykład [[2027-01-12]].', 'Każde zadanie z każdej notatki ze spotkania widać na jednej liście zadań, bez przepisywania.'],
  novel: ['Włącz tryb skupienia w notatce [[Rozdział 03]]: cała reszta blednie.', 'Kliknij link do Teo w notatce [[Rozdział 03]], żeby przejść do jego części w notatce [[Postacie]].'],
  songwriting: ['Połóż nagranie demo obok notatki [[Tekst Nocny pociąg]] i dodaj do niego link w notatce.', 'Wydrukuj notatkę [[Setlista]] dużymi literami na scenę.'],
  'design-portfolio': ['Rysuj rysikiem po szkicu nastroju w notatce [[Seria plakatów]].', 'Dopisuj każdą rundę uwag z datą w notatce [[Uwagi]].'],
  'content-calendar': ['Otwórz [[Pomysły]] jako tablicę Kanban: {contentCols} to kolumny między pierwszą a ostatnią.', 'Zobacz w kalendarzu daty publikacji z notatki [[Plan publikacji]].'],
  'lab-notebook': ['Zaczynaj każdy dzień od nowej notatki nazwanej datą, na przykład [[2027-02-03]].', 'Wzór w notatce [[Protokół]] wyświetla się jako matematyka, gdy moduł matematyki jest włączony.'],
  'bridge-project': ['Otwórz [[Przegląd]] jako tablicę Kanban, żeby śledzić przegląd projektu.', 'Wzory w notatce [[Obciążenia]] wyświetlają się jako matematyka; blok Typst renderuje się, gdy moduł Typst jest włączony.'],
  'side-project': ['Umieść ten folder w repozytorium git: każdą zmianę w notatce widać wiersz po wierszu.', 'Nadaj każdemu nowemu błędowi w notatce [[Błędy]] priorytet: @pri(high), @pri(medium) albo @pri(low).'],
};

export const start: StartText = {
  file: 'Zacznij tutaj.md',
  title: 'Zacznij tutaj: {name}',
  intro: 'To przykładowy folder ze strony Octapse. Każdy plik w nim to zwykły tekst, który otworzy dowolny edytor.',
  tryH: 'Wypróbuj',
  howH: 'Jak z niego korzystać',
  how: ['Rozpakuj pobrany plik.', 'Otwórz ten folder w Octapse albo przenieś go do folderu, którego już używasz.', 'Edytuj, zmieniaj nazwy albo usuwaj, co chcesz. Notatki należą do Ciebie.'],
  goodH: 'Warto wiedzieć',
  dates: 'Daty to przykłady z początku 2027 roku. Zamień je na własne.',
  own: 'Dodaj tu także własne pliki, na przykład {own}. Octapse przechowuje je obok notatek.',
  or: ' albo ',
  extras: 'Tablice Kanban, kalendarz, szkice, matematyka i macierz Eisenhowera to moduły opcjonalne. Włącz te, których chcesz, w ustawieniach (Settings; aplikacja jest na razie po angielsku).',
  all: 'Przykłady Octapse',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '„wysłane”, „rozmowa” i „oferta”',
  contentCols: '„napisane” i „nagrane”',
};
