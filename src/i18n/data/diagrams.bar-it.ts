// South Tyrolean (Südtirolerisch) labels of the field diagrams (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Address: informal "du". Technical labels stay close to the German ones, numbers with decimal comma.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Fachdiagramm wähln',
  tabs: {
    control: { label: 'Regelung', cmp: 'Vergleich ζ = 0,70', file: 'PID-Loop.ink.svg: Schema des Regelkreises & Sprungantwort', base: 'Basis ζ = 0,35 (Mp 30,9 % · ts 4,57 s)', cmpSt: 'Vergleich ζ = 0,35 mit ζ = 0,70 (Mp 4,6 % · ts 2,29 s)' },
    energy: { label: 'Energie', cmp: 'Vergleich BESS-Kappung', file: 'Microgrid-Dispatch.ink.svg: 24-h-Einsatzplan von PV + BESS', base: 'PV-Spitze 108 kW · Lastspitze am Abend 95 kW', cmpSt: 'BESS begrenzt den Netzbezug auf 62 kW (−34,7 % Spitzenlast)' },
    mech: { label: 'Mechanik', cmp: 'Vergleich +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: Einfeldträger, Freikörperbild & Biegemoment', base: 'Streckenlast w = 12 kN/m · Mmax = 54,0 kN·m in Feldmitte', cmpSt: 'Kombinierte Last +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Produktion', cmp: 'Vergleich Kaizen-Abgleich', file: 'Line-Balance-VSM.ink.svg: Montagetakt & Engpassdiagramm', base: 'Linieneffizienz E = 72,6 % · Engpass S3 (54 s)', cmpSt: 'Kaizen-Abgleich: max. 43 s < Takt · E = 91,2 %' },
    econ: { label: 'Wirtschaft', cmp: 'Vergleich −15 % var. Kosten', file: 'Market-BreakEven.ink.svg: Break-even aus Kosten, Menge und Gewinn', base: 'Break-even im Basisfall Q = 800 Stück (96,0 k€)', cmpSt: '−15 % var. Kosten senken den Break-even auf 661 Stück (−17,4 %)' },
  },
  annotations: 'Anmerkungen',
  grid: 'Raster',
  ctrl: { aria: 'Blockschaltbild eines geschlossenen PID-Regelkreises und exakte Sprungantworten zweiter Ordnung', controller: 'PID-Regler', plant: 'Strecke G(s)', stepH: 'Sprungantwort (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (Basis)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: '±2-%-Band', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6 % · ts = 2,29 s' },
  energy: { aria: 'Einpoliges Schaltbild des Microgrids und 24-Stunden-Kurven fir PV-Erzeugung, Last und Kappung der Lastspitzen durch die Batterie', pv: 'PV-Anlage', inverter: 'Wechselrichter', inverterSub: 'η = 96,4 %', bus: '400-V-AC-Bus', busSub: '50 Hz · 3-phasig', load: 'Verbraucher', loadSub: 'Grund 32 · Spitze 95 kW', bess: 'BESS 240 kWh · 80 kW Spitzenkappung', plotH: '24-h-Leistungseinsatz [kW]', legPv: 'PV-Ertrag', legLoad: 'Last', legCap: 'BESS-Bezugsgrenze (62 kW)', pvPeak: 'PV-Spitze 108 kW', peak: 'Spitze 95 kW', cap: 'Grenze 62 kW (−34,7 %)' },
  mech: { aria: 'Lastbild eines Einfeldträgers und parabelförmiger Verlauf des Biegemoments', span: 'Spannweite L = 6,0 m', plotH: 'Biegemoment M(x) [kN·m]', legUdl: 'nur w', legCmp: 'w + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Ablauf einer Montagelinie mit fünf Stationen und Abgleich der Zykluszeiten gegen einen Takt von 45 Sekunden', st: ['S1 Zuschnitt', 'S2 Schweißen', 'S3 Montage', 'S4 Kabel', 'S5 QS'], bottle: '54 s · Engpass', demand: 'Bedarf: 80 Stück/h · Takt = 45 s · Arbeitsinhalt = 196 s', plotH: 'Zykluszeit gegen Takt [s]', legBase: 'Basis (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Abgeglichen: max. 43 s < Takt' },
  econ: { aria: 'Break-even-Diagramm aus Kosten, Menge und Gewinn: Gesamterlös gegen Gesamtkosten im Basisfall und optimiert', fixed: 'Fixkosten F', fixedSub: '40.000 € / Quartal', price: 'Stückpreis P', priceSub: '120 € / Stück', variable: 'Variable Kosten V', variableSub: '70 €/Stk · Marge 50 €/Stk', be: 'Break-even Q_BE = F / (P − V) = 800 Stück (96.000 € Erlös)', plotH: 'Kosten, Menge, Gewinn [k€]', rev: 'Erlös TR', cost: 'Kosten TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [St]', beAnn: 'Q_BE = 800 (96 k€)', beCmp: 'Q\'_BE = 661 (79,3 k€)' },
};
