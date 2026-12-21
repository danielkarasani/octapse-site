// Japanese text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Drafted by Claude. Polite です/ます, no 「あなた」.
// Terms: the app's glossary/ja.md and src/i18n/GLOSSARY.md; code, syntax and file extensions stay as in English.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: '日常',
    eyebrow: '暮らしと、落ち着いた計画',
    headline: '買い物リスト、旅行の計画、レシピ、デイリーノートを、静かなフォルダひとつにまとめます。',
    simpleDesc: '普通のリストを書いて、終わったものからチェックします。写真やレシピは自分のスマートフォンとパソコンにオフラインで保存され、アカウントも広告もありません。',
    expertNote: 'コアのMarkdownタスク（- [ ] / @due）、デイリーノートの## Time logへの追記、任意のDay Queue、写真のEXIF位置情報の自動削除。',
    examples: [
      { title: '毎週の買い物と用事', desc: 'スマートフォンで項目をチェックします。完了した行もプレーンテキストのまま整っています。', file: '週間計画.md' },
      { title: '旅行と持ち物リスト', desc: '電車の時刻、地図、オフラインの写真をひとつの旅行フォルダに保存します。', file: 'ドロミテ山行.md' },
      { title: 'レシピと家のメモ', desc: 'お気に入りのレシピ、分量、リフォームのリマインダーをリンクします。', file: 'レシピ.md' },
    ],
    demoLinks: ['デモで日常のノートを試す'],
  },
  education: {
    tabLabel: '教育',
    eyebrow: '学校、大学、教える仕事',
    headline: '講義ノート、読書の要約、タブレットでの手書きを並べて置けます。',
    simpleDesc: '学生と先生に向いています。授業ごとにフォルダを分け、スタイラスで説明を描き、整った配布資料をオフラインで用意できます。',
    expertNote: '必要なときだけ描画するKaTeX数式、ネイティブのTypst .typプレビュー（Beta）、筆圧対応の.ink.svgノートブック、予定中のFSRS-6フラッシュカード。',
    examples: [
      { title: '授業とゼミのノート', desc: '入力したアウトラインと、タブレットで手描きした図を組み合わせます。', file: '講義ノート.md' },
      { title: '指導案とシラバス', desc: '学期のテーマ、課題の日付、印刷できる資料を整理します。', file: '授業計画.md' },
      { title: '試験対策', desc: '重要な公式、チェックリスト、静かな勉強時間をまとめます。', file: '試験準備.md' },
    ],
    demoLinks: ['デモで勉強ノートを試す'],
  },
  literature: {
    tabLabel: '文学',
    eyebrow: '本、論文、人文学',
    headline: 'じっくり読み、引用を残し、テーマをつなぎ、長い原稿をすっきり書けます。',
    simpleDesc: '文学研究者、書き手、読者のために作りました。章、ページ付きの引用、登場人物のつながりを、長く使えるプレーンテキストでリンクしたまま保てます。',
    expertNote: '双方向の[[wikilinks]]、リンクされていないメンションのリンク化、脚注、GFMの表、フォーカスモード、見出しに基づくマインドマップのアウトライン。',
    examples: [
      { title: '本と論文のノート', desc: '正確な引用、ページ番号、感想を並べて残します。', file: '読書記録.md' },
      { title: 'エッセイと原稿', desc: 'フォーカスモードでサイドバーを隠し、ひとつの章に集中します。', file: '本の構成案.md' },
      { title: 'テーマと参考文献', desc: '著者、モチーフ、出典をリンクして、考えの流れをたどりやすくします。', file: '文学マップ.canvas' },
    ],
    demoLinks: ['執筆アウトラインを開く', 'マインドマップ表示を試す'],
  },
  design: {
    tabLabel: 'デザインとアート',
    eyebrow: 'ビジュアルで考える人、スタジオ、作り手',
    headline: '資料をピン留めし、ペンでレイアウトを描き、プロジェクトの概要を作品のそばに置けます。',
    simpleDesc: '画像、色のメモ、ラフスケッチを自由なビジュアルボードに並べながら、クライアントの意見や印刷仕様はきちんと文字で残せます。',
    expertNote: '無限に広がる.ink.svgのスタイラスキャンバス（パームリジェクション、投げ縄、消しゴム）、.canvas 1.0ボード、オフラインのホワイトボード領域。',
    examples: [
      { title: 'ビジュアルのムードボード', desc: 'スケッチ、ノート、参考画像をひとつのボードに並べます。', file: 'ムードボード.canvas' },
      { title: 'ペンでのすばやいサムネイル', desc: 'どこでも表示できるオープンなSVGファイルで、構図やロゴの下書きをします。', file: 'サムネイル.ink.svg' },
      { title: '展示とスタジオの記録', desc: '材料費、額装の寸法、ギャラリーの締め切りを記録します。', file: 'スタジオ概要.md' },
    ],
    demoLinks: ['ビジュアルボードを見る', 'ホワイトボードと手書きを試す'],
  },
  music: {
    tabLabel: '音楽',
    eyebrow: '練習記録、歌詞、作詞作曲',
    headline: '歌詞、コード譜、セットリスト、落ち着いた練習記録をオフラインで保存します。',
    simpleDesc: '歌詞をすっきり書き、余白にテンポやキーを書き込み、曲の構成を描いて、リハーサルのメモをスマートフォンやタブレットですぐ見られるようにします。',
    expertNote: 'コード譜をそろえる等幅ブロック、落ち着いたストップウォッチとポモドーロの集中タイマー、## Time logの行、オフラインのPDF書き出し（Beta）。',
    examples: [
      { title: '作詞作曲とコード', desc: '歌詞、構成の順番、コード進行をステージでも読みやすく保ちます。', file: '曲の下書き.md' },
      { title: '練習の習慣', desc: '練習した曲とテンポの目標を記録します。うるさい連続記録カウンターはありません。', file: '練習記録.md' },
      { title: 'セットリストとライブ', desc: '曲順、機材チェックリスト、会場のメモをひとつのフォルダにまとめます。', file: 'セットリスト.md' },
    ],
    demoLinks: ['執筆とプランナーを開く'],
  },
  creative: {
    tabLabel: 'クリエイティブとメディア',
    eyebrow: 'コンテンツ企画、台本、ストーリーテリング',
    headline: '台本、撮影、編集カレンダー、SNS投稿を落ち着いて計画できます。',
    simpleDesc: 'シンプルなステータスボード、ショットリスト、キャプションで、ひらめきを公開まで進めます。内容がSNSの中に消えてしまうことはありません。',
    expertNote: 'タグ#status/で動くかんばんボード、落ち着いたWIP表示、2x2のアイゼンハワー・マトリクス、.canvasのストーリーボード。',
    examples: [
      { title: '編集カレンダー', desc: '毎週のチェックリストで、アイデアを下書きから予約まで追いかけます。', file: 'コンテンツ計画.md' },
      { title: '動画とポッドキャストの台本', desc: 'リサーチのメモ、タイムスタンプ、ゲストへの質問をきれいにリンクします。', file: 'エピソード-012.md' },
      { title: '撮影チェックリスト', desc: 'ライティング図、ロケ地のメモ、キャプションの下書きをまとめておきます。', file: 'ショットリスト.md' },
    ],
    demoLinks: ['コンテンツとかんばんを開く'],
  },
  business: {
    tabLabel: 'ビジネスとキャリア',
    eyebrow: '仕事のノート、財務、就職の計画',
    headline: '会議、顧客メモ、予算、キャリアのノートを、自分で持つファイルに整理できます。',
    simpleDesc: '会議のアクション、四半期の前提、ポートフォリオの下書き、面接準備をプレーンテキストで残せます。バックアップも、誰とでも共有することもできます。',
    expertNote: '相互リンクされた単位経済モデル、Market-BreakEven.ink.svg、今日のコックピット、かんばん/アイゼンハワーのタスク表示、任意のWebDAV同期（Betaを予定）。',
    examples: [
      { title: '会議とフォローアップ', desc: 'どの会議ノートにもアクションを書き、ひとつのキューで見直せます。', file: 'クライアントメモ.md' },
      { title: '経済分析とメモ', desc: '予算、前提、明快な意思決定の要約をリンクしておきます。', file: 'Unit-Economics.md' },
      { title: 'キャリアとポートフォリオ', desc: '履歴書の下書き、カバーレター、面接で話すエピソードを長く手入れします。', file: 'キャリアノート.md' },
    ],
    demoLinks: ['経済とビジネスを試す'],
  },
  software: {
    tabLabel: 'ソフトウェアとCS',
    eyebrow: '開発者、アーキテクト、研究者',
    headline: 'RFC、ランブック、アーキテクチャボード、プレーンテキストの仕様を、仕事のすぐそばに置けます。',
    simpleDesc: 'キーボードでのすばやい検索、きれいなコードブロック、図のボードが、Gitやどんなエディターとも問題なく使える普通のファイルに入っています。',
    expertNote: '100,000件のノートを対象にしたネイティブのRust SQLite FTS5、Ctrl+Jのキーボードヒント、temp+renameによるアトミック保存、バイトを保つ差分、ローカルのリンクグラフ。',
    examples: [
      { title: 'アーキテクチャとRFC', desc: '技術的な決定を読みやすいMarkdownにして、図と一緒にバージョン管理します。', file: 'API-アーキテクチャ.md' },
      { title: '運用ランブック', desc: 'トラブル対応のチェックリストを、すばやく検索できる形で完全にオフラインで保ちます。', file: 'ランブック.md' },
      { title: '研究論文', desc: 'ベンチマーク、アルゴリズム、システム図をひとつのグラフでリンクします。', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['ソフトウェアとホワイトボードを開く'],
  },
  engineering: {
    tabLabel: 'エンジニアリング',
    eyebrow: 'エネルギー、機械、生産、制御',
    headline: '容量計算シート、数式、構造の検討、オープンなベクター図面をひとつにまとめます。',
    simpleDesc: 'エンジニアと工学を学ぶ人のために、細部まで作り込みました。計算、部品表、カイゼンのメモ、わかりやすい図を組み合わせ、何十年後でも読めます。',
    expertNote: '工学機能をすべて：KaTeX + Typst（Beta）、.ink.svgのベクター図、GFMの荷重表、かんばん/アイゼンハワー、ローカルグラフ、書き換えゼロの差分。',
    examples: [
      { title: 'エネルギーとマイクログリッド', desc: '太陽光アレイ、蓄電池の運用、1日の負荷曲線をまとめて検討します。', file: 'Microgrid-Dispatch.ink.svg' },
      { title: '機械と構造', desc: 'はりのせん断力図・曲げモーメント図を、材料の検討と並べて記録します。', file: 'Beam-SFD-BMD.ink.svg' },
      { title: '生産と制御', desc: '組立ラインのタクトバランス、VSMマップ、PIDループの調整を追跡します。', file: 'PID-Loop.ink.svg' },
    ],
    demoLinks: ['エネルギー運用', 'はりのSFDとBMD', 'ライン平準化VSM', 'PID制御ループ'],
  },
};

export const areasUi: AreasUi = { tablist: '活用分野', technical: '技術メモ：', folder: '{area}のフォルダ', svgCore: 'Core', svgDocs: 'ドキュメント', svgNotes: 'ノート', texts: areas };
