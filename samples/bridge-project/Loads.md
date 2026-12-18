---
tags: [bridge]
---
# Loads

Footbridge, simply supported, span $L = 12$ m.

## Load case 1: crowd
Uniform load $q = 5$ kN/m² over a 2.5 m deck: $w = 12.5$ kN/m.

Maximum bending moment at mid-span:

$$M_{max} = \frac{w L^2}{8} = \frac{12.5 \cdot 12^2}{8} = 225 \text{ kNm}$$

Maximum shear at the supports: $V_{max} = \frac{wL}{2} = 75$ kN.

## Section sketch
![[Beam.ink.svg]]

```typst
#let w = 12.5
#let L = 12
$ M = (w L^2) / 8 = #(w * L * L / 8) "kNm" $
```

Example numbers for practice, not a design.
