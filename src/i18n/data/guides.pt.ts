// Portuguese (Brazil) text of /guides.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Guias do Octapse',
  description: 'Tenha as mesmas notas no celular, no tablet e no computador. Use os arquivos que você já tem, ou salve uma cópia das suas notas de outro app e abra essa cópia.',
  kicker: 'Guias',
  h1: 'Guias',
  ledeSimple: 'Páginas curtas que explicam uma coisa de cada vez. Cada uma corresponde ao Octapse que você pode baixar, então um guia só aparece quando a parte que ele explica está pronta.',
  ledeExpert: 'Páginas curtas e práticas. Cada uma descreve o Octapse como ele é na versão atual.',
  allH: 'Todos os guias',
  migrate: { h: 'Vindo de outro app', simple: 'Use os arquivos que você já tem, ou salve uma cópia das suas notas de outro app e abra essa cópia.', expert: 'Abra sua pasta de notas como ela está, ou traga uma exportação em Markdown.' },
  compare: { h: 'Octapse ao lado de outros apps de notas', text: 'Onde outros {n} apps guardam suas notas, como sincronizam e o que exportam, com uma fonte para cada afirmação. Em inglês.' },
  read: 'Ler →',
  devices: { h: 'Suas notas em todos os dispositivos', simple: 'Tenha as mesmas notas no celular, no tablet e no computador.', expert: 'Mantenha uma única pasta de notas no celular, no tablet e no computador.' },
  devIntro: 'Suas notas são arquivos comuns, então qualquer app que mantenha uma pasta igual em dois dispositivos pode levá-las. O Octapse não precisa de conta para isso.',
  devSteps: ['No celular, guarde suas notas em uma pasta escolhida por você, não no armazenamento privado do app: os outros apps não conseguem vê-lo.', 'Instale nos dois dispositivos um app que sincronize pastas e compartilhe a pasta de notas.', 'Comece pelo dispositivo que já tem as notas. No outro, deixe a pasta vazia até a sincronização terminar.', 'Abra a pasta no Octapse nos dois dispositivos. No celular, o Octapse procura mudanças quando você volta ao app ou atualiza a pasta de notas.'],
  devClash: 'Se você alterar a mesma nota nos dois dispositivos ao mesmo tempo, a maioria dos apps de sincronização guarda as duas versões como dois arquivos. Abra os dois, copie o que quer manter e apague o que sobrar.',
  devExpertHtml: 'Faça o app de sincronização ignorar <code>*.octapse-tmp</code> e <code>*.octapse-move</code>, os arquivos temporários do salvamento. O índice de busca nunca fica na pasta.',
  newH: 'Novo no Octapse?',
  newHtml: [
    'Veja primeiro como é: a {demo} roda no navegador, sem nada para instalar.',
    'Comece por algo que já funciona: baixe uma das {folders} e abra-a.',
    'Pronto para instalar? A {download} ajuda a escolher o arquivo certo para o seu dispositivo.',
  ],
  links: { demo: 'demo interativa', folders: 'pastas de exemplo', download: 'página de download' },
  endHeadline: 'Quer experimentar o Octapse agora mesmo?',
  endSecondary: 'Abrir a demo interativa',
};
