// Polish labels of the field diagrams (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Labels only, no address form; Polish number format (decimal comma, 30,9%).
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Wybierz schemat dziedziny',
  tabs: {
    control: { label: 'Automatyka', cmp: 'Porównaj ζ = 0,70', file: 'PID-Loop.ink.svg: schemat układu regulacji i odpowiedź skokowa', base: 'Bazowo ζ = 0,35 (Mp 30,9% · ts 4,57 s)', cmpSt: 'Porównanie ζ = 0,35 i ζ = 0,70 (Mp 4,6% · ts 2,29 s)' },
    energy: { label: 'Energetyka', cmp: 'Porównaj ścinanie szczytów BESS', file: 'Microgrid-Dispatch.ink.svg: dobowy rozdział mocy PV + BESS', base: 'Szczyt PV 108 kW · wieczorny szczyt obciążenia 95 kW', cmpSt: 'BESS ogranicza pobór netto do 62 kW (−34,7% mocy szczytowej)' },
    mech: { label: 'Mechanika', cmp: 'Porównaj +P = 24 kN', file: 'Beam-SFD-BMD.ink.svg: belka swobodnie podparta, schemat sił i moment zginający', base: 'Obciążenie ciągłe w = 12 kN/m · Mmax = 54,0 kN·m w środku rozpiętości', cmpSt: 'Obciążenie łączne +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Przemysł', cmp: 'Porównaj bilansowanie Kaizen', file: 'Line-Balance-VSM.ink.svg: takt montażu i wykres wąskiego gardła', base: 'Sprawność linii E = 72,6% · wąskie gardło S3 (54 s)', cmpSt: 'Rebalans Kaizen: maks. 43 s < takt · E = 91,2%' },
    econ: { label: 'Ekonomia', cmp: 'Porównaj −15% koszt. zm.', file: 'Market-BreakEven.ink.svg: próg rentowności koszt-wolumen-zysk', base: 'Bazowy próg rentowności Q = 800 szt. (96,0 tys. €)', cmpSt: '−15% koszt. zm. obniża próg do 661 szt. (−17,4%)' },
  },
  annotations: 'Adnotacje',
  grid: 'Siatka',
  ctrl: { aria: 'Schemat blokowy regulacji PID w pętli zamkniętej i dokładne krzywe odpowiedzi skokowej układu drugiego rzędu', controller: 'Regulator PID', plant: 'Obiekt G(s)', stepH: 'Odpowiedź skokowa (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (bazowo)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: 'pasmo ±2%', mp: 'Mp = 30,9% (tp = 1,34 s)', ts: 'ts(2%) = 4,57 s', cmp: 'ζ = 0,70: Mp = 4,6% · ts = 2,29 s' },
  energy: { aria: 'Schemat jednokreskowy mikrosieci i dobowe krzywe produkcji fotowoltaicznej, obciążenia oraz ścinania szczytów przez magazyn energii', pv: 'Instalacja PV', inverter: 'Falownik', inverterSub: 'η = 96,4%', bus: 'Szyna AC 400 V', busSub: '50 Hz · 3 fazy', load: 'Obciążenie zakładu', loadSub: 'Baza 32 · szczyt 95 kW', bess: 'BESS 240 kWh · ścinanie szczytów 80 kW', plotH: 'Dobowy rozdział mocy [kW]', legPv: 'Moc PV', legLoad: 'Obciążenie', legCap: 'Limit poboru BESS (62 kW)', pvPeak: 'Szczyt PV 108 kW', peak: 'Szczyt 95 kW', cap: 'Limit 62 kW (−34,7%)' },
  mech: { aria: 'Schemat obciążenia belki swobodnie podpartej i paraboliczny wykres momentu zginającego', span: 'Rozpiętość L = 6,0 m', plotH: 'Moment zginający M(x) [kN·m]', legUdl: 'Tylko obciążenie ciągłe', legCmp: 'Obc. ciągłe + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Przepływ linii montażowej z pięcioma stanowiskami i bilans czasów cyklu względem taktu 45 sekund', st: ['S1 Cięcie', 'S2 Spawanie', 'S3 Montaż', 'S4 Okablow.', 'S5 Kontrola'], bottle: '54 s · gardło', demand: 'Popyt: 80 szt./h · takt = 45 s · treść pracy = 196 s', plotH: 'Czas cyklu stanowisk a takt [s]', legBase: 'Bazowo (E = 72,6%)', legCmp: 'Kaizen (E = 91,2%)', balanced: 'Zbilansowane: maks. 43 s < takt' },
  econ: { aria: 'Wykres koszt-wolumen-zysk z progiem rentowności: przychód całkowity wobec bazowego i zoptymalizowanego kosztu całkowitego', fixed: 'Koszt stały F', fixedSub: '40 000 € / kw.', price: 'Cena jedn. P', priceSub: '120 € / szt.', variable: 'Koszt zmienny V', variableSub: '70 €/szt. · marża 50 €/szt.', be: 'Próg rentowności Q_BE = F / (P − V) = 800 szt. (96 000 € przychodu)', plotH: 'Koszt-wolumen-zysk [tys. €]', rev: 'Przychód TR', cost: 'Koszt TC', tcCmp: 'TC (−15% V)', axQ: 'Q [szt.]', beAnn: 'Q_BE = 800 (96 tys. €)', beCmp: 'Q\'_BE = 661 (79,3 tys. €)' },
};
