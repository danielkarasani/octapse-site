---
tags: [dev]
---
# Architektura

Mała aplikacja, która zamienia folder zdjęć w galerię internetową.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Skaner:** przechodzi przez folder, odczytuje datę z każdego zdjęcia.
- **Miniatury:** jeden obraz 400 px na zdjęcie, w pamięci podręcznej według skrótu pliku.
- **Wynik:** jedna statyczna strona, serwer niepotrzebny.

Znane problemy: [[Błędy]]. Następne wydanie: [[Wydanie 0.3]].
