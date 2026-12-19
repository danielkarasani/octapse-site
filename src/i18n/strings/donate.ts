// Text of /donate (and /de/donate, /it/donate, /sq/donate): one button per donation service whose address is set in
// site.donate (src/config/site.ts). Service names stay as the services write them. Fields ending in Html hold
// {placeholders} that the page fills with links: {support}, {translate}, {privacy}.
// No numbers about fees on purpose: the services change them, and the site states nothing it cannot back.
import type { Dict } from '../index';

type DonateId = 'kofi' | 'stripe' | 'paypal' | 'githubsponsors' | 'buymeacoffee' | 'liberapay';

type DonateText = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lede: string;
  chooseH: string;
  /** One line beside each button, keyed like site.donate. */
  notes: Record<DonateId, string>;
  /** Button text where it differs from the service's name (Stripe shows how you pay, not its name). */
  labels: Partial<Record<DonateId, string>>;
  /** Shown only once site.contactEmail is set: a bank transfer on request ({mail}); no IBAN on the page. */
  bankHtml: string;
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
      stripe: 'Through Stripe, no account needed. Other ways to pay that your country uses may appear there too.',
      githubsponsors: 'One-time or monthly, with your GitHub account. GitHub keeps no share of personal sponsorships.',
      buymeacoffee: 'One-time gift, no account needed.',
      paypal: 'Through your PayPal account.',
      liberapay: 'Repeating gifts through a European non-profit; you sign up there.',
    },
    labels: { stripe: 'Card · Apple Pay · Google Pay' },
    bankHtml: 'Prefer a bank transfer? Write to {mail}, and you get the bank details by e-mail.',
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
      stripe: 'Über Stripe, ohne Konto. Dort erscheinen auch andere Zahlungsarten, die in deinem Land üblich sind.',
      githubsponsors: 'Einmalig oder monatlich, mit deinem GitHub-Konto. GitHub behält von persönlichen Sponsorings nichts ein.',
      buymeacoffee: 'Einmalige Spende, ohne Konto.',
      paypal: 'Über dein PayPal-Konto.',
      liberapay: 'Regelmäßige Spenden über eine europäische gemeinnützige Organisation; dort brauchst du ein Konto.',
    },
    labels: { stripe: 'Karte · Apple Pay · Google Pay' },
    bankHtml: 'Lieber per Überweisung? Schreib an {mail}, dann bekommst du die Bankdaten per E-Mail.',
    payNote: 'Die Zahlung läuft auf der Seite des Dienstes, dort wählst du den Betrag. Octapse sieht deine Zahlungsdaten nie.',
    nothingBack: 'Du bekommst nichts dafür, und in der App ändert sich nichts: kein Abzeichen, keine zusätzliche Funktion, kein Name in der Danksagung. Die App weiß nicht, wer gespendet hat.',
    otherH: 'Andere Wege zu helfen',
    tell: 'Erzähl jemandem davon, dem es gefallen könnte.',
    reportHtml: 'Melde einen Fehler oder teile eine Idee auf der {support}.',
    translateHtml: 'Hilf beim Übersetzen: {translate}.',
    thanks: 'Danke an alle, die Octapse unterstützen.',
    privacyHtml: 'Der Dienst, den du wählst, gibt an den Herausgeber weiter, was du dort eingibst, etwa deinen Namen, deine E-Mail-Adresse, den Betrag und eine Nachricht. Mehr dazu: {privacy}.',
    links: { support: 'Support-Seite', translate: 'octapse-translations auf GitHub', privacy: 'Datenschutz' },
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
      stripe: 'Tramite Stripe, senza account. Lì possono comparire anche altri metodi di pagamento usati nel tuo Paese.',
      githubsponsors: 'Singola o mensile, con il tuo account GitHub. GitHub non trattiene nulla dalle sponsorizzazioni personali.',
      buymeacoffee: 'Donazione singola, senza account.',
      paypal: 'Con il tuo conto PayPal.',
      liberapay: 'Donazioni periodiche tramite un’organizzazione europea senza scopo di lucro; lì serve un account.',
    },
    labels: { stripe: 'Carta · Apple Pay · Google Pay' },
    bankHtml: 'Preferisci un bonifico? Scrivi a {mail} e ricevi le coordinate bancarie per e-mail.',
    payNote: 'Il pagamento avviene sulla pagina del servizio, dove scegli l’importo. Octapse non vede mai i tuoi dati di pagamento.',
    nothingBack: 'Non ricevi nulla in cambio e nell’app non cambia niente: nessun distintivo, nessuna funzione in più, nessun nome nei ringraziamenti. L’app non sa chi ha donato.',
    otherH: 'Altri modi per aiutare',
    tell: 'Parlane a qualcuno a cui potrebbe piacere.',
    reportHtml: 'Segnala un errore o proponi un’idea nella {support}.',
    translateHtml: 'Aiuta a tradurre Octapse: {translate}.',
    thanks: 'Grazie a tutte le persone che sostengono Octapse.',
    privacyHtml: 'Il servizio che scegli trasmette a chi pubblica Octapse ciò che inserisci lì, come nome, indirizzo e-mail, importo ed eventuale messaggio. Dettagli: {privacy}.',
    links: { support: 'pagina di supporto', translate: 'octapse-translations su GitHub', privacy: 'privacy' },
  },
  sq: {
    title: 'Mbështetni Octapse',
    description: 'Si ta mbështetni punën për Octapse, me një shumë që zgjidhni ju.',
    kicker: 'Dhurime',
    h1: 'Mbështetni punën për Octapse',
    lede: 'Nëse Octapse ju ndihmon, mund ta mbështetni punën për të me një shumë që zgjidhni ju.',
    chooseH: 'Zgjidhni një shërbim',
    notes: {
      kofi: 'Dhuratë e njëhershme, pa nevojë për llogari.',
      stripe: 'Përmes Stripe, pa nevojë për llogari. Aty mund të shfaqen edhe mënyra të tjera pagese që përdoren në vendin tuaj.',
      githubsponsors: 'E njëhershme ose mujore, me llogarinë tuaj GitHub. GitHub nuk mban asnjë pjesë nga sponsorizimet personale.',
      buymeacoffee: 'Dhuratë e njëhershme, pa nevojë për llogari.',
      paypal: 'Përmes llogarisë suaj PayPal.',
      liberapay: 'Dhurata të përsëritura përmes një organizate jofitimprurëse evropiane; aty krijoni një llogari.',
    },
    labels: { stripe: 'Kartë · Apple Pay · Google Pay' },
    bankHtml: 'Parapëlqeni një transfertë bankare? Shkruani te {mail} dhe të dhënat bankare do t’ju vijnë me e-mail.',
    payNote: 'Pagesa bëhet në faqen e vetë shërbimit, ku zgjidhni shumën. Octapse nuk i sheh kurrë të dhënat tuaja të pagesës.',
    nothingBack: 'Nuk jepet asgjë në këmbim dhe asgjë nuk ndryshon në aplikacion: asnjë distinktiv, asnjë veçori shtesë, asnjë emër në falënderime. Aplikacioni nuk e di kush ka dhuruar.',
    otherH: 'Mënyra të tjera për të ndihmuar',
    tell: 'Tregojini dikujt që mund ta pëlqejë.',
    reportHtml: 'Njoftoni një gabim ose ndani një ide në {support}.',
    translateHtml: 'Ndihmoni në përkthimin e Octapse: {translate}.',
    thanks: 'Faleminderit të gjithëve që e mbështetin Octapse.',
    privacyHtml: 'Shërbimi që zgjidhni i përcjell botuesit atë që shkruani aty, si emrin tuaj, adresën e e-mailit, shumën dhe mesazhin, nëse ka. Hollësi: {privacy}.',
    links: { support: 'faqen e ndihmës', translate: 'octapse-translations në GitHub', privacy: 'privatësia' },
  },
};
