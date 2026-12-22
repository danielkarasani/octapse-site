// Russian text of the Donate page (src/i18n/strings/donate.ts), same shape as English.
// Drafted by Claude. Address: polite "вы" (lower case), plural imperative.
// Terms: octapse-translations glossary/ru.md first, then src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Поддержать проект | Octapse',
  description: 'Как поддержать работу над Octapse суммой, которую вы выберете сами.',
  kicker: 'Поддержать проект',
  h1: 'Поддержите работу над Octapse',
  lede: 'Если Octapse вам помогает, вы можете поддержать работу над ним суммой на свой выбор.',
  chooseH: 'Выберите сервис',
  notes: {
    kofi: 'Разовый перевод, учётная запись не нужна.',
    stripe: 'Через Stripe, учётная запись не нужна. Там могут появиться и другие способы оплаты, принятые в вашей стране.',
    githubsponsors: 'Разово или ежемесячно, через вашу учётную запись GitHub. С личных спонсорских переводов GitHub не берёт никакой доли.',
    buymeacoffee: 'Разовый перевод, учётная запись не нужна.',
    paypal: 'Через вашу учётную запись PayPal.',
    liberapay: 'Регулярные переводы через европейскую некоммерческую организацию; регистрация — на её сайте.',
  },
  labels: { stripe: 'Карта · Apple Pay · Google Pay' },
  bankHtml: 'Удобнее банковский перевод? Напишите на {mail}, и реквизиты придут вам по электронной почте.',
  payNote: 'Оплата проходит на странице самого сервиса, где вы выбираете сумму. Octapse никогда не видит ваши платёжные данные.',
  nothingBack: 'Взамен ничего не выдаётся, и в приложении ничего не меняется: ни значка, ни дополнительной функции, ни имени в титрах. Приложение не знает, кто поддержал проект.',
  otherH: 'Другие способы помочь',
  tell: 'Расскажите о проекте тому, кому он может понравиться.',
  reportHtml: 'Сообщите об ошибке или предложите идею на {support}.',
  translateHtml: 'Помогите перевести Octapse: {translate}.',
  thanks: 'Спасибо всем, кто поддерживает Octapse.',
  privacyHtml: 'Выбранный вами сервис передаёт тому, кто выпускает Octapse, то, что вы там вводите: например, имя, адрес электронной почты, сумму и сообщение, если оно есть. Подробнее: {privacy}.',
  links: { support: 'странице помощи', translate: 'octapse-translations на GitHub', privacy: 'политика конфиденциальности' },
};
