// Portuguese (Brazil) text of /donate.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Apoie o Octapse',
  description: 'Como apoiar o trabalho no Octapse, com o valor que você escolher.',
  kicker: 'Doar',
  h1: 'Apoie o trabalho no Octapse',
  lede: 'Se o Octapse ajuda você, é possível apoiar o trabalho com o valor que você escolher.',
  chooseH: 'Escolha um serviço',
  notes: {
    kofi: 'Doação única, sem precisar de conta.',
    stripe: 'Pelo Stripe, sem precisar de conta. Outras formas de pagamento usadas no seu país também podem aparecer lá.',
    githubsponsors: 'Única ou mensal, com sua conta do GitHub. O GitHub não fica com nenhuma parte dos patrocínios pessoais.',
    buymeacoffee: 'Doação única, sem precisar de conta.',
    paypal: 'Pela sua conta do PayPal.',
    liberapay: 'Doações recorrentes por meio de uma organização europeia sem fins lucrativos; o cadastro é feito lá.',
  },
  labels: { stripe: 'Cartão · Apple Pay · Google Pay' },
  bankHtml: 'Prefere transferência bancária? Escreva para {mail} e você recebe os dados bancários por e-mail.',
  payNote: 'O pagamento acontece na própria página do serviço, onde você escolhe o valor. O Octapse nunca vê seus dados de pagamento.',
  nothingBack: 'Nada é dado em troca e nada muda no app: nenhum selo, nenhum recurso extra, nenhum nome nos créditos. O app não sabe quem doou.',
  otherH: 'Outras formas de ajudar',
  tell: 'Conte para alguém que possa gostar.',
  reportHtml: 'Relate um erro ou compartilhe uma ideia na {support}.',
  translateHtml: 'Ajude a traduzir o Octapse: {translate}.',
  thanks: 'Obrigado a todas as pessoas que apoiam o Octapse.',
  privacyHtml: 'O serviço que você escolher repassa ao responsável pelo site o que você informar lá, como seu nome, endereço de e-mail, o valor e uma eventual mensagem. Detalhes: {privacy}.',
  links: { support: 'página de suporte', translate: 'octapse-translations no GitHub', privacy: 'privacidade' },
};
