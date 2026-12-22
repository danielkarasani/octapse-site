// Spanish (es) strings of <DomainDiagrams /> on /demo: tabs and the labels drawn in the SVGs. Drafted by Claude.
// Neutral Spanish, informal "tú"; decimal comma and space for thousands; terms from octapse-translations
// glossary/es.md and src/i18n/GLOSSARY.md. Labels kept about as short as the English.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Elegir diagrama por ámbito',
  tabs: {
    control: { label: 'Control', file: 'PID-Loop.svg: esquema del lazo de control y respuesta al escalón', base: 'Base ζ = 0,35 (Mp 30,9 % · ts 4,57 s)' },
    energy: { label: 'Energía', file: 'Microgrid-Dispatch.svg: despacho de FV + BESS en 24 h', base: 'Pico FV 108 kW · pico de carga nocturno 95 kW' },
    mech: { label: 'Mecánica', file: 'Beam-SFD-BMD.svg: viga simplemente apoyada, DCL y momento flector', base: 'Carga repartida w = 12 kN/m · Mmax = 54,0 kN·m en el centro del vano' },
    ind: { label: 'Industrial', file: 'Line-Balance-VSM.svg: takt de montaje y gráfico del cuello de botella', base: 'Eficiencia de línea E = 72,6 % · cuello de botella S3 (54 s)' },
    econ: { label: 'Economía', file: 'Market-BreakEven.svg: punto de equilibrio coste-volumen-beneficio', base: 'Punto de equilibrio base Q = 800 unidades (96,0 k€)' },
  },
  annotations: 'Anotaciones',
  grid: 'Cuadrícula',
  ctrl: { aria: 'Diagrama de bloques de un lazo cerrado de control PID y curvas exactas de respuesta al escalón de segundo orden', controller: 'Controlador PID', plant: 'Planta G(s)', stepH: 'Respuesta al escalón (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (base)', y1: '1,0', y05: '0,5', band: 'banda ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s' },
  energy: { aria: 'Esquema unifilar de la microrred y curvas de 24 horas de generación fotovoltaica y carga', pv: 'Campo FV', inverter: 'Inversor', inverterSub: 'η = 96,4 %', bus: 'Bus CA 400 V', busSub: '50 Hz · trifásico', load: 'Carga instalación', loadSub: 'Base 32 · pico 95 kW', bess: 'BESS 240 kWh · recorte de picos 80 kW', plotH: 'Despacho de potencia 24 h [kW]', legPv: 'Producción FV', legLoad: 'Carga', pvPeak: 'Pico FV 108 kW', peak: 'Pico 95 kW' },
  mech: { aria: 'Diagrama de cargas de una viga simplemente apoyada y diagrama parabólico del momento flector', span: 'Vano L = 6,0 m', plotH: 'Momento flector M(x) [kN·m]', legUdl: 'Solo carga rep.', mmax: 'Mmax = 54,0 kN·m' },
  ind: { aria: 'Flujo de una línea de montaje de cinco estaciones y equilibrado de los tiempos de ciclo frente a un takt de 45 segundos', st: ['S1 Corte', 'S2 Soldad.', 'S3 Montaje', 'S4 Cableado', 'S5 Calidad'], bottle: '54 s · cuello b.', demand: 'Demanda: 80 unidades/h · takt = 45 s · contenido de trabajo = 196 s', plotH: 'Tiempo de ciclo por estación vs takt [s]', legBase: 'Base (E = 72,6 %)' },
  econ: { aria: 'Gráfico de punto de equilibrio coste-volumen-beneficio con el ingreso total frente al coste total', fixed: 'Coste fijo F', fixedSub: '40 000 € / trim.', price: 'Precio unitario P', priceSub: '120 € / unidad', variable: 'Coste variable V', variableSub: '70 €/u · margen 50 €/u', be: 'Equilibrio Q_BE = F / (P − V) = 800 unidades (96 000 € de ingresos)', plotH: 'Coste-volumen-beneficio [k€]', rev: 'Ingresos TR', cost: 'Coste TC', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (96 k€)' },
};
