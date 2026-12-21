// Portuguese (Brazil) text of /support.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Suporte do Octapse',
  description: 'Como fazer uma pergunta ou relatar um erro.',
  kicker: 'Suporte',
  h1: 'Perguntas e relatos de erro',
  ledeSimple: 'Travou em algum ponto, encontrou algo que não funciona ou tem uma ideia? Escreva para nós. Uma mensagem curta, com suas próprias palavras, já basta.',
  ledeExpert: 'Perguntas, relatos de erro e ideias são bem-vindos. Um assunto por mensagem ajuda a responder mais rápido.',
  contact: 'Contato',
  howH: 'Como escrever para nós',
  stepsHtml: [
    'Escreva para {mail}.',
    'Diga o que você queria fazer e o que aconteceu no lugar disso.',
    'Informe qual dispositivo você usa, por exemplo “celular com Android 15” ou “notebook com Fedora”.',
    'Informe a versão do Octapse: abra Settings, depois About, escolha Copy version info e cole na sua mensagem (por enquanto o app está em inglês).',
  ],
  contactExpertHtml: 'Escreva para {mail} e informe seu dispositivo, a versão do sistema e a versão do Octapse (Settings › About › Copy version info).',
  replyTime: 'Normalmente respondemos em poucos dias.',
  reportH: 'Um relato de erro que ajuda',
  report: [
    'Os passos que levam ao erro, a partir da abertura do app.',
    'O que você esperava e o que aconteceu no lugar disso.',
    'Se o erro também acontece numa pasta de notas nova e vazia.',
    'Para um travamento ou congelamento: mais ou menos quando aconteceu e o que o app estava fazendo.',
  ],
  privacyH: 'Suas notas ficam com você',
  privacySimple: 'Por favor, não envie suas notas. Se precisarmos de uma para encontrar um erro, vamos pedir só essa nota, e você pode tirar dela antes tudo o que for privado.',
  privacyExpert: 'Por favor, não envie suas notas, a não ser que peçamos uma nota para reproduzir um erro.',
  beforeH: 'Antes de escrever',
  beforeHtml: [
    'Os {guides} explicam como trazer notas e mantê-las em todos os dispositivos.',
    'A {download} ajuda a escolher o arquivo certo para o seu dispositivo.',
    'A {demo} mostra como as coisas funcionam, sem nada para instalar.',
  ],
  beforeExpertHtml: 'Antes de escrever: os {guides} explicam como trazer notas e mantê-las em todos os dispositivos.',
  translateH: 'Ajude a traduzir o Octapse',
  translateSimpleHtml: 'O Octapse está sendo traduzido para mais idiomas. Se uma palavra soar errada ou estranha no seu idioma, você pode sugerir outra mais adequada em {translate}. Não é preciso saber programar.',
  translateExpertHtml: 'Os textos do app, uma lista de termos por idioma e as regras de estilo estão em {translate} (MIT). Relate um texto errado com o formulário de issue Translation error, ou altere <code>locales/&lt;code&gt;/</code> e abra um pull request; o <code>CONTRIBUTING.md</code> explica como.',
  links: { guides: 'guias', download: 'página de download', demo: 'demo interativa', slot: 'endereço de contato', translate: 'octapse-translations no GitHub' },
};
