---
tags: [puente]
---
# Cargas

Pasarela peatonal, simplemente apoyada, luz $L = 12$ m.

## Caso de carga 1: aglomeración
Carga uniforme $q = 5$ kN/m² sobre un tablero de 2,5 m: $w = 12.5$ kN/m.

Momento flector máximo en el centro del vano:

$$M_{max} = \frac{w L^2}{8} = \frac{12.5 \cdot 12^2}{8} = 225 \text{ kNm}$$

Cortante máximo en los apoyos: $V_{max} = \frac{wL}{2} = 75$ kN.

## Boceto de la sección
![[Viga.ink.svg]]

```typst
#let w = 12.5
#let L = 12
$ M = (w L^2) / 8 = #(w * L * L / 8) "kNm" $
```

Números de ejemplo para practicar, no un cálculo de proyecto.
