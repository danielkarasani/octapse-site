// Strings of <DomainDiagrams /> (inside <Workspace /> on /demo) in every language (src/i18n/index.ts): the five
// field diagrams, their tab texts (demo.ts copies `cmp`, `file`, `base` and `cmpSt` of the selected tab into the
// toolbar and footer) and the labels drawn in the SVGs. Symbols, units and pure numbers stay in the component;
// labels with a decimal number are here, with a decimal comma in German, Italian and Albanian. Labels must stay about as
// short as the English: they sit at fixed places in a 680 × 300 drawing. Diagram file names stay the same.
import type { Dict } from '../index';
import { diagrams as diagrams_fr } from '../data/diagrams.fr';
import { diagrams as diagrams_es } from '../data/diagrams.es';
import { diagrams as diagrams_pt } from '../data/diagrams.pt';
import { diagrams as diagrams_pl } from '../data/diagrams.pl';
import { diagrams as diagrams_cs } from '../data/diagrams.cs';
import { diagrams as diagrams_tr } from '../data/diagrams.tr';
import { diagrams as diagrams_ja } from '../data/diagrams.ja';
import { diagrams as diagrams_ru } from '../data/diagrams.ru';
import { diagrams as diagrams_uk } from '../data/diagrams.uk';
import { diagrams as diagrams_sr } from '../data/diagrams.sr';
import { diagrams as diagrams_hr } from '../data/diagrams.hr';
import { diagrams as diagrams_bs } from '../data/diagrams.bs';
import { diagrams as diagrams_gsw } from '../data/diagrams.gsw';
import { diagrams as diagrams_barit } from '../data/diagrams.bar-it';

export type Tab = { label: string; cmp: string; file: string; base: string; cmpSt: string };
export type Diagrams = {
  seg: string;
  tabs: Record<'control' | 'energy' | 'mech' | 'ind' | 'econ', Tab>;
  annotations: string;
  grid: string;
  ctrl: { aria: string; controller: string; plant: string; stepH: string; legBase: string; legCmp: string; y1: string; y05: string; band: string; mp: string; ts: string; cmp: string };
  energy: { aria: string; pv: string; inverter: string; inverterSub: string; bus: string; busSub: string; load: string; loadSub: string; bess: string; plotH: string; legPv: string; legLoad: string; legCap: string; pvPeak: string; peak: string; cap: string };
  mech: { aria: string; span: string; plotH: string; legUdl: string; legCmp: string; mmax: string; mmaxCmp: string };
  ind: { aria: string; st: [string, string, string, string, string]; bottle: string; demand: string; plotH: string; legBase: string; legCmp: string; balanced: string };
  econ: { aria: string; fixed: string; fixedSub: string; price: string; priceSub: string; variable: string; variableSub: string; be: string; plotH: string; rev: string; cost: string; tcCmp: string; axQ: string; beAnn: string; beCmp: string };
};

