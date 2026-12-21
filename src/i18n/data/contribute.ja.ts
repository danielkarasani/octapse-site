// Japanese text of the Contribute page (src/i18n/strings/contribute.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Octapseをもっと良くする',
  description: 'バグの報告、アイデアの提案、翻訳の手伝い、自分の分野のサンプルフォルダの共有。',
  kicker: '協力する',
  h1: 'Octapseをもっと良くする',
  ledeSimple: 'コードを書く必要はありません。わかりやすいバグ報告、自分の言語でのより良い言葉、自分の分野のフォルダのアイデア、どれも役に立ちます。',
  ledeExpert: 'アプリのコードは今のところ非公開のため、協力はissue、翻訳、サンプルフォルダを通じて行います。',
  listLabel: '協力の方法',
  cards: {
    report: {
      h: 'バグを報告する・アイデアを伝える',
      simpleHtml: 'うまく動かないところを見つけた、またはOctapseにできてほしいことがある場合は、GitHubで{issue}してください。GitHubのアカウントがない場合は、{mail}までご連絡ください。',
      expertHtml: '{issue}：1つのissueにバグかアイデアを1つ。手順、期待した結果、実際の結果、デバイス、Octapseのバージョンを添えてください。先に{issues}を確認してください。GitHubのアカウントがない場合：{mail}。',
    },
    translate: {
      h: '翻訳に協力する',
      simpleHtml: 'このサイトは{count}の言語で利用できます。{translate}で、より良い言葉を提案したり、新しい言語を始める手伝いをしたりできます。',
      expertHtml: 'アプリのテキストと言語ごとの用語集は{translate}（MIT）にあります。変更はpull requestで提案してください。新しい言語はそのテンプレートから始めます。',
    },
    folders: {
      h: 'フォルダのアイデアを共有する',
      simpleHtml: '自分の分野でOctapseをどう使うかを見せてください。{folders}のように、フォルダに短いノートをいくつか入れるだけです。良いアイデアは仲間入りできます。',
      expertHtml: '自分で書いた普通の<code>.md</code>ファイルを入れた小さなフォルダで、個人的な内容は含めないでください。<code>.zip</code>にして新しいissueに添付します。書き方は{folders}を参考にしてください。',
    },
    test: {
      h: 'テスト版を試す',
      simpleHtml: '{download}からテスト版をインストールし、うまく動かないところを教えてください。テスト版にはまだ粗い部分があるかもしれないので、ノートフォルダのコピーを取っておいてください。',
      expertHtml: 'テスト版は{download}にあります。不具合の再発（リグレッション）は、「Settings › About › Copy version info」で得たバージョンを添えて報告してください。フォルダのバックアップを取っておいてください。',
    },
    word: {
      h: '誰かに伝える',
      simpleHtml: 'ノートがたくさんのアプリに散らばっている知り合いはいませんか。このサイトへのリンクを送ってみてください。',
      expertHtml: '自分のページ、ノート、リストからのリンクは、ほかの人がOctapseを見つける助けになります。このサイトには共有ボタンがないため、何も追跡されません。',
    },
  },
  links: {
    issue: 'issueを作成',
    issues: '未解決のissue',
    slot: 'プロジェクトのメールアドレス（近日公開）',
    support: 'サポートページ',
    translate: '翻訳リポジトリ',
    folders: 'サンプルフォルダ',
    download: 'ダウンロードページ',
  },
  endHeadline: 'ご協力ありがとうございます。',
  endSecondary: 'デモを試す',
};
