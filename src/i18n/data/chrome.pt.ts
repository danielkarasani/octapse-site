// Portuguese (Brazil) strings of the parts every page shares: header, footer, call to action, closing band.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Chrome } from '../strings/chrome';

export const chrome: Chrome = {
  home: 'Octapse, página inicial',
  mainNav: 'Menu principal',
  footNav: 'Rodapé',
  nav: { '/features': 'Recursos', '/demo': 'Demo', '/download': 'Download', '/migrate': 'Migrar', '/roadmap': 'Roadmap' },
  foot: {
    '/features': 'Recursos', '/demo': 'Demo interativa', '/download': 'Download', '/migrate': 'Migrar', '/roadmap': 'Roadmap', '/whats-new': 'Novidades', '/guides': 'Guias', '/support': 'Ajuda', '/contribute': 'Contribuir', '/privacy': 'Privacidade', '/legal': 'Aviso legal',
  },
  tech: 'Detalhes técnicos',
  toDark: 'Mudar para o tema escuro',
  toLight: 'Mudar para o tema claro',
  language: 'Idioma',
  langList: 'Idioma',
  supportGroup: 'Apoio',
  donate: 'Doar',
  noTrack: 'Este site não usa cookies nem rastreamento.',
  helpTranslate: 'Ajude a traduzir o Octapse',
  fixTranslation: 'Encontrou um erro nesta tradução? Avise-nos no GitHub',
  draftNote: 'Esta tradução ainda não foi revisada por falantes nativos.',
  and: 'e',
  download: 'Baixar',
  downloadPlanned: 'Downloads previstos',
  downloadFor: 'Baixar para {os}',
  tryDemo: 'Experimentar a demo',
  tryInteractive: 'Experimentar a demo interativa',
  allDownloads: 'Todos os downloads',
  noAccount: 'Sem conta, funciona offline',
  available: 'Disponível para',
  comingTo: 'A caminho para',
  soonFor: '{list} em breve',
  endHeadline: 'Suas notas, na sua pasta. E continuam sendo suas.',
  rail: 'Garantias básicas',
  railFiles: 'Arquivos simples que são seus',
  railOffline: 'Funciona offline',
  railNoAccount: 'Sem conta, sem rastreamento',
  notes: ['Plano semanal.md', 'Viagem a Lisboa', 'Tese.md', 'Receitas', 'Clientes.md', 'Planos de aula', 'Caderno de laboratório', 'Rascunho do romance'],
};
