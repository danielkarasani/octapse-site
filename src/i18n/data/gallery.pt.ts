// Portuguese (Brazil) text of the screenshot frames on the homepage.
// Drafted by Claude. Address: "você" implied, imperatives and impersonal wording.
// Terms: octapse-translations glossary/pt-BR.md, then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Capturas de tela do app',
  desktop: {
    aria: 'Moldura reservada para uma captura de tela real do Octapse no desktop Linux',
    badge: 'Espaço para captura do desktop',
    note: 'Linux (Fedora KDE) · claro e escuro',
    title: 'Desktop · Linux',
    caption: 'Árvore de arquivos, editor de notas tranquilo, tarefas e painéis opcionais, assim que a interface final estiver pronta.',
  },
  tablet: {
    aria: 'Moldura reservada para uma captura de tela real de um tablet Android com notas e escrita à mão com caneta',
    badge: 'Espaço para foto do tablet',
    note: 'Tablet Android · notas e escrita à mão com caneta',
    title: 'Tablet · Android e caneta',
    caption: 'Notas lado a lado, modo de leitura e cadernos de escrita à mão sensíveis à pressão.',
  },
  phone: {
    aria: 'Moldura reservada para uma captura de tela real do Octapse num celular Android',
    badge: 'Espaço para o celular',
    note: 'Android · notas rápidas',
    title: 'Celular · Android',
    caption: 'Captura com um só polegar, listas de Hoje e leitura offline tranquila.',
  },
  statusHtml: '<strong>Design em andamento:</strong> o app ainda está ganhando recursos e o visual final está sendo refinado. Capturas de tela reais do Linux e do Android vão substituir estas molduras.',
  roadmap: 'Ver o roadmap',
  features: 'Explorar os recursos',
  migrate: 'Trazer sua pasta',
};
