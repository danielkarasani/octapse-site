// Serbian (sr, Cyrillic) text of /sr/donate. Drafted by Claude.
// Informal "ти"; terms from octapse-translations glossary/sr.md and src/i18n/GLOSSARY.md.
// Link texts stand in the nominative, after a colon, so no case ending depends on them.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Подржи | Octapse',
  description: 'Како да подржиш рад на Octapse-у, износом који сам бираш.',
  kicker: 'Подршка пројекту',
  h1: 'Подржи рад на Octapse-у',
  lede: 'Ако ти Octapse помаже, можеш да подржиш његов рад износом који сам бираш.',
  chooseH: 'Изабери услугу',
  notes: {
    kofi: 'Једнократан поклон, налог није потребан.',
    stripe: 'Преко Stripe-а, налог није потребан. Тамо се могу појавити и други начини плаћања који се користе у твојој земљи.',
    githubsponsors: 'Једнократно или месечно, са твојим GitHub налогом. GitHub не задржава удео од личних спонзорстава.',
    buymeacoffee: 'Једнократан поклон, налог није потребан.',
    paypal: 'Преко твог PayPal налога.',
    liberapay: 'Понављани поклони преко европске непрофитне организације; тамо се региструјеш.',
  },
  labels: { stripe: 'Картица · Apple Pay · Google Pay' },
  bankHtml: 'Више волиш банковни пренос? Пиши на адресу {mail} и добићеш податке о рачуну е-мејлом.',
  payNote: 'Плаћање се обавља на страници саме услуге, где бираш износ. Octapse никада не види твоје податке о плаћању.',
  nothingBack: 'Ништа се не даје заузврат и ништа се не мења у апликацији: нема значке, нема додатне функције, нема имена у заслугама. Апликација не зна ко је дао прилог.',
  otherH: 'Други начини да помогнеш',
  tell: 'Реци некоме коме би се могао допасти.',
  reportHtml: 'Пријави грешку или подели идеју, овде: {support}.',
  translateHtml: 'Помози у превођењу Octapse-а: {translate}.',
  thanks: 'Хвала свима који подржавају Octapse.',
  privacyHtml: 'Услуга коју изабереш прослеђује издавачу оно што тамо унесеш, на пример име, е-мејл адресу, износ и евентуалну поруку. Детаљи: {privacy}.',
  links: { support: 'страница подршке', translate: 'octapse-translations на GitHub-у', privacy: 'приватност' },
};
