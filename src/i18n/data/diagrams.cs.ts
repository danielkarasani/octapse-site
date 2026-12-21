// Czech (cs) strings of <DomainDiagrams /> on /demo: tabs and the labels drawn in the SVGs. Drafted by Claude.
// Informal "ty"; decimal comma, a space before % and between thousands; terms from octapse-translations
// glossary/cs.md and src/i18n/GLOSSARY.md. Labels kept about as short as the English.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Vybrat diagram podle oboru',
  tabs: {
    control: { label: 'Regulace', cmp: 'Porovnat ζ = 0,70', file: 'PID-Loop.ink.svg: schéma regulační smyčky a přechodová charakteristika', base: 'Výchozí ζ = 0,35 (Mp 30,9 % · ts 4,57 s)', cmpSt: 'Porovnání ζ = 0,35 a ζ = 0,70 (Mp 4,6 % · ts 2,29 s)' },
    energy: { label: 'Energetika', cmp: 'Porovnat ořezání špiček BESS', file: 'Microgrid-Dispatch.ink.svg: 24h dispečink FV + BESS', base: 'Špička FV 108 kW · večerní špička zátěže 95 kW', cmpSt: 'BESS omezuje čistý odběr na 62 kW (−34,7 % špičkové poptávky)' },
    mech: { label: 'Mechanika', cmp: 'Porovnat +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: prostý nosník, schéma sil a ohybový moment', base: 'Spojité zatížení w = 12 kN/m · Mmax = 54,0 kN·m uprostřed rozpětí', cmpSt: 'Kombinované zatížení +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Průmysl', cmp: 'Porovnat vyvážení Kaizen', file: 'Line-Balance-VSM.ink.svg: takt montáže a graf úzkého místa', base: 'Účinnost linky E = 72,6 % · úzké místo S3 (54 s)', cmpSt: 'Vyvážení Kaizen: max. 43 s < takt · E = 91,2 %' },
    econ: { label: 'Ekonomie', cmp: 'Porovnat −15 % var. nákladů', file: 'Market-BreakEven.ink.svg: bod zvratu náklady–objem–zisk', base: 'Výchozí bod zvratu Q = 800 jednotek (96,0 tis. €)', cmpSt: '−15 % var. nákladů snižuje bod zvratu na 661 jednotek (−17,4 %)' },
  },
  annotations: 'Popisky',
  grid: 'Mřížka',
  ctrl: { aria: 'Blokové schéma uzavřené regulační smyčky PID a přesné přechodové charakteristiky druhého řádu', controller: 'Regulátor PID', plant: 'Soustava G(s)', stepH: 'Přechodová charakteristika (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (výchozí)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'pásmo ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6 % · ts = 2,29 s' },
  energy: { aria: 'Jednopólové schéma mikrosítě a 24hodinové křivky fotovoltaické výroby, zátěže a ořezání špiček baterií', pv: 'FV pole', inverter: 'Střídač', inverterSub: 'η = 96,4 %', bus: 'Sběrnice 400 V AC', busSub: '50 Hz · 3 fáze', load: 'Zátěž objektu', loadSub: 'Základ 32 · špička 95 kW', bess: 'BESS 240 kWh · ořezání špiček 80 kW', plotH: 'Dispečink výkonu 24 h [kW]', legPv: 'Výroba FV', legLoad: 'Zátěž', legCap: 'Limit odběru BESS (62 kW)', pvPeak: 'Špička FV 108 kW', peak: 'Špička 95 kW', cap: 'Limit 62 kW (−34,7 %)' },
  mech: { aria: 'Schéma zatížení prostého nosníku a parabolický průběh ohybového momentu', span: 'Rozpětí L = 6,0 m', plotH: 'Ohybový moment M(x) [kN·m]', legUdl: 'Jen spojité zat.', legCmp: 'Spojité zat. + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Tok montážní linky s pěti stanovišti a vyvážení časů cyklu vůči taktu 45 sekund', st: ['S1 Řezání', 'S2 Sváření', 'S3 Montáž', 'S4 Kabeláž', 'S5 Kontrola'], bottle: '54 s · úzké m.', demand: 'Poptávka: 80 jednotek/h · takt = 45 s · pracnost = 196 s', plotH: 'Čas cyklu stanoviště vs. takt [s]', legBase: 'Výchozí (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Vyváženo: max. 43 s < takt' },
  econ: { aria: 'Graf bodu zvratu náklady–objem–zisk s celkovými tržbami oproti výchozím a optimalizovaným celkovým nákladům', fixed: 'Fixní náklady F', fixedSub: '40 000 € / čtvrtletí', price: 'Jednotková cena P', priceSub: '120 € / jednotka', variable: 'Variabilní náklady V', variableSub: '70 €/j · marže 50 €/j', be: 'Bod zvratu Q_BE = F / (P − V) = 800 jednotek (tržby 96 000 €)', plotH: 'Náklady–objem–zisk [tis. €]', rev: 'Tržby TR', cost: 'Náklady TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [j]', beAnn: 'Q_BE = 800 (96 tis. €)', beCmp: 'Q\'_BE = 661 (79,3 tis. €)' },
};
