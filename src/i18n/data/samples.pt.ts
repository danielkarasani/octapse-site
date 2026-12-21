// Portuguese (Brazil) values of `tips`, `start` and `cols` in src/data/samples.ts ("Start here.md" of the example
// folders). Drafted by Claude; implied "você", imperatives. Terms: the app's glossary/pt-BR.md (octapse-translations)
// and src/i18n/GLOSSARY.md. [[Links]] name the notes in samples/pt/<slug>/; app button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Marque um item em [[Compras]]: ele sai na hora da lista de tarefas abertas.', 'Coloque suas próprias datas em [[Datas da escola]]: escreva o dia dentro de @due(…) depois de qualquer linha.'],
  'trip-to-lisbon': ['Abra [[Dia a dia]] no celular: funciona sem sinal, inclusive no avião.', 'Desenhe com o dedo ou com uma caneta sobre o esboço do percurso no fim de [[Dia a dia]].'],
  recipes: ['Siga o link de [[Cardápio da semana]] para [[Lasanha]] e depois veja os backlinks.', 'Desmarque algo em [[Despensa]]: o item se junta aos outros itens abertos na lista de tarefas.'],
  'health-fitness': ['Acrescente uma linha à tabela de [[Diário de treinos]] depois da próxima caminhada ou corrida.', 'Abra [[Lembretes]]: as tarefas recorrentes voltam sozinhas depois de marcadas.'],
  money: ['Preencha seus próprios números em [[Orçamento 2027]]: a tabela continua legível como texto simples.', 'Confira [[Assinaturas]] antes de cada data de renovação.'],
  wedding: ['Abra [[Quadro]] como quadro: cada tarefa do casamento é um cartão que você leva da primeira à última coluna.', 'Acrescente um convidado em [[Convidados]] e dê uma data de vencimento à resposta.'],
  semester: ['Copie [[Aula 01]] para cada aula nova.', 'Abra [[Provas]] na visualização de calendário para ver as semanas antes de cada prova.'],
  thesis: ['Crie um link de uma nova nota de leitura para [[Fontes]] e veja a nota nos backlinks.', 'Exporte [[Capítulo 1]] para PDF quando ele estiver pronto para o orientador.'],
  'learning-spanish': ['Busque uma palavra de [[Vocabulário]] e veja todas as notas que a usam.', 'Marque a tarefa diária em [[Prática]]: ela volta amanhã.'],
  'lesson-plans': ['Copie [[Turma 7B]] para as outras turmas.', 'Abra [[Preparação para segunda]] no domingo à noite e marque os itens na segunda de manhã.'],
  'job-search': ['Abra [[Candidaturas]] como quadro: {jobCols} são colunas.', 'Mova um cartão para outra coluna: no arquivo, só a tag de status dele muda.'],
  'small-shop': ['Abra [[Pedidos]]: as sacolas de presente estão com prioridade alta.', 'Esboce a sua vitrine ao lado da que está em [[Pedidos]].'],
  clients: ['Abra a matriz de Eisenhower: tarefas com prioridade alta e data próxima vão parar em “Do first”.', 'Copie [[Cliente Rossi]] para cada cliente novo.'],
  meetings: ['Escreva a próxima reunião como uma nota nova com a data como nome, por exemplo [[2027-01-12]].', 'Cada ação de cada nota de reunião aparece numa única lista de tarefas, sem copiar nada.'],
  novel: ['Ative o modo foco em [[Capítulo 03]]: todo o resto se apaga.', 'Clique no link para Teo em [[Capítulo 03]] para pular para a parte dele em [[Personagens]].'],
  songwriting: ['Coloque a gravação demo ao lado de [[Letra Trem da noite]] e crie um link para ela na nota.', 'Imprima [[Repertório]] em letras grandes para o palco.'],
  'design-portfolio': ['Desenhe com uma caneta por cima do esboço de referência em [[Série de pôsteres]].', 'Acrescente cada rodada de comentários em [[Comentários]], com a data.'],
  'content-calendar': ['Abra [[Ideias]] como quadro: {contentCols} são colunas entre a primeira e a última.', 'Veja as datas de publicação de [[Plano de publicação]] no calendário.'],
  'lab-notebook': ['Comece cada dia com uma nota nova com a data como nome, por exemplo [[2027-02-03]].', 'A fórmula em [[Protocolo]] aparece como fórmula matemática quando o módulo de matemática está ativado.'],
  'bridge-project': ['Abra [[Revisão]] como quadro para acompanhar a revisão do projeto.', 'As fórmulas em [[Cargas]] aparecem como fórmulas matemáticas; o bloco Typst é renderizado quando o módulo Typst está ativado.'],
  'side-project': ['Coloque esta pasta num repositório git: cada mudança numa nota aparece linha por linha.', 'Dê uma prioridade a cada bug novo em [[Bugs]]: @pri(high), @pri(medium) ou @pri(low).'],
};

export const start: StartText = {
  file: 'Comece aqui.md',
  title: 'Comece aqui: {name}',
  intro: 'Esta é uma pasta de exemplo do site do Octapse. Cada arquivo nela é texto simples que qualquer editor consegue abrir.',
  tryH: 'Experimente',
  howH: 'Como usar',
  how: ['Descompacte o download.', 'No Octapse, abra esta pasta ou mova-a para a pasta que você já usa.', 'Altere, renomeie ou exclua o que quiser. As notas são suas.'],
  goodH: 'Bom saber',
  dates: 'As datas são exemplos do início de 2027. Troque pelas suas.',
  own: 'Coloque aqui também seus próprios arquivos, como {own}. O Octapse guarda tudo ao lado das notas.',
  or: ' ou ',
  extras: 'Quadros, calendário, esboços, matemática e a matriz de Eisenhower são módulos opcionais. Ative os que quiser nas configurações (Settings; por enquanto o app está em inglês).',
  all: 'Exemplos do Octapse',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '“enviada”, “entrevista” e “oferta”',
  contentCols: '“roteirizado” e “gravado”',
};
