// Brazilian Portuguese strings of /whats-new (English and the field notes: src/i18n/strings/whatsnew.ts).
// Drafted by Claude. Address: "você" implied, imperatives; “…” quotes. Terms: the app's glossary/pt-BR.md
// (Hoje, Próximas, nota diária, troca rápida, paleta de comandos); app labels still in English stay in quotes.
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Novidades | Octapse',
  description: 'O que mudou em cada versão do Octapse, em palavras simples.',
  kicker: 'Novidades',
  h1: 'O que mudou, versão por versão.',
  ledeSimple: 'Cada versão do Octapse em poucas frases simples, a mais nova primeiro. Passe para Especialista no topo para ver os detalhes.',
  ledeExpert: 'Notas de versão, a mais nova primeiro. As versões de teste são pré-lançamentos para testadores; a primeira versão pública é a v0.1.1.',
  listLabel: 'Versões',
  feed: 'Acompanhe as novas versões em qualquer leitor de feeds com o {link}.',
  feedLink: 'endereço do feed',
  test: 'Versão de teste',
  entries: {
    'v0.1.1': {
      s: [
        'A primeira versão pública: para Linux, Android, Windows e Mac.',
        'Novo desde a última versão de teste: notas bloqueadas, histórico de versões, calendário e lembretes, desenhos e mapas mentais.',
        'Nem todos os dispositivos foram testados. Se algo der errado, escreva para nós.',
      ],
      e: [
        'Primeira versão pública: app Android assinado com a chave de lançamento, .deb, .rpm e .AppImage para Linux, um instalador para Windows e um app para Mac com chip da Apple e Intel.',
        'Notas bloqueadas, histórico de versões, backups que podem ser restaurados, quadro, desenhos, mapas mentais, calendário, planejador, lembretes, gráficos e mais formatos de exportação.',
        'Verificada com testes automáticos e em máquinas de teste, ainda não em um telefone real, em um PC real com Windows ou na primeira abertura em um Mac particular.',
        'Ainda não no Mac: lembretes, gravação de som, o bloqueio do app e abrir uma nota pelo Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'A busca encontra uma palavra com ou sem acentos e maiúsculas: “cafe” encontra “Café”, em muitas línguas e alfabetos.',
        'Uma data que não é uma data de verdade ganha uma pequena marca, em vez de cair na sua lista de Hoje.',
        'Ao salvar, as tags e os comentários que o gerenciador de arquivos adicionou a um arquivo são mantidos.',
      ],
      e: [
        'Uma única regra de normalização para a busca, a troca rápida, as sugestões de [[ e a busca na nota: acentos, maiúsculas e minúsculas e variantes de letras em todos os sistemas de escrita.',
        'Palavras são encontradas dentro de frases em chinês, japonês, tailandês, laosiano, khmer e birmanês; duas letras já iniciam uma busca por prefixo.',
        'Uma renomeação ou exclusão interrompida por uma falha oferece o desfazer na próxima vez que a pasta for aberta.',
        'Uma data @due(…) inválida é marcada como “not a date” (não é uma data) e fica fora de Hoje e Próximas.',
        'Pastas de rede são verificadas de novo quando a janela recebe o foco; os atributos estendidos dos arquivos são mantidos ao salvar.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Uma barra de formatação também no computador: negrito, títulos, listas, tabelas, imagens e mais, cada um com seu atalho de teclado.',
        'Um teclado de matemática escreve as fórmulas para você, com letras gregas, setas e símbolos em abas.',
        'As caixas coloridas e os destaques nas notas aparecem do jeito que você os escreveu.',
      ],
      e: [
        'Barra de formatação no computador com um menu “Insert”; atalhos como Ctrl+B, Ctrl+K, Ctrl+1–6 e Alt+F10 para ir à barra.',
        'Linha de matemática (∑ ou Alt+=): seis abas que inserem modelos $…$; Tab pula para o próximo espaço vazio.',
        'Callouts com ícone e seta para recolher, %%comments%%, ==highlights== e blocos $$ que atravessam linhas em branco são exibidos.',
        'As quebras de linha (LF, CRLF ou misturadas) ficam exatamente como estavam quando uma nota é editada.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Arraste as abas para a ordem que preferir.',
        'Mais fácil de ler e de usar sem mouse: texto mais escuro, um contorno de foco bem visível e linhas mais altas com texto grande do sistema.',
        'Os leitores de tela dizem o nome de cada botão e avisam sobre problemas na hora.',
      ],
      e: [
        'Reordenar abas arrastando, com toque longo ou com Ctrl+Shift+PageUp/PageDown.',
        'Celulares: “Open a note by name”, “All commands” e busca limitada a uma pasta.',
        'A troca rápida e as sugestões de [[ também encontram os aliases de uma nota.',
        'Revisão de acessibilidade: contraste, uso completo pelo teclado com foco visível, linhas escaláveis, nomes e regiões dinâmicas para leitores de tela.',
        'Uma biblioteca de endereços web atualizada depois de um alerta de segurança.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Adicionar imagens funciona no Android.',
        'As fotos usam muito menos memória.',
        'Qualquer arquivo pode entrar em uma nota, e tocar nele o abre no app certo.',
      ],
      e: [
        'Corrige a importação de imagens no Android (a m2.12 recusava o arquivo).',
        'As imagens são exibidas a partir de uma cópia do tamanho da tela no cache do app; o arquivo original nunca é alterado.',
        '![[name.png]] encontra uma imagem em qualquer pasta; outros arquivos aparecem como chips com nome e tamanho e abrem no app do sistema. Programas e scripts nunca são abertos.',
        'Scripts e links javascript: nas notas aparecem como texto e nunca são executados.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Imagens nas notas: cole, solte ou escolha uma foto, e ela aparece na hora.',
        'O pontinho ao lado de uma nota diz se ela foi salva e, se não foi, por quê.',
        'Abre mais rápido quando a pasta tem muitas notas.',
      ],
      e: [
        'Colar, soltar ou o seletor de fotos copia o arquivo sem alterações para uma pasta de anexos e escreve um link Markdown.',
        'Imagens existentes aparecem, a partir de links de imagem Markdown e de ![[…]]; endereços web nunca são carregados.',
        'O ponto de status de salvamento se explica ao tocar ou segurar.',
        'Inicialização mais rápida em uma pasta já indexada.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'A busca mostra cada resultado com a sua linha e abre a nota exatamente naquela palavra.',
        'Busque dentro de uma nota com Ctrl+F, ou no menu ⋯ dos celulares.',
        'Em tablets e computadores, duas notas lado a lado.',
      ],
      e: [
        'Uma linha por resultado, com contagens; uma linha abre a nota com o resultado selecionado; ao voltar, sua posição é mantida.',
        'A busca na nota ignora acentos e maiúsculas, marca e conta cada resultado, com ↑/↓.',
        'Painéis divididos lado a lado ou empilhados (Ctrl+Alt+\\ e Ctrl+Alt+-), restaurados depois de reiniciar.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Veja para quais notas uma nota aponta, não só quais notas apontam para ela.',
        'Uma linha com data aparece em Próximas e em Hoje, mesmo sem caixa de seleção.',
        'A ajuda explica cada parte do app.',
      ],
      e: [
        'Links de saída ao lado dos backlinks, cada um uma vez com a sua contagem; links para notas que ainda não existem vêm por último.',
        'Linhas com data sem caixa de seleção aparecem em Próximas antes do dia e em Hoje no próprio dia.',
        'A busca pode expandir, passo a passo, cada linha correspondente de uma nota.',
        'A ajuda cobre a tela inicial, notas, tarefas e datas, a nota de hoje e “Settings”.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'As notas aparecem formatadas enquanto você escreve; a linha em que você está mostra o texto simples.',
        'As fórmulas são desenhadas como matemática de verdade.',
        'Abas em tablets e computadores, e as notas abertas voltam depois de reiniciar.',
      ],
      e: [
        'Visualização ao vivo: títulos, negrito, links e código sem as marcas; caixas de seleção tocáveis; a linha do cursor mostra o Markdown.',
        '$…$ é renderizado com KaTeX, carregado só quando uma nota contém matemática; código Markdown por nota com Ctrl+E.',
        'Barra de abas (Ctrl+Tab, Ctrl+W), restaurada depois de reiniciar; títulos do front matter na lista de notas.',
        'Backlinks, tarefas e “Settings” mostram o estado do índice; em “Settings” dá para recriar o índice.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Nota de hoje: um toque abre a página de hoje e a cria na primeira vez.',
        'Escolha quando o seu dia começa, para quem fica acordado até tarde.',
      ],
      e: [
        'Nota diária pelo botão de calendário, Ctrl+D ou a paleta de comandos; pasta, formato do nome e modelo em “Settings”; nunca sobrescreve uma nota.',
        '“Day starts at” (00:00–06:00) para Hoje, os botões de data e a nota diária.',
        'O texto do cabeçalho nunca é cortado, e os botões mantêm o tamanho de toque completo nos tablets.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Uma aba de tarefas com as listas Hoje e Próximas; marque as tarefas como concluídas ali mesmo.',
        'Um novo ícone do app.',
        'Mais leve e mais rápido, mesmo em notas muito longas.',
      ],
      e: [
        'Hoje (vence hoje ou atrasada) e Próximas; marcar uma tarefa muda só o caractere da caixa de seleção (também Ctrl+L no editor).',
        'Novo ícone do app a partir de um desenho vetorial, nítido em qualquer tamanho.',
        'Código do editor menor, menos eventos de índice, menos memória em pastas grandes, digitação rápida em parágrafos muito longos.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Novas cores quentes, e em “Settings” você escolhe tema, cor de destaque e tamanho do texto.',
        'A busca mostra quantas vezes uma palavra aparece em cada nota.',
      ],
      e: [
        '“Settings”: tema, cor de destaque, tamanho do texto.',
        'A busca mostra a contagem de resultados e as linhas correspondentes por nota; a ajuda resume o tópico em que você está.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Os botões mostram o nome quando você aponta para eles ou os segura.'],
      e: [
        'Dicas ao passar o mouse e com o foco do teclado (com o atalho) e com toque longo, sem acionar o botão.',
        'A barra de ferramentas de toque age quando o dedo sai da tela.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Renomeie uma nota e todos os links para ela acompanham; notas excluídas vão para uma pasta de lixeira. As duas coisas podem ser desfeitas.',
        'Ajuda dentro do app.',
      ],
      e: [
        'Renomear com atualização dos links e excluir para .trash/, ambos com desfazer; menu com toque longo, clique direito ou ⋯.',
        'Ajuda no app (? e F1); os backlinks se explicam e abrem na linha certa.',
        'm2.4.1: a linha de tópicos da ajuda não fica mais espremida nos celulares.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Digite [[ para criar um link para outra nota, e siga um link com um toque.',
        'Uma barra inferior nos celulares, e o ícone do app em todas as plataformas.',
      ],
      e: [
        'Sugestões de link com [[, estilo dos links e seguir link.',
        'Navegação inferior no celular; barra de ferramentas para listas, matemática, a data de hoje e datas de vencimento.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Chegam a busca, os links entre notas e as tags.',
        'O app se adapta a celulares, tablets e computadores.',
      ],
      e: [
        'Índice e navegação: busca, backlinks, tags, troca rápida e paleta de comandos.',
        'Três classes de tamanho de layout, barra lateral que pode ser ocultada, barra de edição por toque; a nova verificação mostra o progresso.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['O primeiríssimo teste: abra uma pasta, veja suas notas, escreva, e cada mudança é salva sozinha.'],
      e: ['Primeira etapa: abrir uma pasta, listar, editar, salvar automaticamente e tratar conflitos.'],
    },
  },
  endHeadline: 'Veja o que ele já faz hoje.',
  endSecondary: 'Experimentar a demo interativa',
};
