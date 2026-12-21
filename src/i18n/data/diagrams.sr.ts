// Serbian (sr, Cyrillic) strings of <DomainDiagrams /> on /demo: tabs and the labels drawn in the SVGs. Drafted by Claude.
// Informal "ти"; decimal comma, a space before %, thousands with a full stop; terms from octapse-translations
// glossary/sr.md and src/i18n/GLOSSARY.md. Labels kept about as short as the English.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Изабери дијаграм по области',
  tabs: {
    control: { label: 'Управљање', cmp: 'Упореди ζ = 0,70', file: 'PID-Loop.ink.svg: шема управљачког кола и одскочни одзив', base: 'Полазно ζ = 0,35 (Mp 30,9 % · ts 4,57 s)', cmpSt: 'Поређење ζ = 0,35 и ζ = 0,70 (Mp 4,6 % · ts 2,29 s)' },
    energy: { label: 'Енергетика', cmp: 'Упореди пеглање врхова BESS-ом', file: 'Microgrid-Dispatch.ink.svg: 24-часовна диспечинг крива ФН + BESS', base: 'Врх ФН 108 kW · вечерњи врх оптерећења 95 kW', cmpSt: 'BESS ограничава нето увоз на 62 kW (−34,7 % вршне потражње)' },
    mech: { label: 'Механика', cmp: 'Упореди +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: проста греда, дијаграм сила и момент савијања', base: 'Подељено оптерећење w = 12 kN/m · Mmax = 54,0 kN·m у средини распона', cmpSt: 'Комбиновано оптерећење +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Индустрија', cmp: 'Упореди Kaizen балансирање', file: 'Line-Balance-VSM.ink.svg: такт монтаже и графикон уског грла', base: 'Ефикасност линије E = 72,6 % · уско грло S3 (54 s)', cmpSt: 'Kaizen балансирање: макс. 43 s < такт · E = 91,2 %' },
    econ: { label: 'Економија', cmp: 'Упореди −15 % вар. трошкова', file: 'Market-BreakEven.ink.svg: тачка покрића трошкови–обим–добит', base: 'Полазна тачка покрића Q = 800 јединица (96,0 хиљ. €)', cmpSt: '−15 % вар. трошкова спушта тачку покрића на 661 јединицу (−17,4 %)' },
  },
  annotations: 'Ознаке',
  grid: 'Мрежа',
  ctrl: { aria: 'Блок-дијаграм затвореног PID управљачког кола и тачне криве одскочног одзива другог реда', controller: 'PID регулатор', plant: 'Објекат G(s)', stepH: 'Одскочни одзив (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (полазно)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'појас ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6 % · ts = 2,29 s' },
  energy: { aria: 'Једнополна шема микромреже и 24-часовне криве фотонапонске производње, оптерећења и пеглања врхова батеријом', pv: 'ФН поље', inverter: 'Инвертор', inverterSub: 'η = 96,4 %', bus: 'Сабирница 400 V AC', busSub: '50 Hz · 3 фазе', load: 'Оптерећење објекта', loadSub: 'Основа 32 · врх 95 kW', bess: 'BESS 240 kWh · пеглање врхова 80 kW', plotH: 'Диспечинг снаге 24 h [kW]', legPv: 'Производња ФН', legLoad: 'Оптерећење', legCap: 'Граница увоза BESS (62 kW)', pvPeak: 'Врх ФН 108 kW', peak: 'Врх 95 kW', cap: 'Граница 62 kW (−34,7 %)' },
  mech: { aria: 'Шема оптерећења просте греде и параболични дијаграм момента савијања', span: 'Распон L = 6,0 m', plotH: 'Момент савијања M(x) [kN·m]', legUdl: 'Само подељено опт.', legCmp: 'Подељено опт. + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Ток монтажне линије са пет станица и балансирање времена циклуса према такту од 45 секунди', st: ['S1 Сечење', 'S2 Заваривање', 'S3 Монтажа', 'S4 Каблови', 'S5 Контрола'], bottle: '54 s · уско гр.', demand: 'Потражња: 80 јединица/h · такт = 45 s · садржај рада = 196 s', plotH: 'Време циклуса станице према такту [s]', legBase: 'Полазно (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Балансирано: макс. 43 s < такт' },
  econ: { aria: 'Графикон тачке покрића трошкови–обим–добит са укупним приходом наспрам полазних и оптимизованих укупних трошкова', fixed: 'Фиксни трошкови F', fixedSub: '40.000 € / кварт.', price: 'Цена по јединици P', priceSub: '120 € / јединица', variable: 'Варијабилни трошкови V', variableSub: '70 €/ј · маржа 50 €/ј', be: 'Тачка покрића Q_BE = F / (P − V) = 800 јединица (приход 96.000 €)', plotH: 'Трошкови–обим–добит [хиљ. €]', rev: 'Приход TR', cost: 'Трошкови TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [ј]', beAnn: 'Q_BE = 800 (96 хиљ. €)', beCmp: 'Q\'_BE = 661 (79,3 хиљ. €)' },
};
