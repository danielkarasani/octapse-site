// Spanish (es) strings of <DomainDiagrams /> on /demo: tabs and the labels drawn in the SVGs. Drafted by Claude.
// Neutral Spanish, informal "tú"; decimal comma and space for thousands; terms from octapse-translations
// glossary/es.md and src/i18n/GLOSSARY.md. Labels kept about as short as the English.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Elegir diagrama por ámbito',
  tabs: {
    control: { label: 'Control', cmp: 'Comparar ζ = 0,70', file: 'PID-Loop.ink.svg: esquema del lazo de control y respuesta al escalón', base: 'Base ζ = 0,35 (Mp 30,9 % · ts 4,57 s)', cmpSt: 'Comparando ζ = 0,35 con ζ = 0,70 (Mp 4,6 % · ts 2,29 s)' },
    energy: { label: 'Energía', cmp: 'Comparar recorte con BESS', file: 'Microgrid-Dispatch.ink.svg: despacho de FV + BESS en 24 h', base: 'Pico FV 108 kW · pico de carga nocturno 95 kW', cmpSt: 'El BESS limita la importación neta a 62 kW (−34,7 % de demanda pico)' },
    mech: { label: 'Mecánica', cmp: 'Comparar +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: viga simplemente apoyada, DCL y momento flector', base: 'Carga repartida w = 12 kN/m · Mmax = 54,0 kN·m en el centro del vano', cmpSt: 'Carga combinada +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Industrial', cmp: 'Comparar equilibrado Kaizen', file: 'Line-Balance-VSM.ink.svg: takt de montaje y gráfico del cuello de botella', base: 'Eficiencia de línea E = 72,6 % · cuello de botella S3 (54 s)', cmpSt: 'Reequilibrado Kaizen: máx. 43 s < takt · E = 91,2 %' },
    econ: { label: 'Economía', cmp: 'Comparar −15 % coste var.', file: 'Market-BreakEven.ink.svg: punto de equilibrio coste-volumen-beneficio', base: 'Punto de equilibrio base Q = 800 unidades (96,0 k€)', cmpSt: '−15 % de coste var. baja el equilibrio a 661 unidades (−17,4 %)' },
  },
  annotations: 'Anotaciones',
  grid: 'Cuadrícula',
  ctrl: { aria: 'Diagrama de bloques de un lazo cerrado de control PID y curvas exactas de respuesta al escalón de segundo orden', controller: 'Controlador PID', plant: 'Planta G(s)', stepH: 'Respuesta al escalón (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (base)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'banda ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6 % · ts = 2,29 s' },
  energy: { aria: 'Esquema unifilar de la microrred y curvas de 24 horas de generación fotovoltaica, carga y recorte de picos con batería', pv: 'Campo FV', inverter: 'Inversor', inverterSub: 'η = 96,4 %', bus: 'Bus CA 400 V', busSub: '50 Hz · trifásico', load: 'Carga instalación', loadSub: 'Base 32 · pico 95 kW', bess: 'BESS 240 kWh · recorte de picos 80 kW', plotH: 'Despacho de potencia 24 h [kW]', legPv: 'Producción FV', legLoad: 'Carga', legCap: 'Límite de importación BESS (62 kW)', pvPeak: 'Pico FV 108 kW', peak: 'Pico 95 kW', cap: 'Límite 62 kW (−34,7 %)' },
  mech: { aria: 'Diagrama de cargas de una viga simplemente apoyada y diagrama parabólico del momento flector', span: 'Vano L = 6,0 m', plotH: 'Momento flector M(x) [kN·m]', legUdl: 'Solo carga rep.', legCmp: 'Carga rep. + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Flujo de una línea de montaje de cinco estaciones y equilibrado de los tiempos de ciclo frente a un takt de 45 segundos', st: ['S1 Corte', 'S2 Soldad.', 'S3 Montaje', 'S4 Cableado', 'S5 Calidad'], bottle: '54 s · cuello b.', demand: 'Demanda: 80 unidades/h · takt = 45 s · contenido de trabajo = 196 s', plotH: 'Tiempo de ciclo por estación vs takt [s]', legBase: 'Base (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Equilibrada: máx. 43 s < takt' },
  econ: { aria: 'Gráfico de punto de equilibrio coste-volumen-beneficio con el ingreso total frente al coste total base y optimizado', fixed: 'Coste fijo F', fixedSub: '40 000 € / trim.', price: 'Precio unitario P', priceSub: '120 € / unidad', variable: 'Coste variable V', variableSub: '70 €/u · margen 50 €/u', be: 'Equilibrio Q_BE = F / (P − V) = 800 unidades (96 000 € de ingresos)', plotH: 'Coste-volumen-beneficio [k€]', rev: 'Ingresos TR', cost: 'Coste TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (96 k€)', beCmp: 'Q\'_BE = 661 (79,3 k€)' },
};
