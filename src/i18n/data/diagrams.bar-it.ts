// South Tyrolean (Südtirolerisch) labels of the field diagrams (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Address: informal "du". Technical labels stay close to the German ones, numbers with decimal comma.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Fachdiagramm wähln',
  tabs: {
    control: { label: 'Regelung', file: 'PID-Loop.svg: Schema des Regelkreises & Sprungantwort', base: 'Basis ζ = 0,35 (Mp 30,9 % · ts 4,57 s)' },
    energy: { label: 'Energie', file: 'Microgrid-Dispatch.svg: 24-h-Einsatzplan von PV + BESS', base: 'PV-Spitze 108 kW · Lastspitze am Abend 95 kW' },
    mech: { label: 'Mechanik', file: 'Beam-SFD-BMD.svg: Einfeldträger, Freikörperbild & Biegemoment', base: 'Streckenlast w = 12 kN/m · Mmax = 54,0 kN·m in Feldmitte' },
    ind: { label: 'Produktion', file: 'Line-Balance-VSM.svg: Montagetakt & Engpassdiagramm', base: 'Linieneffizienz E = 72,6 % · Engpass S3 (54 s)' },
    econ: { label: 'Wirtschaft', file: 'Market-BreakEven.svg: Break-even aus Kosten, Menge und Gewinn', base: 'Break-even im Basisfall Q = 800 Stück (96,0 k€)' },
  },
  annotations: 'Anmerkungen',
  grid: 'Raster',
  ctrl: { aria: 'Blockschaltbild eines geschlossenen PID-Regelkreises und exakte Sprungantworten zweiter Ordnung', controller: 'PID-Regler', plant: 'Strecke G(s)', stepH: 'Sprungantwort (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (Basis)', y1: '1,0', y05: '0,5', band: '±2-%-Band', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s' },
  energy: { aria: 'Einpoliges Schaltbild des Microgrids und 24-Stunden-Kurven fir PV-Erzeugung und Last', pv: 'PV-Anlage', inverter: 'Wechselrichter', inverterSub: 'η = 96,4 %', bus: '400-V-AC-Bus', busSub: '50 Hz · 3-phasig', load: 'Verbraucher', loadSub: 'Grund 32 · Spitze 95 kW', bess: 'BESS 240 kWh · 80 kW Spitzenkappung', plotH: '24-h-Leistungseinsatz [kW]', legPv: 'PV-Ertrag', legLoad: 'Last', pvPeak: 'PV-Spitze 108 kW', peak: 'Spitze 95 kW' },
  mech: { aria: 'Lastbild eines Einfeldträgers und parabelförmiger Verlauf des Biegemoments', span: 'Spannweite L = 6,0 m', plotH: 'Biegemoment M(x) [kN·m]', legUdl: 'nur w', mmax: 'Mmax = 54,0 kN·m' },
  ind: { aria: 'Ablauf einer Montagelinie mit fünf Stationen und Abgleich der Zykluszeiten gegen einen Takt von 45 Sekunden', st: ['S1 Zuschnitt', 'S2 Schweißen', 'S3 Montage', 'S4 Kabel', 'S5 QS'], bottle: '54 s · Engpass', demand: 'Bedarf: 80 Stück/h · Takt = 45 s · Arbeitsinhalt = 196 s', plotH: 'Zykluszeit gegen Takt [s]', legBase: 'Basis (E = 72,6 %)' },
  econ: { aria: 'Break-even-Diagramm aus Kosten, Menge und Gewinn: Gesamterlös gegen Gesamtkosten', fixed: 'Fixkosten F', fixedSub: '40.000 € / Quartal', price: 'Stückpreis P', priceSub: '120 € / Stück', variable: 'Variable Kosten V', variableSub: '70 €/Stk · Marge 50 €/Stk', be: 'Break-even Q_BE = F / (P − V) = 800 Stück (96.000 € Erlös)', plotH: 'Kosten, Menge, Gewinn [k€]', rev: 'Erlös TR', cost: 'Kosten TC', axQ: 'Q [St]', beAnn: 'Q_BE = 800 (96 k€)' },
};
