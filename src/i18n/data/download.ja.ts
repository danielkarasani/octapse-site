// Japanese text of /download and <DownloadCards /> (src/i18n/strings/download.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md. File notes repeat src/data/releases.json.
import type { Download } from '../strings/download';

export const download: Download = {
  title: '{where}版Octapseをダウンロード',
  description: '{where}版のOctapseを入手できます。ノートは、自分で選んだフォルダの普通のMarkdownファイルのままです。',
  kicker: 'ダウンロード',
  h1: 'Octapseをダウンロード',
  ledeSimple: '下から自分のデバイスを選んでください。ノートは自分で選んだフォルダに保存され、Octapseを削除してもノートはそのまま残ります。',
  ledeExpert: 'プラットフォームごとに1つのアプリ。ノートは自分で選んだフォルダに置かれ、Octapseをアンインストールしてもそのまま残ります。',
  platformsH: 'プラットフォーム',
  noticeSimple: 'まだ準備中です。最初の公開バージョンとともに、ここにダウンロードボタンが表示されます。それまでは、提供予定の内容をこのページで紹介しています。',
  noticeExpert: 'リリース前のプレビュー：パッケージへの直接リンクとSHA-256チェックサムは、最初の公開リリースv0.1.0とともに公開されます。',
  pickH: 'どれを選べばよいかわからない場合',
  androidHtml: '<b>Androidのスマートフォン・タブレット：</b><code>.apk</code>ファイルを入手し、デバイスで開きます（許可するかどうかをAndroidが一度だけ確認します）',
  storeLive: '。Google PlayからOctapseを入手することもできます。',
  storeSoon: '。OctapseはGoogle Playにも登場する予定です。',
  linuxHtml: '<b>Linuxのパソコン：</b>Fedoraなら<code>.rpm</code>、UbuntuとDebianなら<code>.deb</code>を選びます。どのLinuxかわからない場合は<code>.AppImage</code>を選んでください。インストールせずに直接起動できる1つのファイルです。',
  elseLabel: 'その他：',
  notYetWin: 'Windowsは後日、Mac、iPhone、iPadは公開後に対応します。',
  notYetApple: 'Mac、iPhone、iPadは公開後に対応します。',
  afterHtml: '<b>インストール後：</b>Octapseを開き、ノート用のフォルダを選ぶか、新しく作ります。{folders}のどれかから始めることもできます。',
  checkSimpleH: '任意：ファイルが本物か確かめる',
  checkExpertH: 'ダウンロードの確認方法',
  checkSimpleHtml: '各ファイルには、チェックサムと呼ばれる長いコードが付いています。ファイルのコードが公開されているものと一致すれば、ファイルは欠けることも変わることもなく届いています。ほとんどの人はこの手順を省略できます。手順はページ上部で<strong>エキスパート</strong>に切り替えると表示されます。',
  checkExpertHtml: 'ファイルのSHA-256を、<code>SHA256SUMS</code>{sums}に記載された値と比較します。Linuxの場合：<code>sha256sum file</code>。',
  notes: 'リリースノート',
  notesFor: '（{tag}）',
  endHeadline: 'すでにMarkdownのノートがありますか。',
  endSub: 'ファイルを変換もインポートもせずに、既存のどんなフォルダでもOctapseで開けます。',
  endSimpleHeadline: 'すでにフォルダでノートを管理していますか。',
  endSimpleSub: '今あるフォルダをそのまま開けます。何も変換されず、何も移動されません。',
  endPrimary: 'デモを試す',
  endSecondary: '乗り換え方',
  status: {
    available: '提供中',
    later: '後日',
    planned: '公開後',
  },
  yours: '使用中のデバイス',
  laterSimple: '後日：Windows 10と11。実際のパソコンでテストが済みしだい対応します。',
  laterExpert: '後日：Windows 10と11。実機での初回起動チェックに合格しだい対応します。',
  minAndroid: 'Android {v}以降。',
  plain: {
    '.rpm': 'Fedora',
    '.deb': 'Ubuntu、Debian',
    '.AppImage': 'わからない場合',
    '.apk': 'スマートフォン・タブレット',
  },
  fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian、Ubuntu', '.AppImage': 'ほとんどのディストリビューション', '.apk': 'スマートフォン・タブレット', '.exe': 'インストーラー' },
  summaries: {
    linux: 'Fedoraやほかのディストリビューション向け。',
    android: 'スマートフォンとタブレット、スタイラスにも対応。アプリ専用の保存領域以外のフォルダにノートを置く場合は、Androidの「すべてのファイルへのアクセス」権限が必要です。',
    windows: 'Windows 10と11。',
    apple: '予定あり、時期は未定。',
  },
  storeNotes: { android: 'Google Playに近日登場。' },
  getOn: '{store}で手に入れよう',
  follow: '新しいリリースをフォロー',
};

export const foldersLink = 'サンプルフォルダ';
