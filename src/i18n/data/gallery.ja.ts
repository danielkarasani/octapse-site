// Japanese text of <ScreenshotGallery /> (src/i18n/strings/gallery.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'アプリのスクリーンショット',
  desktop: {
    aria: 'Octapseの実際のLinuxデスクトップのスクリーンショット用の仮の枠',
    badge: 'デスクトップのスクリーンショット枠',
    note: 'Linux（Fedora KDE）· ライト・ダーク',
    title: 'デスクトップ · Linux',
    caption: 'ファイルツリー、落ち着いたノートエディター、タスク、オプションのパネル。最終的なUIの公開後に掲載します。',
  },
  tablet: {
    aria: 'ノートとスタイラスによる手書きを示す、実際のAndroidタブレットのスクリーンショット用の仮の枠',
    badge: 'タブレットの写真枠',
    note: 'Androidタブレット · ノートとスタイラスの手書き',
    title: 'タブレット · Androidとスタイラス',
    caption: '左右に並べたノート、閲覧表示、筆圧に対応した手書きノート。',
  },
  phone: {
    aria: 'Octapseの実際のAndroidスマートフォンのスクリーンショット用の仮の枠',
    badge: 'スマートフォン枠',
    note: 'Android · クイックメモ',
    title: 'スマートフォン · Android',
    caption: '片手でのクイックキャプチャ、今日のチェックリスト、オフラインでの落ち着いた閲覧。',
  },
  statusHtml: '<strong>デザイン作業中：</strong>アプリはまだ機能が増えている途中で、最終的な見た目も調整中です。これらの枠は、LinuxとAndroidの実際のスクリーンショットに置き換わります。',
  roadmap: 'ロードマップを見る',
  features: '機能を見る',
  migrate: 'フォルダを移行する',
};
