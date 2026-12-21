// Portuguese (Brazil) text of /guides.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Guias do Octapse',
  description: 'Tenha suas notas em todos os dispositivos, capture algo em um passo ou traga notas de outro app.',
  kicker: 'Guias',
  h1: 'Guias',
  ledeSimple: 'Páginas curtas que explicam uma coisa de cada vez. Cada uma corresponde ao Octapse que você pode baixar, então um guia só aparece quando a parte que ele explica está pronta.',
  ledeExpert: 'Páginas curtas e práticas. Cada uma descreve o Octapse como ele é na versão atual.',
  allH: 'Todos os guias',
  migrate: { h: 'Vindo de outro app', simple: 'Use os arquivos que você já tem, ou salve uma cópia das suas notas de outro app e abra essa cópia.', expert: 'Abra sua pasta de notas como ela está, ou traga uma exportação em Markdown.' },
  read: 'Ler →',
  devices: { h: 'Suas notas em todos os dispositivos', simple: 'Tenha as mesmas notas no celular, no tablet e no computador.', expert: 'Mantenha uma única pasta de notas no celular, no tablet e no computador.' },
  capture: { h: 'Captura rápida', simple: 'Anote uma ideia em um passo. Ela vai para uma única nota, sua caixa de entrada, para você organizar depois.', expert: 'Escreva uma ideia na sua nota de caixa de entrada em um passo.' },
  laterSimple: 'Chega junto com a versão que ele explica.',
  laterExpert: 'Publicado com a versão que ele descreve.',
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
