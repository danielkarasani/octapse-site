// Japanese text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order; `ui` holds the other strings of foldersUi.ja.
// Drafted by Claude; polite です/ます, no pronouns for the reader; terms from octapse-translations glossary/ja.md
// and src/i18n/GLOSSARY.md. Card text short, file extensions unchanged, `tool` shown in the fold-out "Technical details".
import type { FolderGroup } from '../../data/folders';
import type { FolderText, FoldersUi } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: '家庭と暮らし',
  study: '学習と教育',
  work: '仕事とビジネス',
  creative: '創作',
  technical: '科学と技術',
};

export const cards: Record<string, FolderText> = {
  // 家庭と暮らし
  'home-family': { name: '家庭', who: '家族', desc: '共有の買い物リスト、家事、学校の予定、そしていつも見つからない保証書のメモ。', files: ['買い物リスト.md', '家事.md', '学校の予定.md', 'ボイラー保証書.pdf'], tool: '@due付きのタスク' },
  'trip-to-lisbon': { name: 'リスボン旅行', who: '旅行者', desc: '持ち物リスト、チケット、日ごとの予定とルートのスケッチ。機内でもオフラインで読めます。', files: ['持ち物.md', '日ごとの予定.md', 'チケット.pdf', 'ルート.ink.svg'], tool: 'オフラインの添付ファイル' },
  recipes: { name: 'レシピ', who: '家で料理をする人', desc: 'お気に入りの料理を週の献立にリンク。チェックの付いていない項目はタスクリストに集まります。', files: ['ラザニア.md', '献立表.md', '食品ストック.md'], tool: 'リンクとバックリンク' },
  'health-fitness': { name: '健康とフィットネス', who: 'どなたでも', desc: 'トレーニング記録、医師への質問、服薬のリマインダー。すべて自分のデバイスに残ります。', files: ['トレーニング記録.md', '医師への質問.md', 'リマインダー.md'], tool: 'デイリーノート' },
  money: { name: 'お金', who: 'どなたでも', desc: '毎月の予算、解約するサブスクリプション、税金の書類。非公開で、オフラインで。', files: ['2027年の予算.md', 'サブスクリプション.md', '税金の書類.md'], tool: 'プレーンテキストの表' },
  wedding: { name: '結婚式', who: 'イベントの準備をする人', desc: '招待客リスト、会場の候補、席次のスケッチ、そして当日までのタスクボード。', files: ['招待客.md', '会場.md', '席次.ink.svg', 'ボード.md'], tool: 'かんばんボード' },
  // 学習と教育
  semester: { name: '学期', who: '学生', desc: '講義ごとに1つのノート、試験日を1つのリストに、板書の簡単なスケッチ。', files: ['第01回講義.md', '試験.md', '板書スケッチ.ink.svg'], tool: '月表示のカレンダー' },
  thesis: { name: '論文', who: '学生と研究者', desc: '章、文献にリンクした読書メモ、締め切りを見失わないスケジュール。', files: ['第1章.md', '参考文献.md', 'スケジュール.md'], tool: 'PDFへのエクスポート' },
  'learning-spanish': { name: 'スペイン語学習', who: '語学を学ぶ人', desc: '新しい単語、文法のメモ、毎日の練習チェックリスト。どれもすぐに検索できます。', files: ['単語.md', '文法.md', '練習.md'], tool: '全文検索' },
  'lesson-plans': { name: '授業計画', who: '教師', desc: 'クラスごとの計画、PDFの配布プリント、月曜までに準備することのリスト。', files: ['7B組.md', '配布プリント.pdf', '月曜の準備.md'], tool: '1日のプランナー' },
  // 仕事とビジネス
  'job-search': { name: '転職活動', who: 'キャリアを変えたい人', desc: '応募先をカードにして、送付済みから面接へ移動。やり取りごとにメモも残せます。', files: ['応募先.md', '面接メモ.md', '履歴書.pdf'], tool: 'かんばんのステータス列' },
  'small-shop': { name: '小さなお店', who: '店主', desc: '仕入れ先、出す注文、営業時間の変更、ショーウィンドウのアイデア。', files: ['仕入れ先.md', '発注.md', 'ショーウィンドウ案.ink.svg'], tool: 'ノートをまたぐタスク' },
  clients: { name: 'クライアント', who: 'フリーランス', desc: 'クライアントごとに1つのノート、議事録、期限のある請求書を、今日大事なものから順に並べます。', files: ['ロッシ・ベーカリー.md', '議事録.md', '請求書.md'], tool: 'アイゼンハワー・マトリクス' },
  meetings: { name: '会議', who: 'チームとマネージャー', desc: '議題と決定事項をプレーンテキストで。アクションは書き写さなくてもタスクになります。', files: ['2027-01-12.md', '決定事項.md', 'アクション.md'], tool: 'Day Queue' },
  // 創作
  novel: { name: '小説', who: '書き手', desc: '章、登場人物、並べ替えられるプロット。フォーカスモードでほかのものはすべて隠れます。', files: ['第03章.md', '登場人物.md', 'プロット.md'], tool: 'フォーカスモードとアウトライン' },
  songwriting: { name: '曲作り', who: 'ミュージシャン', desc: '歌詞、コード譜、セットリスト、ボイスメモの添付ファイルを並べて。', files: ['夜行列車の歌詞.md', 'コード.md', 'セットリスト.md', 'デモ.m4a'], tool: '添付ファイル' },
  'design-portfolio': { name: 'デザインポートフォリオ', who: 'デザイナーとアーティスト', desc: 'プロジェクトの説明、スタイラスで描いたムードスケッチ、各回のフィードバック。', files: ['ポスターシリーズ.md', 'ムードボード.ink.svg', 'フィードバック.md'], tool: 'スタイラスでのスケッチ' },
  'content-calendar': { name: 'コンテンツカレンダー', who: 'クリエイター', desc: '動画のアイデア、台本、毎週の投稿スケジュールを1つのボードに。アイデアから公開まで。', files: ['アイデア.md', '第12回の台本.md', '投稿スケジュール.md'], tool: 'かんばんとカレンダー' },
  // 科学と技術
  'lab-notebook': { name: '実験ノート', who: '研究者', desc: '日付付きの実験記録、数式、結果の表。どのアプリよりも長く残るファイルで。', files: ['2027-02-03.md', 'プロトコル.md', '結果.md'], tool: 'KaTeXによる数式' },
  'bridge-project': { name: '橋梁プロジェクト', who: 'エンジニア', desc: '荷重計算、手描きのスケッチ、仕様、設計レビュー用のタスクボード。', files: ['荷重.md', '梁.ink.svg', '仕様.md', 'レビュー.md'], tool: '数式ツールバーとTypst' },
  'side-project': { name: '個人開発', who: '開発者', desc: 'アーキテクチャのメモ、コード片、バグリスト、リリース前のチェックリストをバージョン管理で。', files: ['アーキテクチャ.md', 'バグ.md', 'リリース.md'], tool: 'gitで管理するプレーンファイル' },
};

export const ui: Omit<FoldersUi, 'groups' | 'cards'> = {
  legend: 'サンプルフォルダを分野別に表示',
  all: 'すべて（{n}）',
  gridLabel: 'サンプルフォルダ',
  filesLabel: '「{name}」のサンプルファイル',
  getLabel: 'サンプルフォルダ「{name}」をダウンロード（.zipファイル）', // begins with the visible text (axe: label-content-name-mismatch)
  get: 'サンプルフォルダ',
  kindNote: 'ノート（.md）',
  kindSketch: 'スケッチ',
  kindAttachment: '添付ファイル',
  samplesSimple: 'どのカードにも、実際のノートが入ったサンプルフォルダがあります。解凍してOctapseで開き、自分用に変えてください。',
  samplesExpertHtml: '各サンプルフォルダはOctapse独自の構文を使っています。<code>@due</code>、<code>@pri</code>、<code>@recur</code>付きのタスク、<code>#status/</code>の列を持つボードノート、数式、<code>.ink.svg</code>のスケッチです。添付ファイルは各自で追加してください。',
  getAll: '{n}個のサンプルをすべてダウンロード（.zip）',
};
