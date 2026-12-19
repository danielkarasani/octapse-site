// Text of /donate (and /de/donate, /it/donate): one button per donation service whose address is set in
// site.donate (src/config/site.ts). Service names stay as the services write them. Fields ending in Html hold
// {placeholders} that the page fills with links: {support}, {translate}, {privacy}.
// No numbers about fees on purpose: the services change them, and the site states nothing it cannot back.
import type { Dict } from '../index';

type DonateText = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lede: string;
  chooseH: string;
  /** One line under each button, keyed like site.donate. */
  notes: { kofi: string; buymeacoffee: string; paypal: string; liberapay: string };
  payNote: string;
  nothingBack: string;
  otherH: string;
  tell: string;
  reportHtml: string;
  translateHtml: string;
  thanks: string;
  privacyHtml: string;
  links: { support: string; translate: string; privacy: string };
};

export const donate: Dict<DonateText> = {
  en: {
    title: 'Support Octapse',
    description: 'How to support the work on Octapse, with an amount you choose.',
    kicker: 'Donate',
    h1: 'Support the work on Octapse',
    lede: 'If Octapse helps you, you can support its work with an amount you choose.',
    chooseH: 'Choose a service',
    notes: {
      kofi: 'One-time gift, no account needed.',
      buymeacoffee: 'One-time gift, no account needed.',
      paypal: 'Through your PayPal account.',
      liberapay: 'Repeating gifts through a European non-profit; you sign up there.',
    },
    payNote: 'The payment happens on the service’s own page, where you choose the amount. Octapse never sees your payment details.',
    nothingBack: 'Nothing is given in return and nothing changes in the app: no badge, no extra feature, no name in the credits. The app does not know who gave.',
    otherH: 'Other ways to help',
    tell: 'Tell someone who might like it.',
    reportHtml: 'Report a bug or share an idea on the {support}.',
    translateHtml: 'Help translate Octapse: {translate}.',
    thanks: 'Thank you to everyone who supports Octapse.',
    privacyHtml: 'The service you choose passes on to the publisher what you enter there, such as your name, e-mail address, the amount and any message. Details: {privacy}.',
    links: { support: 'support page', translate: 'octapse-translations on GitHub', privacy: 'privacy' },
  },
  de: {
    title: 'Octapse unterstützen',
    description: 'Wie du die Arbeit an Octapse unterstützen kannst, mit einem Betrag deiner Wahl.',
    kicker: 'Spenden',
    h1: 'Unterstütze die Arbeit an Octapse',
    lede: 'Wenn dir Octapse hilft, kannst du die Arbeit daran mit einem Betrag deiner Wahl unterstützen.',
    chooseH: 'Wähle einen Dienst',
    notes: {
      kofi: 'Einmalige Spende, ohne Konto.',
      buymeacoffee: 'Einmalige Spende, ohne Konto.',
      paypal: 'Über dein PayPal-Konto.',
      liberapay: 'Regelmäßige Spenden über eine europäische gemeinnützige Organisation; dort brauchst du ein Konto.',
    },
    payNote: 'Die Zahlung läuft auf der Seite des Dienstes, dort wählst du den Betrag. Octapse sieht deine Zahlungsdaten nie.',
    nothingBack: 'Du bekommst nichts dafür, und in der App ändert sich nichts: kein Abzeichen, keine zusätzliche Funktion, kein Name in der Danksagung. Die App weiß nicht, wer gespendet hat.',
    otherH: 'Andere Wege zu helfen',
    tell: 'Erzähl jemandem davon, dem es gefallen könnte.',
    reportHtml: 'Melde einen Fehler oder teile eine Idee auf der {support}.',
    translateHtml: 'Hilf beim Übersetzen: {translate}.',
    thanks: 'Danke an alle, die Octapse unterstützen.',
    privacyHtml: 'Der Dienst, den du wählst, gibt an den Herausgeber weiter, was du dort eingibst, etwa deinen Namen, deine E-Mail-Adresse, den Betrag und eine Nachricht. Mehr dazu: {privacy}.',
    links: { support: 'Support-Seite', translate: 'octapse-translations auf GitHub', privacy: 'Datenschutz (Englisch)' },
  },
  it: {
    title: 'Sostieni Octapse',
    description: 'Come sostenere il lavoro su Octapse, con l’importo che scegli tu.',
    kicker: 'Donazioni',
    h1: 'Sostieni il lavoro su Octapse',
    lede: 'Se Octapse ti è utile, puoi sostenerne il lavoro con l’importo che scegli tu.',
    chooseH: 'Scegli un servizio',
    notes: {
      kofi: 'Donazione singola, senza account.',
      buymeacoffee: 'Donazione singola, senza account.',
      paypal: 'Con il tuo conto PayPal.',
      liberapay: 'Donazioni periodiche tramite un’organizzazione europea senza scopo di lucro; lì serve un account.',
    },
    payNote: 'Il pagamento avviene sulla pagina del servizio, dove scegli l’importo. Octapse non vede mai i tuoi dati di pagamento.',
    nothingBack: 'Non ricevi nulla in cambio e nell’app non cambia niente: nessun distintivo, nessuna funzione in più, nessun nome nei ringraziamenti. L’app non sa chi ha donato.',
    otherH: 'Altri modi per aiutare',
    tell: 'Parlane a qualcuno a cui potrebbe piacere.',
    reportHtml: 'Segnala un errore o proponi un’idea nella {support}.',
    translateHtml: 'Aiuta a tradurre Octapse: {translate}.',
    thanks: 'Grazie a tutte le persone che sostengono Octapse.',
    privacyHtml: 'Il servizio che scegli trasmette a chi pubblica Octapse ciò che inserisci lì, come nome, indirizzo e-mail, importo ed eventuale messaggio. Dettagli: {privacy}.',
    links: { support: 'pagina di supporto', translate: 'octapse-translations su GitHub', privacy: 'privacy (in inglese)' },
  },
};
