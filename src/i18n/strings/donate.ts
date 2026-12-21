// Text of /donate (and /de/donate, /it/donate, /sq/donate, /zh/donate): one button per donation service whose address is set in
// site.donate (src/config/site.ts). Service names stay as the services write them. Fields ending in Html hold
// {placeholders} that the page fills with links: {support}, {translate}, {privacy}.
// No numbers about fees on purpose: the services change them, and the site states nothing it cannot back.
import type { Dict } from '../index';
import { donate as donate_fr } from '../data/donate.fr';
import { donate as donate_es } from '../data/donate.es';
import { donate as donate_pt } from '../data/donate.pt';
import { donate as donate_pl } from '../data/donate.pl';
import { donate as donate_cs } from '../data/donate.cs';
import { donate as donate_tr } from '../data/donate.tr';
import { donate as donate_ja } from '../data/donate.ja';
import { donate as donate_ru } from '../data/donate.ru';
import { donate as donate_uk } from '../data/donate.uk';
import { donate as donate_sr } from '../data/donate.sr';
import { donate as donate_hr } from '../data/donate.hr';
import { donate as donate_bs } from '../data/donate.bs';
import { donate as donate_gsw } from '../data/donate.gsw';
import { donate as donate_barit } from '../data/donate.bar-it';

export type DonateId = 'kofi' | 'stripe' | 'paypal' | 'githubsponsors' | 'buymeacoffee' | 'liberapay';

export type DonateText = {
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
  zh: {
    title: '支持 Octapse',
    description: '如何支持 Octapse 的开发，金额由你决定。',
    kicker: '捐助',
    h1: '支持 Octapse 的开发',
    lede: '如果 Octapse 对你有帮助，你可以按自己选择的金额支持它的开发。',
    chooseH: '选择一个服务',
    notes: {
      kofi: '一次性捐助，无需账号。',
      stripe: '通过 Stripe，无需账号。那里也可能显示你所在国家常用的其他支付方式。',
      githubsponsors: '一次性或按月，使用你的 GitHub 账号。GitHub 不从个人赞助中抽取任何分成。',
      buymeacoffee: '一次性捐助，无需账号。',
      paypal: '通过你的 PayPal 账号。',
      liberapay: '通过一家欧洲非营利组织定期捐助；需要在那里注册。',
    },
    labels: { stripe: '银行卡 · Apple Pay · Google Pay' },
    bankHtml: '想用银行转账？写信到 {mail}，你会通过电子邮件收到银行信息。',
    payNote: '付款在服务自己的页面上完成，金额也在那里选择。Octapse 永远看不到你的支付信息。',
    nothingBack: '捐助没有任何回报，应用里也不会有任何变化：没有徽章，没有额外功能，致谢名单里也没有名字。应用不知道谁捐助过。',
    otherH: '其他帮助方式',
    tell: '告诉可能会喜欢它的人。',
    reportHtml: '在{support}报告问题或分享想法。',
    translateHtml: '帮助翻译 Octapse：{translate}。',
    thanks: '感谢每一位支持 Octapse 的人。',
    privacyHtml: '你选择的服务会把你在那里填写的内容转交给发布者，例如你的姓名、电子邮件地址、金额和留言。详情：{privacy}。',
    links: { support: '支持页面', translate: 'GitHub 上的 octapse-translations', privacy: '隐私' },
  },
  fr: donate_fr,
  es: donate_es,
  pt: donate_pt,
  pl: donate_pl,
  cs: donate_cs,
  tr: donate_tr,
  ja: donate_ja,
  ru: donate_ru,
  uk: donate_uk,
  sr: donate_sr,
  hr: donate_hr,
  bs: donate_bs,
  gsw: donate_gsw,
  'bar-it': donate_barit,
};
