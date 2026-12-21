// Swiss German (Schwiizerdütsch) text of the Donate page (src/i18n/strings/donate.ts), same shape as English.
// Drafted by Claude. Address: informal "du", wording without address where natural.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Octapse unterstütze',
  description: 'Wie du d Arbet a Octapse unterstütze chasch, mit emne Betrag, wo du sälber wählsch.',
  kicker: 'Spände',
  h1: 'Unterstütz d Arbet a Octapse',
  lede: 'Wänn dir Octapse hilft, chasch sini Arbet mit emne Betrag unterstütze, wo du sälber wählsch.',
  chooseH: 'Wähl en Dienst',
  notes: {
    kofi: 'Einmaligi Spänd, kei Konto nötig.',
    stripe: 'Über Stripe, kei Konto nötig. Det chönd au anderi Zahligsarte uftauche, wo i dim Land üblich sind.',
    githubsponsors: 'Einmalig oder monetlich, mit dim GitHub-Konto. GitHub bhaltet bi persönliche Sponsorings kein Aateil.',
    buymeacoffee: 'Einmaligi Spänd, kei Konto nötig.',
    paypal: 'Über dis PayPal-Konto.',
    liberapay: 'Regelmässigi Spände über en europäische gmeinnützige Verein; du meldsch dich det aa.',
  },
  labels: { stripe: 'Charte · Apple Pay · Google Pay' },
  bankHtml: 'Lieber e Banküberwiisig? Schriib a {mail}, dänn überchunnsch d Bankdate per E-Mail.',
  payNote: 'D Zahlig passiert uf de Syte vom Dienst sälber, det wählsch au de Betrag. Octapse gseht dini Zahligsdate nie.',
  nothingBack: 'Es git nüt dezue und i de App änderet sich nüt: kei Abzeiche, kei Extra-Funktion, kein Name im Abspann. D App weiss nöd, wer gspändet het.',
  otherH: 'Anderi Arte z hälfe',
  tell: 'Verzell es öpperem, wo s chönnt gfalle.',
  reportHtml: 'Meld en Fehler oder teil e Idee uf de {support}.',
  translateHtml: 'Hilf, Octapse z übersetze: {translate}.',
  thanks: 'Danke allne, wo Octapse unterstützed.',
  privacyHtml: 'De Dienst, wo du wählsch, git em Herausgeber wiiter, was du det iigisch, zum Biispiel din Name, dini E-Mail-Adrässe, de Betrag und e allfälligi Nachricht. Details: {privacy}.',
  links: { support: 'Support-Syte', translate: 'octapse-translations uf GitHub', privacy: 'Dateschutz' },
};
