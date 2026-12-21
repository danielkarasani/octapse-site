// Brazilian Portuguese text of <AreasShowcase /> (its UI words and the 9 tabs), keyed by the ids of
// src/data/usecases.ts, which stays the English source and holds order and demo hrefs.
// Drafted by Claude. Address: "você" implied, imperatives. Terms: the app's glossary/pt-BR.md and src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Dia a dia',
    eyebrow: 'Vida pessoal e planejamento tranquilo',
    headline: 'Guarde listas de compras, planos de viagem, receitas e notas diárias em uma pasta tranquila.',
    simpleDesc: 'Escreva listas comuns, marque o que já fez e guarde fotos e receitas offline no seu próprio celular e computador, sem conta e sem anúncios.',
    expertNote: 'Tarefas Markdown básicas (- [ ] / @due), linhas acrescentadas em ## Time log na nota diária, Day Queue opcional e remoção automática da localização EXIF das fotos.',
    examples: [
      { title: 'Compras da semana e pequenas tarefas', desc: 'Marque os itens no celular; as linhas concluídas ficam organizadas em texto simples.', file: 'Plano-semanal.md' },
      { title: 'Viagens e listas de bagagem', desc: 'Guarde horários de trem, mapas e fotos offline em uma pasta de viagem.', file: 'Trilha-nas-Dolomitas.md' },
      { title: 'Receitas e casa', desc: 'Ligue receitas favoritas, medidas e lembretes da reforma.', file: 'Receitas.md' },
    ],
    demoLinks: ['Experimente notas do dia a dia na demo'],
  },
  education: {
    tabLabel: 'Educação',
    eyebrow: 'Escolas, universidades e ensino',
    headline: 'Junte notas de aula, resumos de leitura e escrita à mão no tablet, lado a lado.',
    simpleDesc: 'Ideal para estudantes e professores: guarde cada matéria na própria pasta, desenhe explicações com uma caneta e prepare apostilas organizadas offline.',
    expertNote: 'Fórmulas KaTeX renderizadas só quando necessário, pré-visualização nativa de Typst .typ (Beta), cadernos .ink.svg sensíveis à pressão e flashcards FSRS-6 planejados.',
    examples: [
      { title: 'Notas de aula e seminário', desc: 'Combine tópicos digitados com diagramas desenhados à mão no tablet.', file: 'Notas-de-aula.md' },
      { title: 'Planos de aula e ementas', desc: 'Organize os temas do semestre, as datas de entrega e folhas para imprimir.', file: 'Plano-do-curso.md' },
      { title: 'Revisão para provas', desc: 'Reúna fórmulas principais, checklists e horas de estudo tranquilas.', file: 'Preparação-para-prova.md' },
    ],
    demoLinks: ['Experimente notas de estudo na demo'],
  },
  literature: {
    tabLabel: 'Literatura',
    eyebrow: 'Livros, ensaios e ciências humanas',
    headline: 'Leia com atenção, salve citações, ligue temas e escreva rascunhos longos sem bagunça.',
    simpleDesc: 'Feito para estudiosos de literatura, escritores e leitores: capítulos, citações com página e ligações entre personagens ficam juntos, em texto simples que dura.',
    expertNote: '[[wikilinks]] bidirecionais, menções sem link que viram links, notas de rodapé, tabelas GFM, modo foco e mapas mentais montados a partir dos títulos.',
    examples: [
      { title: 'Notas de livros e artigos', desc: 'Salve citações exatas, números de página e reflexões lado a lado.', file: 'Diário-de-leitura.md' },
      { title: 'Ensaios e manuscritos', desc: 'Esconda as barras laterais no modo foco para se concentrar em um único capítulo.', file: 'Estrutura-do-livro.md' },
      { title: 'Temas e bibliografias', desc: 'Ligue autores, motivos e fontes para que as ideias sejam fáceis de seguir.', file: 'Mapa-literário.canvas' },
    ],
    demoLinks: ['Abrir a estrutura de escrita', 'Experimentar a visualização de mapa mental'],
  },
  design: {
    tabLabel: 'Design e arte',
    eyebrow: 'Mentes visuais, estúdios e criadores',
    headline: 'Fixe referências, esboce layouts com caneta e mantenha os briefings do projeto ao lado da sua arte.',
    simpleDesc: 'Organize imagens, notas de cores e esboços rápidos em quadros visuais abertos, enquanto os comentários dos clientes e as especificações de impressão ficam anotados com cuidado.',
    expertNote: 'Canvas infinito .ink.svg para caneta (rejeição da palma, laço, borracha), quadros .canvas 1.0 e quadro branco offline como ilha à parte.',
    examples: [
      { title: 'Moodboards visuais', desc: 'Coloque esboços, notas e quadros de referência juntos em um quadro.', file: 'Moodboard.canvas' },
      { title: 'Esboços rápidos com caneta', desc: 'Rascunhe composições ou logos em arquivos SVG abertos, que podem ser vistos em qualquer lugar.', file: 'Esboços.ink.svg' },
      { title: 'Registro de exposições e do estúdio', desc: 'Acompanhe custos de material, medidas das molduras e prazos das galerias.', file: 'Briefing-do-estúdio.md' },
    ],
    demoLinks: ['Explorar os quadros visuais', 'Experimentar o quadro branco e a escrita à mão'],
  },
  music: {
    tabLabel: 'Música',
    eyebrow: 'Diários de estudo, letras e composição',
    headline: 'Guarde letras, cifras, setlists e diários de estudo tranquilos offline.',
    simpleDesc: 'Escreva as estrofes com clareza, anote andamento ou tom na margem, esboce a estrutura das músicas e deixe as notas do ensaio prontas no celular ou tablet.',
    expertNote: 'Blocos em fonte monoespaçada para alinhar cifras, timer de foco tranquilo com cronômetro e Pomodoro, linhas em ## Time log e exportação de PDF offline (Beta).',
    examples: [
      { title: 'Composição e acordes', desc: 'Letras, ordem das estrofes e mudanças de acorde continuam legíveis no palco.', file: 'Rascunho-de-música.md' },
      { title: 'Rotinas de estudo', desc: 'Anote as peças estudadas e as metas de andamento, sem contadores barulhentos de dias seguidos.', file: 'Diário-de-estudo.md' },
      { title: 'Setlists e shows', desc: 'Ordem das músicas, checklists de equipamento e notas sobre o local em uma pasta.', file: 'Setlist.md' },
    ],
    demoLinks: ['Abrir escrita e planejador'],
  },
  creative: {
    tabLabel: 'Criação e mídia',
    eyebrow: 'Planejamento de conteúdo, roteiros e narrativa',
    headline: 'Planeje com calma roteiros, sessões de fotos, calendários editoriais e posts para redes sociais.',
    simpleDesc: 'Leve as ideias da primeira faísca até a peça publicada, com quadros de status simples, listas de cenas e legendas que nunca somem dentro de uma rede social.',
    expertNote: 'Quadros Kanban guiados pelas tags #status/, indicadores de WIP discretos, matriz de Eisenhower 2x2 para prioridades e storyboards .canvas.',
    examples: [
      { title: 'Calendário editorial', desc: 'Acompanhe as ideias do rascunho até a data agendada, com checklists semanais.', file: 'Plano-de-conteúdo.md' },
      { title: 'Roteiros de vídeo e podcast', desc: 'Ligue de forma organizada notas de pesquisa, marcações de tempo e perguntas para os convidados.', file: 'Episódio-012.md' },
      { title: 'Checklists de gravação', desc: 'Mantenha juntos esquemas de iluminação, notas sobre locações e rascunhos de legendas.', file: 'Lista-de-cenas.md' },
    ],
    demoLinks: ['Abrir conteúdo e Kanban'],
  },
  business: {
    tabLabel: 'Negócios e carreira',
    eyebrow: 'Notas de trabalho, finanças e planejamento de carreira',
    headline: 'Organize reuniões, memorandos para clientes, orçamentos e notas de carreira em arquivos que ficam com você.',
    simpleDesc: 'Guarde as ações das reuniões, as premissas do trimestre, rascunhos de portfólio e a preparação para entrevistas em texto simples, que você pode copiar em backup e compartilhar com qualquer pessoa.',
    expertNote: 'Modelos de custo unitário interligados, Market-BreakEven.ink.svg, painel Hoje, visualizações de tarefas Kanban/Eisenhower e sincronização WebDAV opcional (Beta planejada).',
    examples: [
      { title: 'Reuniões e próximos passos', desc: 'Escreva as ações dentro de qualquer nota de reunião e revise todas em uma única fila.', file: 'Notas-de-clientes.md' },
      { title: 'Economia e memorandos', desc: 'Mantenha orçamentos, premissas e resumos claros das decisões ligados entre si.', file: 'Custo-unitário.md' },
      { title: 'Carreira e portfólios', desc: 'Atualize ao longo do tempo rascunhos de currículo, cartas de apresentação e histórias para entrevistas.', file: 'Notas-de-carreira.md' },
    ],
    demoLinks: ['Experimentar economia e negócios'],
  },
  software: {
    tabLabel: 'Software e computação',
    eyebrow: 'Desenvolvedores, arquitetos e pesquisadores',
    headline: 'Mantenha RFCs, runbooks, quadros de arquitetura e especificações em texto simples ao lado do seu trabalho.',
    simpleDesc: 'Busca rápida pelo teclado, blocos de código limpos e quadros de diagramas em arquivos comuns, que funcionam bem com o Git e com qualquer editor.',
    expertNote: 'SQLite FTS5 nativo em Rust sobre 100.000 notas, dicas de teclado com Ctrl+J, salvamento atômico temp+rename, diffs que preservam cada byte e grafo local de links.',
    examples: [
      { title: 'Arquitetura e RFCs', desc: 'Versione decisões técnicas como Markdown legível ao lado dos diagramas.', file: 'Arquitetura-da-API.md' },
      { title: 'Runbooks de operação', desc: 'Checklists de solução de problemas rápidos e pesquisáveis, totalmente offline.', file: 'Runbooks.md' },
      { title: 'Artigos de pesquisa', desc: 'Ligue benchmarks, algoritmos e diagramas de sistema em um único grafo.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Abrir software e quadro branco'],
  },
  engineering: {
    tabLabel: 'Engenharia',
    eyebrow: 'Energia, mecânica, indústria e controle',
    headline: 'Junte planilhas de dimensionamento, equações, verificações estruturais e esquemas vetoriais abertos.',
    simpleDesc: 'Feito com toda a profundidade para engenheiros e estudantes de engenharia: combine cálculos, tabelas de componentes, notas de Kaizen e diagramas claros, legíveis mesmo décadas depois.',
    expertNote: 'Profundidade completa de engenharia: KaTeX + Typst (Beta), diagramas vetoriais .ink.svg, tabelas de carga GFM, Kanban/Eisenhower, grafo local e diffs sem reescrita.',
    examples: [
      { title: 'Energia e microrredes', desc: 'Dimensione juntos os painéis solares fotovoltaicos, o despacho das baterias e as curvas de carga diárias.', file: 'Despacho-da-microrrede.ink.svg' },
      { title: 'Mecânica e estruturas', desc: 'Documente os diagramas de esforço cortante e momento fletor das vigas ao lado das verificações de material.', file: 'Viga-SFD-BMD.ink.svg' },
      { title: 'Indústria e controle', desc: 'Acompanhe o balanceamento do takt na linha de montagem, mapas VSM e o ajuste de malhas PID.', file: 'Malha-PID.ink.svg' },
    ],
    demoLinks: ['Despacho de energia', 'Viga: SFD e BMD', 'Balanceamento de linha VSM', 'Malha de controle PID'],
  },
};

export const areasUi: AreasUi = { tablist: 'Áreas de aplicação', technical: 'Nota técnica:', folder: 'Pasta {area}', svgCore: 'Core', svgDocs: 'Docs', svgNotes: 'Notas', texts: areas };
