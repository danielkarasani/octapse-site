// Strings of <DomainDiagrams /> (inside <Workspace /> on /demo) in every language (src/i18n/index.ts): the five
// field diagrams, their tab texts (demo.ts copies `file` and `base` of the selected tab into the
// footer) and the labels drawn in the SVGs. Symbols, units and pure numbers stay in the component;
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

export type Tab = { label: string; file: string; base: string };
export type Diagrams = {
  seg: string;
  tabs: Record<'control' | 'energy' | 'mech' | 'ind' | 'econ', Tab>;
  annotations: string;
  grid: string;
  ctrl: { aria: string; controller: string; plant: string; stepH: string; legBase: string; y1: string; y05: string; band: string; mp: string; ts: string };
  energy: { aria: string; pv: string; inverter: string; inverterSub: string; bus: string; busSub: string; load: string; loadSub: string; bess: string; plotH: string; legPv: string; legLoad: string; pvPeak: string; peak: string };
  mech: { aria: string; span: string; plotH: string; legUdl: string; mmax: string };
  ind: { aria: string; st: [string, string, string, string, string]; bottle: string; demand: string; plotH: string; legBase: string };
  econ: { aria: string; fixed: string; fixedSub: string; price: string; priceSub: string; variable: string; variableSub: string; be: string; plotH: string; rev: string; cost: string; axQ: string; beAnn: string };
};

