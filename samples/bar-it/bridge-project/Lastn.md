---
tags: [steg]
---
# Lastn

Fußgängersteg, Einfeldträger, Spannweite $L = 12$ m.

## Lastfall 1: Menschnmenge
Gleichlast $q = 5$ kN/m² auf 2,5 m Nutzbreite: $w = 12.5$ kN/m.

Größtes Biegemoment in der Feldmitte:

$$M_{max} = \frac{w L^2}{8} = \frac{12.5 \cdot 12^2}{8} = 225 \text{ kNm}$$

Größte Querkraft an die Auflager: $V_{max} = \frac{wL}{2} = 75$ kN.

## Querschnittsskizze
![[Träger.ink.svg]]

```typst
#let w = 12.5
#let L = 12
$ M = (w L^2) / 8 = #(w * L * L / 8) "kNm" $
```

Beispielzahln zum Üben, koane echte Bemessung.
