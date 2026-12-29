// Swiss German (Schwiizerdütsch) strings of /whats-new (English and the field notes: src/i18n/strings/whatsnew.ts).
// Drafted by Claude. Address: informal "du", wording without address where natural; quotes «…».
// Terms: octapse-translations glossary/gsw.md (Hüt, Bald, Schnällwächsel, Rückverwiis), then src/i18n/GLOSSARY.md.
// The app's own labels (Settings, "Day starts at", "not a date") stay English, as on screen.
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Was isch neu | Octapse',
  description: 'Was sich i jeder Version vo Octapse gänderet hät, i eifache Wort.',
  kicker: 'Was isch neu',
  h1: 'Was sich gänderet hät, Version für Version.',
  ledeSimple: 'Jedi Version vo Octapse i es paar eifache Sätz, di neuscht zerscht. Schalt obe uf Expert um, wänn du d Details wotsch.',
  ledeExpert: 'Versionshiwiis je Version, di neuscht zerscht. Testversione sind Vorabversione zum Teschte; di erscht öffentlich Version isch v0.1.1.',
  listLabel: 'Versione',
  feed: 'Neui Versione chasch i jedem Feedreader verfolge, mit de {link}.',
  feedLink: 'Feed-Adrässe',
  test: 'Testversion',
  entries: {
    'v0.1.1': {
      s: [
        'Di erscht öffentlich Version: für Linux, Android, Windows und Mac.',
        'Nöi sit de letschte Testversion: gsperrti Notize, Versionsverlauf, Kaländer und Erinnerige, Zeichnige und Mindmaps.',
        'Nonig jedes Grät isch usprobiert. Wänn öppis nöd stimmt, schriib eus bitte.',
      ],
      e: [
        'Erschts öffentlichs Release: Android-App mit em Release-Schlüssel signiert, .deb, .rpm und .AppImage für Linux, es Installationsprogramm für Windows, e Mac-App für Apple-Chip und Intel.',
        'Gsperrti Notize, Versionsverlauf, Backups zum Zruggspile, Zeichnige, Mindmaps, Kaländer, Planer, Erinnerige, Diagramm und meh Exportformat.',
        'Prüeft mit automatische Tests und uf Testrächner, nonig uf emene ächte Handy, emene ächte Windows-PC oder bim erschte Start uf emene private Mac.',
        'Uf em Mac fehled no: Erinnerige, Tonufnahm, d App-Sperri und s Uftue vonere Notiz us em Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'D Suech findet es Wort, egal mit welne Akzänt oder Grossbuechstabe: «cafe» findet «Café», i vile Sprache und Schrifte.',
        'Es Datum, wo kei echts Datum isch, überchunnt e chliini Markierig, statt uf dinere Hüt-Lischte z lande.',
        'Bim Speichere bliibed d Tags und Kommentär erhalte, wo din Dateimanager ere Datei ggä hät.',
      ],
      e: [
        'Ei gmeinsami Faltigsregle für Suech, Schnällwächsel, [[-Vorschläg und Sueche i de Notiz: Akzänt, Gross- und Chliischriibig und Buechstabevariante, über alli Schrifte.',
        'Wörter wärded au mitten i chinesische, japanische, thailändische, laotische, Khmer- und birmanische Sätz gfunde; ab zwei Buechstabe startet e Präfixsuech.',
        'Es Umbenänne oder Lösche, wo en Absturz unterbroche hät, bietet bim nächschte Öffne vom Ordner sis Rückgängig aa.',
        'Es ungültigs @due(…)-Datum wird als «not a date» markiert und erschiint nöd i Hüt und Bald.',
        'Netzwerkordner wärded neu iiglese, wänn s Fänschter de Fokus überchunnt; erwiitereti Dateiattribut überstönd s Speichere.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'E Formatierigsleiste jetzt au am Computer: fett, Überschrifte, Lischte, Tabälle, Bilder und meh, jedes mit eme Tastekürzel.',
        'E Mathe-Tastatur schriibt Formle für dich, mit griechische Buechstabe, Pfiil und Symbol i Reiter.',
        'Farbigi Hiwiischäschte und Hervorhebige gsehnd so uus, wie du si gschribe häsch.',
      ],
      e: [
        'Formatierigsleiste uf em Desktop mit Insert-Menü; Kürzel wie Strg+B, Strg+K, Strg+1–6 und Alt+F10 i d Wärchzügleiste.',
        'Matheleiste (∑ oder Alt+=): sechs Reiter, wo $…$-Vorlage iifüeged; Tab springt zur nächschte Lücke.',
        'Callouts mit Symbol und Chlapppfiil, %%comments%%, ==highlights== und $$-Blöck über Leerzile ewäg wärded aazeigt.',
        'Zileänd (LF, CRLF oder gmischt) bliibed bim Bearbeite vo nere Notiz gnau eso, wie si gsi sind.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Zieh Tabs i d Reihefolg, wo dir gfallt.',
        'Liechter z läse und ohni Muus z bediene: dunklere Text, en dütliche Fokusrahme, höcheri Zile bi grosser Systemschrift.',
        'Screenreader nänned jede Chnopf bim Name und mälded Problem sofort.',
      ],
      e: [
        'Tabs umsortiere mit Zieh, langem Drücke oder Strg+Umschalt+PageUp/PageDown.',
        'Handys: «Open a note by name», «All commands» und e Suech, wo uf ei Ordner beschränkt isch.',
        'Schnällwächsel und [[-Vorschläg finded au d Aliasse vo nere Notiz.',
        'Barrierefreiheit überarbeitet: Kontrast, vollständigi Tastaturbedienig mit sichtbarem Fokus, skalierbari Zile, Näme und Live-Regione für Screenreader.',
        'E Bibliothek für Webadrässe nach eme Sicherheitshiwiis aktualisiert.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Bilder hinzuefüege funktioniert uf Android.',
        'Fotos bruuched vill weniger Arbetsspiicher.',
        'Jedi Datei cha i e Notiz, und en Tipp druf öffnet si i de passende App.',
      ],
      e: [
        'Behebt de Bildimport uf Android (m2.12 hät d Datei abglehnt).',
        'Bilder wärded us ere bildschirmgrosse Kopie im App-Cache aazeigt; d Originaldatei wird nie veränderet.',
        '![[name.png]] findet es Bild i jedem Ordner; anderi Dateie erschiined als Chips mit Name und Grössi und öffned sich i de System-App. Programm und Skript wärded nie göffnet.',
        'Skript und javascript:-Links i Notize wärded als Text aazeigt und nie uusgfüert.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Bilder i Notize: Füeg es Foto ii, zieh s ine oder wähl s uus, und es erschiint sofort.',
        'De chlii Punkt nebe nere Notiz zeigt dir, öb si gspeicheret worde isch, und wänn nöd, warum.',
        'Startet schnäller, wänn de Ordner vill Notize hät.',
      ],
      e: [
        'Iifüege, Abläge oder d Fotouswahl kopiert d Datei unveränderet i en Aahang-Ordner und schriibt en Markdown-Link.',
        'Vorhandeni Bilder us Markdown-Bildlinks und ![[…]] wärded aazeigt; Webadrässe wärded nie glade.',
        'De Punkt für de Speicherstatus erklärt sich bim Tippe oder Hebe.',
        'Schnällere Start bi me scho indexierte Ordner.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'D Suech zeigt jede Träffer mit sinere Zile und öffnet d Notiz gnau bi dem Wort.',
        'I nere Notiz sueche mit Strg+F, uf Handys im ⋯-Menü.',
        'Uf Tablets und Computer zwei Notize nebenand.',
      ],
      e: [
        'Ei Zile je Träffer mit Aazahl; e Zile öffnet d Notiz mit markiertem Träffer; bim Zruggaa bliibt dini Stell erhalte.',
        'D Suech i de Notiz ignoriert Akzänt und Grossschriibig, markiert und zellt jede Träffer, mit ↑/↓.',
        'Teilti Bereich nebenand oder untereinand (Strg+Alt+\\ und Strg+Alt+-), nach eme Neustart wiederhergstellt.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Lueg, uf weli Notize e Notiz verlinkt, nöd nur, weli Notize uf si verlinked.',
        'E Zile mit Datum erschiint under Bald und Hüt, au ohni Chäschtli.',
        'D Hilf erklärt jede Teil vo de App.',
      ],
      e: [
        'Usgehendi Links nebe de Rückverwiis, jede eimal mit Aazahl; Links uf Notize, wo s no nöd git, chömed am Schluss.',
        'Zile mit Datum ohni Chäschtli erschiined vor ihrem Tag i Bald und a ihrem Tag i Hüt.',
        'D Suech cha jedi passendi Zile vo nere Notiz Schritt für Schritt uufklappe.',
        'D Hilf behandlet de Startbildschirm, Notize, Ufgabe und Datümer, d Tagesnotiz und Settings.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Notize gsehnd scho bim Schriibe formatiert uus; d Zile, wo du grad drin bisch, zeigt de rein Text.',
        'Formle wärded als echti Mathematik aazeigt.',
        'Tabs uf Tablets und Computer, und dini offene Notize chömed nach eme Neustart zrugg.',
      ],
      e: [
        'Live-Vorschau: Überschrifte, Fett, Links und Code ohni ihri Zeiche; aatippbari Chäschtli; d Cursorzile zeigt Markdown.',
        '$…$ wird mit KaTeX aazeigt, wo nur glade wird, wänn e Notiz Mathe enthaltet; Markdown-Quelltext je Notiz mit Strg+E.',
        'Tab-Leiste (Strg+Tab, Strg+W), nach eme Neustart wiederhergstellt; Frontmatter-Titel i de Notizlischte.',
        'Rückverwiis, Ufgabe und Settings zeiged de Indexstatus; i Settings cha mer de Index neu ufboue.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Tagesnotiz: En Tipp öffnet d Syte vo hüt und leit si bim erschte Mal aa.',
        'Wähl, wänn din Tag aafangt, für langi Abig.',
      ],
      e: [
        'Tagesnotiz über de Kalenderchnopf, Strg+D oder d Befehlspalette; Ordner, Nameformat und Vorlag i Settings; überschriibt nie e Notiz.',
        '«Day starts at» (00:00–06:00) für Hüt, d Datumschnöpf und d Tagesnotiz.',
        'Text i de Chopfzile wird nie abgschnitte, und Chnöpf bhalted uf Tablets ihri volli Berüerigsflächi.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'En Ufgabe-Tab mit de Lischte Hüt und Bald; häkle Ufgabe diräkt det ab.',
        'Es neus App-Symbol.',
        'Liechter und schnäller, au i sehr lange Notize.',
      ],
      e: [
        'Hüt (fällig oder überfällig) und Bald; s Abhäkle änderet nur s Zeiche im Chäschtli (im Editor au Strg+L).',
        'Neus App-Symbol us ere Vektorzeichnig, scharf i jeder Grössi.',
        'Chlinere Editor-Code, weniger Index-Ereignis, weniger Arbetsspiicher bi grosse Ordner, schnälls Tippe i sehr lange Abschnitt.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Neui warmi Farbe, und i Settings wählsch du Design, Akzäntfarb und Textgrössi.',
        'D Suech zeigt, wie oft es Wort i jeder Notiz vorchunnt.',
      ],
      e: [
        'Settings: Design, Akzäntfarb, Textgrössi.',
        'D Suech zeigt d Träfferzahl je Notiz und di passende Zile; d Hilf gliederet s Thema, wo du grad bisch.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Chnöpf zeiged ihre Name, wänn du druf zeigsch oder si drückt hebsch.'],
      e: [
        'Tooltips bim Drüberfahre, bim Tastaturfokus (mit em Kürzel) und bi langem Drücke, ohni de Chnopf uszlöse.',
        'D Touch-Wärchzügleiste reagiert, wänn de Finger sich hebt.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Benänn e Notiz um, und jede Link uf si folgt; glöschti Notize chömed in Papierchorb-Ordner. Beides chasch rückgängig mache.',
        'Hilf diräkt i de App.',
      ],
      e: [
        'Umbenänne mit Link-Aapassig und Lösche nach .trash/, beides mit Rückgängig; Menü mit langem Drücke, Rächtsklick oder ⋯.',
        'Hilf i de App (? und F1); Rückverwiis erkläred sich sälber und öffned a de Zile.',
        'm2.4.1: D Zile mit de Hilfstheme wird uf Handys nümme zämedrückt.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Gib [[ ii, zum uf en anderi Notiz verlinke, und folg eme Link mit eme Tipp.',
        'E underi Leiste uf Handys und s App-Symbol uf jeder Plattform.',
      ],
      e: [
        '[[-Linkvorschläg, Link-Darstellig und Link folge.',
        'Underi Navigation uf Handys; Wärchzügleiste für Lischte, Mathe, s hütige Datum und Fälligkeitsdatum.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Suech, Links zwüsche Notize und Tags chömed dezue.',
        'D App passt sich a Handys, Tablets und Computer aa.',
      ],
      e: [
        'Index und Navigation: Suech, Rückverwiis, Tags, Schnällwächsel und Befehlspalette.',
        'Drei Layout-Grösseklasse, uusblendbari Syteleiste, Touch-Wärchzügleiste zum Bearbeite; s neue Iiläse zeigt sin Fortschritt.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['De allererscht Test: Öffne en Ordner, lueg dini Notize aa, schriib, und jedi Änderig speicheret sich vo sälber.'],
      e: ['Erschte Abschnitt: Ordner öffne, uuflischte, bearbeite, automatisch speichere und Konflikt behandle.'],
    },
  },
  endHeadline: 'Lueg, was Octapse hüt scho cha.',
  endSecondary: 'Interaktivi Demo uusprobiere',
};
