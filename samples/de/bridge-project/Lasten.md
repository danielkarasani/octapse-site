---
tags: [steg]
---
# Lasten

Fußgängersteg, Einfeldträger, Spannweite $L = 12$ m.

## Lastfall 1: Menschengedränge
Gleichlast $q = 5$ kN/m² auf 2,5 m Nutzbreite: $w = 12.5$ kN/m.

Größtes Biegemoment in Feldmitte:

$$M_{max} = \frac{w L^2}{8} = \frac{12.5 \cdot 12^2}{8} = 225 \text{ kNm}$$

Größte Querkraft an den Auflagern: $V_{max} = \frac{wL}{2} = 75$ kN.

## Querschnittsskizze
![[Träger.ink.svg]]

```typst
#let w = 12.5
#let L = 12
$ M = (w L^2) / 8 = #(w * L * L / 8) "kNm" $
```

Beispielzahlen zum Üben, keine echte Bemessung.