export const diagrams: Dict<Diagrams> = {
  en: {
    seg: 'Choose field diagram',
    tabs: {
      control: { label: 'Control', file: 'PID-Loop.svg: Control systems schematic & step response', base: 'Baseline ζ = 0.35 (Mp 30.9% · ts 4.57 s)' },
      energy: { label: 'Energy', file: 'Microgrid-Dispatch.svg: 24h PV + BESS dispatch plot', base: 'PV peak 108 kW · evening load peak 95 kW' },
      mech: { label: 'Mechanical', file: 'Beam-SFD-BMD.svg: Simply supported beam FBD & bending moment', base: 'UDL w = 12 kN/m · Mmax = 54.0 kN·m at midspan' },
      ind: { label: 'Industrial', file: 'Line-Balance-VSM.svg: Assembly takt & bottleneck chart', base: 'Line efficiency E = 72.6% · bottleneck S3 (54 s)' },
      econ: { label: 'Economics', file: 'Market-BreakEven.svg: Cost-volume-profit break-even', base: 'Baseline break-even Q = 800 units (€96.0k)' },
    },
    annotations: 'Annotations',
    grid: 'Grid',
    ctrl: { aria: 'Closed-loop PID control block diagram and exact second-order step-response curves', controller: 'PID controller', plant: 'Plant G(s)', stepH: 'Step response (ωn = 2.5 rad/s)', legBase: 'ζ = 0.35 (baseline)', y1: '1.0', y05: '0.5', band: '±2% band', mp: 'Mp = 30.9% (tp = 1.34 s)', ts: 'ts(2%) = 4.57 s' },
    energy: { aria: 'Microgrid single-line diagram and 24 hour photovoltaic generation and load curves', pv: 'PV array', inverter: 'Inverter', inverterSub: 'η = 96.4%', bus: '400 V AC bus', busSub: '50 Hz · 3-phase', load: 'Facility load', loadSub: 'Base 32 · Peak 95 kW', bess: 'BESS 240 kWh · 80 kW peak shave', plotH: '24h power dispatch [kW]', legPv: 'PV output', legLoad: 'Load', pvPeak: 'PV peak 108 kW', peak: 'Peak 95 kW' },
    mech: { aria: 'Simply supported beam load diagram and parabolic bending moment diagram', span: 'Span L = 6.0 m', plotH: 'Bending moment M(x) [kN·m]', legUdl: 'UDL only', mmax: 'Mmax = 54.0 kN·m' },
    ind: { aria: 'Five-station assembly line flow and workstation cycle-time balance against 45 second takt time', st: ['S1 Cut', 'S2 Weld', 'S3 Assy', 'S4 Wire', 'S5 QC'], bottle: '54 s · bottle.', demand: 'Demand: 80 units/h · Takt = 45 s · Work content = 196 s', plotH: 'Station cycle time vs takt [s]', legBase: 'Baseline (E = 72.6%)' },
    econ: { aria: 'Cost volume profit break-even chart showing total revenue versus total cost', fixed: 'Fixed cost F', fixedSub: '€40,000 / qtr', price: 'Unit price P', priceSub: '€120 / unit', variable: 'Variable cost V', variableSub: '€70/u · margin €50/u', be: 'Break-even Q_BE = F / (P − V) = 800 units (€96,000 revenue)', plotH: 'Cost-Volume-Profit [k€]', rev: 'Revenue TR', cost: 'Cost TC', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (€96k)' },
  },
  de: {
    seg: 'Fachdiagramm wählen',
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
    energy: { aria: 'Einpoliges Schaltbild des Microgrids und 24-Stunden-Kurven für PV-Erzeugung und Last', pv: 'PV-Anlage', inverter: 'Wechselrichter', inverterSub: 'η = 96,4 %', bus: '400-V-AC-Bus', busSub: '50 Hz · 3-phasig', load: 'Verbraucher', loadSub: 'Grund 32 · Spitze 95 kW', bess: 'BESS 240 kWh · 80 kW Spitzenkappung', plotH: '24-h-Leistungseinsatz [kW]', legPv: 'PV-Ertrag', legLoad: 'Last', pvPeak: 'PV-Spitze 108 kW', peak: 'Spitze 95 kW' },
    mech: { aria: 'Lastbild eines Einfeldträgers und parabelförmiger Verlauf des Biegemoments', span: 'Spannweite L = 6,0 m', plotH: 'Biegemoment M(x) [kN·m]', legUdl: 'nur w', mmax: 'Mmax = 54,0 kN·m' },
    ind: { aria: 'Ablauf einer Montagelinie mit fünf Stationen und Abgleich der Zykluszeiten gegen einen Takt von 45 Sekunden', st: ['S1 Zuschnitt', 'S2 Schweißen', 'S3 Montage', 'S4 Kabel', 'S5 QS'], bottle: '54 s · Engpass', demand: 'Bedarf: 80 Stück/h · Takt = 45 s · Arbeitsinhalt = 196 s', plotH: 'Zykluszeit gegen Takt [s]', legBase: 'Basis (E = 72,6 %)' },
    econ: { aria: 'Break-even-Diagramm aus Kosten, Menge und Gewinn: Gesamterlös gegen Gesamtkosten', fixed: 'Fixkosten F', fixedSub: '40.000 € / Quartal', price: 'Stückpreis P', priceSub: '120 € / Stück', variable: 'Variable Kosten V', variableSub: '70 €/Stk · Marge 50 €/Stk', be: 'Break-even Q_BE = F / (P − V) = 800 Stück (96.000 € Erlös)', plotH: 'Kosten, Menge, Gewinn [k€]', rev: 'Erlös TR', cost: 'Kosten TC', axQ: 'Q [St]', beAnn: 'Q_BE = 800 (96 k€)' },
  },
  it: {
    seg: 'Scegli il diagramma di settore',
    tabs: {
      control: { label: 'Controllo', file: 'PID-Loop.svg: schema di controllo e risposta al gradino', base: 'Base ζ = 0,35 (Mp 30,9% · ts 4,57 s)' },
      energy: { label: 'Energia', file: 'Microgrid-Dispatch.svg: dispacciamento FV + BESS sulle 24 h', base: 'Picco FV 108 kW · picco di carico serale 95 kW' },
      mech: { label: 'Meccanica', file: 'Beam-SFD-BMD.svg: trave appoggiata, corpo libero e momento flettente', base: 'Carico distribuito w = 12 kN/m · Mmax = 54,0 kN·m in mezzeria' },
      ind: { label: 'Produzione', file: 'Line-Balance-VSM.svg: takt di montaggio e collo di bottiglia', base: 'Efficienza di linea E = 72,6% · collo di bottiglia S3 (54 s)' },
      econ: { label: 'Economia', file: 'Market-BreakEven.svg: pareggio costi-volumi-profitti', base: 'Pareggio di base Q = 800 unità (96,0 k€)' },
    },
    annotations: 'Annotazioni',
    grid: 'Griglia',
    ctrl: { aria: 'Schema a blocchi di un controllo PID ad anello chiuso e curve esatte di risposta al gradino del secondo ordine', controller: 'Regolatore PID', plant: 'Processo G(s)', stepH: 'Risposta al gradino (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (base)', y1: '1,0', y05: '0,5', band: 'banda ±2%', mp: 'Mp = 30,9% (tp = 1,34 s)', ts: 'ts(2%) = 4,57 s' },
    energy: { aria: 'Schema unifilare della microrete e curve sulle 24 ore di produzione fotovoltaica e carico', pv: 'Campo FV', inverter: 'Inverter', inverterSub: 'η = 96,4%', bus: 'Bus 400 V AC', busSub: '50 Hz · trifase', load: 'Carico utenza', loadSub: 'Base 32 · picco 95 kW', bess: 'BESS 240 kWh · taglio picchi 80 kW', plotH: 'Dispacciamento 24 h [kW]', legPv: 'Uscita FV', legLoad: 'Carico', pvPeak: 'Picco FV 108 kW', peak: 'Picco 95 kW' },
    mech: { aria: 'Schema dei carichi di una trave appoggiata e diagramma parabolico del momento flettente', span: 'Luce L = 6,0 m', plotH: 'Momento flettente M(x) [kN·m]', legUdl: 'solo w', mmax: 'Mmax = 54,0 kN·m' },
    ind: { aria: 'Flusso di una linea di montaggio a cinque stazioni e bilanciamento dei tempi ciclo rispetto a un takt di 45 secondi', st: ['S1 Taglio', 'S2 Saldatura', 'S3 Montaggio', 'S4 Cablaggio', 'S5 CQ'], bottle: '54 s · strozz.', demand: 'Domanda: 80 unità/h · takt = 45 s · contenuto di lavoro = 196 s', plotH: 'Tempo ciclo per stazione vs takt [s]', legBase: 'Base (E = 72,6%)' },
    econ: { aria: 'Grafico di pareggio costi-volumi-profitti con il ricavo totale rispetto al costo totale', fixed: 'Costo fisso F', fixedSub: '40.000 € / trim.', price: 'Prezzo unitario P', priceSub: '120 € / unità', variable: 'Costo variabile V', variableSub: '70 €/u · margine 50 €/u', be: 'Pareggio Q_BE = F / (P − V) = 800 unità (96.000 € di ricavi)', plotH: 'Costi-volumi-profitti [k€]', rev: 'Ricavi TR', cost: 'Costi TC', axQ: 'Q [u]', beAnn: 'Q_BE = 800 (96 k€)' },
  },
  sq: {
    seg: 'Zgjidhni diagramin e fushës',
    tabs: {
      control: { label: 'Kontrolli', file: 'PID-Loop.svg: skema e kontrollit dhe përgjigjja ndaj shkallës', base: 'Bazë ζ = 0,35 (Mp 30,9% · ts 4,57 s)' },
      energy: { label: 'Energjia', file: 'Microgrid-Dispatch.svg: shpërndarja PV + BESS për 24 orë', base: 'Piku PV 108 kW · piku i ngarkesës në mbrëmje 95 kW' },
      mech: { label: 'Mekanika', file: 'Beam-SFD-BMD.svg: tra i mbështetur thjesht, trupi i lirë dhe momenti përkulës', base: 'Ngarkesë e shpërndarë w = 12 kN/m · Mmax = 54,0 kN·m në mes' },
      ind: { label: 'Prodhimi', file: 'Line-Balance-VSM.svg: takti i montimit dhe grafiku i fytit të ngushtë', base: 'Efikasiteti i linjës E = 72,6% · fyt i ngushtë S3 (54 s)' },
      econ: { label: 'Ekonomia', file: 'Market-BreakEven.svg: barazimi kosto-vëllim-fitim', base: 'Barazimi bazë Q = 800 njësi (96,0 k€)' },
    },
    annotations: 'Shënime',
    grid: 'Rrjeta',
    ctrl: { aria: 'Skema me blloqe e një kontrolli PID me lak të mbyllur dhe kurbat e sakta të përgjigjes ndaj shkallës të rendit të dytë', controller: 'Rregullatori PID', plant: 'Sistemi G(s)', stepH: 'Përgjigjja ndaj shkallës (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (bazë)', y1: '1,0', y05: '0,5', band: 'brezi ±2%', mp: 'Mp = 30,9% (tp = 1,34 s)', ts: 'ts(2%) = 4,57 s' },
    energy: { aria: 'Skema njëvijëshe e mikrorrjetës dhe kurbat 24-orëshe të prodhimit fotovoltaik dhe të ngarkesës', pv: 'Fusha PV', inverter: 'Invertori', inverterSub: 'η = 96,4%', bus: 'Zbarra 400 V AC', busSub: '50 Hz · trefazore', load: 'Ngarkesa', loadSub: 'Bazë 32 · pik 95 kW', bess: 'BESS 240 kWh · prerje piku 80 kW', plotH: 'Shpërndarja 24 orë [kW]', legPv: 'Prodhimi PV', legLoad: 'Ngarkesa', pvPeak: 'Piku PV 108 kW', peak: 'Piku 95 kW' },
    mech: { aria: 'Skema e ngarkesave të një trau të mbështetur thjesht dhe diagrami parabolik i momentit përkulës', span: 'Hapësira L = 6,0 m', plotH: 'Momenti përkulës M(x) [kN·m]', legUdl: 'vetëm w', mmax: 'Mmax = 54,0 kN·m' },
    ind: { aria: 'Rrjedha e një linje montimi me pesë stacione dhe balancimi i kohëve të ciklit kundrejt një takti prej 45 sekondash', st: ['S1 Prerje', 'S2 Saldim', 'S3 Montim', 'S4 Kabllim', 'S5 KC'], bottle: '54 s · fyt', demand: 'Kërkesa: 80 njësi/h · takt = 45 s · puna gjithsej = 196 s', plotH: 'Koha e ciklit për stacion vs takt [s]', legBase: 'Bazë (E = 72,6%)' },
    econ: { aria: 'Grafiku i barazimit kosto-vëllim-fitim me të ardhurat totale kundrejt kostos totale', fixed: 'Kosto fikse F', fixedSub: '40 000 € / tremujor', price: 'Çmimi për njësi P', priceSub: '120 € / njësi', variable: 'Kosto variabël V', variableSub: '70 €/nj. · marzh 50 €/nj.', be: 'Barazimi Q_BE = F / (P − V) = 800 njësi (96 000 € të ardhura)', plotH: 'Kosto-vëllim-fitim [k€]', rev: 'Të ardhurat TR', cost: 'Kosto TC', axQ: 'Q [nj]', beAnn: 'Q_BE = 800 (96 k€)' },
  },
  zh: {
    seg: '选择领域图表',
    tabs: {
      control: { label: '控制', file: 'PID-Loop.svg：控制系统示意图与阶跃响应', base: '基准 ζ = 0.35（Mp 30.9% · ts 4.57 s）' },
      energy: { label: '能源', file: 'Microgrid-Dispatch.svg：24 小时光伏 + 储能调度图', base: '光伏峰值 108 kW · 傍晚负荷峰值 95 kW' },
      mech: { label: '机械', file: 'Beam-SFD-BMD.svg：简支梁受力图与弯矩', base: '均布荷载 w = 12 kN/m · 跨中 Mmax = 54.0 kN·m' },
      ind: { label: '工业', file: 'Line-Balance-VSM.svg：装配节拍与瓶颈图', base: '产线效率 E = 72.6% · 瓶颈 S3（54 s）' },
      econ: { label: '经济', file: 'Market-BreakEven.svg：本量利盈亏平衡', base: '基准盈亏平衡 Q = 800 件（€96.0k）' },
    },
    annotations: '标注',
    grid: '网格',
    ctrl: { aria: '闭环 PID 控制框图与精确的二阶阶跃响应曲线', controller: 'PID 控制器', plant: '被控对象 G(s)', stepH: '阶跃响应（ωn = 2.5 rad/s）', legBase: 'ζ = 0.35（基准）', y1: '1.0', y05: '0.5', band: '±2% 带', mp: 'Mp = 30.9% (tp = 1.34 s)', ts: 'ts(2%) = 4.57 s' },
    energy: { aria: '微电网单线图，以及 24 小时光伏发电和负荷曲线', pv: '光伏阵列', inverter: '逆变器', inverterSub: 'η = 96.4%', bus: '400 V AC 母线', busSub: '50 Hz · 三相', load: '厂区负荷', loadSub: '基础 32 · 峰值 95 kW', bess: 'BESS 240 kWh · 80 kW 削峰', plotH: '24 小时功率调度 [kW]', legPv: '光伏出力', legLoad: '负荷', pvPeak: '光伏峰值 108 kW', peak: '峰值 95 kW' },
    mech: { aria: '简支梁荷载图与抛物线形弯矩图', span: '跨度 L = 6.0 m', plotH: '弯矩 M(x) [kN·m]', legUdl: '仅均布荷载', mmax: 'Mmax = 54.0 kN·m' },
    ind: { aria: '五工位装配线流程，以及各工位周期时间与 45 秒节拍的平衡', st: ['S1 切割', 'S2 焊接', 'S3 装配', 'S4 布线', 'S5 质检'], bottle: '54 s · 瓶颈', demand: '需求：80 件/h · 节拍 = 45 s · 作业总量 = 196 s', plotH: '工位周期时间 vs 节拍 [s]', legBase: '基准（E = 72.6%）' },
    econ: { aria: '本量利盈亏平衡图：总收入对比总成本', fixed: '固定成本 F', fixedSub: '€40,000 / 季度', price: '单价 P', priceSub: '€120 / 件', variable: '变动成本 V', variableSub: '€70/件 · 毛利 €50/件', be: '盈亏平衡 Q_BE = F / (P − V) = 800 件（收入 €96,000）', plotH: '本量利 [k€]', rev: '收入 TR', cost: '成本 TC', axQ: 'Q [件]', beAnn: 'Q_BE = 800 (€96k)' },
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
