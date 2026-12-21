// Portuguese (Brazil) text of /demo.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Demo interativa | Octapse',
  description: 'Experimente no navegador o espaço de trabalho do Octapse, 6 pastas por área, os interruptores dos módulos opcionais da barra lateral e as ferramentas de fluxo de trabalho incluídas.',
  kicker: 'Demo interativa',
  h1: 'Experimente o Octapse no navegador.',
  ledeSimple: 'Uma cópia de mentira do app, com uma pasta de notas de exemplo. Clique à vontade: nada do que você faz aqui é salvo, e nada é instalado.',
  ledeExpert: 'Navegue por notas do dia a dia, de estudo, escrita, software, engenharia e finanças, ative e desative módulos opcionais e teste seis ferramentas incluídas. Capturas reais do app substituem estas prévias antes do lançamento.',
  jumpAria: 'Ir para a seção da demo',
  jump: [['O app', 'Espaço de trabalho'], ['Pastas de exemplo', 'Por área'], ['Extras', 'Módulos opcionais'], ['Ferramentas úteis', 'Ferramentas de fluxo']],
  wsH: 'Prévia interativa do espaço de trabalho',
  noticeHtml: 'Esta é a visão simples. Para formatos de arquivo, atalhos e especificações, mude para <strong>Especialista</strong> no topo da página.',
  stepsAria: 'Como experimentar',
  stepsHtml: [
    '<b>Escolha uma nota</b> na lista de notas, por exemplo o plano semanal ou o roteiro do livro.',
    '<b>Marque uma caixa.</b> A mesma tarefa é atualizada no Planejador e no próprio arquivo.',
    '<b>Troque a visualização</b> no topo: “Planejador” mostra a lista de hoje e um timer, “Visuais” mostra desenhos e mapas.',
  ],
  fields: {
    hSimple: 'Uma pasta para cada parte da sua vida',
    hExpert: 'Veja como projetos diferentes organizam uma pasta',
    subSimple: 'Escolha uma área para ver o que uma pasta assim guarda e depois abra a nota dela no app acima.',
    subExpert: 'Escolha uma área para ver o que fica na pasta dela e abra-a diretamente na prévia do espaço de trabalho acima.',
  },
  modules: {
    hSimple: 'Ative só os extras que você quiser',
    hExpert: 'Teste ativar ou desativar módulos opcionais',
    subSimple: 'O Octapse começa com notas e listas de tarefas. Todo o resto é um extra que você ativa, para que os menus continuem curtos.',
    subExpert: 'Acione os interruptores para ver como os menus ficam enxutos até você ativar uma ferramenta.',
  },
  tools: {
    hSimple: 'Pequenas ferramentas para as tarefas do dia a dia',
    hExpert: 'Experimente 6 ferramentas de fluxo de trabalho ao vivo',
    subSimple: 'Decida o que vem primeiro, crie um PDF caprichado, renomeie com segurança, proteja suas fotos e anote coisas bem rápido.',
    subExpert: 'Classificação por pares, exportação de PDF com Typst, citações de PDF planejadas, renomeação em massa com desfazer, backups de privacidade EXIF e captura rápida.',
  },
  endHeadline: 'Pronto para experimentar na sua própria pasta?',
  endSecondary: 'Explorar todos os recursos',
};
