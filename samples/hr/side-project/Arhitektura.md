---
tags: [razvoj]
---
# Arhitektura

Mala aplikacija koja mapu s fotografijama pretvara u web-galeriju.

```
photos/ -> scanner -> thumbnails -> index.html
```

- **Skener:** prolazi kroz mapu, čita datum iz svake fotografije.
- **Sličice:** jedna slika od 400 px po fotografiji, u predmemoriji prema hashu datoteke.
- **Izlaz:** jedna statična stranica, poslužitelj nije potreban.

Poznati problemi: [[Greške]]. Sljedeće izdanje: [[Izdanje 0.3]].
