// Portuguese (Brazil) text of the optional-modules sandbox on /demo.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Escolha seus extras',
  titleExpert: 'Monte seu espaço de trabalho: escolha o que aparece na barra lateral',
  hintSimple: 'Acione um interruptor e veja o menu abaixo mudar',
  hintExpert: 'Acione os interruptores abaixo para ver as visualizações ativas do menu mudarem ao vivo',
  core: 'Notas e tarefas',
  coreBadge: 'Núcleo',
  mods: ['Planejador do dia', 'Kanban e Eisenhower', 'Escrita à mão com caneta', 'Quadro branco', 'Mapas mentais', 'Grafo de links'],
  previewAria: 'Itens simulados da barra lateral do espaço de trabalho ativo',
  previewLabel: 'Visível na barra lateral:',
  notes: 'Notas',
  tasks: 'Tarefas',
  explainAria: 'O que cada extra faz',
  explain: [
    'as tarefas de hoje numa linha do tempo, com um timer.',
    'tarefas como cartões que você move entre colunas, ou organizadas pelo que é urgente e pelo que é importante.',
    'escrita à mão e desenho com uma caneta de tablet.',
    'um espaço aberto para desenhar caixas e setas.',
    'os títulos de uma nota, mostrados como um mapa.',
    'uma imagem de como suas notas se conectam.',
  ],
  statusSimple: 'No momento, só as notas e as listas de tarefas estão ativas. Os extras desativados ficam fora dos menus.',
  statusExpert: 'Ativo agora: só notas e tarefas. Módulos desativados ficam ocultos nos menus e não carregam nada na inicialização.',
  active: 'Ativo: {list}.',
  none: 'Ativo: só notas e tarefas.',
};
