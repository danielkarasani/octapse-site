// Polish text of the Donate page (src/i18n/strings/donate.ts), same shape as English.
// Drafted by Claude. Address: informal "ty", impersonal or imperative where natural.
// Terms: octapse-translations glossary/pl.md first, then src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Wesprzyj | Octapse',
  description: 'Jak wesprzeć pracę nad Octapse wybraną przez siebie kwotą.',
  kicker: 'Wesprzyj',
  h1: 'Wesprzyj pracę nad Octapse',
  lede: 'Jeśli Octapse Ci pomaga, możesz wesprzeć tę pracę wybraną przez siebie kwotą.',
  chooseH: 'Wybierz serwis',
  notes: {
    kofi: 'Jednorazowy datek, bez zakładania konta.',
    stripe: 'Przez Stripe, bez zakładania konta. Mogą się tam pojawić także inne metody płatności popularne w Twoim kraju.',
    githubsponsors: 'Jednorazowo lub co miesiąc, z Twoim kontem GitHub. GitHub nie pobiera żadnej części od osobistych sponsorowań.',
    buymeacoffee: 'Jednorazowy datek, bez zakładania konta.',
    paypal: 'Przez Twoje konto PayPal.',
    liberapay: 'Regularne datki przez europejską organizację non-profit; rejestrujesz się tam.',
  },
  labels: {
    stripe: 'Karta · Apple Pay · Google Pay',
  },
  bankHtml: 'Wolisz przelew bankowy? Napisz na {mail}, a dane do przelewu dostaniesz e-mailem.',
  payNote: 'Płatność odbywa się na stronie samego serwisu, gdzie wybierasz kwotę. Octapse nigdy nie widzi Twoich danych płatniczych.',
  nothingBack: 'Nic nie dostajesz w zamian i nic się nie zmienia w aplikacji: żadnej odznaki, żadnej dodatkowej funkcji, żadnego nazwiska w podziękowaniach. Aplikacja nie wie, kto wpłacił.',
  otherH: 'Inne sposoby pomocy',
  tell: 'Powiedz o Octapse komuś, komu może się spodobać.',
  reportHtml: 'Zgłoś błąd lub podziel się pomysłem na {support}.',
  translateHtml: 'Pomóż tłumaczyć Octapse: {translate}.',
  thanks: 'Dziękujemy wszystkim, którzy wspierają Octapse.',
  privacyHtml: 'Wybrany serwis przekazuje wydawcy to, co tam wpiszesz, na przykład imię i nazwisko, adres e-mail, kwotę i ewentualną wiadomość. Szczegóły: {privacy}.',
  links: {
    support: 'stronie pomocy',
    translate: 'octapse-translations na GitHubie',
    privacy: 'prywatność',
  },
};
