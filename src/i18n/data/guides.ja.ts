// Japanese text of /guides (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Octapseのガイド',
  description: 'スマートフォン、タブレット、パソコンで同じノートを使えます。今あるファイルをそのまま使うか、ほかのアプリからノートのコピーを保存して開きます。',
  kicker: 'ガイド',
  h1: 'ガイド',
  ledeSimple: '1つずつ順を追って説明する短いページです。どれもダウンロードできるOctapseに合わせて書かれているため、説明する部分が完成した時点でガイドが公開されます。',
  ledeExpert: '短く実用的なページです。どれも現在のリリースのOctapseについて説明しています。',
  allH: 'すべてのガイド',
  migrate: {
    h: 'ほかのアプリから移る',
    simple: '今あるファイルをそのまま使うか、ほかのアプリからノートのコピーを保存して開きます。',
    expert: 'ノートフォルダをそのまま開くか、Markdownのエクスポートを持ち込みます。',
  },
  compare: { h: 'Octapse とほかのノートアプリ', text: 'ほかの {n} 個のノートアプリがノートをどこに保存し、どう同期し、何を書き出せるか。すべての記述に出典があります。英語のページです。' },
  read: '読む →',
  devices: {
    h: 'すべてのデバイスでノートを',
    simple: 'スマートフォン、タブレット、パソコンで同じノートを使えます。',
    expert: 'スマートフォン、タブレット、パソコンで1つのノートフォルダを使います。',
  },
  devIntro: 'ノートは普通のファイルなので、2台のデバイスでフォルダを同じ状態に保つアプリなら、どれでも運べます。Octapseのアカウントは必要ありません。',
  devSteps: ['スマートフォンでは、アプリ専用の保存領域ではなく、自分で選んだフォルダにノートを置きます。専用領域はほかのアプリから見えません。', '両方のデバイスにフォルダ同期アプリを入れ、ノートのフォルダを共有します。', 'すでにノートがあるデバイスから始めます。もう一方では、同期が終わるまでフォルダを空のままにします。', '両方のデバイスでそのフォルダをOctapseで開きます。スマートフォンでは、アプリに戻ったときやノートのフォルダを更新したときに変更を確認します。'],
  devClash: '両方のデバイスで同じノートを同時に変更すると、多くの同期アプリは両方の版を2つのファイルとして残します。両方を開き、残したい内容を写してから、余分なほうを削除してください。',
  devExpertHtml: '同期アプリでは、保存中だけ存在する<code>*.octapse-tmp</code>と<code>*.octapse-move</code>を除外してください。検索インデックスがフォルダに置かれることはありません。',
  newH: 'Octapseは初めてですか',
  newHtml: [
    'まずは使い心地を確かめてください。{demo}はブラウザで動き、インストールは不要です。',
    'すでに動くものから始めてください。{folders}のどれかをダウンロードして開きます。',
    'インストールの準備ができたら、{download}で自分のデバイスに合ったファイルを選べます。',
  ],
  links: {
    demo: 'インタラクティブデモ',
    folders: 'サンプルフォルダ',
    download: 'ダウンロードページ',
  },
  endHeadline: '今すぐOctapseを試してみませんか。',
  endSecondary: 'インタラクティブデモを開く',
};
