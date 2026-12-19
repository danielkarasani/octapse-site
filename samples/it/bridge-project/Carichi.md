---
tags: [ponte]
---
# Carichi

Passerella pedonale, semplicemente appoggiata, luce $L = 12$ m.

## Caso di carico 1: folla
Carico uniforme $q = 5$ kN/m² su un impalcato di 2.5 m: $w = 12.5$ kN/m.

Momento flettente massimo in mezzeria:

$$M_{max} = \frac{w L^2}{8} = \frac{12.5 \cdot 12^2}{8} = 225 \text{ kNm}$$

Taglio massimo agli appoggi: $V_{max} = \frac{wL}{2} = 75$ kN.

## Schizzo della sezione
![[Trave.ink.svg]]

```typst
#let w = 12.5
#let L = 12
$ M = (w L^2) / 8 = #(w * L * L / 8) "kNm" $
```

Numeri di esempio per esercitarsi, non un progetto.
