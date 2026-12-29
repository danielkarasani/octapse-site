// German strings of /whats-new (English and the field notes: src/i18n/strings/whatsnew.ts).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Neuigkeiten | Octapse',
  description: 'Was sich in jeder Version von Octapse geändert hat, in einfachen Worten.',
  kicker: 'Neuigkeiten',
  h1: 'Was sich geändert hat, Version für Version.',
  ledeSimple: 'Jede Version von Octapse in ein paar einfachen Sätzen, die neueste zuerst. Schalte oben auf Experte um, wenn du die Details willst.',
  ledeExpert: 'Versionshinweise je Version, die neueste zuerst. Testversionen sind Vorabversionen zum Testen; die erste öffentliche Version ist v0.1.1.',
  listLabel: 'Versionen',
  feed: 'Neue Versionen kannst du in jedem Feedreader verfolgen, mit der {link}.',
  feedLink: 'Feed-Adresse',
  test: 'Testversion',
  entries: {
    'v0.1.1': {
      s: [
        'Die erste öffentliche Version: für Linux, Android, Windows und Mac.',
        'Neu seit der letzten Testversion: gesperrte Notizen, Versionsverlauf, Kalender und Erinnerungen, Zeichnungen und Mindmaps.',
        'Noch ist nicht jedes Gerät ausprobiert. Wenn etwas nicht stimmt, schreib uns bitte.',
      ],
      e: [
        'Erstes öffentliches Release: Android-App mit dem Release-Schlüssel signiert, .deb, .rpm und .AppImage für Linux, ein Installationsprogramm für Windows, eine Mac-App für Apple-Chip und Intel.',
        'Gesperrte Notizen, Versionsverlauf, Backups zum Wiederherstellen, Canvas, Zeichnungen, Mindmaps, Kalender, Planer, Erinnerungen, Diagramme und mehr Exportformate.',
        'Geprüft mit automatischen Tests und auf Testrechnern, noch nicht auf einem echten Handy, einem echten Windows-PC oder beim ersten Start auf einem privaten Mac.',
        'Auf dem Mac fehlen noch: Erinnerungen, Tonaufnahme, die App-Sperre und das Öffnen einer Notiz aus dem Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Die Suche findet ein Wort unabhängig von Akzenten oder Großschreibung: „cafe“ findet „Café“, in vielen Sprachen und Schriften.',
        'Ein Datum, das kein echtes Datum ist, bekommt eine kleine Markierung, statt auf deiner Heute-Liste zu landen.',
        'Beim Speichern bleiben die Tags und Kommentare erhalten, die dein Dateimanager einer Datei gegeben hat.',
      ],
      e: [
        'Eine gemeinsame Faltungsregel für Suche, Schnellwechsel, [[-Vorschläge und Suchen in der Notiz: Akzente, Groß- und Kleinschreibung und Buchstabenvarianten, schriftübergreifend.',
        'Wörter werden auch mitten in chinesischen, japanischen, thailändischen, laotischen, Khmer- und birmanischen Sätzen gefunden; ab zwei Buchstaben startet eine Präfixsuche.',
        'Ein Umbenennen oder Löschen, das ein Absturz unterbrochen hat, bietet beim nächsten Öffnen des Ordners sein Rückgängig an.',
        'Ein ungültiges @due(…)-Datum wird als „not a date“ markiert und erscheint nicht in Heute und Demnächst.',
        'Netzwerkordner werden neu eingelesen, wenn das Fenster den Fokus bekommt; erweiterte Dateiattribute überstehen das Speichern.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Eine Formatierungsleiste jetzt auch am Computer: fett, Überschriften, Listen, Tabellen, Bilder und mehr, jeweils mit Tastenkürzel.',
        'Eine Mathe-Tastatur schreibt Formeln für dich, mit griechischen Buchstaben, Pfeilen und Symbolen in Reitern.',
        'Farbige Hinweiskästen und Hervorhebungen sehen so aus, wie du sie geschrieben hast.',
      ],
      e: [
        'Formatierungsleiste auf dem Desktop mit Insert-Menü; Kürzel wie Strg+B, Strg+K, Strg+1–6 und Alt+F10 in die Werkzeugleiste.',
        'Matheleiste (∑ oder Alt+=): sechs Reiter, die $…$-Vorlagen einfügen; Tab springt zur nächsten Lücke.',
        'Callouts mit Symbol und Klapppfeil, %%comments%%, ==highlights== und $$-Blöcke über Leerzeilen hinweg werden dargestellt.',
        'Zeilenenden (LF, CRLF oder gemischt) bleiben beim Bearbeiten einer Notiz genau so, wie sie waren.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Zieh Tabs in die Reihenfolge, die dir gefällt.',
        'Leichter zu lesen und ohne Maus zu bedienen: dunklerer Text, ein deutlicher Fokusrahmen, höhere Zeilen bei großer Systemschrift.',
        'Screenreader nennen jede Schaltfläche beim Namen und melden Probleme sofort.',
      ],
      e: [
        'Tabs umsortieren per Ziehen, langem Drücken oder Strg+Umschalt+Bild↑/Bild↓.',
        'Handys: „Open a note by name“, „All commands“ und eine Suche, die auf einen Ordner beschränkt ist.',
        'Schnellwechsel und [[-Vorschläge finden auch die Aliasse einer Notiz.',
        'Barrierefreiheit überarbeitet: Kontrast, vollständige Tastaturbedienung mit sichtbarem Fokus, skalierbare Zeilen, Namen und Live-Regionen für Screenreader.',
        'Eine Bibliothek für Webadressen nach einem Sicherheitshinweis aktualisiert.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Bilder hinzufügen funktioniert auf Android.',
        'Fotos brauchen viel weniger Arbeitsspeicher.',
        'Jede Datei kann in eine Notiz, und ein Tipp darauf öffnet sie in der passenden App.',
      ],
      e: [
        'Behebt den Bildimport auf Android (m2.12 hat die Datei abgelehnt).',
        'Bilder werden aus einer bildschirmgroßen Kopie im App-Cache angezeigt; die Originaldatei wird nie verändert.',
        '![[name.png]] findet ein Bild in jedem Ordner; andere Dateien erscheinen als Chips mit Name und Größe und öffnen sich in der System-App. Programme und Skripte werden nie geöffnet.',
        'Skripte und javascript:-Links in Notizen werden als Text angezeigt und nie ausgeführt.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Bilder in Notizen: Füg ein Foto ein, zieh es hinein oder wähl es aus, und es erscheint sofort.',
        'Der kleine Punkt neben einer Notiz zeigt dir, ob sie gespeichert wurde, und wenn nicht, warum.',
        'Startet schneller, wenn der Ordner viele Notizen enthält.',
      ],
      e: [
        'Einfügen, Ablegen oder die Fotoauswahl kopiert die Datei unverändert in einen Anhangsordner und schreibt einen Markdown-Link.',
        'Vorhandene Bilder aus Markdown-Bildlinks und ![[…]] werden angezeigt; Webadressen werden nie geladen.',
        'Der Punkt für den Speicherstatus erklärt sich beim Tippen oder Halten.',
        'Schnellerer Start bei einem bereits indexierten Ordner.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Die Suche zeigt jeden Treffer mit seiner Zeile und öffnet die Notiz genau bei diesem Wort.',
        'In einer Notiz suchen mit Strg+F, auf Handys im ⋯-Menü.',
        'Auf Tablets und Computern zwei Notizen nebeneinander.',
      ],
      e: [
        'Eine Zeile je Treffer mit Anzahl; eine Zeile öffnet die Notiz mit markiertem Treffer; beim Zurückgehen bleibt deine Stelle erhalten.',
        'Die Suche in der Notiz ignoriert Akzente und Großschreibung, markiert und zählt jeden Treffer, mit ↑/↓.',
        'Geteilte Bereiche nebeneinander oder untereinander (Strg+Alt+\\ und Strg+Alt+-), nach einem Neustart wiederhergestellt.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Sieh, auf welche Notizen eine Notiz verlinkt, nicht nur, welche Notizen auf sie verlinken.',
        'Eine Zeile mit Datum erscheint unter Demnächst und Heute, auch ohne Kästchen.',
        'Die Hilfe erklärt jeden Teil der App.',
      ],
      e: [
        'Ausgehende Links neben den Rückverweisen, jeder einmal mit Anzahl; Links auf Notizen, die es noch nicht gibt, stehen am Ende.',
        'Zeilen mit Datum ohne Kästchen erscheinen vor ihrem Tag in Demnächst und an ihrem Tag in Heute.',
        'Die Suche kann jede passende Zeile einer Notiz Schritt für Schritt aufklappen.',
        'Die Hilfe behandelt den Startbildschirm, Notizen, Aufgaben und Daten, die Tagesnotiz und Settings.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Notizen sehen schon beim Schreiben formatiert aus; die Zeile, in der du gerade bist, zeigt den reinen Text.',
        'Formeln werden als echte Mathematik dargestellt.',
        'Tabs auf Tablets und Computern, und deine offenen Notizen kommen nach einem Neustart zurück.',
      ],
      e: [
        'Live-Vorschau: Überschriften, Fett, Links und Code ohne ihre Zeichen; antippbare Kästchen; die Cursorzeile zeigt Markdown.',
        '$…$ wird mit KaTeX dargestellt, das nur geladen wird, wenn eine Notiz Mathe enthält; Markdown-Quelltext je Notiz mit Strg+E.',
        'Tab-Leiste (Strg+Tab, Strg+W), nach einem Neustart wiederhergestellt; Frontmatter-Titel in der Notizliste.',
        'Rückverweise, Aufgaben und Settings zeigen den Indexstatus; in Settings lässt sich der Index neu aufbauen.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Tagesnotiz: Ein Tipp öffnet die Seite von heute und legt sie beim ersten Mal an.',
        'Wähl, wann dein Tag beginnt, für lange Abende.',
      ],
      e: [
        'Tagesnotiz über die Kalenderschaltfläche, Strg+D oder die Befehlspalette; Ordner, Namensformat und Vorlage in Settings; überschreibt nie eine Notiz.',
        '„Day starts at“ (00:00–06:00) für Heute, die Datumsschaltflächen und die Tagesnotiz.',
        'Text in der Kopfzeile wird nie abgeschnitten, und Schaltflächen behalten auf Tablets ihre volle Berührungsfläche.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Ein Aufgaben-Tab mit den Listen Heute und Demnächst; hak Aufgaben direkt dort ab.',
        'Ein neues App-Symbol.',
        'Leichter und schneller, auch in sehr langen Notizen.',
      ],
      e: [
        'Heute (fällig oder überfällig) und Demnächst; Abhaken ändert nur das Zeichen im Kästchen (im Editor auch Strg+L).',
        'Neues App-Symbol aus einer Vektorzeichnung, scharf in jeder Größe.',
        'Kleinerer Editor-Code, weniger Index-Ereignisse, weniger Arbeitsspeicher bei großen Ordnern, schnelles Tippen in sehr langen Absätzen.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Neue warme Farben, und in Settings wählst du Design, Akzentfarbe und Textgröße.',
        'Die Suche zeigt, wie oft ein Wort in jeder Notiz vorkommt.',
      ],
      e: [
        'Settings: Design, Akzentfarbe, Textgröße.',
        'Die Suche zeigt die Trefferzahl je Notiz und die passenden Zeilen; die Hilfe gliedert das Thema, bei dem du gerade bist.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Schaltflächen zeigen ihren Namen, wenn du auf sie zeigst oder sie gedrückt hältst.'],
      e: [
        'Tooltips beim Darüberfahren, bei Tastaturfokus (mit dem Kürzel) und bei langem Drücken, ohne die Schaltfläche auszulösen.',
        'Die Touch-Werkzeugleiste reagiert, wenn sich der Finger hebt.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Benenne eine Notiz um, und jeder Link zu ihr folgt; gelöschte Notizen kommen in einen Papierkorb-Ordner. Beides lässt sich rückgängig machen.',
        'Hilfe direkt in der App.',
      ],
      e: [
        'Umbenennen mit Link-Anpassung und Löschen nach .trash/, beides mit Rückgängig; Menü per langem Drücken, Rechtsklick oder ⋯.',
        'Hilfe in der App (? und F1); Rückverweise erklären sich selbst und öffnen an der Zeile.',
        'm2.4.1: Die Zeile mit den Hilfethemen wird auf Handys nicht mehr gequetscht.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Gib [[ ein, um auf eine andere Notiz zu verlinken, und folge einem Link mit einem Tipp.',
        'Eine untere Leiste auf Handys und das App-Symbol auf jeder Plattform.',
      ],
      e: [
        '[[-Linkvorschläge, Link-Darstellung und Link folgen.',
        'Untere Navigation auf Handys; Werkzeugleiste für Listen, Mathe, das heutige Datum und Fälligkeitsdaten.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Suche, Links zwischen Notizen und Tags kommen dazu.',
        'Die App passt sich an Handys, Tablets und Computer an.',
      ],
      e: [
        'Index und Navigation: Suche, Rückverweise, Tags, Schnellwechsel und Befehlspalette.',
        'Drei Layout-Größenklassen, ausblendbare Seitenleiste, Touch-Werkzeugleiste zum Bearbeiten; das erneute Einlesen zeigt seinen Fortschritt.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Der allererste Test: Öffne einen Ordner, sieh deine Notizen, schreib, und jede Änderung speichert sich von selbst.'],
      e: ['Erster Abschnitt: Ordner öffnen, auflisten, bearbeiten, automatisch speichern und Konflikte behandeln.'],
    },
  },
  endHeadline: 'Sieh dir an, was Octapse heute schon kann.',
  endSecondary: 'Interaktive Demo ausprobieren',
};
