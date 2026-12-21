// Turkish text of /donate (src/i18n/strings/donate.ts), same shape as English. Service names stay as written.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Octapse çalışmasına destek ol',
  description: 'Octapse üzerindeki çalışmayı, kendi seçtiğin bir tutarla nasıl destekleyebileceğin.',
  kicker: 'Bağış',
  h1: 'Octapse üzerindeki çalışmaya destek ol',
  lede: 'Octapse işine yarıyorsa, bu çalışmayı kendi seçtiğin bir tutarla destekleyebilirsin.',
  chooseH: 'Bir hizmet seç',
  notes: {
    kofi: 'Tek seferlik bağış, hesap gerekmez.',
    stripe: 'Stripe üzerinden, hesap gerekmez. Ülkende kullanılan başka ödeme yolları da orada görünebilir.',
    githubsponsors: 'Tek seferlik ya da aylık, GitHub hesabınla. GitHub kişisel sponsorluklardan pay almaz.',
    buymeacoffee: 'Tek seferlik bağış, hesap gerekmez.',
    paypal: 'PayPal hesabın üzerinden.',
    liberapay: 'Avrupa’daki kâr amacı gütmeyen bir kuruluş üzerinden düzenli bağış; kaydı orada yaparsın.',
  },
  labels: { stripe: 'Kart · Apple Pay · Google Pay' },
  bankHtml: 'Banka havalesini mi tercih edersin? Şu adrese yaz: {mail}; banka bilgileri sana e-postayla gelir.',
  payNote: 'Ödeme, hizmetin kendi sayfasında yapılır; tutarı da orada seçersin. Octapse ödeme bilgilerini hiçbir zaman görmez.',
  nothingBack: 'Karşılığında hiçbir şey verilmez ve uygulamada hiçbir şey değişmez: rozet yok, ek özellik yok, teşekkür listesinde isim yok. Uygulama kimin bağış yaptığını bilmez.',
  otherH: 'Yardım etmenin başka yolları',
  tell: 'Hoşuna gidebilecek birine anlat.',
  reportHtml: 'Bir hata bildir ya da fikrini paylaş: {support}.',
  translateHtml: 'Octapse çevirisine yardım et: {translate}.',
  thanks: 'Octapse çalışmasını destekleyen herkese teşekkürler.',
  privacyHtml: 'Seçtiğin hizmet, orada girdiklerini, örneğin adını, e-posta adresini, tutarı ve varsa mesajını yayıncıya iletir. Ayrıntılar: {privacy}.',
  links: { support: 'destek sayfası', translate: 'GitHub’daki octapse-translations', privacy: 'gizlilik' },
};
