---
tags: [vývoj]
---
# Architektura

Malá aplikace, která ze složky fotek udělá webovou galerii.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Skener:** projde složku, z každé fotky přečte datum.
- **Náhledy:** jeden obrázek 400 px na každou fotku, v mezipaměti podle hashe souboru.
- **Výstup:** jedna statická stránka, server není potřeba.

Známé problémy: [[Chyby]]. Další verze: [[Verze 0.3]].
