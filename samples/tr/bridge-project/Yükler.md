---
tags: [köprü]
---
# Yükler

Yaya köprüsü, basit mesnetli, açıklık $L = 12$ m.

## Yük durumu 1: kalabalık
2,5 m genişliğindeki tabliyede düzgün yayılı yük $q = 5$ kN/m²: $w = 12.5$ kN/m.

Açıklık ortasında en büyük eğilme momenti:

$$M_{max} = \frac{w L^2}{8} = \frac{12.5 \cdot 12^2}{8} = 225 \text{ kNm}$$

Mesnetlerde en büyük kesme kuvveti: $V_{max} = \frac{wL}{2} = 75$ kN.

## Kesit çizimi
![[Kiriş.ink.svg]]

```typst
#let w = 12.5
#let L = 12
$ M = (w L^2) / 8 = #(w * L * L / 8) "kNm" $
```

Alıştırma için örnek sayılar, bir tasarım değil.
