// Swiss German (Schwiizerdütsch) labels of <DomainDiagrams /> (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Address: informal "du". Decimal comma as in German, ’ between thousands as in Switzerland.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Fachdiagramm wähle',
  tabs: {
    control: { label: 'Regelig', cmp: 'Vergliich ζ = 0,70', file: 'PID-Loop.ink.svg: Schema vom Regelkreis & Sprungantwort', base: 'Basis ζ = 0,35 (Mp 30,9 % · ts 4,57 s)', cmpSt: 'Vergliich ζ = 0,35 mit ζ = 0,70 (Mp 4,6 % · ts 2,29 s)' },
    energy: { label: 'Energie', cmp: 'Vergliich BESS-Kappig', file: 'Microgrid-Dispatch.ink.svg: 24-h-Iisatzplan vo PV + BESS', base: 'PV-Spitze 108 kW · Lastspitze am Abig 95 kW', cmpSt: 'BESS begränzt de Netzbezug uf 62 kW (−34,7 % Spitzelast)' },
    mech: { label: 'Mechanik', cmp: 'Vergliich +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: Eifeldträger, Freikörperbild & Biegemoment', base: 'Streckelast w = 12 kN/m · Mmax = 54,0 kN·m i de Feldmitti', cmpSt: 'Kombinierti Last +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Produktion', cmp: 'Vergliich Kaizen-Abgliich', file: 'Line-Balance-VSM.ink.svg: Montagetakt & Engpassdiagramm', base: 'Linieeffizienz E = 72,6 % · Engpass S3 (54 s)', cmpSt: 'Kaizen-Abgliich: max. 43 s < Takt · E = 91,2 %' },
    econ: { label: 'Wirtschaft', cmp: 'Vergliich −15 % var. Choschte', file: 'Market-BreakEven.ink.svg: Break-even us Choschte, Mängi und Gwünn', base: 'Break-even im Basisfall Q = 800 Stück (96,0 k€)', cmpSt: '−15 % var. Choschte sänked de Break-even uf 661 Stück (−17,4 %)' },
  },
  annotations: 'Aamerkige',
  grid: 'Raster',
  ctrl: { aria: 'Blockschaltbild vo emne gschlossne PID-Regelkreis und exakti Sprungantworte zwöiter Ornig', controller: 'PID-Regler', plant: 'Strecki G(s)', stepH: 'Sprungantwort (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (Basis)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: '±2-%-Band', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6 % · ts = 2,29 s' },
  energy: { aria: 'Einpoligs Schaltbild vom Microgrid und 24-Stunde-Kurve für PV-Erzügig, Last und Kappig vo de Lastspitze dur d Batterie', pv: 'PV-Aalag', inverter: 'Wächselrichter', inverterSub: 'η = 96,4 %', bus: '400-V-AC-Bus', busSub: '50 Hz · 3-phasig', load: 'Verbruucher', loadSub: 'Grund 32 · Spitze 95 kW', bess: 'BESS 240 kWh · 80 kW Spitzekappig', plotH: '24-h-Leistigsiisatz [kW]', legPv: 'PV-Ertrag', legLoad: 'Last', legCap: 'BESS-Bezugsgränze (62 kW)', pvPeak: 'PV-Spitze 108 kW', peak: 'Spitze 95 kW', cap: 'Gränze 62 kW (−34,7 %)' },
  mech: { aria: 'Lastbild vo emne Eifeldträger und parabelförmige Verlauf vom Biegemoment', span: 'Spannwiiti L = 6,0 m', plotH: 'Biegemoment M(x) [kN·m]', legUdl: 'nur w', legCmp: 'w + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Ablauf vo enere Montagelinie mit füf Statione und Abgliich vo de Zykluszite gäge en Takt vo 45 Sekunde', st: ['S1 Zueschnitt', 'S2 Schweisse', 'S3 Montage', 'S4 Kabel', 'S5 QS'], bottle: '54 s · Engpass', demand: 'Bedarf: 80 Stück/h · Takt = 45 s · Arbetsinhalt = 196 s', plotH: 'Zykluszit gäge Takt [s]', legBase: 'Basis (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Abgliche: max. 43 s < Takt' },
  econ: { aria: 'Break-even-Diagramm us Choschte, Mängi und Gwünn: Gsamterlös gäge Gsamtchoschte im Basisfall und optimiert', fixed: 'Fixchoschte F', fixedSub: '40’000 € / Quartal', price: 'Stückpriis P', priceSub: '120 € / Stück', variable: 'Variabli Choschte V', variableSub: '70 €/Stk · Marge 50 €/Stk', be: 'Break-even Q_BE = F / (P − V) = 800 Stück (96’000 € Erlös)', plotH: 'Choschte, Mängi, Gwünn [k€]', rev: 'Erlös TR', cost: 'Choschte TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [St]', beAnn: 'Q_BE = 800 (96 k€)', beCmp: 'Q\'_BE = 661 (79,3 k€)' },
};
