// Polish text of /migrate (src/i18n/strings/migrate.ts), same shape as English; summaries keyed by app slug.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Przejdź na Octapse | Zabierz swoje notatki',
  description: 'Otwórz istniejący folder notatek w Markdown bez zmian albo przynieś eksport w Markdown z innej aplikacji.',
  kicker: 'Przenosiny',
  h1: 'Przynieś swój folder. Zachowaj swoje pliki.',
  ledeSimple: 'Octapse czyta zwykłe pliki w wybranym przez Ciebie folderze. Jeśli Twoje notatki już są plikami, po prostu otwórz ten folder. Jeśli są w innej aplikacji, najpierw zapisz ich kopię.',
  ledeExpert: 'Octapse pracuje na zwykłych plikach Markdown w wybranym folderze. Nie ma do czego importować: wskaż mu swoje notatki albo eksport z innej aplikacji.',
  pathsH: 'Dwie drogi',
  option: 'Opcja {n}',
  oneSimpleH: 'Twoje notatki już są plikami',
  oneExpertH: 'Masz już pliki Markdown',
  oneSimple: 'Wybierz ten folder przy pierwszym uruchomieniu Octapse. Octapse zostawia każdy plik bez zmian, dopóki go nie edytujesz, a potem zmienia tylko to, co wpiszesz.',
  oneExpert: 'Wybierz folder na ekranie powitalnym. Octapse nie zmienia żadnego pliku, dopóki go nie edytujesz, a wtedy tylko to, co zmienisz.',
  twoSimpleH: 'Twoje notatki są w innej aplikacji',
  twoExpertH: 'Notatki są w innej aplikacji',
  twoSimple: 'Większość aplikacji do notatek potrafi zapisać ich kopię (często nazywa się to „eksportem”). Wybierz Markdown, zapisz kopię w pustym folderze, a potem otwórz ten folder w Octapse. Linki i obrazy przejdą razem z nią w takim zakresie, w jakim druga aplikacja umieści je w kopii.',
  twoExpert: 'Wyeksportuj je jako Markdown do pustego folderu, a potem otwórz ten folder. Foldery zostają folderami; linki i załączniki działają tam, gdzie eksport je zachowuje.',
  knowH: 'Warto wiedzieć',
  knowHtml: [
    'Zapisanie kopii niczego nie zmienia w drugiej aplikacji. Twoje notatki zostają tam bez zmian.',
    'Pliki, których nazwy kończą się na <code>.md</code>, to Markdown: zwykły tekst z odrobiną formatowania, na przykład <code>#</code> przed nagłówkiem.',
    'Jeśli kopia przychodzi jako plik <code>.zip</code>, najpierw go rozpakuj, a potem otwórz folder w środku.',
    'Chcesz się najpierw rozejrzeć? Zacznij od jednego z {folders}.',
  ],
  folders: 'przykładowych folderów',
  appsH: 'Przenosiny z innej aplikacji',
  appsSub: 'Krótkie poradniki, każdy sprawdzony z obecnym wydaniem.',
  readGuide: 'Przeczytaj poradnik →',
  summaries: {
    obsidian: 'Otwórz folder z notatkami Obsidiana bez zmian.',
    logseq: 'Otwórz bezpośrednio graf oparty na plikach.',
    joplin: 'Wyeksportuj jako Markdown, a potem otwórz folder.',
    upnote: 'Wyeksportuj jako Markdown, a potem otwórz folder.',
    bear: 'Wyeksportuj notatki jako Markdown z załącznikami.',
    'apple-notes': 'Wyeksportuj jako Markdown albo wklej tekst.',
  },
  trademark: 'Każdy wymieniony produkt jest znakiem towarowym swojego właściciela. Octapse nie jest powiązane z żadnym z nich.',
  endHeadline: 'Chcesz wypróbować na własnym folderze notatek?',
  endSecondary: 'Poznaj wszystkie funkcje',
};
