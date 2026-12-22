// Swiss German (Schwiizerdütsch) labels of <DomainDiagrams /> (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Address: informal "du". Decimal comma as in German, ’ between thousands as in Switzerland.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Fachdiagramm wähle',
  tabs: {
    control: { label: 'Regelig', file: 'PID-Loop.svg: Schema vom Regelkreis & Sprungantwort', base: 'Basis ζ = 0,35 (Mp 30,9 % · ts 4,57 s)' },
    energy: { label: 'Energie', file: 'Microgrid-Dispatch.svg: 24-h-Iisatzplan vo PV + BESS', base: 'PV-Spitze 108 kW · Lastspitze am Abig 95 kW' },
    mech: { label: 'Mechanik', file: 'Beam-SFD-BMD.svg: Eifeldträger, Freikörperbild & Biegemoment', base: 'Streckelast w = 12 kN/m · Mmax = 54,0 kN·m i de Feldmitti' },
    ind: { label: 'Produktion', file: 'Line-Balance-VSM.svg: Montagetakt & Engpassdiagramm', base: 'Linieeffizienz E = 72,6 % · Engpass S3 (54 s)' },
    econ: { label: 'Wirtschaft', file: 'Market-BreakEven.svg: Break-even us Choschte, Mängi und Gwünn', base: 'Break-even im Basisfall Q = 800 Stück (96,0 k€)' },
  },
  annotations: 'Aamerkige',
  grid: 'Raster',
  ctrl: { aria: 'Blockschaltbild vo emne gschlossne PID-Regelkreis und exakti Sprungantworte zwöiter Ornig', controller: 'PID-Regler', plant: 'Strecki G(s)', stepH: 'Sprungantwort (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (Basis)', y1: '1,0', y05: '0,5', band: '±2-%-Band', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s' },
  energy: { aria: 'Einpoligs Schaltbild vom Microgrid und 24-Stunde-Kurve für PV-Erzügig und Last', pv: 'PV-Aalag', inverter: 'Wächselrichter', inverterSub: 'η = 96,4 %', bus: '400-V-AC-Bus', busSub: '50 Hz · 3-phasig', load: 'Verbruucher', loadSub: 'Grund 32 · Spitze 95 kW', bess: 'BESS 240 kWh · 80 kW Spitzekappig', plotH: '24-h-Leistigsiisatz [kW]', legPv: 'PV-Ertrag', legLoad: 'Last', pvPeak: 'PV-Spitze 108 kW', peak: 'Spitze 95 kW' },
  mech: { aria: 'Lastbild vo emne Eifeldträger und parabelförmige Verlauf vom Biegemoment', span: 'Spannwiiti L = 6,0 m', plotH: 'Biegemoment M(x) [kN·m]', legUdl: 'nur w', mmax: 'Mmax = 54,0 kN·m' },
  ind: { aria: 'Ablauf vo enere Montagelinie mit füf Statione und Abgliich vo de Zykluszite gäge en Takt vo 45 Sekunde', st: ['S1 Zueschnitt', 'S2 Schweisse', 'S3 Montage', 'S4 Kabel', 'S5 QS'], bottle: '54 s · Engpass', demand: 'Bedarf: 80 Stück/h · Takt = 45 s · Arbetsinhalt = 196 s', plotH: 'Zykluszit gäge Takt [s]', legBase: 'Basis (E = 72,6 %)' },
  econ: { aria: 'Break-even-Diagramm us Choschte, Mängi und Gwünn: Gsamterlös gäge Gsamtchoschte', fixed: 'Fixchoschte F', fixedSub: '40’000 € / Quartal', price: 'Stückpriis P', priceSub: '120 € / Stück', variable: 'Variabli Choschte V', variableSub: '70 €/Stk · Marge 50 €/Stk', be: 'Break-even Q_BE = F / (P − V) = 800 Stück (96’000 € Erlös)', plotH: 'Choschte, Mängi, Gwünn [k€]', rev: 'Erlös TR', cost: 'Choschte TC', axQ: 'Q [St]', beAnn: 'Q_BE = 800 (96 k€)' },
};
