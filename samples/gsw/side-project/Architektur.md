---
tags: [dev]
---
# Architektur

E chliini App, wo us eme Ordner mit Fotos e Webgalerie macht.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Scanner:** gaht dur de Ordner und liest us jedem Foto s Datum.
- **Thumbnails:** es Bild mit 400 px pro Foto, zwüschegspeicheret nach Datei-Hash.
- **Usgab:** e statischi Syte, kei Server nötig.

Bekannti Problem: [[Fähler]]. Nächschts Release: [[Release]].
