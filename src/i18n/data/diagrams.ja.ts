// Japanese text of <DomainDiagrams /> (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Labels kept about as short as the English; decimal point as in Japanese; file names unchanged.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: '分野の図を選択',
  tabs: {
    control: {
      label: '制御',
      file: 'PID-Loop.svg：制御系の構成図とステップ応答',
      base: '基準 ζ = 0.35（Mp 30.9% · ts 4.57 s）',
    },
    energy: {
      label: 'エネルギー',
      file: 'Microgrid-Dispatch.svg：24時間のPV＋蓄電池の運用グラフ',
      base: 'PVピーク108 kW · 夕方の負荷ピーク95 kW',
    },
    mech: {
      label: '機械',
      file: 'Beam-SFD-BMD.svg：単純支持はりの自由体図と曲げモーメント',
      base: '等分布荷重 w = 12 kN/m · 中央でMmax = 54.0 kN·m',
    },
    ind: {
      label: '生産',
      file: 'Line-Balance-VSM.svg：組立タクトとボトルネックの図',
      base: 'ライン効率 E = 72.6% · ボトルネックS3（54 s）',
    },
    econ: {
      label: '経済',
      file: 'Market-BreakEven.svg：CVP分析の損益分岐点',
      base: '基準の損益分岐点 Q = 800個（€96.0k）',
    },
  },
  annotations: '注釈',
  grid: 'グリッド',
  ctrl: {
    aria: '閉ループPID制御のブロック図と、2次系の厳密なステップ応答曲線',
    controller: 'PIDコントローラー',
    plant: '制御対象 G(s)',
    stepH: 'ステップ応答（ωn = 2.5 rad/s）',
    legBase: 'ζ = 0.35（基準）',
    y1: '1.0',
    y05: '0.5',
    band: '±2%帯',
    mp: 'Mp = 30.9% (tp = 1.34 s)',
    ts: 'ts(2%) = 4.57 s',
  },
  energy: {
    aria: 'マイクログリッドの単線結線図と、24時間の太陽光発電と負荷の曲線',
    pv: 'PVアレイ',
    inverter: 'インバーター',
    inverterSub: 'η = 96.4%',
    bus: '400 V AC母線',
    busSub: '50 Hz · 三相',
    load: '施設の負荷',
    loadSub: 'ベース32 · ピーク95 kW',
    bess: 'BESS 240 kWh · 80 kWピークカット',
    plotH: '24時間の電力運用 [kW]',
    legPv: 'PV出力',
    legLoad: '負荷',
    pvPeak: 'PVピーク108 kW',
    peak: 'ピーク95 kW',
  },
  mech: {
    aria: '単純支持はりの荷重図と放物線状の曲げモーメント図',
    span: 'スパン L = 6.0 m',
    plotH: '曲げモーメント M(x) [kN·m]',
    legUdl: '等分布荷重のみ',
    mmax: 'Mmax = 54.0 kN·m',
  },
  ind: {
    aria: '5工程の組立ラインの流れと、45秒のタクトタイムに対する各工程のサイクルタイムの平準化',
    st: ['S1 切断', 'S2 溶接', 'S3 組立', 'S4 配線', 'S5 検査'],
    bottle: '54 s · ボトルネック',
    demand: '需要：80個/h · タクト = 45 s · 作業内容 = 196 s',
    plotH: '工程サイクルタイムとタクト [s]',
    legBase: '基準（E = 72.6%）',
    
  },
  econ: {
    aria: 'CVP分析の損益分岐点グラフ：総収益と総費用',
    fixed: '固定費 F',
    fixedSub: '€40,000 / 四半期',
    price: '単価 P',
    priceSub: '€120 / 個',
    variable: '変動費 V',
    variableSub: '€70/個 · 限界利益€50/個',
    be: '損益分岐点 Q_BE = F / (P − V) = 800個（収益€96,000）',
    plotH: 'CVP分析 [k€]',
    rev: '収益 TR',
    cost: '費用 TC',
    axQ: 'Q [個]',
    beAnn: 'Q_BE = 800 (€96k)',
  },
};
