// Japanese text of /guides (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Octapseのガイド',
  description: 'すべてのデバイスでノートを使う、ワンステップで書き留める、ほかのアプリからノートを移す。',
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
  read: '読む →',
  devices: {
    h: 'すべてのデバイスでノートを',
    simple: 'スマートフォン、タブレット、パソコンで同じノートを使えます。',
    expert: 'スマートフォン、タブレット、パソコンで1つのノートフォルダを使います。',
  },
  capture: {
    h: 'クイックキャプチャ',
    simple: '思いついたことをワンステップで書き留めます。書いたものはインボックスという1つのノートに入り、あとで整理できます。',
    expert: '思いついたことをワンステップで受信ノートに書き込みます。',
  },
  laterSimple: '説明するバージョンとともに公開されます。',
  laterExpert: '説明の対象となるリリースとともに公開されます。',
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
