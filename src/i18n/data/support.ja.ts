// Japanese text of /support (src/i18n/strings/support.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md. App menu names stay English.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'ヘルプ | Octapse',
  description: '質問やバグ報告の方法。',
  kicker: 'ヘルプ',
  h1: '質問とバグ報告',
  ledeSimple: '困ったとき、うまく動かないところを見つけたとき、アイデアがあるときは、ご連絡ください。自分の言葉で短く書いてもらえれば十分です。',
  ledeExpert: '質問、バグ報告、アイデアを歓迎します。1通のメッセージに1つの問題にしていただくと、早く回答できます。',
  contact: '連絡先',
  howH: '連絡の仕方',
  stepsHtml: [
    '{mail}あてに書いてください。',
    'やりたかったことと、実際に起きたことを書いてください。',
    '使っているデバイスを書き添えてください。たとえば「Android 15のスマートフォン」や「Fedoraのノートパソコン」です。',
    'Octapseのバージョンを書き添えてください。「Settings」を開き、「About」を開いて「Copy version info」を選び、メッセージに貼り付けます（アプリは今のところ英語です）。',
  ],
  contactExpertHtml: '{mail}あてに、デバイス、そのシステムのバージョン、Octapseのバージョン（Settings › About › Copy version info）を添えてご連絡ください。',
  replyTime: '通常、数日以内に回答します。',
  reportH: '役に立つバグ報告',
  report: [
    'アプリを開くところから、バグが起きるまでの手順。',
    '期待したことと、実際に起きたこと。',
    '新しい空のノートフォルダでも起きるかどうか。',
    'クラッシュやフリーズの場合：おおよその発生時刻と、そのときアプリがしていたこと。',
  ],
  privacyH: 'ノートは手元に',
  privacySimple: 'ノートは送らないでください。バグを見つけるためにノートが必要な場合は、こちらからそのノート1つだけをお願いします。送る前に、個人的な内容は削除してかまいません。',
  privacyExpert: 'バグの再現のために1つのノートをお願いした場合を除き、ノートは送らないでください。',
  beforeH: '連絡する前に',
  beforeHtml: [
    '{guides}では、ノートの移し方と、すべてのデバイスでノートを使う方法を説明しています。',
    '{download}では、自分のデバイスに合ったファイルを選べます。',
    '{demo}では、インストールなしで動作を確認できます。',
  ],
  beforeExpertHtml: '連絡する前に：{guides}では、ノートの移し方と、すべてのデバイスでノートを使う方法を説明しています。',
  translateH: 'Octapseの翻訳に協力する',
  translateSimpleHtml: 'Octapseはさらに多くの言語に翻訳されているところです。自分の言語で不自然な言葉やぎこちない言葉があれば、{translate}でより良い言葉を提案できます。プログラミングは不要です。',
  translateExpertHtml: 'アプリのテキスト、言語ごとの用語集、スタイルのルールは{translate}（MIT）にあります。誤ったテキストは「Translation error」のissueフォームで報告するか、<code>locales/&lt;code&gt;/</code>を変更してpull requestを作成してください。方法は<code>CONTRIBUTING.md</code>で説明しています。',
  links: {
    guides: 'ガイド',
    download: 'ダウンロードページ',
    demo: 'インタラクティブデモ',
    slot: '連絡先',
    translate: 'GitHubのoctapse-translations',
  },
};
