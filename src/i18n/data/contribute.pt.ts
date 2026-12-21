// Portuguese (Brazil) text of /contribute.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Ajude a aprimorar o Octapse',
  description: 'Relate um erro, sugira uma ideia, ajude a traduzir ou compartilhe uma pasta de exemplo da sua área.',
  kicker: 'Contribuir',
  h1: 'Ajude a aprimorar o Octapse',
  ledeSimple: 'Não é preciso programar. Um relato de erro claro, uma palavra mais adequada no seu idioma ou uma ideia de pasta para a sua área já ajudam.',
  ledeExpert: 'Por enquanto, o código do app é privado; por isso a ajuda vem por issues, traduções e pastas de exemplo.',
  listLabel: 'Formas de ajudar',
  cards: {
    report: {
      h: 'Relate um erro ou compartilhe uma ideia',
      simpleHtml: 'Encontrou algo que não funciona, ou gostaria que o Octapse fizesse alguma coisa? {issue} no GitHub. Não tem conta no GitHub? Escreva para {mail}.',
      expertHtml: '{issue}: um erro ou uma ideia por issue, com os passos, o que você esperava, o que aconteceu, seu dispositivo e a versão do Octapse. Confira antes as {issues}. Sem conta no GitHub: {mail}.',
    },
    translate: {
      h: 'Ajude a traduzir',
      simpleHtml: 'O site está disponível em {count} idiomas. Sugira uma palavra mais adequada, ou ajude a começar um novo idioma, no {translate}.',
      expertHtml: 'Os textos do app e uma lista de termos por idioma ficam no {translate} (MIT). Proponha mudanças como pull requests; novos idiomas começam pelo modelo do repositório.',
    },
    folders: {
      h: 'Compartilhe uma ideia de pasta',
      simpleHtml: 'Mostre como você usaria o Octapse na sua área: algumas notas curtas numa pasta, como as {folders}. Boas ideias podem entrar para a coleção.',
      expertHtml: 'Uma pequena pasta de arquivos <code>.md</code> simples, escritos por você, sem nada privado. Anexe-a como <code>.zip</code> a uma nova issue. Veja o estilo nas {folders}.',
    },
    test: {
      h: 'Experimente versões de teste',
      simpleHtml: 'Instale uma versão de teste pela {download} e conte o que quebra. Versões de teste ainda podem ter arestas, então guarde uma cópia da sua pasta de notas.',
      expertHtml: 'As versões de teste estão na {download}. Relate regressões com a versão de Settings › About › Copy version info (por enquanto o app está em inglês). Mantenha um backup da sua pasta.',
    },
    word: {
      h: 'Conte para alguém',
      simpleHtml: 'Conhece alguém com notas espalhadas por vários apps? Envie um link para este site.',
      expertHtml: 'Um link na sua página, nas suas notas ou numa lista ajuda outras pessoas a encontrar o Octapse. O site não tem botões de compartilhamento, então nada rastreia você.',
    },
  },
  links: { issue: 'Abra uma issue', issues: 'issues abertas', slot: 'nosso e-mail do projeto (em breve)', support: 'página de suporte', translate: 'repositório de traduções', folders: 'pastas de exemplo', download: 'página de download' },
  endHeadline: 'Obrigado pela ajuda.',
  endSecondary: 'Experimentar a demo',
};
