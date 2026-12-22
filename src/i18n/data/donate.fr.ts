// French text of the Donate page (src/i18n/strings/donate.ts), same shape as English.
// Drafted by Claude. Address: impersonal and infinitive where natural, "vous" otherwise, never "tu".
// Terms: octapse-translations glossary/fr.md first, then src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Faire un don | Octapse',
  description: 'Comment soutenir le travail sur Octapse, avec le montant de votre choix.',
  kicker: 'Faire un don',
  h1: 'Soutenir le travail sur Octapse',
  lede: 'Si Octapse vous est utile, vous pouvez soutenir son travail avec le montant de votre choix.',
  chooseH: 'Choisir un service',
  notes: {
    kofi: 'Don ponctuel, sans compte.',
    stripe: 'Via Stripe, sans compte. D’autres moyens de paiement courants dans votre pays peuvent aussi y apparaître.',
    githubsponsors: 'Ponctuel ou mensuel, avec votre compte GitHub. GitHub ne prélève aucune part sur les parrainages personnels.',
    buymeacoffee: 'Don ponctuel, sans compte.',
    paypal: 'Via votre compte PayPal.',
    liberapay: 'Dons réguliers via une association européenne à but non lucratif ; l’inscription se fait là-bas.',
  },
  labels: { stripe: 'Carte · Apple Pay · Google Pay' },
  bankHtml: 'Vous préférez un virement bancaire ? Écrivez à {mail}, et les coordonnées bancaires vous arrivent par e-mail.',
  payNote: 'Le paiement a lieu sur la page du service lui-même, où le montant se choisit. Octapse ne voit jamais vos données de paiement.',
  nothingBack: 'Rien n’est donné en retour et rien ne change dans l’app : pas de badge, pas de fonction en plus, pas de nom dans les remerciements. L’app ne sait pas qui a donné.',
  otherH: 'Autres façons d’aider',
  tell: 'En parler à quelqu’un que cela pourrait intéresser.',
  reportHtml: 'Signaler un bug ou partager une idée sur la {support}.',
  translateHtml: 'Aider à traduire Octapse : {translate}.',
  thanks: 'Merci à toutes les personnes qui soutiennent Octapse.',
  privacyHtml: 'Le service choisi transmet à l’éditeur ce que vous y saisissez, comme votre nom, votre adresse e-mail, le montant et un éventuel message. Détails : {privacy}.',
  links: { support: 'page Support', translate: 'octapse-translations sur GitHub', privacy: 'confidentialité' },
};