export const diagrams: Dict<Diagrams> = {
  en: {
    seg: 'Choose field diagram',
    tabs: {
      control: { label: 'Control', cmp: 'Compare ζ = 0.70', file: 'PID-Loop.ink.svg: Control systems schematic & step response', base: 'Baseline ζ = 0.35 (Mp 30.9% · ts 4.57 s)', cmpSt: 'Comparing ζ = 0.35 vs ζ = 0.70 (Mp 4.6% · ts 2.29 s)' },
      energy: { label: 'Energy', cmp: 'Compare BESS shaving', file: 'Microgrid-Dispatch.ink.svg: 24h PV + BESS dispatch plot', base: 'PV peak 108 kW · evening load peak 95 kW', cmpSt: 'BESS caps net import at 62 kW (−34.7% peak demand)' },
      mech: { label: 'Mechanical', cmp: 'Compare +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: Simply supported beam FBD & bending moment', base: 'UDL w = 12 kN/m · Mmax = 54.0 kN·m at midspan', cmpSt: 'Combined load +P = 24 kN · Mmax = 90.0 kN·m' },
      ind: { label: 'Industrial', cmp: 'Compare Kaizen balance', file: 'Line-Balance-VSM.ink.svg: Assembly takt & bottleneck chart', base: 'Line efficiency E = 72.6% · bottleneck S3 (54 s)', cmpSt: 'Kaizen rebalance: max 43 s < Takt · E = 91.2%' },
      econ: { label: 'Economics', cmp: 'Compare −15% var. cost', file: 'Market-BreakEven.ink.svg: Cost-volume-profit break-even', base: 'Baseline break-even Q = 800 units (€96.0k)', cmpSt: '−15% var. cost cuts break-even to 661 units (−17.4%)' },
    },
    annotations: 'Annotations',
    grid: 'Grid',
    ctrl: { aria: 'Closed-loop PID control block diagram and exact second-order step-response curves', controller: 'PID Controller', plant: 'Plant G(s)', stepH: 'Step Response (ωn = 2.5 rad/s)', legBase: 'ζ = 0.35 (baseline)', legCmp: 'ζ = 0.70', y1: '1.0', y05: '0.5', band: '±2% band', mp: 'Mp = 30.9% (tp = 1.34 s)', ts: 'ts(2%) = 4.57 s', cmp: 'ζ = 0.70: Mp = 4.6% · ts = 2.29 s' },
    energy: { aria: 'Microgrid single-line diagram and 24 hour photovoltaic generation, load, and battery peak shaving curves', pv: 'PV Array', inverter: 'Inverter', inverterSub: 'η = 96.4%', bus: '400 V AC Bus', busSub: '50 Hz · 3-phase', load: 'Facility Load', loadSub: 'Base 32 · Peak 95 kW', bess: 'BESS 240 kWh · 80 kW peak shave', plotH: '24h Power Dispatch [kW]', legPv: 'PV output', legLoad: 'Load', legCap: 'BESS import cap (62 kW)', pvPeak: 'PV peak 108 kW', peak: 'Peak 95 kW', cap: 'Cap 62 kW (−34.7%)' },
    mech: { aria: 'Simply supported beam load diagram and parabolic bending moment diagram', span: 'Span L = 6.0 m', plotH: 'Bending Moment M(x) [kN·m]', legUdl: 'UDL only', legCmp: 'UDL + P (24 kN)', mmax: 'Mmax = 54.0 kN·m', mmaxCmp: '+P: Mmax = 90.0 kN·m' },
    ind: { aria: 'Five-station assembly line flow and workstation cycle-time balance against 45 second takt time', st: ['S1 Cut', 'S2 Weld', 'S3 Assy', 'S4 Wire', 'S5 QC'], bottle: '54 s · bottle.', demand: 'Demand: 80 units/h · Takt = 45 s · Work content = 196 s', plotH: 'Station Cycle Time vs Takt [s]', legBase: 'Baseline (E = 72.6%)', legCmp: 'Kaizen (E = 91.2%)', balanced: 'Balanced: max 43 s < Takt' },
    econ: { aria: 'Cost volume profit break-even chart showing total revenue versus baseline and optimized total cost', fixed: 'Fixed Cost F', fixedSub: '€40,000 / qtr', price: 'Unit Price P', priceSub: '€120 / unit', variable: 'Variable Cost V', variableSub: '€70/u · margin €50/u', be: 'Break-even Q_BE = F / (P − V) = 800 units (€96,000 revenue)', plotH: 'Cost-Volume-Profit [k€]', rev: 'Revenue TR', cost: 'Cost TC', tcCmp: 'TC (−15% V)', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (€96k)', beCmp: 'Q\'_BE = 661 (€79.3k)' },
  },
  de: {
    seg: 'Fachdiagramm wählen',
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
    energy: { aria: 'Einpoliges Schaltbild des Microgrids und 24-Stunden-Kurven für PV-Erzeugung, Last und Kappung der Lastspitzen durch die Batterie', pv: 'PV-Anlage', inverter: 'Wechselrichter', inverterSub: 'η = 96,4 %', bus: '400-V-AC-Bus', busSub: '50 Hz · 3-phasig', load: 'Verbraucher', loadSub: 'Grund 32 · Spitze 95 kW', bess: 'BESS 240 kWh · 80 kW Spitzenkappung', plotH: '24-h-Leistungseinsatz [kW]', legPv: 'PV-Ertrag', legLoad: 'Last', legCap: 'BESS-Bezugsgrenze (62 kW)', pvPeak: 'PV-Spitze 108 kW', peak: 'Spitze 95 kW', cap: 'Grenze 62 kW (−34,7 %)' },
    mech: { aria: 'Lastbild eines Einfeldträgers und parabelförmiger Verlauf des Biegemoments', span: 'Spannweite L = 6,0 m', plotH: 'Biegemoment M(x) [kN·m]', legUdl: 'nur w', legCmp: 'w + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
    ind: { aria: 'Ablauf einer Montagelinie mit fünf Stationen und Abgleich der Zykluszeiten gegen einen Takt von 45 Sekunden', st: ['S1 Zuschnitt', 'S2 Schweißen', 'S3 Montage', 'S4 Kabel', 'S5 QS'], bottle: '54 s · Engpass', demand: 'Bedarf: 80 Stück/h · Takt = 45 s · Arbeitsinhalt = 196 s', plotH: 'Zykluszeit gegen Takt [s]', legBase: 'Basis (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Abgeglichen: max. 43 s < Takt' },
    econ: { aria: 'Break-even-Diagramm aus Kosten, Menge und Gewinn: Gesamterlös gegen Gesamtkosten im Basisfall und optimiert', fixed: 'Fixkosten F', fixedSub: '40.000 € / Quartal', price: 'Stückpreis P', priceSub: '120 € / Stück', variable: 'Variable Kosten V', variableSub: '70 €/Stk · Marge 50 €/Stk', be: 'Break-even Q_BE = F / (P − V) = 800 Stück (96.000 € Erlös)', plotH: 'Kosten, Menge, Gewinn [k€]', rev: 'Erlös TR', cost: 'Kosten TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [St]', beAnn: 'Q_BE = 800 (96 k€)', beCmp: 'Q\'_BE = 661 (79,3 k€)' },
  },
  it: {
    seg: 'Scegli il diagramma di settore',
    tabs: {
      control: { label: 'Controllo', cmp: 'Confronta ζ = 0,70', file: 'PID-Loop.ink.svg: schema di controllo e risposta al gradino', base: 'Base ζ = 0,35 (Mp 30,9% · ts 4,57 s)', cmpSt: 'Confronto tra ζ = 0,35 e ζ = 0,70 (Mp 4,6% · ts 2,29 s)' },
      energy: { label: 'Energia', cmp: 'Confronta taglio picchi BESS', file: 'Microgrid-Dispatch.ink.svg: dispacciamento FV + BESS sulle 24 h', base: 'Picco FV 108 kW · picco di carico serale 95 kW', cmpSt: 'Il BESS limita il prelievo dalla rete a 62 kW (−34,7% di picco)' },
      mech: { label: 'Meccanica', cmp: 'Confronta +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: trave appoggiata, corpo libero e momento flettente', base: 'Carico distribuito w = 12 kN/m · Mmax = 54,0 kN·m in mezzeria', cmpSt: 'Carico combinato +P = 24 kN · Mmax = 90,0 kN·m' },
      ind: { label: 'Produzione', cmp: 'Confronta bilanciamento Kaizen', file: 'Line-Balance-VSM.ink.svg: takt di montaggio e collo di bottiglia', base: 'Efficienza di linea E = 72,6% · collo di bottiglia S3 (54 s)', cmpSt: 'Ribilanciamento Kaizen: max 43 s < takt · E = 91,2%' },
      econ: { label: 'Economia', cmp: 'Confronta −15% costo var.', file: 'Market-BreakEven.ink.svg: pareggio costi-volumi-profitti', base: 'Pareggio di base Q = 800 unità (96,0 k€)', cmpSt: 'Con −15% di costo var. il pareggio scende a 661 unità (−17,4%)' },
    },
    annotations: 'Annotazioni',
    grid: 'Griglia',
    ctrl: { aria: 'Schema a blocchi di un controllo PID ad anello chiuso e curve esatte di risposta al gradino del secondo ordine', controller: 'Regolatore PID', plant: 'Processo G(s)', stepH: 'Risposta al gradino (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (base)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'banda ±2%', mp: 'Mp = 30,9% (tp = 1,34 s)', ts: 'ts(2%) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6% · ts = 2,29 s' },
    energy: { aria: 'Schema unifilare della microrete e curve sulle 24 ore di produzione fotovoltaica, carico e taglio dei picchi con la batteria', pv: 'Campo FV', inverter: 'Inverter', inverterSub: 'η = 96,4%', bus: 'Bus 400 V AC', busSub: '50 Hz · trifase', load: 'Carico utenza', loadSub: 'Base 32 · picco 95 kW', bess: 'BESS 240 kWh · taglio picchi 80 kW', plotH: 'Dispacciamento 24 h [kW]', legPv: 'Uscita FV', legLoad: 'Carico', legCap: 'Limite prelievo BESS (62 kW)', pvPeak: 'Picco FV 108 kW', peak: 'Picco 95 kW', cap: 'Limite 62 kW (−34,7%)' },
    mech: { aria: 'Schema dei carichi di una trave appoggiata e diagramma parabolico del momento flettente', span: 'Luce L = 6,0 m', plotH: 'Momento flettente M(x) [kN·m]', legUdl: 'solo w', legCmp: 'w + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
    ind: { aria: 'Flusso di una linea di montaggio a cinque stazioni e bilanciamento dei tempi ciclo rispetto a un takt di 45 secondi', st: ['S1 Taglio', 'S2 Saldatura', 'S3 Montaggio', 'S4 Cablaggio', 'S5 CQ'], bottle: '54 s · strozz.', demand: 'Domanda: 80 unità/h · takt = 45 s · contenuto di lavoro = 196 s', plotH: 'Tempo ciclo per stazione vs takt [s]', legBase: 'Base (E = 72,6%)', legCmp: 'Kaizen (E = 91,2%)', balanced: 'Bilanciata: max 43 s < takt' },
    econ: { aria: 'Grafico di pareggio costi-volumi-profitti con il ricavo totale rispetto al costo totale di base e ottimizzato', fixed: 'Costo fisso F', fixedSub: '40.000 € / trim.', price: 'Prezzo unitario P', priceSub: '120 € / unità', variable: 'Costo variabile V', variableSub: '70 €/u · margine 50 €/u', be: 'Pareggio Q_BE = F / (P − V) = 800 unità (96.000 € di ricavi)', plotH: 'Costi-volumi-profitti [k€]', rev: 'Ricavi TR', cost: 'Costi TC', tcCmp: 'TC (−15% V)', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (96 k€)', beCmp: 'Q\'_BE = 661 (79,3 k€)' },
  },
  sq: {
    seg: 'Zgjidhni diagramin e fushës',
    tabs: {
      control: { label: 'Kontrolli', cmp: 'Krahaso ζ = 0,70', file: 'PID-Loop.ink.svg: skema e kontrollit dhe përgjigjja ndaj shkallës', base: 'Bazë ζ = 0,35 (Mp 30,9% · ts 4,57 s)', cmpSt: 'Krahasim i ζ = 0,35 me ζ = 0,70 (Mp 4,6% · ts 2,29 s)' },
      energy: { label: 'Energjia', cmp: 'Krahaso prerjen me BESS', file: 'Microgrid-Dispatch.ink.svg: shpërndarja PV + BESS për 24 orë', base: 'Piku PV 108 kW · piku i ngarkesës në mbrëmje 95 kW', cmpSt: 'BESS e kufizon marrjen nga rrjeti në 62 kW (−34,7% e pikut)' },
      mech: { label: 'Mekanika', cmp: 'Krahaso +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: tra i mbështetur thjesht, trupi i lirë dhe momenti përkulës', base: 'Ngarkesë e shpërndarë w = 12 kN/m · Mmax = 54,0 kN·m në mes', cmpSt: 'Ngarkesë e kombinuar +P = 24 kN · Mmax = 90,0 kN·m' },
      ind: { label: 'Prodhimi', cmp: 'Krahaso balancimin Kaizen', file: 'Line-Balance-VSM.ink.svg: takti i montimit dhe grafiku i fytit të ngushtë', base: 'Efikasiteti i linjës E = 72,6% · fyt i ngushtë S3 (54 s)', cmpSt: 'Ribalancim Kaizen: maks. 43 s < takt · E = 91,2%' },
      econ: { label: 'Ekonomia', cmp: 'Krahaso −15% kosto var.', file: 'Market-BreakEven.ink.svg: barazimi kosto-vëllim-fitim', base: 'Barazimi bazë Q = 800 njësi (96,0 k€)', cmpSt: 'Me −15% kosto var. barazimi bie në 661 njësi (−17,4%)' },
    },
    annotations: 'Shënime',
    grid: 'Rrjeta',
    ctrl: { aria: 'Skema me blloqe e një kontrolli PID me lak të mbyllur dhe kurbat e sakta të përgjigjes ndaj shkallës të rendit të dytë', controller: 'Rregullatori PID', plant: 'Sistemi G(s)', stepH: 'Përgjigjja ndaj shkallës (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (bazë)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'brezi ±2%', mp: 'Mp = 30,9% (tp = 1,34 s)', ts: 'ts(2%) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6% · ts = 2,29 s' },
    energy: { aria: 'Skema njëvijëshe e mikrorrjetës dhe kurbat 24-orëshe të prodhimit fotovoltaik, të ngarkesës dhe të prerjes së pikut me bateri', pv: 'Fusha PV', inverter: 'Invertori', inverterSub: 'η = 96,4%', bus: 'Zbarra 400 V AC', busSub: '50 Hz · trefazore', load: 'Ngarkesa', loadSub: 'Bazë 32 · pik 95 kW', bess: 'BESS 240 kWh · prerje piku 80 kW', plotH: 'Shpërndarja 24 orë [kW]', legPv: 'Prodhimi PV', legLoad: 'Ngarkesa', legCap: 'Kufiri i marrjes BESS (62 kW)', pvPeak: 'Piku PV 108 kW', peak: 'Piku 95 kW', cap: 'Kufiri 62 kW (−34,7%)' },
    mech: { aria: 'Skema e ngarkesave të një trau të mbështetur thjesht dhe diagrami parabolik i momentit përkulës', span: 'Hapësira L = 6,0 m', plotH: 'Momenti përkulës M(x) [kN·m]', legUdl: 'vetëm w', legCmp: 'w + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
    ind: { aria: 'Rrjedha e një linje montimi me pesë stacione dhe balancimi i kohëve të ciklit kundrejt një takti prej 45 sekondash', st: ['S1 Prerje', 'S2 Saldim', 'S3 Montim', 'S4 Kabllim', 'S5 KC'], bottle: '54 s · fyt', demand: 'Kërkesa: 80 njësi/h · takt = 45 s · puna gjithsej = 196 s', plotH: 'Koha e ciklit për stacion vs takt [s]', legBase: 'Bazë (E = 72,6%)', legCmp: 'Kaizen (E = 91,2%)', balanced: 'Balancuar: maks. 43 s < takt' },
    econ: { aria: 'Grafiku i barazimit kosto-vëllim-fitim me të ardhurat totale kundrejt kostos totale bazë dhe të optimizuar', fixed: 'Kosto fikse F', fixedSub: '40 000 € / tremujor', price: 'Çmimi për njësi P', priceSub: '120 € / njësi', variable: 'Kosto variabël V', variableSub: '70 €/nj. · marzh 50 €/nj.', be: 'Barazimi Q_BE = F / (P − V) = 800 njësi (96 000 € të ardhura)', plotH: 'Kosto-vëllim-fitim [k€]', rev: 'Të ardhurat TR', cost: 'Kosto TC', tcCmp: 'TC (−15% V)', axQ: 'Q [nj]', beAnn: 'Q_BE = 800 (96 k€)', beCmp: 'Q\'_BE = 661 (79,3 k€)' },
  },
  zh: {
    seg: '选择领域图表',
    tabs: {
      control: { label: '控制', cmp: '对比 ζ = 0.70', file: 'PID-Loop.ink.svg：控制系统示意图与阶跃响应', base: '基准 ζ = 0.35（Mp 30.9% · ts 4.57 s）', cmpSt: 'ζ = 0.35 与 ζ = 0.70 对比（Mp 4.6% · ts 2.29 s）' },
      energy: { label: '能源', cmp: '对比储能削峰', file: 'Microgrid-Dispatch.ink.svg：24 小时光伏 + 储能调度图', base: '光伏峰值 108 kW · 傍晚负荷峰值 95 kW', cmpSt: '储能把电网购电限制在 62 kW（峰值需量 −34.7%）' },
      mech: { label: '机械', cmp: '对比 +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg：简支梁受力图与弯矩', base: '均布荷载 w = 12 kN/m · 跨中 Mmax = 54.0 kN·m', cmpSt: '组合荷载 +P = 24 kN · Mmax = 90.0 kN·m' },
      ind: { label: '工业', cmp: '对比 Kaizen 平衡', file: 'Line-Balance-VSM.ink.svg：装配节拍与瓶颈图', base: '产线效率 E = 72.6% · 瓶颈 S3（54 s）', cmpSt: 'Kaizen 重新平衡：全部 ≤ 43 s < 节拍 · E = 91.2%' },
      econ: { label: '经济', cmp: '对比变动成本 −15%', file: 'Market-BreakEven.ink.svg：本量利盈亏平衡', base: '基准盈亏平衡 Q = 800 件（€96.0k）', cmpSt: '变动成本 −15%，盈亏平衡降到 661 件（−17.4%）' },
    },
    annotations: '标注',
    grid: '网格',
    ctrl: { aria: '闭环 PID 控制框图与精确的二阶阶跃响应曲线', controller: 'PID 控制器', plant: '被控对象 G(s)', stepH: '阶跃响应（ωn = 2.5 rad/s）', legBase: 'ζ = 0.35（基准）', legCmp: 'ζ = 0.70', y1: '1.0', y05: '0.5', band: '±2% 带', mp: 'Mp = 30.9% (tp = 1.34 s)', ts: 'ts(2%) = 4.57 s', cmp: 'ζ = 0.70：Mp = 4.6% · ts = 2.29 s' },
    energy: { aria: '微电网单线图，以及 24 小时光伏发电、负荷和电池削峰曲线', pv: '光伏阵列', inverter: '逆变器', inverterSub: 'η = 96.4%', bus: '400 V AC 母线', busSub: '50 Hz · 三相', load: '厂区负荷', loadSub: '基础 32 · 峰值 95 kW', bess: 'BESS 240 kWh · 80 kW 削峰', plotH: '24 小时功率调度 [kW]', legPv: '光伏出力', legLoad: '负荷', legCap: '储能购电上限（62 kW）', pvPeak: '光伏峰值 108 kW', peak: '峰值 95 kW', cap: '上限 62 kW（−34.7%）' },
    mech: { aria: '简支梁荷载图与抛物线形弯矩图', span: '跨度 L = 6.0 m', plotH: '弯矩 M(x) [kN·m]', legUdl: '仅均布荷载', legCmp: '均布 + P（24 kN）', mmax: 'Mmax = 54.0 kN·m', mmaxCmp: '+P：Mmax = 90.0 kN·m' },
    ind: { aria: '五工位装配线流程，以及各工位周期时间与 45 秒节拍的平衡', st: ['S1 切割', 'S2 焊接', 'S3 装配', 'S4 布线', 'S5 质检'], bottle: '54 s · 瓶颈', demand: '需求：80 件/h · 节拍 = 45 s · 作业总量 = 196 s', plotH: '工位周期时间 vs 节拍 [s]', legBase: '基准（E = 72.6%）', legCmp: 'Kaizen（E = 91.2%）', balanced: '已平衡：全部 ≤ 43 s < 节拍' },
    econ: { aria: '本量利盈亏平衡图：总收入对比基准总成本和优化后的总成本', fixed: '固定成本 F', fixedSub: '€40,000 / 季度', price: '单价 P', priceSub: '€120 / 件', variable: '变动成本 V', variableSub: '€70/件 · 毛利 €50/件', be: '盈亏平衡 Q_BE = F / (P − V) = 800 件（收入 €96,000）', plotH: '本量利 [k€]', rev: '收入 TR', cost: '成本 TC', tcCmp: 'TC (−15% V)', axQ: 'Q [件]', beAnn: 'Q_BE = 800 (€96k)', beCmp: 'Q\'_BE = 661 (€79.3k)' },
  },
  fr: diagrams_fr,
  es: diagrams_es,
  pt: diagrams_pt,
  pl: diagrams_pl,
  cs: diagrams_cs,
  tr: diagrams_tr,
  ja: diagrams_ja,
  ru: diagrams_ru,
  uk: diagrams_uk,
  sr: diagrams_sr,
  hr: diagrams_hr,
  bs: diagrams_bs,
  gsw: diagrams_gsw,
  'bar-it': diagrams_barit,
};
