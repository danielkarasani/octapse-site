// Croatian (hr) strings of <DomainDiagrams /> on /demo: tabs and the labels drawn in the SVGs. Drafted by Claude.
// Informal "ti"; decimal comma, a space before % and a dot between thousands; terms from octapse-translations
// glossary/hr.md and src/i18n/GLOSSARY.md. Labels kept about as short as the English.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Odaberi dijagram područja',
  tabs: {
    control: { label: 'Regulacija', file: 'PID-Loop.svg: shema regulacijskog kruga i odziv na skokovitu pobudu', base: 'Polazno ζ = 0,35 (Mp 30,9 % · ts 4,57 s)' },
    energy: { label: 'Energetika', file: 'Microgrid-Dispatch.svg: 24-satni raspored FN + BESS', base: 'Vršna snaga FN 108 kW · večernji vrh opterećenja 95 kW' },
    mech: { label: 'Strojarstvo', file: 'Beam-SFD-BMD.svg: prosta greda, dijagram sila i moment savijanja', base: 'Jednoliko opterećenje w = 12 kN/m · Mmax = 54,0 kN·m u sredini raspona' },
    ind: { label: 'Industrija', file: 'Line-Balance-VSM.svg: takt montaže i grafikon uskog grla', base: 'Učinkovitost linije E = 72,6 % · usko grlo S3 (54 s)' },
    econ: { label: 'Ekonomija', file: 'Market-BreakEven.svg: prag rentabilnosti trošak–obujam–dobit', base: 'Polazni prag rentabilnosti Q = 800 jedinica (96,0 tis. €)' },
  },
  annotations: 'Oznake',
  grid: 'Mreža',
  ctrl: { aria: 'Blok-dijagram zatvorenog PID regulacijskog kruga i točne krivulje odziva sustava drugog reda na skokovitu pobudu', controller: 'PID regulator', plant: 'Proces G(s)', stepH: 'Odziv na skokovitu pobudu (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (polazno)', y1: '1,0', y05: '0,5', band: 'pojas ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s' },
  energy: { aria: 'Jednopolna shema mikromreže i 24-satne krivulje fotonaponske proizvodnje i opterećenja', pv: 'FN polje', inverter: 'Izmjenjivač', inverterSub: 'η = 96,4 %', bus: 'Sabirnica 400 V AC', busSub: '50 Hz · 3 faze', load: 'Opterećenje objekta', loadSub: 'Osnovno 32 · vrh 95 kW', bess: 'BESS 240 kWh · rezanje vrha 80 kW', plotH: 'Raspored snage 24 h [kW]', legPv: 'Proizvodnja FN', legLoad: 'Opterećenje', pvPeak: 'Vrh FN 108 kW', peak: 'Vrh 95 kW' },
  mech: { aria: 'Dijagram opterećenja proste grede i parabolični dijagram momenta savijanja', span: 'Raspon L = 6,0 m', plotH: 'Moment savijanja M(x) [kN·m]', legUdl: 'Samo jednoliko opt.', mmax: 'Mmax = 54,0 kN·m' },
  ind: { aria: 'Tok montažne linije s pet radnih mjesta i uravnoteženje vremena ciklusa prema taktu od 45 sekundi', st: ['S1 Rezanje', 'S2 Zavarivanje', 'S3 Montaža', 'S4 Ožičenje', 'S5 Kontrola'], bottle: '54 s · usko grlo', demand: 'Potražnja: 80 jedinica/h · takt = 45 s · sadržaj rada = 196 s', plotH: 'Vrijeme ciklusa mjesta prema taktu [s]', legBase: 'Polazno (E = 72,6 %)' },
  econ: { aria: 'Grafikon praga rentabilnosti trošak–obujam–dobit s ukupnim prihodom prema ukupnom trošku', fixed: 'Fiksni trošak F', fixedSub: '40.000 € / tromj.', price: 'Jedinična cijena P', priceSub: '120 € / jedinica', variable: 'Varijabilni trošak V', variableSub: '70 €/j · marža 50 €/j', be: 'Prag rentabilnosti Q_BE = F / (P − V) = 800 jedinica (prihod 96.000 €)', plotH: 'Trošak–obujam–dobit [tis. €]', rev: 'Prihod TR', cost: 'Trošak TC', axQ: 'Q [j]', beAnn: 'Q_BE = 800 (96 tis. €)' },
};
