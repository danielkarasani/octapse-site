// Bosnian (bs) strings of <DomainDiagrams /> on /demo: tabs and the labels drawn in the SVGs. Drafted by Claude.
// Informal "ti"; decimal comma, a space before % and a dot between thousands; terms from octapse-translations
// glossary/bs.md and src/i18n/GLOSSARY.md. Labels kept about as short as the English.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Odaberi dijagram po oblasti',
  tabs: {
    control: { label: 'Upravljanje', cmp: 'Uporedi ζ = 0,70', file: 'PID-Loop.ink.svg: shema regulacijske petlje i odziv na skok', base: 'Polazno ζ = 0,35 (Mp 30,9 % · ts 4,57 s)', cmpSt: 'Poređenje ζ = 0,35 i ζ = 0,70 (Mp 4,6 % · ts 2,29 s)' },
    energy: { label: 'Energetika', cmp: 'Uporedi rezanje vrha (BESS)', file: 'Microgrid-Dispatch.ink.svg: 24-satni dispečing FN + BESS', base: 'Vrh FN 108 kW · večernji vrh opterećenja 95 kW', cmpSt: 'BESS ograničava neto uvoz na 62 kW (−34,7 % vršne potražnje)' },
    mech: { label: 'Mašinstvo', cmp: 'Uporedi +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: prosta greda, dijagram sila i moment savijanja', base: 'Kontinuirano opterećenje w = 12 kN/m · Mmax = 54,0 kN·m u sredini raspona', cmpSt: 'Kombinovano opterećenje +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Industrija', cmp: 'Uporedi Kaizen balansiranje', file: 'Line-Balance-VSM.ink.svg: takt montaže i grafikon uskog grla', base: 'Efikasnost linije E = 72,6 % · usko grlo S3 (54 s)', cmpSt: 'Kaizen balansiranje: maks. 43 s < takt · E = 91,2 %' },
    econ: { label: 'Ekonomija', cmp: 'Uporedi −15 % var. troška', file: 'Market-BreakEven.ink.svg: prag rentabilnosti troškovi–obim–dobit', base: 'Polazni prag rentabilnosti Q = 800 jedinica (96,0 hilj. €)', cmpSt: '−15 % var. troška spušta prag rentabilnosti na 661 jedinicu (−17,4 %)' },
  },
  annotations: 'Napomene',
  grid: 'Mreža',
  ctrl: { aria: 'Blok-dijagram zatvorene PID regulacijske petlje i tačne krive odziva na skok drugog reda', controller: 'PID regulator', plant: 'Objekat G(s)', stepH: 'Odziv na skok (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (polazno)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'pojas ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6 % · ts = 2,29 s' },
  energy: { aria: 'Jednopolna shema mikromreže i 24-satne krive fotonaponske proizvodnje, opterećenja i rezanja vršnog opterećenja baterijom', pv: 'FN polje', inverter: 'Invertor', inverterSub: 'η = 96,4 %', bus: 'Sabirnica 400 V AC', busSub: '50 Hz · 3 faze', load: 'Opterećenje objekta', loadSub: 'Osnova 32 · vrh 95 kW', bess: 'BESS 240 kWh · rezanje vrha 80 kW', plotH: '24-satni dispečing snage [kW]', legPv: 'Proizvodnja FN', legLoad: 'Opterećenje', legCap: 'Granica uvoza BESS (62 kW)', pvPeak: 'Vrh FN 108 kW', peak: 'Vrh 95 kW', cap: 'Granica 62 kW (−34,7 %)' },
  mech: { aria: 'Dijagram opterećenja proste grede i parabolični dijagram momenta savijanja', span: 'Raspon L = 6,0 m', plotH: 'Moment savijanja M(x) [kN·m]', legUdl: 'Samo kont. opt.', legCmp: 'Kont. opt. + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Tok montažne linije s pet stanica i balans vremena ciklusa stanica u odnosu na takt od 45 sekundi', st: ['S1 Rezanje', 'S2 Varenje', 'S3 Montaža', 'S4 Ožičenje', 'S5 Kontrola'], bottle: '54 s · usko gr.', demand: 'Potražnja: 80 jedinica/h · takt = 45 s · sadržaj rada = 196 s', plotH: 'Vrijeme ciklusa stanice naspram takta [s]', legBase: 'Polazno (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Balansirano: maks. 43 s < takt' },
  econ: { aria: 'Grafikon praga rentabilnosti troškovi–obim–dobit s ukupnim prihodom naspram polaznog i optimizovanog ukupnog troška', fixed: 'Fiksni trošak F', fixedSub: '40.000 € / kvartal', price: 'Cijena po jedinici P', priceSub: '120 € / jedinica', variable: 'Varijabilni trošak V', variableSub: '70 €/j · marža 50 €/j', be: 'Prag rentabilnosti Q_BE = F / (P − V) = 800 jedinica (prihod 96.000 €)', plotH: 'Troškovi–obim–dobit [hilj. €]', rev: 'Prihod TR', cost: 'Trošak TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [j]', beAnn: 'Q_BE = 800 (96 hilj. €)', beCmp: 'Q\'_BE = 661 (79,3 hilj. €)' },
};
