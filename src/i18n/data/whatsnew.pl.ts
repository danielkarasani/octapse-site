// Polish strings of /pl/whats-new (English and the field notes: src/i18n/strings/whatsnew.ts). Drafted by Claude.
// Address: informal "ty", impersonal where it reads naturally; quotes „…”; app labels stay English in quotes.
// Terms: the app's glossary/pl.md (Dziś, Nadchodzące, linki zwrotne, notatka dzienna, paleta poleceń).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Co nowego | Octapse',
  description: 'Co zmieniło się w każdej wersji Octapse, prostymi słowami.',
  kicker: 'Co nowego',
  h1: 'Co się zmieniło, wersja po wersji.',
  ledeSimple: 'Każda wersja Octapse w kilku prostych zdaniach, od najnowszej. Przełącz u góry na „Ekspert”, aby zobaczyć szczegóły.',
  ledeExpert: 'Informacje o wydaniach według wersji, od najnowszej. Wersje testowe to wydania wstępne dla testerów; pierwsza publiczna wersja to v0.1.1.',
  listLabel: 'Wersje',
  feed: 'Śledź nowe wersje w dowolnym czytniku kanałów pod {link}.',
  feedLink: 'adresem kanału',
  test: 'Wersja testowa',
  entries: {
    'v0.1.1': {
      s: [
        'Pierwsza publiczna wersja: na Linuksa, Androida, Windows i Maca.',
        'Nowe od ostatniej wersji testowej: zablokowane notatki, historia wersji, kalendarz i przypomnienia, rysunki i mapy myśli.',
        'Nie każde urządzenie zostało już sprawdzone. Jeśli coś nie działa, napisz do nas.',
      ],
      e: [
        'Pierwsze publiczne wydanie: aplikacja na Androida podpisana kluczem wydania, .deb, .rpm i .AppImage na Linuksa, instalator dla Windows, aplikacja na Maca z układem Apple i Intel.',
        'Zablokowane notatki, historia wersji, kopie zapasowe do przywrócenia, rysunki, mapy myśli, kalendarz, planer, przypomnienia, wykresy i więcej formatów eksportu.',
        'Sprawdzona testami automatycznymi i na maszynach testowych, jeszcze nie na prawdziwym telefonie, prawdziwym komputerze z Windows ani przy pierwszym uruchomieniu na prywatnym Macu.',
        'Na Macu jeszcze brakuje: przypomnień, nagrywania dźwięku, blokady aplikacji i otwierania notatki z Findera.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Wyszukiwanie znajduje słowo bez względu na akcenty i wielkie litery: „cafe” znajduje „Café”, w wielu językach i alfabetach.',
        'Data, która nie jest prawdziwą datą, dostaje mały znacznik, zamiast trafić na listę „Dziś”.',
        'Zapisywanie zachowuje tagi i komentarze, które menedżer plików dodał do pliku.',
      ],
      e: [
        'Jedna reguła normalizacji dla wyszukiwania, szybkiego przełączania, podpowiedzi [[ i szukania w notatce: akcenty, wielkość liter i warianty liter we wszystkich pismach.',
        'Słowa są znajdowane wewnątrz zdań po chińsku, japońsku, tajsku, laotańsku, khmersku i birmańsku; dwie litery uruchamiają wyszukiwanie po prefiksie.',
        'Zmiana nazwy lub usunięcie przerwane awarią proponuje cofnięcie przy następnym otwarciu folderu.',
        'Nieprawidłowa data @due(…) jest oznaczana „not a date” (to nie data) i pomijana w Dziś i Nadchodzących.',
        'Foldery sieciowe są skanowane ponownie, gdy okno staje się aktywne; rozszerzone atrybuty plików przetrwają zapis.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Pasek formatowania także na komputerach: pogrubienie, nagłówki, listy, tabele, obrazy i więcej, każde ze skrótem klawiszowym.',
        'Klawiatura matematyczna pisze za Ciebie wzory, z greckimi literami, strzałkami i symbolami w kartach.',
        'Kolorowe wyróżnienia i zakreślenia wyglądają tak, jak je napisano.',
      ],
      e: [
        'Pasek formatowania na komputerze z menu „Insert”; skróty takie jak Ctrl+B, Ctrl+K, Ctrl+1–6 i Alt+F10 do przejścia na pasek.',
        'Rząd wzorów (∑ lub Alt+=): sześć kart wstawiających szablony $…$; Tab przechodzi do następnego pustego miejsca.',
        'Renderują się wyróżnienia z ikoną i strzałką zwijania, %%komentarze%%, ==zakreślenia== i bloki $$ przez puste wiersze.',
        'Końce wierszy (LF, CRLF lub mieszane) zostają dokładnie takie, jakie były, gdy notatka jest edytowana.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Przeciągaj karty w dowolnej kolejności.',
        'Łatwiej czytać i obsługiwać bez myszy: ciemniejszy tekst, wyraźny obrys aktywnego elementu, wyższe wiersze przy dużym tekście systemowym.',
        'Czytniki ekranu nazywają każdy przycisk i od razu ogłaszają problemy.',
      ],
      e: [
        'Zmiana kolejności kart przeciąganiem, długim naciśnięciem lub Ctrl+Shift+PageUp/PageDown.',
        'Telefony: „Open a note by name”, „All commands” (aplikacja jest na razie po angielsku) i wyszukiwanie ograniczone do jednego folderu.',
        'Szybkie przełączanie i podpowiedzi [[ dopasowują też aliasy notatki.',
        'Przegląd dostępności: kontrast, pełna obsługa klawiaturą z widocznym aktywnym elementem, skalowane wiersze, nazwy i regiony na żywo dla czytników ekranu.',
        'Biblioteka do adresów internetowych zaktualizowana po ostrzeżeniu o bezpieczeństwie.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Dodawanie obrazów działa na Androidzie.',
        'Zdjęcia potrzebują znacznie mniej pamięci.',
        'Do notatki można dodać dowolny plik, a dotknięcie otwiera go we właściwej aplikacji.',
      ],
      e: [
        'Naprawia import obrazów na Androidzie (m2.12 odrzucała plik).',
        'Obrazy są wyświetlane z kopii w rozmiarze ekranu w pamięci podręcznej aplikacji; oryginalny plik nigdy się nie zmienia.',
        '![[name.png]] znajduje obraz w dowolnym folderze; inne pliki pokazują się jako etykiety z nazwą i rozmiarem i otwierają się w aplikacji systemowej. Programy i skrypty nigdy nie są otwierane.',
        'Skrypty i linki javascript: w notatkach są pokazywane jako tekst i nigdy nie są uruchamiane.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Obrazy w notatkach: wklej, upuść lub wybierz zdjęcie, a od razu się pokaże.',
        'Mała kropka obok notatki mówi, czy się zapisała, a jeśli nie, to dlaczego.',
        'Szybszy start, gdy folder ma wiele notatek.',
      ],
      e: [
        'Wklejenie, upuszczenie lub wybór zdjęcia kopiuje plik bez zmian do folderu załączników i zapisuje link Markdown.',
        'Istniejące obrazy się wyświetlają, z linków do obrazów Markdown i ![[…]]; adresy internetowe nigdy nie są wczytywane.',
        'Kropka stanu zapisu objaśnia się po dotknięciu lub przytrzymaniu.',
        'Szybszy start w folderze, który jest już zindeksowany.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Wyszukiwanie pokazuje każde trafienie z jego wierszem i otwiera notatkę dokładnie przy tym słowie.',
        'Szukanie w notatce przez Ctrl+F albo w menu ⋯ na telefonach.',
        'Na tabletach i komputerach dwie notatki obok siebie.',
      ],
      e: [
        'Jeden wiersz na trafienie, z liczbami; wiersz otwiera notatkę z zaznaczonym trafieniem; powrót zachowuje miejsce.',
        'Szukanie w notatce ignoruje akcenty i wielkie litery, zaznacza i liczy każde trafienie, z ↑/↓.',
        'Panele podzielone obok siebie lub jeden pod drugim (Ctrl+Alt+\\ i Ctrl+Alt+-), przywracane po ponownym uruchomieniu.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Zobacz, do których notatek linkuje notatka, a nie tylko, które notatki linkują do niej.',
        'Wiersz z datą pojawia się w Nadchodzących i w Dziś, nawet bez pola wyboru.',
        'Pomoc objaśnia każdą część aplikacji.',
      ],
      e: [
        'Linki wychodzące obok linków zwrotnych, każdy raz z liczbą wystąpień; linki do notatek, które jeszcze nie istnieją, są na końcu.',
        'Wiersze z datą bez pola wyboru pojawiają się w Nadchodzących przed swoim dniem, a w Dziś tego dnia.',
        'Wyszukiwanie może rozwijać krok po kroku każdy pasujący wiersz notatki.',
        'Pomoc obejmuje ekran startowy, notatki, zadania i daty, notatkę z dziś i Ustawienia.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Notatki wyglądają na sformatowane już podczas pisania; wiersz, w którym jesteś, pokazuje zwykły tekst.',
        'Wzory są rysowane jak prawdziwa matematyka.',
        'Karty na tabletach i komputerach, a otwarte notatki wracają po ponownym uruchomieniu.',
      ],
      e: [
        'Podgląd na żywo: nagłówki, pogrubienie, linki i kod bez znaczników; pola wyboru do dotknięcia; wiersz z kursorem pokazuje Markdown.',
        '$…$ jest renderowane przez KaTeX, wczytywany tylko wtedy, gdy notatka zawiera wzory; źródło Markdown dla każdej notatki przez Ctrl+E.',
        'Pasek kart (Ctrl+Tab, Ctrl+W), przywracany po ponownym uruchomieniu; tytuły z frontmatter na liście notatek.',
        'Linki zwrotne, Zadania i Ustawienia pokazują stan indeksu; w Ustawieniach można go przebudować.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Notatka z dziś: jedno dotknięcie otwiera dzisiejszą stronę, a za pierwszym razem ją tworzy.',
        'Wybierz, kiedy zaczyna się Twój dzień, na późne wieczory.',
      ],
      e: [
        'Notatka dzienna z przycisku kalendarza, przez Ctrl+D lub paletę poleceń; folder, format nazwy i szablon w Ustawieniach; nigdy nie nadpisuje notatki.',
        '„Day starts at” (godzina początku dnia, 00:00–06:00) dla Dziś, przycisków dat i notatki dziennej.',
        'Tekst nagłówka nigdy nie jest ucinany, a przyciski zachowują pełny rozmiar dotykowy na tabletach.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Karta Zadania z listami Dziś i Nadchodzące; zadania odhaczasz od razu tam.',
        'Nowa ikona aplikacji.',
        'Lżej i szybciej, nawet w bardzo długich notatkach.',
      ],
      e: [
        'Dziś (z terminem na dziś lub po terminie) i Nadchodzące; odhaczenie zmienia tylko znak pola wyboru (w edytorze także Ctrl+L).',
        'Nowa ikona aplikacji z rysunku wektorowego, ostra w każdym rozmiarze.',
        'Mniejszy kod edytora, mniej zdarzeń indeksu, mniej pamięci przy dużych folderach, szybkie pisanie w bardzo długich akapitach.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Nowe ciepłe kolory i Ustawienia motywu, koloru wiodącego i rozmiaru tekstu.',
        'Wyszukiwanie pokazuje, jak często słowo występuje w każdej notatce.',
      ],
      e: [
        'Ustawienia: motyw, kolor wiodący, rozmiar tekstu.',
        'Wyszukiwanie pokazuje liczbę trafień i pasujące wiersze w każdej notatce; pomoc streszcza bieżący temat.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Przyciski pokazują swoją nazwę, gdy na nie wskażesz lub je przytrzymasz.'],
      e: [
        'Podpowiedzi przy najechaniu, przy przejściu klawiaturą (ze skrótem) i przy długim naciśnięciu, bez naciskania przycisku.',
        'Dotykowy pasek narzędzi działa w chwili podniesienia palca.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Zmień nazwę notatki, a każdy link do niej podąży za nią; usunięte notatki trafiają do folderu kosza. Oba kroki można cofnąć.',
        'Pomoc w aplikacji.',
      ],
      e: [
        'Zmiana nazwy z aktualizacją linków i usuwanie do .trash/, oba z cofnięciem; menu długim naciśnięciem, prawym kliknięciem lub ⋯.',
        'Pomoc w aplikacji (? i F1); linki zwrotne objaśniają się same i otwierają się przy właściwym wierszu.',
        'm2.4.1: wiersz tematów pomocy nie jest już ściśnięty na telefonach.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Wpisz [[, aby podlinkować inną notatkę, i przejdź za linkiem jednym dotknięciem.',
        'Dolny pasek na telefonach i ikona aplikacji na każdej platformie.',
      ],
      e: [
        'Podpowiedzi linków [[, wygląd linków i przechodzenie za linkiem.',
        'Dolna nawigacja na telefonie; pasek narzędzi do list, wzorów, dzisiejszej daty i terminów.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Pojawiają się wyszukiwanie, linki między notatkami i tagi.',
        'Aplikacja dopasowuje się do telefonów, tabletów i komputerów.',
      ],
      e: [
        'Indeks i nawigacja: wyszukiwanie, linki zwrotne, tagi, szybkie przełączanie i paleta poleceń.',
        'Trzy klasy rozmiaru układu, panel boczny do ukrycia, dotykowy pasek edycji; ponowne skanowanie pokazuje postęp.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Pierwszy test: otwórz folder, zobacz swoje notatki, pisz, a każda zmiana zapisuje się sama.'],
      e: ['Pierwszy etap: otwieranie folderu, lista, edycja, automatyczny zapis i obsługa konfliktów.'],
    },
  },
  endHeadline: 'Zobacz, co potrafi już dziś.',
  endSecondary: 'Wypróbuj interaktywne demo',
};
