// Polish text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Drafted by Claude. Address: informal "ty", impersonal where
// it reads naturally. Terms: the app's glossary/pl.md and src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Codzienność',
    eyebrow: 'Życie prywatne i spokojne planowanie',
    headline: 'Listy zakupów, plany podróży, przepisy i notatki dzienne w jednym spokojnym folderze.',
    simpleDesc: 'Pisz zwykłe listy, odhaczaj kolejne pozycje i trzymaj zdjęcia oraz przepisy offline na własnym telefonie i komputerze, bez kont i reklam.',
    expertNote: 'Podstawowe zadania Markdown (- [ ] / @due), wpisy ## Time log dopisywane do notatki dziennej, opcjonalna Day Queue i automatyczne usuwanie lokalizacji EXIF ze zdjęć.',
    examples: [
      { title: 'Cotygodniowe zakupy i sprawy', desc: 'Odhaczaj pozycje w telefonie; wykonane wiersze zostają schludne w zwykłym tekście.', file: 'Plan-tygodnia.md' },
      { title: 'Podróże i listy pakowania', desc: 'Trzymaj rozkłady pociągów, mapy i zdjęcia offline w jednym folderze podróży.', file: 'Wędrówka-Dolomity.md' },
      { title: 'Przepisy i dom', desc: 'Połącz ulubione przepisy, miary i przypomnienia o remoncie.', file: 'Przepisy.md' },
    ],
    demoLinks: ['Wypróbuj notatki codzienne w demo'],
  },
  education: {
    tabLabel: 'Edukacja',
    eyebrow: 'Szkoły, uczelnie i nauczanie',
    headline: 'Notatki z wykładów, streszczenia lektur i pismo odręczne z tabletu obok siebie.',
    simpleDesc: 'Dla uczniów, studentów i nauczycieli: każdy przedmiot we własnym folderze, objaśnienia szkicowane rysikiem i schludne materiały przygotowane offline.',
    expertNote: 'Leniwe renderowanie wzorów KaTeX, natywne podglądy Typst .typ (Beta), zeszyty .ink.svg czułe na nacisk i planowane fiszki FSRS-6.',
    examples: [
      { title: 'Notatki z zajęć i seminariów', desc: 'Łącz pisane na klawiaturze konspekty z odręcznymi schematami na tablecie.', file: 'Notatki-z-wykładu.md' },
      { title: 'Plany lekcji i programy', desc: 'Porządkuj tematy semestru, terminy prac i materiały do druku.', file: 'Plan-kursu.md' },
      { title: 'Powtórki przed egzaminem', desc: 'Zbieraj kluczowe wzory, listy kontrolne i spokojne sesje nauki.', file: 'Przygotowanie-do-egzaminu.md' },
    ],
    demoLinks: ['Wypróbuj notatki do nauki w demo'],
  },
  literature: {
    tabLabel: 'Literatura',
    eyebrow: 'Książki, eseje i humanistyka',
    headline: 'Czytaj uważnie, zapisuj cytaty, łącz motywy i pisz długie szkice bez bałaganu.',
    simpleDesc: 'Dla literaturoznawców, autorów i czytelników: rozdziały, cytaty z numerem strony i powiązania między postaciami zostają połączone w trwałym zwykłym tekście.',
    expertNote: 'Dwukierunkowe [[wikilinks]], zamiana wzmianek bez linku w linki, przypisy, tabele GFM, tryb skupienia i konspekty mapy myśli zbudowane z nagłówków.',
    examples: [
      { title: 'Notatki z książek i artykułów', desc: 'Trzymaj dokładne cytaty, numery stron i przemyślenia obok siebie.', file: 'Dziennik-lektur.md' },
      { title: 'Eseje i rękopisy', desc: 'Ukryj panele boczne w trybie skupienia, aby skupić się na jednym rozdziale.', file: 'Konspekt-książki.md' },
      { title: 'Motywy i bibliografie', desc: 'Łącz autorów, motywy i źródła, aby łatwo śledzić tok myśli.', file: 'Mapa-literacka.canvas' },
    ],
    demoLinks: ['Otwórz konspekt pisania', 'Wypróbuj widok mapy myśli'],
  },
  design: {
    tabLabel: 'Projektowanie i sztuka',
    eyebrow: 'Wzrokowcy, pracownie i twórcy',
    headline: 'Przypinaj inspiracje, szkicuj układy piórem i trzymaj briefy projektów obok swoich prac.',
    simpleDesc: 'Układaj obrazy, notatki o kolorach i szybkie szkice na otwartych tablicach wizualnych, a uwagi klientów i parametry druku miej porządnie spisane.',
    expertNote: 'Nieskończona kanwa .ink.svg dla rysika (odrzucanie dłoni, lasso, gumka), tablice .canvas 1.0 i biała tablica offline jako osobna wyspa.',
    examples: [
      { title: 'Tablice nastroju', desc: 'Umieszczaj szkice, notatki i ramki z inspiracjami razem na jednej tablicy.', file: 'Moodboard.canvas' },
      { title: 'Szybkie szkice piórem', desc: 'Szkicuj kompozycje lub logo w otwartych plikach SVG, które da się obejrzeć wszędzie.', file: 'Miniatury.ink.svg' },
      { title: 'Dziennik pracowni i wystaw', desc: 'Śledź koszty materiałów, wymiary oprawy i terminy galerii.', file: 'Brief-pracowni.md' },
    ],
    demoLinks: ['Poznaj tablice wizualne', 'Wypróbuj białą tablicę i pismo odręczne'],
  },
  music: {
    tabLabel: 'Muzyka',
    eyebrow: 'Dzienniki ćwiczeń, teksty i pisanie piosenek',
    headline: 'Trzymaj teksty, akordy, setlisty i spokojne dzienniki ćwiczeń offline.',
    simpleDesc: 'Zapisuj zwrotki czysto, notuj tempo lub tonację na marginesie, szkicuj budowę utworów i miej notatki z prób pod ręką w telefonie lub na tablecie.',
    expertNote: 'Bloki o stałej szerokości do wyrównania akordów, spokojny minutnik skupienia ze stoperem i Pomodoro, wiersze ## Time log i eksport PDF offline (Beta).',
    examples: [
      { title: 'Piosenki i akordy', desc: 'Tekst, kolejność zwrotek i zmiany akordów zostają czytelne na scenie.', file: 'Szkic-piosenki.md' },
      { title: 'Plany ćwiczeń', desc: 'Notuj ćwiczone utwory i cele tempa bez natrętnych liczników serii.', file: 'Dziennik-ćwiczeń.md' },
      { title: 'Setlisty i koncerty', desc: 'Kolejność utworów, listy sprzętu i notatki o sali w jednym folderze.', file: 'Setlista.md' },
    ],
    demoLinks: ['Otwórz pisanie i Planer'],
  },
  creative: {
    tabLabel: 'Twórczość i media',
    eyebrow: 'Planowanie treści, scenariusze i opowiadanie historii',
    headline: 'Spokojnie planuj scenariusze, sesje zdjęciowe, kalendarze redakcyjne i posty w mediach społecznościowych.',
    simpleDesc: 'Prowadź pomysły od pierwszej iskry do publikacji dzięki prostym tablicom stanu, listom ujęć i podpisom, które nigdy nie znikają w serwisie społecznościowym.',
    expertNote: 'Tablice Kanban sterowane tagami #status/, spokojne wskaźniki WIP, macierz Eisenhowera 2x2 do priorytetów i scenorysy .canvas.',
    examples: [
      { title: 'Kalendarz redakcyjny', desc: 'Śledź pomysły od szkicu do zaplanowanej daty w cotygodniowych listach kontrolnych.', file: 'Plan-treści.md' },
      { title: 'Scenariusze wideo i podcastów', desc: 'Porządnie łącz notatki z researchu, znaczniki czasu i pytania do gości.', file: 'Odcinek-012.md' },
      { title: 'Listy kontrolne na zdjęcia', desc: 'Trzymaj razem schematy oświetlenia, notatki o lokalizacjach i szkice podpisów.', file: 'Lista-ujęć.md' },
    ],
    demoLinks: ['Otwórz treści i Kanban'],
  },
  business: {
    tabLabel: 'Biznes i kariera',
    eyebrow: 'Notatki z pracy, finanse i planowanie kariery',
    headline: 'Porządkuj spotkania, notatki dla klientów, budżety i notatki o karierze w plikach, które zostają u Ciebie.',
    simpleDesc: 'Trzymaj ustalenia ze spotkań, założenia kwartalne, szkice portfolio i przygotowanie do rozmów o pracę w zwykłym tekście, który łatwo zabezpieczyć kopią i udostępnić komukolwiek.',
    expertNote: 'Powiązane ze sobą modele kosztów jednostkowych, Market-BreakEven.ink.svg, pulpit Dziś, widoki zadań Kanban/Eisenhower i opcjonalna synchronizacja WebDAV (planowana Beta).',
    examples: [
      { title: 'Spotkania i dalsze kroki', desc: 'Zapisuj działania w dowolnej notatce ze spotkania i przeglądaj je w jednej kolejce.', file: 'Notatki-klienci.md' },
      { title: 'Ekonomia i notatki służbowe', desc: 'Trzymaj budżety, założenia i jasne podsumowania decyzji połączone ze sobą.', file: 'Ekonomia-jednostkowa.md' },
      { title: 'Kariera i portfolio', desc: 'Z czasem rozwijaj szkice CV, listy motywacyjne i historie na rozmowy o pracę.', file: 'Notatki-kariera.md' },
    ],
    demoLinks: ['Wypróbuj ekonomię i biznes'],
  },
  software: {
    tabLabel: 'Oprogramowanie i informatyka',
    eyebrow: 'Programiści, architekci i badacze',
    headline: 'Trzymaj RFC, runbooki, tablice architektury i specyfikacje w zwykłym tekście obok swojej pracy.',
    simpleDesc: 'Szybkie wyszukiwanie z klawiatury, czyste bloki kodu i tablice schematów w zwykłych plikach, które dobrze współpracują z Git i każdym edytorem.',
    expertNote: 'Natywny SQLite FTS5 w Rust na 100 000 notatek, podpowiedzi klawiaturowe pod Ctrl+J, atomowe zapisy temp+rename, różnice zachowujące każdy bajt i lokalny graf linków.',
    examples: [
      { title: 'Architektura i RFC', desc: 'Wersjonuj decyzje techniczne jako czytelny Markdown obok schematów.', file: 'Architektura-API.md' },
      { title: 'Runbooki operacyjne', desc: 'Szybkie listy rozwiązywania problemów, łatwe do przeszukania, w pełni offline.', file: 'Runbooks.md' },
      { title: 'Prace badawcze', desc: 'Łącz benchmarki, algorytmy i schematy systemów w jednym grafie.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Otwórz oprogramowanie i białą tablicę'],
  },
  engineering: {
    tabLabel: 'Inżynieria',
    eyebrow: 'Energetyka, mechanika, przemysł i automatyka',
    headline: 'Połącz arkusze doboru, równania, sprawdzenia konstrukcji i otwarte schematy wektorowe.',
    simpleDesc: 'Zbudowane z pełną głębią dla inżynierów i studentów kierunków technicznych: obliczenia, tabele komponentów, notatki Kaizen i przejrzyste schematy, czytelne jeszcze za dziesiątki lat.',
    expertNote: 'Pełna głębia inżynierska: KaTeX + Typst (Beta), schematy wektorowe .ink.svg, tabele obciążeń GFM, Kanban/Eisenhower, lokalny graf i różnice bez przepisywania pliku.',
    examples: [
      { title: 'Energetyka i mikrosieci', desc: 'Dobieraj razem instalacje PV, pracę magazynów energii i dobowe krzywe obciążenia.', file: 'Dysponowanie-mikrosieci.ink.svg' },
      { title: 'Mechanika i konstrukcje', desc: 'Dokumentuj wykresy sił tnących i momentów zginających belek obok sprawdzeń materiałowych.', file: 'Belka-SFD-BMD.ink.svg' },
      { title: 'Przemysł i automatyka', desc: 'Śledź bilansowanie taktu linii montażowej, mapy VSM i strojenie pętli PID.', file: 'Pętla-PID.ink.svg' },
    ],
    demoLinks: ['Dysponowanie energią', 'Belka: SFD i BMD', 'Bilansowanie linii VSM', 'Pętla regulacji PID'],
  },
};

export const areasUi: AreasUi = { tablist: 'Obszary zastosowań', technical: 'Uwaga techniczna:', folder: 'Folder {area}', svgCore: 'Core', svgDocs: 'Dokumentacja', svgNotes: 'Notatki', texts: areas };
