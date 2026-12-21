// Japanese text of the parts every page shares (src/i18n/strings/chrome.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md.
import type { Chrome } from '../strings/chrome';

export const chrome: Chrome = {
  home: 'Octapse、ホーム',
  mainNav: 'メインメニュー',
  footNav: 'フッター',
  nav: { '/features': '機能', '/demo': 'デモ', '/download': 'ダウンロード', '/migrate': '移行', '/roadmap': 'ロードマップ' },
  foot: {
    '/features': '機能', '/demo': 'インタラクティブデモ', '/download': 'ダウンロード', '/migrate': '移行', '/roadmap': 'ロードマップ', '/whats-new': '更新情報', '/guides': 'ガイド', '/support': 'サポート', '/contribute': '協力する', '/privacy': 'プライバシー', '/legal': '運営者情報',
  },
  depth: '説明の詳しさ',
  simple: 'シンプル',
  expert: 'エキスパート',
  toDark: 'ダークテーマに切り替え',
  toLight: 'ライトテーマに切り替え',
  language: '言語',
  langList: '言語',
  donate: '寄付',
  noTrack: 'このサイトはCookieもトラッキングも使いません。',
  helpTranslate: 'Octapseの翻訳に協力する',
  fixTranslation: 'この翻訳の誤りはGitHubでお知らせください',
  draftNote: 'この翻訳はまだネイティブスピーカーの確認を受けていません。',
  and: 'と',
  download: 'ダウンロード',
  downloadPlanned: 'ダウンロード予定',
  downloadFor: '{os}版をダウンロード',
  tryDemo: 'デモを試す',
  tryInteractive: 'インタラクティブデモを試す',
  allDownloads: 'すべてのダウンロード',
  noAccount: 'アカウント不要、オフラインで動作',
  available: '対応OS',
  comingTo: '対応予定',
  endHeadline: 'ノートは自分のフォルダに。いつまでも自分のものです。',
  rail: '基本の約束',
  railFiles: '自分のものになる普通のファイル',
  railOffline: 'オフラインで動作',
  railNoAccount: 'アカウントもトラッキングもなし',
  notes: ['週間計画.md', 'リスボン旅行', '論文.md', 'レシピ', 'クライアント.md', '授業計画', '実験ノート', '小説の下書き'],
  hintSimple: 'シンプル表示です。技術的な詳細は、ページ上部で「エキスパート」に切り替えてください。',
  hintExpert: 'エキスパート表示：仕様、PKM、かんばん、アイゼンハワー・マトリクス、バイト単位のファイルの詳細。わかりやすい説明は、ページ上部で「シンプル」に切り替えてください。',
};
