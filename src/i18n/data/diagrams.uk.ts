// Ukrainian labels of the field diagrams (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Labels only, no address form; decimal comma, percent with a space (30,9 %), thousands with a space.
// SI unit symbols stay Latin, as the units the component draws. Terms: octapse-translations glossary/uk.md first.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Вибрати схему галузі',
  tabs: {
    control: { label: 'Керування', cmp: 'Порівняти ζ = 0,70', file: 'PID-Loop.ink.svg: схема системи керування і перехідна характеристика', base: 'Базово ζ = 0,35 (Mp 30,9 % · ts 4,57 s)', cmpSt: 'Порівняння ζ = 0,35 і ζ = 0,70 (Mp 4,6 % · ts 2,29 s)' },
    energy: { label: 'Енергетика', cmp: 'Порівняти зрізання піків BESS', file: 'Microgrid-Dispatch.ink.svg: добовий розподіл потужності PV + BESS', base: 'Пік PV 108 kW · вечірній пік навантаження 95 kW', cmpSt: 'BESS обмежує чистий імпорт до 62 kW (−34,7 % пікового попиту)' },
    mech: { label: 'Механіка', cmp: 'Порівняти +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: шарнірно оперта балка, схема сил і згинальний момент', base: 'Рівномірне навантаження w = 12 kN/m · Mmax = 54,0 kN·m посередині прольоту', cmpSt: 'Сумарне навантаження +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Виробництво', cmp: 'Порівняти балансування Kaizen', file: 'Line-Balance-VSM.ink.svg: такт складання і діаграма вузького місця', base: 'Ефективність лінії E = 72,6 % · вузьке місце S3 (54 s)', cmpSt: 'Перебалансування Kaizen: макс. 43 s < такт · E = 91,2 %' },
    econ: { label: 'Економіка', cmp: 'Порівняти −15 % змін. витрат', file: 'Market-BreakEven.ink.svg: беззбитковість «витрати — обсяг — прибуток»', base: 'Базова точка беззбитковості Q = 800 од. (96,0 тис. €)', cmpSt: '−15 % змін. витрат знижує поріг до 661 од. (−17,4 %)' },
  },
  annotations: 'Анотації',
  grid: 'Сітка',
  ctrl: { aria: 'Блок-схема замкненого контуру PID-регулювання і точні перехідні характеристики системи другого порядку', controller: 'PID-регулятор', plant: 'Об’єкт G(s)', stepH: 'Перехідна характеристика (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (базово)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'смуга ±2 %', mp: 'Mp = 30,9 % (tp = 1,34 s)', ts: 'ts(2 %) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6 % · ts = 2,29 s' },
  energy: { aria: 'Однолінійна схема мікромережі та добові криві фотоелектричної генерації, навантаження і зрізання піків батареєю', pv: 'Масив PV', inverter: 'Інвертор', inverterSub: 'η = 96,4 %', bus: 'Шина 400 V AC', busSub: '50 Hz · 3 фази', load: 'Навантаження об’єкта', loadSub: 'База 32 · пік 95 kW', bess: 'BESS 240 kWh · зрізання піків 80 kW', plotH: 'Добовий розподіл потужності [kW]', legPv: 'Вихід PV', legLoad: 'Навантаження', legCap: 'Ліміт імпорту BESS (62 kW)', pvPeak: 'Пік PV 108 kW', peak: 'Пік 95 kW', cap: 'Ліміт 62 kW (−34,7 %)' },
  mech: { aria: 'Схема навантаження шарнірно опертої балки і параболічна епюра згинального моменту', span: 'Проліт L = 6,0 m', plotH: 'Згинальний момент M(x) [kN·m]', legUdl: 'Лише рівномірне', legCmp: 'Рівномірне + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Потік складальної лінії з п’яти станцій і баланс часу циклу станцій відносно такту 45 секунд', st: ['S1 Різання', 'S2 Зварювання', 'S3 Складання', 'S4 Проводка', 'S5 Контроль'], bottle: '54 s · вузьке м.', demand: 'Попит: 80 од./год · такт = 45 s · трудомісткість = 196 s', plotH: 'Час циклу станцій і такт [s]', legBase: 'Базово (E = 72,6 %)', legCmp: 'Kaizen (E = 91,2 %)', balanced: 'Збалансовано: макс. 43 s < такт' },
  econ: { aria: 'Графік беззбитковості «витрати — обсяг — прибуток»: загальний дохід порівняно з базовими й оптимізованими загальними витратами', fixed: 'Постійні витрати F', fixedSub: '40 000 € / кв.', price: 'Ціна од. P', priceSub: '120 € / од.', variable: 'Змінні витрати V', variableSub: '70 €/од. · маржа 50 €/од.', be: 'Беззбитковість Q_BE = F / (P − V) = 800 од. (дохід 96 000 €)', plotH: 'Витрати — обсяг — прибуток [тис. €]', rev: 'Дохід TR', cost: 'Витрати TC', tcCmp: 'TC (−15 % V)', axQ: 'Q [од.]', beAnn: 'Q_BE = 800 (96 тис. €)', beCmp: 'Q\'_BE = 661 (79,3 тис. €)' },
};
