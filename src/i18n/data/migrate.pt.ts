// Portuguese (Brazil) text of /migrate, with the app card summaries of src/data/apps.ts.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Mude para o Octapse | Traga suas notas',
  description: 'Abra uma pasta de notas em Markdown como ela está, ou traga exportações em Markdown de outro app.',
  kicker: 'Migrar',
  h1: 'Traga sua pasta. Mantenha seus arquivos.',
  ledeSimple: 'O Octapse lê arquivos comuns numa pasta que você escolhe. Se suas notas já são arquivos, basta abrir essa pasta. Se elas estão dentro de outro app, salve uma cópia delas antes.',
  ledeExpert: 'O Octapse trabalha com arquivos Markdown simples numa pasta que você escolhe. Não há para onde importar: aponte-o para suas notas ou para uma exportação de outro app.',
  pathsH: 'Dois caminhos',
  option: 'Opção {n}',
  oneSimpleH: 'Suas notas já são arquivos',
  oneExpertH: 'Você já tem arquivos Markdown',
  oneSimple: 'Escolha essa pasta quando o Octapse abrir pela primeira vez. O Octapse deixa cada arquivo como está até você editá-lo, e então muda só o que você digitou.',
  oneExpert: 'Escolha a pasta na tela de boas-vindas. O Octapse não altera nenhum arquivo até você editar um, e então só o que você mudou.',
  twoSimpleH: 'Suas notas estão dentro de outro app',
  twoExpertH: 'Suas notas estão em outro app',
  twoSimple: 'A maioria dos apps de notas consegue salvar uma cópia das notas (muitas vezes chamada de “exportar”). Escolha Markdown, salve a cópia numa pasta vazia e depois abra essa pasta no Octapse. Links e imagens vêm junto, na medida em que o outro app os inclui na cópia.',
  twoExpert: 'Exporte-as como Markdown para uma pasta vazia e depois abra essa pasta. As pastas continuam sendo pastas; links e anexos continuam funcionando onde a exportação os mantém.',
  knowH: 'Bom saber',
  knowHtml: [
    'Salvar uma cópia não muda nada no outro app. Suas notas lá continuam como estão.',
    'Arquivos cujo nome termina em <code>.md</code> são Markdown: texto comum com um pouco de formatação, como <code>#</code> antes de um título.',
    'Se a cópia chegar como um arquivo <code>.zip</code>, descompacte-o primeiro e depois abra a pasta que está dentro.',
    'Quer dar uma olhada antes? Comece por uma das {folders}.',
  ],
  folders: 'pastas de exemplo',
  appsH: 'Vindo de outro app',
  appsSub: 'Guias curtos, cada um conferido com a versão atual.',
  readGuide: 'Ler o guia →',
  summaries: {
    obsidian: 'Abra sua pasta de notas como ela está.',
    logseq: 'Abra diretamente um grafo baseado em arquivos.',
    joplin: 'Exporte como Markdown e depois abra a pasta.',
    upnote: 'Exporte como Markdown e depois abra a pasta.',
    bear: 'Exporte as notas como Markdown com os anexos.',
    'apple-notes': 'Exporte como Markdown ou cole o texto.',
  },
  trademark: 'Cada produto citado é marca registrada de seu respectivo dono. O Octapse não tem vínculo com nenhum deles.',
  endHeadline: 'Pronto para experimentar na sua própria pasta de notas?',
  endSecondary: 'Explorar todos os recursos',
};
