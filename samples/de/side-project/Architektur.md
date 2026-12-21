---
tags: [dev]
---
# Architektur

Eine kleine App, die aus einem Ordner mit Fotos eine Webgalerie macht.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Scanner:** durchläuft den Ordner und liest aus jedem Foto das Datum.
- **Thumbnails:** ein Bild mit 400 px je Foto, zwischengespeichert nach Datei-Hash.
- **Ausgabe:** eine statische Seite, kein Server nötig.

Bekannte Probleme: [[Fehler]]. Nächstes Release: [[Release]].
