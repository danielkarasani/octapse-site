---
tags: [dev]
---
# Architettura

Una piccola app che trasforma una cartella di foto in una galleria web.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Scanner:** scorre la cartella, legge la data di ogni foto.
- **Miniature:** un'immagine da 400 px per foto, in cache per hash del file.
- **Output:** una sola pagina statica, nessun server necessario.

Problemi noti: [[Bug]]. Prossima release: [[Release]].
