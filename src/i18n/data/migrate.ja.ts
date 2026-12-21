// Japanese text of /migrate (src/i18n/strings/migrate.ts), same shape as English; summaries keyed by app slug.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Octapseへの乗り換え | ノートを持ってくる',
  description: '既存のMarkdownのノートフォルダをそのまま開くか、ほかのアプリからMarkdownのエクスポートを持ち込めます。',
  kicker: '移行',
  h1: 'フォルダを持ってきて、ファイルはそのまま。',
  ledeSimple: 'Octapseは、自分で選んだフォルダにある普通のファイルを読みます。ノートがすでにファイルなら、そのフォルダを開くだけです。ほかのアプリの中にある場合は、まずそのコピーを保存してください。',
  ledeExpert: 'Octapseは、自分で選んだフォルダにある普通のMarkdownファイルで動きます。Octapseの中に取り込む必要はありません。ノートのフォルダ、またはほかのアプリのエクスポートを指定するだけです。',
  pathsH: '2つの方法',
  option: '方法{n}',
  oneSimpleH: 'ノートがすでにファイルになっている',
  oneExpertH: 'すでにMarkdownファイルがある',
  oneSimple: 'Octapseを初めて起動したときに、そのフォルダを選んでください。Octapseは、編集するまでどのファイルもそのままにし、編集したときも入力した部分だけを変えます。',
  oneExpert: 'ようこそ画面でフォルダを選びます。Octapseは編集するまでどのファイルも変更せず、編集したときも変更した部分だけを書き換えます。',
  twoSimpleH: 'ノートがほかのアプリの中にある',
  twoExpertH: 'ノートがほかのアプリにある',
  twoSimple: 'ほとんどのノートアプリは、ノートのコピーを保存できます（「エクスポート」と呼ばれることが多い機能です）。Markdownを選び、コピーを空のフォルダに保存してから、そのフォルダをOctapseで開いてください。リンクや画像は、ほかのアプリがコピーに含めている範囲で一緒に移ります。',
  twoExpert: 'Markdownとして空のフォルダにエクスポートし、そのフォルダを開きます。フォルダはフォルダのまま残り、リンクと添付ファイルは、エクスポートが保持している範囲でそのまま動作します。',
  knowH: '知っておくと便利なこと',
  knowHtml: [
    'コピーを保存しても、ほかのアプリでは何も変わりません。そこにあるノートはそのままです。',
    '名前が<code>.md</code>で終わるファイルはMarkdownです。見出しの前の<code>#</code>のような、少しの書式が付いた普通のテキストです。',
    'コピーが<code>.zip</code>ファイルで届いた場合は、まず展開してから中のフォルダを開いてください。',
    'まずは見て回りたい場合は、{folders}のどれかから始めてください。',
  ],
  folders: 'サンプルフォルダ',
  appsH: 'ほかのアプリから移る',
  appsSub: '短いガイドです。どれも現在のリリースで確認しています。',
  readGuide: 'ガイドを読む →',
  summaries: {
    obsidian: 'ノートフォルダをそのまま開きます。',
    logseq: 'ファイルベースのグラフを直接開きます。',
    joplin: 'Markdownとしてエクスポートし、フォルダを開きます。',
    upnote: 'Markdownとしてエクスポートし、フォルダを開きます。',
    bear: '添付ファイル付きでノートをMarkdownとしてエクスポートします。',
    'apple-notes': 'Markdownとしてエクスポートするか、貼り付けます。',
  },
  trademark: '記載された製品名は、それぞれの所有者の商標です。Octapseはそのいずれとも提携していません。',
  endHeadline: '自分のノートフォルダで試してみませんか。',
  endSecondary: 'すべての機能を見る',
};
