---
tags: [ponte]
---
# Cargas

Passarela de pedestres, biapoiada, vão $L = 12$ m.

## Caso de carga 1: multidão
Carga distribuída $q = 5$ kN/m² sobre um tabuleiro de 2,5 m: $w = 12.5$ kN/m.

Momento fletor máximo no meio do vão:

$$M_{max} = \frac{w L^2}{8} = \frac{12.5 \cdot 12^2}{8} = 225 \text{ kNm}$$

Esforço cortante máximo nos apoios: $V_{max} = \frac{wL}{2} = 75$ kN.

## Esboço da seção
![[Viga.ink.svg]]

```typst
#let w = 12.5
#let L = 12
$ M = (w L^2) / 8 = #(w * L * L / 8) "kNm" $
```

Números de exemplo para praticar, não um projeto real.
