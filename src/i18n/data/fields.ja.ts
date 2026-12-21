// Japanese text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Polite です/ます in sentences, plain labels; no 「あなた」. Note names follow the workspace
// preview (週間計画.md, 熱力学-L04.md, 本の構成案.md, API-アーキテクチャ.md). Terms: the app's glossary/ja.md.
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: '日常と個人',
    label: '日常と個人',
    sTitle: '1週間の予定、旅行、食事をひとつの場所で計画できます。',
    sDesc: '買い物リスト、持ち物リスト、短い日記を書けます。どのノートでもタスクにチェックを入れると、今日のリストでも完了として表示されます。',
    sModules: ['ノートとやることリスト', '1日の予定', '写真のプライバシー'],
    title: '週の計画、旅行、レシピ、毎日の時間記録をプレーンテキストで整理。',
    desc: 'チェックリスト、買い物メモ、毎日の日記をプレーンなMarkdownで書けます。どのノートの中でもタスクにチェックを入れると、今日のキューとその日の## Time logに反映されます。',
    modules: ['コアのノートとタスク', '1日の予定', '写真のプライバシー'],
    jumps: ['週間計画.mdをプレビューで開く'],
  },
  study: {
    tab: '勉強と研究',
    label: '勉強と研究',
    sTitle: '講義ノート、スケッチ、論文の資料をまとめておけます。',
    sDesc: 'タブレットのペンで描いた図の横でノートを入力し、資料をボードに並べ、章を整ったPDFにできます。どれもインターネットなしで使えます。',
    sModules: ['ノートと数式', 'ペンで描く', '整ったPDF（Beta）'],
    title: '講義の数式、タブレットの手書きスケッチ、論文の資料をひとつに。',
    desc: '筆圧対応の.ink.svgの図の横に講義ノートを入力し、.canvasボードで文献を整理し、整ったTypst PDFを完全にオフラインで書き出せます。',
    modules: ['コア + 数式', 'スタイラスの手書き', 'Typst PDF（Beta）'],
    jumps: ['熱力学-L04.mdを開く'],
  },
  writing: {
    tab: '仕事と執筆',
    label: '仕事、執筆、創作',
    sTitle: '章を計画し、会議のフォローをして、気を散らさずに書けます。',
    sDesc: '長い原稿やチームの概要を書き、列のあるボードでアクション項目を動かし、章の見出しを図として見られます。',
    sModules: ['気を散らさない執筆', 'ボード', 'マインドマップ'],
    title: '章の構成を作り、会議のアクションを管理し、落ち着いたフォーカスモードで書けます。',
    desc: '長編の原稿やチームの概要を下書きし、#status/のかんばんの列でアクション項目を動かし、マインドマップ表示で構成をその場で確認できます。',
    modules: ['フォーカスモード', 'かんばんボード', 'マインドマップ'],
    jumps: ['本の構成案.mdを開く', 'マインドマップ表示を開く'],
  },
  dev: {
    tab: 'ソフトウェアと開発',
    label: 'ソフトウェアとアーキテクチャ',
    sTitle: '計画、手順のメモ、図をコードのそばに置けます。',
    sDesc: 'コード例を含むノートを書き、関連するノートを名前でリンクし、システムの各部分の組み合わせ方をホワイトボードに描けます。',
    sModules: ['ノート', 'ホワイトボード', 'リンクの地図'],
    title: 'RFC、ローカルのランブック、アーキテクチャのスケッチをコードのすぐ隣に。',
    desc: 'コードブロック付きのすっきりしたアーキテクチャノートを書き、[[wikilinks]]でモジュールをリンクし、オフラインのホワイトボード領域でシステム図を描けます。',
    modules: ['プレーンな.mdのコア', 'ホワイトボード', 'ローカルグラフ'],
    jumps: ['API-アーキテクチャ.mdを開く', 'ホワイトボード表示を開く'],
  },
  energy: {
    tab: 'エンジニアリング',
    label: 'エネルギー、機械、生産、制御',
    sTitle: 'エンジニアリングのプロジェクトの計算、図面、チェックリスト。',
    sDesc: '数式、測定値の表、改善のメモを図面の横に置けます。図面はどのWebブラウザでも開ける普通の画像ファイルとして保存されます。',
    sModules: ['ノートと数式', 'ペンで描く', 'ピンボードとボード'],
    title: 'マイクログリッドの容量計算、はりの荷重、タクトバランス、PIDループをひとつのフォルダに。',
    desc: '伝達関数、構造の表、組立ラインのカイゼンメモを、検証済みでオープンな、10年後も読める.ink.svgの図と一緒に保存できます。',
    modules: ['コアのノート + 数式', 'スタイラスの手書き', 'キャンバスとかんばん'],
    jumps: ['エネルギー運用', 'はりのモーメント', 'ライン平準化', 'PIDループ'],
  },
  econ: {
    tab: '経済と金融',
    label: '経済と金融',
    sTitle: '予算の前提、コストモデル、研究メモをつなげられます。',
    sDesc: '資料を名前でリンクし、計画がいつから元を取れるかを計算し、記事の構成を図にして、整ったレポートを共有できます。',
    sModules: ['リンクしたノート', 'マインドマップ', '整ったPDF（Beta）'],
    title: '四半期の前提、損益分岐モデル、研究メモをオフラインでリンク。',
    desc: '[[wikilinks]]で資料を相互にリンクし、CVP（損益分岐）の感度をモデル化し、マインドマップ表示で記事の構成を作り、整った顧客向けレポートを書き出せます。',
    modules: ['コアのWikilinks', 'マインドマップ', 'Typst PDF（Beta）'],
    jumps: ['Market-BreakEven.ink.svgを開く'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: '分野別の使い方',
  fileNames: { 'Weekly-Plan.md': '週間計画.md', 'Thermodynamics-L04.md': '熱力学-L04.md', 'Lecture-Sketch.ink.svg': '講義スケッチ.ink.svg', 'Book-Outline.md': '本の構成案.md', 'Product-Launch.md': '製品発表.md', 'API-Architecture.md': 'API-アーキテクチャ.md' },
  filesH: 'フォルダ内のファイル',
  toolsH: '使うツール',
  fields,
};
