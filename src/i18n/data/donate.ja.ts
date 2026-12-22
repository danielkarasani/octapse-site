// Japanese text of /donate (src/i18n/strings/donate.ts), same shape as English.
// Drafted by Claude. Address: no pronoun for the reader, polite です/ます in sentences, plain labels.
// Terms: octapse-translations glossary/ja.md first, then src/i18n/GLOSSARY.md. Service names as the services write them.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: '寄付 | Octapse',
  description: 'Octapseの開発を、自分で決めた金額で支援する方法。',
  kicker: '寄付',
  h1: 'Octapseの開発を支援する',
  lede: 'Octapseが役に立っているなら、自分で決めた金額でその開発を支援できます。',
  chooseH: 'サービスを選ぶ',
  notes: {
    kofi: '1回きりの寄付、アカウント不要。',
    stripe: 'Stripe経由、アカウント不要。国によっては、その国で使われているほかの支払い方法も表示されます。',
    githubsponsors: '1回きりまたは毎月、GitHubアカウントで。個人へのスポンサーからGitHubは手数料を取りません。',
    buymeacoffee: '1回きりの寄付、アカウント不要。',
    paypal: 'PayPalアカウントで。',
    liberapay: 'ヨーロッパの非営利団体を通じた定期的な寄付。登録はそちらで行います。',
  },
  labels: {
    stripe: 'カード · Apple Pay · Google Pay',
  },
  bankHtml: '銀行振込をご希望の場合は、{mail}までご連絡ください。振込先をメールでお知らせします。',
  payNote: '支払いは各サービスのページで行い、金額もそこで選びます。Octapseが支払い情報を目にすることはありません。',
  nothingBack: '見返りはなく、アプリも何も変わりません。バッジも、追加機能も、クレジットへの名前の掲載もありません。誰が寄付したかをアプリは知りません。',
  otherH: 'ほかの支援の方法',
  tell: '気に入りそうな人に教える。',
  reportHtml: '{support}でバグを報告したり、アイデアを伝えたりする。',
  translateHtml: 'Octapseの翻訳に協力する：{translate}。',
  thanks: 'Octapseを支援してくださるすべての方に感謝します。',
  privacyHtml: '選んだサービスは、そこで入力した名前、メールアドレス、金額、メッセージなどを運営者に伝えます。詳しくは{privacy}をご覧ください。',
  links: {
    support: 'サポートページ',
    translate: 'GitHubのoctapse-translations',
    privacy: 'プライバシー',
  },
};
