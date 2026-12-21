// Polish text of /download and <DownloadCards /> (src/i18n/strings/download.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Download } from '../strings/download';

export const download: Download = {
  title: 'Pobierz Octapse na {where}',
  description: 'Octapse na {where}. Notatki pozostają zwykłymi plikami Markdown w wybranym przez Ciebie folderze.',
  kicker: 'Pobierz',
  h1: 'Pobierz Octapse',
  ledeSimple: 'Wybierz poniżej swoje urządzenie. Notatki zostają w folderze, który wybierzesz, a jeśli kiedyś usuniesz Octapse, zostaną tam, gdzie są.',
  ledeExpert: 'Jedna aplikacja na każdą platformę. Notatki zostają w wybranym folderze; odinstalowanie Octapse zostawia je na miejscu.',
  platformsH: 'Platformy',
  noticeSimple: 'Jeszcze nie gotowe: przyciski pobierania pojawią się tu wraz z pierwszą publiczną wersją. Do tego czasu ta strona pokazuje, co będzie dostępne.',
  noticeExpert: 'Podgląd przed wydaniem: bezpośrednie linki do pakietów i sumy kontrolne SHA-256 pojawią się wraz z pierwszym publicznym wydaniem v0.1.0.',
  pickH: 'Nie wiesz, którego pliku potrzebujesz?',
  androidHtml: '<b>Telefon lub tablet z Androidem:</b> pobierz plik <code>.apk</code> i otwórz go na urządzeniu (Android raz zapyta, czy na to pozwolić)',
  storeLive: ' albo zainstaluj Octapse z Google Play.',
  storeSoon: '. Octapse trafi też do Google Play.',
  linuxHtml: '<b>Komputer z Linuxem:</b> Fedora przyjmuje plik <code>.rpm</code>, Ubuntu i Debian plik <code>.deb</code>. Nie wiesz, jaki masz Linux? Weź <code>.AppImage</code>: jeden plik, który uruchamiasz od razu, bez instalacji.',
  elseLabel: 'Coś innego:',
  notYetWin: 'Windows pojawi się później; Mac, iPhone i iPad po premierze.',
  notYetApple: 'Mac, iPhone i iPad pojawią się po premierze.',
  afterHtml: '<b>Po instalacji:</b> otwórz Octapse i wybierz folder na notatki albo utwórz nowy. Możesz też zacząć od jednego z {folders}.',
  checkSimpleH: 'Opcjonalnie: sprawdź, czy plik jest autentyczny',
  checkExpertH: 'Jak sprawdzić pobrany plik',
  checkSimpleHtml: 'Każdy plik ma długi kod, czyli sumę kontrolną. Jeśli kod Twojego pliku zgadza się z opublikowanym, plik dotarł cały i niezmieniony. Większość osób może to pominąć; kroki zobaczysz po przełączeniu na <strong>Ekspert</strong> u góry strony.',
  checkExpertHtml: 'Porównaj SHA-256 pliku z wartością podaną w <code>SHA256SUMS</code>{sums}. Na Linuxie: <code>sha256sum plik</code>.',
  notes: 'Informacje o wydaniu',
  notesFor: ' dla {tag}',
  endHeadline: 'Masz już notatki w Markdown?',
  endSub: 'Wskaż Octapse dowolny istniejący folder, bez konwertowania i importowania plików.',
  endSimpleHeadline: 'Trzymasz już notatki w folderze?',
  endSimpleSub: 'Otwórz folder, który już masz. Nic nie jest konwertowane ani przenoszone.',
  endPrimary: 'Wypróbuj demo',
  endSecondary: 'Jak się przenieść',
  status: {
    available: 'Dostępne',
    later: 'Później',
    planned: 'Po premierze',
  },
  yours: 'Twoje urządzenie',
  laterSimple: 'Później: Windows 10 i 11, gdy zostanie przetestowany na prawdziwych komputerach.',
  laterExpert: 'Później: Windows 10 i 11, gdy przejdzie test pierwszego uruchomienia na prawdziwych maszynach.',
  minAndroid: 'Android {v} lub nowszy.',
  plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'jeśli nie wiesz', '.apk': 'telefon lub tablet' },
  fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'większość dystrybucji', '.apk': 'telefony i tablety', '.exe': 'instalator' },
  summaries: {
    linux: 'Dla Fedory i innych dystrybucji.',
    android: 'Telefony i tablety, także z obsługą rysika. Dla folderu notatek poza prywatną pamięcią aplikacji Android wymaga uprawnienia „Dostęp do wszystkich plików”.',
    windows: 'Windows 10 i 11.',
    apple: 'W planach, jeszcze bez daty.',
  },
  storeNotes: { android: 'Wkrótce w Google Play.' },
  getOn: 'Pobierz z {store}',
  follow: 'Śledź nowe wydania',
};

export const foldersLink = 'przykładowych folderów';
