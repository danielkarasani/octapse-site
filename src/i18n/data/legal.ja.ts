// Japanese text of /privacy and /legal (src/i18n/strings/legal.ts), same shape as English.
// Drafted by Claude, not checked by a lawyer; the Italian text is meant to become binding.
// Address: no pronoun for the reader, polite です/ます. Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md.
import type { LegalText, PrivacyText } from '../strings/legal';

const csp = '<code>Content-Security-Policy: default-src \'self\'</code>、<code>form-action \'none\'</code>';

export const privacy: PrivacyText = {
  title: 'プライバシー | Octapse',
  description: 'Octapseのアプリとウェブサイトがデータをどう扱うか。',
  kicker: 'プライバシー',
  h1: 'プライバシー',
  ledeSimple: 'データがどうなるかを、まずわかりやすい言葉で説明します。全文はその下にあります。',
  ledeExpert: 'アプリとこのウェブサイトのポリシー、続いてウェブサイトがそれをどう守っているか。',
  aria: 'プライバシーポリシー',
  draft: '草案：この文章はまだ弁護士の確認を受けていません。イタリア語版が正式なものになります。',
  shortH: '要点',
  shortLabels: {
    notes: 'ノートは手元に残ります。',
    sync: '同期するかどうかは自分で決めます。',
    site: 'このウェブサイトは何も保存しません。',
    host: '訪問を知るのは1社だけです。',
    ask: '問い合わせができます。',
  },
  short: {
    notes: 'ノートは、スマートフォンやパソコンで自分が選んだフォルダにあるファイルです。アプリにはアカウントがなく、私たちには何も送りません。',
    sync: '同期をオンにした場合にだけ、アプリはノートを送ります。送り先は自分で入力したサーバーだけです。',
    site: 'Cookieもトラッキングもなく、デバイスには何も保存されません。ダークモードと「シンプル」「エキスパート」の選択は、このタブを開いている間だけ記憶されます。',
    host: 'これらのページはCloudflareが配信しているため、ほかのウェブホストと同じように、Cloudflareはインターネット上のアドレスを知ることになります。',
    ask: '私たちが保有している自分のデータについて問い合わせたり、その訂正や削除を求めたりするには、ご連絡ください。',
  },
  shortNote: 'この要約は下の文章を読む助けとなるものです。効力を持つのは全文です。',
  fullH: '全文',
  appH: '第1部：Octapseアプリ',
  app: 'Octapseは個人データを収集、送信、共有しません。アカウント、アクセス解析、広告、クラッシュレポートはありません。ノートは自分で選んだフォルダに置かれ、Octapseが読み書きするのはそのフォルダと、ローカルのキャッシュおよび設定だけです。',
  appFolder: 'Androidでは、ノートはアプリ専用の保存領域か、自分で選んだフォルダに置かれます。自分で選んだフォルダを使う場合は、Androidの「すべてのファイルへのアクセス」権限が必要です。Octapseが読み書きするのは、そのフォルダの中だけです。',
  appNet: '一部のオプション機能は、Webリンクのプレビュー表示などのためにインターネットを使うことがあります。どれもオンにするまではオフで、許可したアドレスにだけ接続します。',
  siteH: '第2部：このウェブサイト',
  donateHtml: '{donate}から寄付する場合、支払いはここではなく、選んだサービス（{services}）のサイトで行われます。そのサービスは、そこで入力した名前、メールアドレス、金額、メッセージなどを運営者に伝えます。運営者はそれを、法律の定めに従い支払いの記録を残すためだけに使います。各サービスのサイトでは、そのサービス自身のプライバシーポリシーが適用されます。',
  siteHtml: 'このサイトはCookieを設定せず、デバイスに何も保存せず、ほかのサイトから何も読み込みません。Cloudflareはページの配信と攻撃からの保護のためにIPアドレスを処理します（正当な利益、GDPR第6条第1項(f)）。保存は、Cloudflareのプライバシー条項に記載のとおり、限られた期間だけです。米国への移転は、EU-USデータプライバシーフレームワークに基づきます。',
  mail: 'メールをいただいた場合、アドレスと内容は、返信とお知らせいただいた問題の解決のためだけに使います（正当な利益、GDPR第6条第1項(f)）。ご希望があれば削除します。',
  github: 'GitHubで報告した場合、その内容とアカウント名はそこで公開され、GitHubのプライバシーポリシーが適用されます。',
  bothH: '両方に共通',
  controllerHtml: '管理者：{controller}、{contact}。',
  rights: '自分のデータへのアクセス、訂正、消去を求め、その処理に異議を申し立てることができます。また、イタリアの個人データ保護機関（Garante per la protezione dei dati personali）に苦情を申し立てることもできます。',
  techH: '技術的な詳細',
  techHtml: [
    `すべてのページは${csp}、<code>frame-ancestors 'none'</code>付きで送信されます。ブラウザはスクリプト、スタイル、フォント、画像、フレームをこのサイトからだけ読み込みます。`,
    '<code>Referrer-Policy: no-referrer</code>。<code>Permissions-Policy</code>でカメラ、マイク、位置情報をオフにしています。',
    'テーマと「シンプル」「エキスパート」の選択は、タブの<code>window.name</code>に保持されます。Cookieも<code>localStorage</code>も<code>sessionStorage</code>も使わず、ディスクには何も書き込まず、タブを閉じると消えます。',
    'ほかのホストからファイルを読み込むページがあると、ビルドが失敗します（<code>scripts/check-budget.mjs</code>）。このサイトにはアクセス解析やトラッキングのスクリプトはありません。',
    'サンプルフォルダは、サイトとともにビルドされ、サイトから配信されるzipファイルです。ダウンロードは通常のページのリクエストです。',
  ],
  changed: '最終更新：',
  slots: {
    publisher: '運営者',
    contact: '連絡先',
    date: '日付',
  },
  donateLink: '寄付のページ',
};

export const legal: LegalText = {
  title: '運営者情報 | Octapse',
  description: '運営者の情報。',
  kicker: '運営者情報',
  h1: '運営者情報',
  ledeSimple: 'ウェブサイトには、誰が運営しているかを示す義務があります。Octapseの情報は次のとおりです。',
  ledeExpert: 'イタリアの法律（D.Lgs. 70/2003, art. 7）で求められる運営者情報。',
  aria: '運営者',
  draft: '草案：この文章はまだ弁護士の確認を受けていません。イタリア語版（Note legali）が正式なものになります。',
  labels: {
    publisher: '運営者',
    seat: '所在地',
    address: '住所',
    mail: 'メール',
  },
  slots: {
    publisher: '運営者',
    contact: '連絡先',
  },
  seat: 'イタリア、南チロル、メラーノ',
  simpleHtml: 'アプリについての質問や、うまく動かないところがある場合の連絡方法は{support}にあります。データがどう扱われるかは{privacy}にあります。',
  expertHtml: 'データ保護：{privacy}。質問とバグ報告：{support}。',
  links: {
    privacy: 'プライバシーのページ',
    privacyPolicy: 'プライバシーポリシー',
    support: 'ヘルプ',
    supportPage: 'ヘルプページ',
  },
};
