// Japanese text of <ModulesSandbox /> (src/i18n/strings/modules.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md. Module names as in the app's glossary.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: '追加機能を選ぶ',
  hintSimple: 'スイッチを切り替えると、下のメニューが変わります',
  core: 'ノートとタスク',
  coreBadge: 'コア',
  mods: [
    'デイプランナー',
    'かんばんとアイゼンハワー',
    'スタイラスの手書き',
    'ホワイトボード',
    'マインドマップ',
    'リンクグラフ',
  ],
  previewAria: 'ワークスペースのサイドバーに表示される項目のシミュレーション',
  previewLabel: 'サイドバーに表示：',
  notes: 'ノート',
  tasks: 'タスク',
  explainAria: 'それぞれの追加機能でできること',
  explain: [
    '今日のタスクをタイムラインに並べ、タイマーも使えます。',
    'タスクをカードにして列の間で動かしたり、緊急度と重要度で分けたりできます。',
    'タブレットのペンで文字や絵を手書きできます。',
    '四角や矢印を自由に描ける広いスペースです。',
    'ノートの見出しを地図のように表示します。',
    'ノート同士のつながりを図にして見せます。',
  ],
  statusSimple: '今オンになっているのは、ノートとやることリストだけです。オフの追加機能はメニューに表示されません。',
  active: '有効：{list}。',
  none: '有効：ノートとタスクのみ。',
};
