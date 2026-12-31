// Portuguese (Brazil) text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts,
// which stays the English source and holds group, slug and order. Drafted by Claude; implied "você", imperatives.
// Same rules as there: card text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
// Terms: octapse-translations glossary/pt-BR.md first, then src/i18n/GLOSSARY.md.
import type { FolderGroup } from '../../data/folders';
import type { FolderText } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: 'Casa e vida',
  study: 'Estudo e ensino',
  work: 'Trabalho e negócios',
  creative: 'Criação',
  technical: 'Ciência e tecnologia',
};

export const cards: Record<string, FolderText> = {
  // Casa e vida
  'home-family': { name: 'Casa e família', who: 'Famílias', desc: 'Lista de compras compartilhada, tarefas de casa, datas da escola e as notas de garantia que nunca se acham.', files: ['Compras.md', 'Tarefas de casa.md', 'Datas da escola.md', 'Garantia da caldeira.pdf'], tool: 'Tarefas com datas @due' },
  'trip-to-lisbon': { name: 'Viagem a Lisboa', who: 'Viajantes', desc: 'Lista de bagagem, passagens, um plano dia a dia e um esboço do percurso, legíveis offline no avião.', files: ['Bagagem.md', 'Dia a dia.md', 'Passagens.pdf', 'Percurso.ink.svg'], tool: 'Anexos offline' },
  recipes: { name: 'Receitas', who: 'Quem cozinha em casa', desc: 'Pratos favoritos ligados a um cardápio semanal; os itens desmarcados se reúnem na lista de tarefas.', files: ['Lasanha.md', 'Cardápio da semana.md', 'Despensa.md'], tool: 'Links e backlinks' },
  'health-fitness': { name: 'Saúde e forma física', who: 'Qualquer pessoa', desc: 'Diário de treinos, perguntas para o médico e lembretes de remédios que ficam no seu próprio dispositivo.', files: ['Diário de treinos.md', 'Perguntas para o médico.md', 'Lembretes.md'], tool: 'Notas diárias' },
  money: { name: 'Dinheiro', who: 'Qualquer pessoa', desc: 'Um orçamento mensal, assinaturas para cancelar e documentos do imposto, com privacidade e offline.', files: ['Orçamento 2027.md', 'Assinaturas.md', 'Documentos do imposto.md'], tool: 'Tabelas em texto simples' },
  wedding: { name: 'Casamento', who: 'Quem organiza eventos', desc: 'Lista de convidados, ideias de locais, um esboço das mesas e um quadro de tarefas daqui até o grande dia.', files: ['Convidados.md', 'Locais.md', 'Mesas.ink.svg', 'Quadro.md'], tool: 'Quadro Kanban' },
  // Estudo e ensino
  semester: { name: 'Semestre', who: 'Estudantes', desc: 'Uma nota por aula, as datas das provas numa só lista e esboços rápidos do que estava na lousa.', files: ['Aula 01.md', 'Provas.md', 'Esboço da lousa.ink.svg'], tool: 'Calendário em grade mensal' },
  thesis: { name: 'Tese', who: 'Estudantes e pesquisadores', desc: 'Capítulos, notas de leitura ligadas às fontes e um cronograma que mantém o prazo à vista.', files: ['Capítulo 1.md', 'Fontes.md', 'Cronograma.md'], tool: 'Exportar para PDF' },
  'learning-spanish': { name: 'Aprendendo espanhol', who: 'Quem estuda idiomas', desc: 'Palavras novas, notas de gramática e uma lista de prática diária, tudo encontrável na busca num instante.', files: ['Vocabulário.md', 'Gramática.md', 'Prática.md'], tool: 'Busca no texto completo' },
  'lesson-plans': { name: 'Planos de aula', who: 'Professores', desc: 'Planos por turma, apostilas em PDF e uma lista do que preparar antes de segunda-feira.', files: ['Turma 7B.md', 'Apostila.pdf', 'Preparação para segunda.md'], tool: 'Planejador diário' },
  // Trabalho e negócios
  'job-search': { name: 'Busca de emprego', who: 'Quem está mudando de carreira', desc: 'Candidaturas como cartões que passam de enviada a entrevista, com notas de cada conversa.', files: ['Candidaturas.md', 'Notas de entrevistas.md', 'Currículo.pdf'], tool: 'Colunas de status Kanban' },
  'small-shop': { name: 'Pequena loja', who: 'Donos de loja', desc: 'Fornecedores, pedidos a fazer, mudanças no horário de funcionamento e ideias para a vitrine.', files: ['Fornecedores.md', 'Pedidos.md', 'Ideias para a vitrine.ink.svg'], tool: 'Tarefas de todas as notas' },
  clients: { name: 'Clientes', who: 'Autônomos', desc: 'Uma nota por cliente, atas de reunião e faturas a vencer, ordenadas pelo que importa hoje.', files: ['Cliente Rossi.md', 'Atas.md', 'Faturas.md'], tool: 'Matriz de Eisenhower' },
  meetings: { name: 'Reuniões', who: 'Equipes e gestores', desc: 'Pautas e decisões em texto simples; os itens de ação viram tarefas sem precisar copiar.', files: ['2027-01-12.md', 'Decisões.md', 'Ações.md'], tool: 'Day Queue' },
  // Criação
  novel: { name: 'Romance', who: 'Escritores', desc: 'Capítulos, personagens e um esboço do enredo que dá para reorganizar; o modo foco esconde todo o resto.', files: ['Capítulo 03.md', 'Personagens.md', 'Enredo.md'], tool: 'Modo foco e estrutura de tópicos' },
  songwriting: { name: 'Composição', who: 'Músicos', desc: 'Letras, cifras, repertórios e gravações de voz anexadas, lado a lado.', files: ['Letra Trem da noite.md', 'Acordes.md', 'Repertório.md', 'Demo.m4a'], tool: 'Anexos' },
  'design-portfolio': { name: 'Portfólio de design', who: 'Designers e artistas', desc: 'Descrições de projetos, esboços de referência desenhados com caneta e os comentários de cada rodada.', files: ['Série de pôsteres.md', 'Moodboard.ink.svg', 'Comentários.md'], tool: 'Esboços com caneta' },
  'content-calendar': { name: 'Calendário de conteúdo', who: 'Criadores de conteúdo', desc: 'Ideias de vídeo, roteiros e um plano semanal de publicação num só quadro, da ideia ao vídeo publicado.', files: ['Ideias.md', 'Roteiro ep12.md', 'Plano de publicação.md'], tool: 'Kanban e calendário' },
  // Ciência e tecnologia
  'lab-notebook': { name: 'Caderno de laboratório', who: 'Cientistas', desc: 'Registros de experimentos com data, fórmulas e tabelas de resultados em arquivos que duram mais que qualquer aplicativo.', files: ['2027-02-03.md', 'Protocolo.md', 'Resultados.md'], tool: 'Matemática com KaTeX' },
  'bridge-project': { name: 'Projeto de ponte', who: 'Engenheiros', desc: 'Cálculos de carga, esboços à mão, especificações e um quadro de tarefas para a revisão do projeto.', files: ['Cargas.md', 'Viga.ink.svg', 'Especificação.md', 'Revisão.md'], tool: 'Barra de matemática e Typst' },
  'side-project': { name: 'Projeto pessoal', who: 'Desenvolvedores', desc: 'Notas de arquitetura, trechos de código, uma lista de bugs e um checklist de lançamento sob controle de versão.', files: ['Arquitetura.md', 'Bugs.md', 'Lançamento.md'], tool: 'Arquivos simples no git' },
};
