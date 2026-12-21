// Brazilian Portuguese text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Address: "você" implied, imperatives. Note names follow the workspace preview (Plano-semanal.md,
// Termodinâmica-L04.md, Estrutura-do-livro.md, Arquitetura-da-API.md); diagram files keep their names.
// Terms: the app's glossary/pt-BR.md.
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Dia a dia e pessoal',
    label: 'Dia a dia e pessoal',
    sTitle: 'Planeje a semana, as viagens e as refeições em um só lugar.',
    sDesc: 'Escreva listas de compras, listas de bagagem e um diário curto. Marque uma tarefa em qualquer nota e ela também aparece como concluída na sua lista de hoje.',
    sModules: ['Notas e listas de tarefas', 'Planejador do dia', 'Privacidade das fotos'],
    title: 'Organize planos semanais, viagens, receitas e registros diários de tempo em texto simples.',
    desc: 'Escreva checklists, notas de compras e diários em Markdown simples. Marque uma tarefa dentro de qualquer nota e ela vai para a sua fila de Hoje e para o ## Time log do dia.',
    modules: ['Núcleo: notas e tarefas', 'Planejador do dia', 'Privacidade das fotos'],
    jumps: ['Abrir Plano-semanal.md na pré-visualização'],
  },
  study: {
    tab: 'Estudo e pesquisa',
    label: 'Estudo e pesquisa',
    sTitle: 'Mantenha juntos as notas de aula, os esboços e as fontes da tese.',
    sDesc: 'Digite suas notas ao lado de um desenho feito com a caneta do tablet, distribua as fontes em um quadro e transforme um capítulo em um PDF bem organizado, tudo sem internet.',
    sModules: ['Notas e matemática', 'Desenho com caneta', 'PDFs bem organizados (Beta)'],
    title: 'Mantenha juntos as equações da aula, os esboços à mão no tablet e as fontes da tese.',
    desc: 'Digite notas de aula ao lado de diagramas .ink.svg sensíveis à pressão, mapeie a literatura em quadros .canvas e exporte PDFs limpos com Typst, totalmente offline.',
    modules: ['Núcleo + matemática', 'Escrita à mão', 'PDF com Typst (Beta)'],
    jumps: ['Abrir Termodinâmica-L04.md'],
  },
  writing: {
    tab: 'Trabalho e escrita',
    label: 'Trabalho, escrita e criação',
    sTitle: 'Planeje capítulos, acompanhe reuniões e escreva sem distrações.',
    sDesc: 'Escreva um manuscrito longo ou um briefing para a equipe, mova tarefas entre as colunas de um quadro e veja os títulos dos capítulos como um mapa.',
    sModules: ['Escrita sem distrações', 'Quadros', 'Mapas mentais'],
    title: 'Estruture capítulos, cuide das ações das reuniões e escreva na calma do modo foco.',
    desc: 'Rascunhe manuscritos longos ou briefings para a equipe, mova tarefas pelas colunas #status/ do quadro Kanban e confira a estrutura ao vivo na visualização de mapa mental.',
    modules: ['Modo foco', 'Quadros Kanban', 'Mapas mentais'],
    jumps: ['Abrir Estrutura-do-livro.md', 'Abrir a visualização de mapa mental'],
  },
  dev: {
    tab: 'Software e dev',
    label: 'Software e arquitetura',
    sTitle: 'Mantenha planos, notas de instruções e diagramas ao lado do seu código.',
    sDesc: 'Escreva notas com exemplos de código, ligue notas relacionadas pelo nome e desenhe em um quadro branco como as partes de um sistema se encaixam.',
    sModules: ['Notas', 'Quadro branco', 'Mapa de links'],
    title: 'Mantenha RFCs, runbooks locais e esboços de arquitetura bem ao lado do seu código.',
    desc: 'Escreva notas de arquitetura limpas com blocos de código, ligue módulos com [[wikilinks]] e desenhe diagramas de sistema na ilha offline do quadro branco.',
    modules: ['Núcleo em .md simples', 'Quadro branco', 'Grafo local'],
    jumps: ['Abrir Arquitetura-da-API.md', 'Abrir a visualização de quadro branco'],
  },
  energy: {
    tab: 'Engenharia',
    label: 'Energia, mecânica, indústria e controle',
    sTitle: 'Cálculos, desenhos e checklists para um projeto de engenharia.',
    sDesc: 'Mantenha fórmulas, tabelas de medições e notas de melhoria ao lado dos desenhos, salvos como arquivos de imagem comuns que abrem em qualquer navegador.',
    sModules: ['Notas e matemática', 'Desenho com caneta', 'Mural e quadros'],
    title: 'Junte em uma pasta o dimensionamento de microrredes, cargas em vigas, balanceamento de takt e malhas PID.',
    desc: 'Guarde funções de transferência, tabelas estruturais e notas de Kaizen da linha de montagem ao lado de diagramas .ink.svg verificados, em formato aberto, legíveis daqui a dez anos.',
    modules: ['Núcleo: notas + matemática', 'Escrita à mão', 'Canvas e Kanban'],
    jumps: ['Despacho de energia', 'Momento da viga', 'Balanceamento de linha', 'Malha PID'],
  },
  econ: {
    tab: 'Economia e finanças',
    label: 'Economia e finanças',
    sTitle: 'Ligue premissas do orçamento, modelos de custo e notas de pesquisa.',
    sDesc: 'Ligue suas fontes pelo nome, calcule quando um plano começa a se pagar, esboce um artigo como mapa e compartilhe um relatório limpo.',
    sModules: ['Notas ligadas', 'Mapas mentais', 'PDFs bem organizados (Beta)'],
    title: 'Ligue offline premissas trimestrais, modelos de ponto de equilíbrio e memorandos de pesquisa.',
    desc: 'Ligue fontes com [[wikilinks]], modele a sensibilidade custo-volume-lucro, esboce artigos na visualização de mapa mental e exporte relatórios limpos para clientes.',
    modules: ['Núcleo: wikilinks', 'Mapas mentais', 'PDF com Typst (Beta)'],
    jumps: ['Abrir Market-BreakEven.ink.svg'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Casos de uso por área',
  fileNames: { 'Weekly-Plan.md': 'Plano-semanal.md', 'Thermodynamics-L04.md': 'Termodinâmica-L04.md', 'Lecture-Sketch.ink.svg': 'Esboço-da-aula.ink.svg', 'Book-Outline.md': 'Estrutura-do-livro.md', 'Product-Launch.md': 'Lançamento-do-produto.md', 'API-Architecture.md': 'Arquitetura-da-API.md' },
  filesH: 'Arquivos na pasta',
  toolsH: 'Ferramentas usadas',
  fields,
};
