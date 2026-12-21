// Polish text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Note names follow the workspace preview (Plan-tygodnia.md, Termodynamika-W04.md,
// Konspekt-książki.md, Architektura-API.md); diagram files keep their names. Address: informal "ty".
// Terms: the app's glossary/pl.md (pismo odręczne, mapa myśli, biała tablica, kanwa).
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Codzienność i sprawy osobiste',
    label: 'Codzienność i sprawy osobiste',
    sTitle: 'Planuj tydzień, wyjazdy i posiłki w jednym miejscu.',
    sDesc: 'Pisz listy zakupów, listy pakowania i krótki dziennik. Odhacz zadanie w dowolnej notatce, a na liście na dziś też pokaże się jako wykonane.',
    sModules: ['Notatki i listy zadań', 'Planer dnia', 'Prywatność zdjęć'],
    title: 'Porządkuj plany tygodnia, wyjazdy, przepisy i dzienne rejestry czasu w zwykłym tekście.',
    desc: 'Pisz listy kontrolne, notatki zakupowe i dzienniki w zwykłym Markdown. Zaznaczenie zadania w dowolnej notatce trafia do kolejki Dziś i do dziennego ## Time log.',
    modules: ['Rdzeń: notatki i zadania', 'Planer dnia', 'Prywatność zdjęć'],
    jumps: ['Otwórz Plan-tygodnia.md w podglądzie'],
  },
  study: {
    tab: 'Nauka i badania',
    label: 'Nauka i badania',
    sTitle: 'Trzymaj razem notatki z wykładów, szkice i źródła do pracy dyplomowej.',
    sDesc: 'Pisz notatki obok rysunku zrobionego rysikiem na tablecie, rozłóż źródła na tablicy i zamień rozdział w schludny PDF, wszystko bez internetu.',
    sModules: ['Notatki i wzory', 'Rysowanie rysikiem', 'Schludne PDF-y (Beta)'],
    title: 'Trzymaj razem równania z wykładów, odręczne szkice z tabletu i źródła do pracy dyplomowej.',
    desc: 'Pisz notatki z wykładów obok schematów .ink.svg czułych na nacisk, mapuj literaturę na tablicach .canvas i eksportuj czyste PDF-y Typst całkowicie offline.',
    modules: ['Rdzeń + wzory', 'Pismo odręczne', 'PDF Typst (Beta)'],
    jumps: ['Otwórz Termodynamika-W04.md'],
  },
  writing: {
    tab: 'Praca i pisanie',
    label: 'Praca, pisanie i twórczość',
    sTitle: 'Planuj rozdziały, pilnuj ustaleń ze spotkań i pisz bez rozpraszaczy.',
    sDesc: 'Pisz długi rękopis albo brief dla zespołu, przesuwaj zadania między kolumnami tablicy i oglądaj nagłówki rozdziałów jako mapę.',
    sModules: ['Pisanie bez rozpraszaczy', 'Tablice', 'Mapy myśli'],
    title: 'Układaj konspekty rozdziałów, prowadź ustalenia ze spotkań i pisz spokojnie w trybie skupienia.',
    desc: 'Twórz długie rękopisy lub briefy zespołu, przesuwaj zadania w kolumnach Kanban #status/ i sprawdzaj strukturę na żywo w widoku mapy myśli.',
    modules: ['Tryb skupienia', 'Tablice Kanban', 'Mapy myśli'],
    jumps: ['Otwórz Konspekt-książki.md', 'Otwórz widok mapy myśli'],
  },
  dev: {
    tab: 'Oprogramowanie i dev',
    label: 'Oprogramowanie i architektura',
    sTitle: 'Trzymaj plany, instrukcje i schematy obok swojego kodu.',
    sDesc: 'Pisz notatki z przykładami kodu, łącz powiązane notatki po nazwie i szkicuj na białej tablicy, jak części systemu do siebie pasują.',
    sModules: ['Notatki', 'Biała tablica', 'Mapa linków'],
    title: 'Trzymaj RFC, lokalne runbooki i szkice architektury tuż obok kodu.',
    desc: 'Pisz przejrzyste notatki architektoniczne z blokami kodu, łącz moduły przez [[wikilinks]] i szkicuj schematy systemu na wyspie białej tablicy offline.',
    modules: ['Rdzeń w zwykłym .md', 'Biała tablica', 'Lokalny graf'],
    jumps: ['Otwórz Architektura-API.md', 'Otwórz widok białej tablicy'],
  },
  energy: {
    tab: 'Inżynieria',
    label: 'Energetyka, mechanika, przemysł i automatyka',
    sTitle: 'Obliczenia, rysunki i listy kontrolne do projektu inżynierskiego.',
    sDesc: 'Trzymaj wzory, tabele pomiarów i notatki o usprawnieniach obok rysunków zapisanych jako zwykłe pliki graficzne, które otworzy każda przeglądarka.',
    sModules: ['Notatki i wzory', 'Rysowanie rysikiem', 'Tablica z pinezkami i tablice'],
    title: 'Połącz w jednym folderze dobór mikrosieci, obciążenia belek, bilans taktu i pętle PID.',
    desc: 'Przechowuj transmitancje, tabele konstrukcyjne i notatki Kaizen z linii montażowej obok sprawdzonych, otwartych schematów .ink.svg, czytelnych za dziesięć lat.',
    modules: ['Rdzeń: notatki + wzory', 'Pismo odręczne', 'Kanwa i Kanban'],
    jumps: ['Dysponowanie energią', 'Moment belki', 'Bilans linii', 'Pętla PID'],
  },
  econ: {
    tab: 'Ekonomia i finanse',
    label: 'Ekonomia i finanse',
    sTitle: 'Połącz założenia budżetu, modele kosztów i notatki z badań.',
    sDesc: 'Łącz źródła po nazwie, policz, kiedy plan zacznie się zwracać, rozpisz artykuł jako mapę i udostępnij czysty raport.',
    sModules: ['Połączone notatki', 'Mapy myśli', 'Schludne PDF-y (Beta)'],
    title: 'Łącz offline założenia kwartalne, modele progu rentowności i notatki z badań.',
    desc: 'Łącz źródła przez [[wikilinks]], modeluj wrażliwość koszt–wolumen–zysk, rozpisuj artykuły w widoku mapy myśli i eksportuj czyste raporty dla klientów.',
    modules: ['Rdzeń: wikilinks', 'Mapy myśli', 'PDF Typst (Beta)'],
    jumps: ['Otwórz Market-BreakEven.ink.svg'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Zastosowania według dziedziny',
  fileNames: { 'Weekly-Plan.md': 'Plan-tygodnia.md', 'Thermodynamics-L04.md': 'Termodynamika-W04.md', 'Lecture-Sketch.ink.svg': 'Szkic-z-wykładu.ink.svg', 'Book-Outline.md': 'Konspekt-książki.md', 'Product-Launch.md': 'Wprowadzenie-produktu.md', 'API-Architecture.md': 'Architektura-API.md' },
  filesH: 'Pliki w folderze',
  toolsH: 'Użyte narzędzia',
  fields,
};
