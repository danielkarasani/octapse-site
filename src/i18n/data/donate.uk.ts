// Ukrainian text of the Donate page (src/i18n/strings/donate.ts), same shape as English.
// Drafted by Claude. Address: formal plural "ви", lower case; impersonal wording where natural.
// Terms: octapse-translations glossary/uk.md first, then src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Пожертвувати | Octapse',
  description: 'Як підтримати роботу над Octapse сумою на ваш вибір.',
  kicker: 'Пожертвувати',
  h1: 'Підтримайте роботу над Octapse',
  lede: 'Якщо Octapse вам допомагає, ви можете підтримати цю роботу сумою на свій вибір.',
  chooseH: 'Виберіть сервіс',
  notes: {
    kofi: 'Разовий внесок, обліковий запис не потрібен.',
    stripe: 'Через Stripe, обліковий запис не потрібен. Там можуть з’явитися й інші способи оплати, поширені у вашій країні.',
    githubsponsors: 'Разово або щомісяця, з вашим обліковим записом GitHub. GitHub не бере частки з особистих спонсорських внесків.',
    buymeacoffee: 'Разовий внесок, обліковий запис не потрібен.',
    paypal: 'Через ваш обліковий запис PayPal.',
    liberapay: 'Регулярні внески через європейську неприбуткову організацію; реєстрація відбувається там.',
  },
  labels: {
    stripe: 'Картка · Apple Pay · Google Pay',
  },
  bankHtml: 'Зручніше банківським переказом? Напишіть на {mail}, і реквізити надійдуть вам електронною поштою.',
  payNote: 'Оплата відбувається на сторінці самого сервісу, де ви вибираєте суму. Octapse ніколи не бачить ваших платіжних даних.',
  nothingBack: 'Натомість нічого не надається і в застосунку нічого не змінюється: ні значка, ні додаткової функції, ні імені в подяках. Застосунок не знає, хто зробив внесок.',
  otherH: 'Інші способи допомогти',
  tell: 'Розкажіть про Octapse тому, кому він може сподобатися.',
  reportHtml: 'Повідомте про помилку або поділіться ідеєю на {support}.',
  translateHtml: 'Допоможіть перекласти Octapse: {translate}.',
  thanks: 'Дякуємо всім, хто підтримує Octapse.',
  privacyHtml: 'Вибраний сервіс передає видавцеві те, що ви там вводите, наприклад ім’я, адресу електронної пошти, суму і можливе повідомлення. Докладніше: {privacy}.',
  links: {
    support: 'сторінці підтримки',
    translate: 'octapse-translations на GitHub',
    privacy: 'приватність',
  },
};
