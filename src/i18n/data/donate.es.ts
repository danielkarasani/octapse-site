// Spanish (es) text of /es/donate. Drafted by Claude.
// Neutral Spanish, informal "tú"; terms from octapse-translations glossary/es.md and src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Donar | Octapse',
  description: 'Cómo apoyar el trabajo en Octapse, con la cantidad que tú elijas.',
  kicker: 'Donar',
  h1: 'Apoya el trabajo en Octapse',
  lede: 'Si Octapse te ayuda, puedes apoyar su trabajo con la cantidad que tú elijas.',
  chooseH: 'Elige un servicio',
  notes: {
    kofi: 'Donación única, sin necesidad de cuenta.',
    stripe: 'A través de Stripe, sin necesidad de cuenta. Ahí también pueden aparecer otras formas de pago que se usan en tu país.',
    githubsponsors: 'Única o mensual, con tu cuenta de GitHub. GitHub no se queda con ninguna parte de los patrocinios personales.',
    buymeacoffee: 'Donación única, sin necesidad de cuenta.',
    paypal: 'A través de tu cuenta de PayPal.',
    liberapay: 'Donaciones periódicas a través de una organización europea sin ánimo de lucro; te registras allí.',
  },
  labels: { stripe: 'Tarjeta · Apple Pay · Google Pay' },
  bankHtml: '¿Prefieres una transferencia bancaria? Escribe a {mail} y recibirás los datos bancarios por correo electrónico.',
  payNote: 'El pago se hace en la propia página del servicio, donde eliges la cantidad. Octapse nunca ve tus datos de pago.',
  nothingBack: 'No se da nada a cambio y nada cambia en la app: ni insignias, ni funciones extra, ni tu nombre en los créditos. La app no sabe quién ha donado.',
  otherH: 'Otras formas de ayudar',
  tell: 'Cuéntaselo a alguien a quien le pueda gustar.',
  reportHtml: 'Informa de un error o comparte una idea en la {support}.',
  translateHtml: 'Ayuda a traducir Octapse: {translate}.',
  thanks: 'Gracias a todas las personas que apoyan Octapse.',
  privacyHtml: 'El servicio que elijas transmite al editor lo que introduzcas allí, como tu nombre, tu dirección de correo electrónico, la cantidad y cualquier mensaje. Detalles: {privacy}.',
  links: { support: 'página de soporte', translate: 'octapse-translations en GitHub', privacy: 'privacidad' },
};
