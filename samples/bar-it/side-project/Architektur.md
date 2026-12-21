---
tags: [dev]
---
# Architektur

A kleine App, de aus an Ordner mit Fotos a Webgalerie mocht.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Scanner:** geht durch den Ordner und liest aus jedem Foto des Datum.
- **Thumbnails:** a Bild mit 400 px je Foto, zwischengspeichert noch Datei-Hash.
- **Ausgabe:** a statische Seite, koa Server notwendig.

Bekannte Probleme: [[Fehler]]. Nächstes Release: [[Release]].
