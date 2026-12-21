---
tags: [razvoj]
---
# Arhitektura

Mala aplikacija koja folder s fotografijama pretvara u web galeriju.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Skener:** prolazi kroz folder, čita datum sa svake fotografije.
- **Sličice:** jedna slika od 400 px po fotografiji, keširana po hešu datoteke.
- **Izlaz:** jedna statična stranica, server nije potreban.

Poznati problemi: [[Greške]]. Sljedeće izdanje: [[Izdanje 0.3]].
