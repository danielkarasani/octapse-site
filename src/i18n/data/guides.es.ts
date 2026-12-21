// Spanish (es) strings of /guides. Drafted by Claude.
// Neutral Spanish, informal "tú"; terms from octapse-translations glossary/es.md and src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Guías de Octapse',
  description: 'Ten tus notas en todos tus dispositivos, captura en un solo paso o trae notas de otra app.',
  kicker: 'Guías',
  h1: 'Guías',
  ledeSimple: 'Páginas cortas que te explican una cosa cada vez. Cada una corresponde al Octapse que puedes descargar, así que una guía aparece cuando la parte que explica está lista.',
  ledeExpert: 'Páginas cortas y prácticas. Cada una describe Octapse tal como es en la versión actual.',
  allH: 'Todas las guías',
  migrate: { h: 'Si vienes de otra app', simple: 'Usa los archivos que ya tienes, o guarda una copia de tus notas desde otra app y ábrela.', expert: 'Abre tu carpeta de notas tal como está, o trae una exportación en Markdown.' },
  read: 'Leer →',
  devices: { h: 'Tus notas en todos tus dispositivos', simple: 'Ten las mismas notas en tu teléfono, tu tableta y tu computadora.', expert: 'Mantén una sola carpeta de notas en tu teléfono, tu tableta y tu computadora.' },
  capture: { h: 'Captura rápida', simple: 'Apunta una idea en un solo paso. Va a una nota, tu Bandeja de entrada, para ordenarla más tarde.', expert: 'Escribe una idea en tu nota de Bandeja de entrada en un solo paso.' },
  laterSimple: 'Llega con la versión que explica.',
  laterExpert: 'Se publica con la versión que describe.',
  newH: '¿Nuevo en Octapse?',
  newHtml: [
    'Mira primero cómo se siente: la {demo} funciona en tu navegador, sin instalar nada.',
    'Empieza con algo que ya funciona: descarga una de las {folders} y ábrela.',
    '¿Todo listo para instalar? La {download} te ayuda a elegir el archivo correcto para tu dispositivo.',
  ],
  links: { demo: 'demo interactiva', folders: 'carpetas de ejemplo', download: 'página de descargas' },
  endHeadline: '¿Quieres probar Octapse ahora mismo?',
  endSecondary: 'Abrir la demo interactiva',
};
