// South Tyrolean (Südtirolerisch) text of /donate (src/i18n/strings/donate.ts), same shape as English.
// Drafted by Claude. Address: informal "du", lower case.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Octapse unterstützn',
  description: 'Wia du die Arbeit an Octapse unterstützn konnsch, mit an Betrag, den du selber wählsch.',
  kicker: 'Spendn',
  h1: 'Unterstütz die Arbeit an Octapse',
  lede: 'Wenn dir Octapse hilft, konnsch die Arbeit dran mit an Betrag unterstützn, den du selber wählsch.',
  chooseH: 'Wähl an Dienst',
  notes: {
    kofi: 'Einmalige Spende, ohne Konto.',
    stripe: 'Iber Stripe, ohne Konto. Do kennen auch andere Zahlungsarten auftauchn, die in deinem Land üblich sein.',
    githubsponsors: 'Einmalig oder monatlich, mit deinem GitHub-Konto. GitHub bhaltet va persönlichen Sponsorings nix ein.',
    buymeacoffee: 'Einmalige Spende, ohne Konto.',
    paypal: 'Iber dein PayPal-Konto.',
    liberapay: 'Regelmäßige Spenden iber a europäische gemeinnützige Organisation; do brauchsch a Konto.',
  },
  labels: { stripe: 'Karte · Apple Pay · Google Pay' },
  bankHtml: 'Liaber per Überweisung? Schreib an {mail}, donn kriagsch die Bankdaten per E-Mail.',
  payNote: 'Die Zahlung lauft auf der Seite vom Dienst, do wählsch du den Betrag. Octapse sieht deine Zahlungsdaten nie.',
  nothingBack: 'Du kriagsch nix dafir, und in der App ändert sich nix: koa Abzeichen, koa extra Funktion, koa Nomen in der Danksagung. Die App woaß nit, wer gspendet hot.',
  otherH: 'Andere Wege zu helfn',
  tell: 'Derzähl wem davon, dem es gfalln kannt.',
  reportHtml: 'Meld an Fehler oder teil a Idee auf der {support}.',
  translateHtml: 'Hilf beim Übersetzn va Octapse: {translate}.',
  thanks: 'Danke an olle, die Octapse unterstützn.',
  privacyHtml: 'Der Dienst, den du wählsch, gibt an den Herausgeber weiter, wos du do eingibsch, etwa deinen Nomen, deine E-Mail-Adresse, den Betrag und a Nachricht. Mehr dazu: {privacy}.',
  links: { support: 'Support-Seite', translate: 'octapse-translations auf GitHub', privacy: 'Datenschutz' },
};
