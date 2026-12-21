// Japanese text of the /demo page frame (src/i18n/strings/demo.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md. Tab names as in workspace.ja.ts.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'インタラクティブデモ | Octapse',
  description: 'Octapseのワークスペース、6つの分野のフォルダ、サイドバーのオプションモジュールの切り替え、内蔵のワークフローツールをブラウザで直接試せます。',
  kicker: 'インタラクティブデモ',
  h1: 'Octapseをブラウザで試す。',
  ledeSimple: 'サンプルのノートフォルダが入った、アプリの見本です。自由にクリックしてください。ここでの操作は保存されず、何もインストールされません。',
  ledeExpert: '日常、勉強、執筆、ソフトウェア、エンジニアリング、財務のノートを見て回り、オプションモジュールを切り替え、6つの内蔵ツールを試せます。公開前に、これらのプレビューは実際のアプリの画面に置き換わります。',
  jumpAria: 'デモのセクションへ移動',
  jump: [
    ['アプリ', 'ワークスペース'],
    ['サンプルフォルダ', '分野別'],
    ['追加機能', 'オプションモジュール'],
    ['便利なツール', 'ワークフローツール'],
  ],
  wsH: 'ワークスペースのインタラクティブプレビュー',
  noticeHtml: 'これはシンプル表示です。ファイル形式、ショートカット、仕様については、ページ上部で<strong>エキスパート</strong>に切り替えてください。',
  stepsAria: '試し方',
  stepsHtml: [
    'ノートの一覧から<b>ノートを選びます</b>。たとえば週間計画や本の構成案です。',
    '<b>チェックボックスにチェックを入れます。</b>同じタスクがプランナーとファイルそのものの両方で更新されます。',
    '上部で<b>表示を切り替えます</b>。「プランナー」には今日のリストとタイマー、「ビジュアル」には手書きの絵やマップが表示されます。',
  ],
  fields: {
    hSimple: '暮らしの分野ごとに1つのフォルダ',
    hExpert: 'プロジェクトごとのフォルダの整理の仕方を見る',
    subSimple: '分野を選ぶと、そのフォルダに何が入っているかがわかります。そのノートを上のアプリで開いてみてください。',
    subExpert: '分野を選ぶと、そのフォルダに置かれるものが表示され、上のワークスペースプレビューで直接開けます。',
  },
  modules: {
    hSimple: '必要な追加機能だけをオンに',
    hExpert: 'オプションモジュールのオン・オフを試す',
    subSimple: 'Octapseはノートとやることリストから始まります。ほかはすべて自分でオンにする追加機能なので、メニューは短いままです。',
    subExpert: 'スイッチを切り替えて、ツールを有効にするまでメニューがすっきりしたままであることを確認できます。',
  },
  tools: {
    hSimple: '毎日の用事のための小さなツール',
    hExpert: '6つのワークフローツールをその場で試す',
    subSimple: '何を先にやるか決める、整ったPDFを作る、安全に名前を変える、写真を守る、すばやく書き留める。',
    subExpert: 'ペアワイズ比較による順位付け、TypstによるPDFエクスポート、PDF引用（予定）、元に戻せる一括リネーム、EXIFプライバシーバックアップ、クイックキャプチャ。',
  },
  endHeadline: '自分のフォルダで試してみませんか。',
  endSecondary: 'すべての機能を見る',
};
