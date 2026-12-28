// South Tyrolean strings of /whats-new (English and the field notes: src/i18n/strings/whatsnew.ts).
// Drafted by Claude. Address: informal "du". Spelling and terms: the app's glossary/bar-IT.md (Heit, Demnächst,
// Togesnotiz, Schnellwechsel, Befehlspalette, Backlink); the app's own English labels stay in „…“.
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Neuigkeiten | Octapse',
  description: 'Wos sich in jeder Version va Octapse gändert hot, in einfachen Worten.',
  kicker: 'Neuigkeiten',
  h1: 'Wos sich gändert hot, Version fir Version.',
  ledeSimple: 'Jede Version va Octapse in a paar einfachen Sätzen, die neueste zerst. Schalt obn auf Experte um, wenn du die Details willsch.',
  ledeExpert: 'Versionshinweise je Version, die neueste zerst. Testversionen sein Vorabversionen zum Testn; die erste öffentliche Version isch v0.1.1.',
  listLabel: 'Versionen',
  feed: 'Neue Versionen konnsch du in jedem Feedreader verfolgn, mit der {link}.',
  feedLink: 'Feed-Adresse',
  test: 'Testversion',
  entries: {
    'v0.1.1': {
      s: [
        'Die erste öffentliche Version: fir Linux, Android, Windows und Mac.',
        'Nei seit der letzten Testversion: gsperrte Notizen, Versionsverlauf, Kalender und Erinnerungen, Zeichnungen und Mindmaps.',
        'No net jeds Gerät isch ausprobiert. Wenn eppes net stimmt, schreib ins bitte.',
      ],
      e: [
        'Erstes öffentliches Release: Android-App mit dem Release-Schlüssel signiert, .deb, .rpm und .AppImage fir Linux, a Installationsprogramm fir Windows, a Mac-App fir Apple-Chip und Intel.',
        'Gsperrte Notizen, Versionsverlauf, Backups zum Wiederherstelln, Zeichnungen, Mindmaps, Kalender, Planer, Erinnerungen, Diagramme und mehr Exportformate.',
        'Geprüft mit automatischen Tests und auf Testrechnern, no net auf an echtn Handy, an echtn Windows-PC oder beim ersten Start auf an privaten Mac.',
        'Aufn Mac fehln no: Erinnerungen, Tonaufnahme, die App-Sperre und es Aufmachn von a Notiz ausn Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Die Suche findet a Wort unabhängig va Akzenten oder Großschreibung: „cafe“ findet „Café“, in vielen Sprachen und Schriften.',
        'A Datum, des koa echtes Datum isch, kriegt a kleine Markierung, statt auf deiner Heit-Liste zu landen.',
        'Beim Speichern bleibn die Tags und Kommentare erhaltn, die dein Dateimanager bei ana Datei gsetzt hot.',
      ],
      e: [
        'Oa gemeinsame Faltungsregel fir Suche, Schnellwechsel, [[-Vorschläge und Suchn in der Notiz: Akzente, Groß- und Kleinschreibung und Buchstabenvarianten, iber olle Schriften.',
        'Wörter werdn auch mitten in chinesischen, japanischen, thailändischen, laotischen, Khmer- und birmanischen Sätzen gfundn; ab zwei Buchstaben startet a Präfixsuche.',
        'A Umbenennen oder Löschn, des a Absturz unterbrochn hot, bietet beim nächsten Öffnen vom Ordner sein Rückgängig an.',
        'A ungültiges @due(…)-Datum werd als „not a date“ markiert und erscheint nit in Heit und Demnächst.',
        'Netzwerkordner werdn neu einglesn, wenn des Fenster den Fokus kriegt; erweiterte Dateiattribute überstehn des Speichern.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'A Formatierungsleiste jetz auch am Computer: fett, Überschriften, Listen, Tabellen, Bilder und mehr, jeweils mit Tastenkürzel.',
        'A Mathe-Tastatur schreibt Formeln fir dich, mit griechischen Buchstaben, Pfeilen und Symbolen in Reitern.',
        'Farbige Hinweiskastln und Hervorhebungen schauen so aus, wia du sie gschriebn hosch.',
      ],
      e: [
        'Formatierungsleiste am Desktop mit Insert-Menü; Kürzel wia Strg+B, Strg+K, Strg+1–6 und Alt+F10 in die Werkzeugleiste.',
        'Matheleiste (∑ oder Alt+=): sechs Reiter, die $…$-Vorlagn einfügn; Tab springt zur nächsten Lücke.',
        'Callouts mit Symbol und Klapppfeil, %%comments%%, ==highlights== und $$-Blöcke iber Leerzeilen hinweg werdn dargstellt.',
        'Zeilenenden (LF, CRLF oder gmischt) bleibn beim Bearbeitn va ana Notiz genau so, wia sie vorher gwesn sein.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Zieh Tabs in die Reihenfolge, die dir gfällt.',
        'Leichter zu lesn und ohne Maus zu bedienen: dunklerer Text, a deutlicher Fokusrahmen, höhere Zeilen bei großer Systemschrift.',
        'Screenreader nennen jede Schaltfläche beim Nomen und meldn Probleme sofort.',
      ],
      e: [
        'Tabs umsortiern mit Ziehn, longem Drückn oder Strg+Umschalt+Bild auf/Bild ab.',
        'Handys: „Open a note by name“, „All commands“ und a Suche, die auf an Ordner beschränkt isch.',
        'Schnellwechsel und [[-Vorschläge findn auch die Aliasse va ana Notiz.',
        'Barrierefreiheit überarbeitet: Kontrast, vollständige Tastaturbedienung mit sichtbarem Fokus, skalierbare Zeilen, Nomen und Live-Regionen fir Screenreader.',
        'A Bibliothek fir Webadressen noch an Sicherheitshinweis aktualisiert.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Bilder hinzufügn funktioniert auf Android.',
        'Fotos brauchen viel weniger Arbeitsspeicher.',
        'Jede Datei konn in a Notiz, und a Tipp drauf öffnet sie in der passenden App.',
      ],
      e: [
        'Behebt den Bildimport auf Android (m2.12 hot die Datei abglehnt).',
        'Bilder werdn aus ana bildschirmgroßen Kopie im App-Cache angzeigt; die Originaldatei werd nie verändert.',
        '![[name.png]] findet a Bild in jedem Ordner; andere Dateien zeign sich als Chips mit Nomen und Größe und öffnen sich in der System-App. Programme und Skripte werdn nie göffnet.',
        'Skripte und javascript:-Links in Notizn werdn als Text angzeigt und nie ausgführt.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Bilder in Notizn: Füg a Foto ein, zieh es hinein oder wähl es aus, und es zeigt sich sofort.',
        'Der kleine Punkt neben ana Notiz zeigt dir, ob sie gspeichert worn isch, und wenn nit, warum.',
        'Startet schneller, wenn der Ordner viele Notizn enthält.',
      ],
      e: [
        'Einfügn, Ablegn oder die Fotoauswahl kopiert die Datei unverändert in an Anhangsordner und schreibt an Markdown-Link.',
        'Vorhandene Bilder aus Markdown-Bildlinks und ![[…]] werdn angzeigt; Webadressen werdn nie gladn.',
        'Der Punkt fir den Speicherstatus erklärt sich beim Tippn oder Haltn.',
        'Schnellerer Start bei an Ordner, der schun indexiert isch.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Die Suche zeigt jeden Treffer mit seiner Zeile und öffnet die Notiz genau bei dem Wort.',
        'In ana Notiz suchn mit Strg+F, auf Handys im ⋯-Menü.',
        'Auf Tablets und Computern zwei Notizn nebnanond.',
      ],
      e: [
        'Oa Zeile je Treffer mit Anzahl; a Zeile öffnet die Notiz mit markiertem Treffer; beim Zruckgehn bleibt deine Stelle erhaltn.',
        'Die Suche in der Notiz ignoriert Akzente und Großschreibung, markiert und zählt jeden Treffer, mit ↑/↓.',
        'Gteilte Bereiche nebnanond oder untnanond (Strg+Alt+\\ und Strg+Alt+-), noch an Neustart wiederhergstellt.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Sieh, auf welche Notizn a Notiz verlinkt, nit nur, welche Notizn auf sie verlinkn.',
        'A Zeile mit Datum zeigt sich unter Demnächst und Heit, auch ohne Kastl.',
        'Die Hilfe erklärt jeden Teil der App.',
      ],
      e: [
        'Ausgehende Links neben den Backlinks, jeder amol mit Anzahl; Links auf Notizn, die es no nit gibt, stehn am Ende.',
        'Zeilen mit Datum ohne Kastl zeign sich vor ihrem Tog in Demnächst und an ihrem Tog in Heit.',
        'Die Suche konn jede passende Zeile va ana Notiz Schritt fir Schritt aufklappn.',
        'Die Hilfe behandelt den Startbildschirm, Notizn, Aufgobn und Daten, die Togesnotiz und Settings.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Notizn schauen schun beim Schreibn formatiert aus; die Zeile, in der du grad bisch, zeigt den reinen Text.',
        'Formeln werdn als echte Mathematik dargstellt.',
        'Tabs auf Tablets und Computern, und deine offenen Notizn kemmen noch an Neustart zruck.',
      ],
      e: [
        'Live-Vorschau: Überschriften, Fett, Links und Code ohne ihre Zeichen; antippbare Kastlen; die Cursorzeile zeigt Markdown.',
        '$…$ werd mit KaTeX dargstellt, des nur gladn werd, wenn a Notiz Mathe enthält; Markdown-Quelltext je Notiz mit Strg+E.',
        'Tab-Leiste (Strg+Tab, Strg+W), noch an Neustart wiederhergstellt; Frontmatter-Titel in der Notizliste.',
        'Backlinks, Aufgobn und Settings zeign den Indexstatus; in Settings losst sich der Index neu aufbaun.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Togesnotiz: A Tipp öffnet die Seite va heit und legt sie beim ersten Mal an.',
        'Wähl, wann dein Tog beginnt, fir longe Abende.',
      ],
      e: [
        'Togesnotiz iber die Kalenderschaltfläche, Strg+D oder die Befehlspalette; Ordner, Nomensformat und Vorlage in Settings; überschreibt nie a Notiz.',
        '„Day starts at“ (00:00–06:00) fir Heit, die Datumsschaltflächen und die Togesnotiz.',
        'Text in der Kopfzeile werd nie abgschnittn, und Schaltflächen behaltn auf Tablets ihre volle Berührungsfläche.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'A Aufgobn-Tab mit den Listen Heit und Demnächst; hak Aufgobn direkt dort ab.',
        'A neues App-Symbol.',
        'Leichter und schneller, auch in sehr longen Notizn.',
      ],
      e: [
        'Heit (fällig oder überfällig) und Demnächst; Abhakn ändert nur des Zeichen im Kastl (im Editor auch Strg+L).',
        'Neues App-Symbol aus ana Vektorzeichnung, scharf in jeder Größe.',
        'Kleinerer Editor-Code, weniger Index-Ereignisse, weniger Arbeitsspeicher bei großen Ordnern, schnelles Tippn in sehr longen Absätzen.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Neue warme Farben, und in Settings wählsch du Design, Akzentfarbe und Textgröße.',
        'Die Suche zeigt, wia oft a Wort in jeder Notiz vorkimmp.',
      ],
      e: [
        'Settings: Design, Akzentfarbe, Textgröße.',
        'Die Suche zeigt die Trefferzahl je Notiz und die passenden Zeilen; die Hilfe gliedert des Thema, bei dem du grad bisch.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Schaltflächen zeign ihren Nomen, wenn du auf sie zeigsch oder sie gdrückt haltesch.'],
      e: [
        'Tooltips beim Drüberfahrn, bei Tastaturfokus (mit dem Kürzel) und bei longem Drückn, ohne die Schaltfläche auszulösn.',
        'Die Touch-Werkzeugleiste reagiert, wenn sich der Finger hebt.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Benenn a Notiz um, und jeder Link zu ihr folgt; glöschte Notizn kemmen in an Papierkorb-Ordner. Beides losst sich rückgängig mochn.',
        'Hilfe direkt in der App.',
      ],
      e: [
        'Umbenennen mit Link-Anpassung und Löschn noch .trash/, beides mit Rückgängig; Menü mit longem Drückn, Rechtsklick oder ⋯.',
        'Hilfe in der App (? und F1); Backlinks erklärn sich selber und öffnen an der Zeile.',
        'm2.4.1: Die Zeile mit den Hilfethemen werd auf Handys nimmer gquetscht.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Gib [[ ein, um auf a andere Notiz zu verlinkn, und folg an Link mit an Tipp.',
        'A untere Leiste auf Handys und des App-Symbol auf jeder Plattform.',
      ],
      e: [
        '[[-Linkvorschläge, Link-Darstellung und Link folgn.',
        'Untere Navigation auf Handys; Werkzeugleiste fir Listen, Mathe, des heutige Datum und Fälligkeitsdaten.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Suche, Links zwischen Notizn und Tags kemmen dazu.',
        'Die App passt sich an Handys, Tablets und Computer an.',
      ],
      e: [
        'Index und Navigation: Suche, Backlinks, Tags, Schnellwechsel und Befehlspalette.',
        'Drei Layout-Größenklassen, ausblendbare Seitenleiste, Touch-Werkzeugleiste zum Bearbeitn; des neue Einlesn zeigt seinen Fortschritt.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Der allererste Test: Öffne an Ordner, sieh deine Notizn, schreib, und jede Änderung speichert sich va selber.'],
      e: ['Erster Abschnitt: Ordner öffnen, auflisten, bearbeitn, automatisch speichern und Konflikte behandln.'],
    },
  },
  endHeadline: 'Schau dir an, wos Octapse heit schun konn.',
  endSecondary: 'Interaktive Demo ausprobiern',
};
