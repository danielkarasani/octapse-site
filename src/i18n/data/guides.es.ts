// Spanish (es) strings of /guides. Drafted by Claude.
// Neutral Spanish, informal "tú"; terms from octapse-translations glossary/es.md and src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Guías de Octapse',
  description: 'Ten las mismas notas en tu teléfono, tu tableta y tu computadora. Usa los archivos que ya tienes, o guarda una copia de tus notas desde otra app y ábrela.',
  kicker: 'Guías',
  h1: 'Guías',
  ledeSimple: 'Páginas cortas que te explican una cosa cada vez. Cada una corresponde al Octapse que puedes descargar, así que una guía aparece cuando la parte que explica está lista.',
  ledeExpert: 'Páginas cortas y prácticas. Cada una describe Octapse tal como es en la versión actual.',
  allH: 'Todas las guías',
  migrate: { h: 'Si vienes de otra app', simple: 'Usa los archivos que ya tienes, o guarda una copia de tus notas desde otra app y ábrela.', expert: 'Abre tu carpeta de notas tal como está, o trae una exportación en Markdown.' },
  compare: { h: 'Octapse junto a otras apps de notas', text: 'Dónde guardan tus notas otras {n} apps, cómo las sincronizan y qué exportan, con una fuente para cada afirmación. En inglés.' },
  read: 'Leer →',
  devices: { h: 'Tus notas en todos tus dispositivos', simple: 'Ten las mismas notas en tu teléfono, tu tableta y tu computadora.', expert: 'Mantén una sola carpeta de notas en tu teléfono, tu tableta y tu computadora.' },
  devIntro: 'Tus notas son archivos normales, así que puede llevarlas cualquier app que mantenga una carpeta igual en dos dispositivos. Octapse no necesita una cuenta para esto.',
  devSteps: ['En el teléfono, guarda tus notas en una carpeta que elijas, no en el almacenamiento privado de la app: las demás apps no pueden verlo.', 'Instala en ambos dispositivos una app que sincronice carpetas y comparte la carpeta de notas.', 'Empieza por el dispositivo que ya tiene las notas. En el otro, deja la carpeta vacía hasta que termine la sincronización.', 'Abre la carpeta en Octapse en ambos dispositivos. En el teléfono, Octapse busca cambios cuando vuelves a la app o actualizas la carpeta de notas.'],
  devClash: 'Si cambias la misma nota en ambos dispositivos a la vez, la mayoría de las apps de sincronización conservan las dos versiones como dos archivos. Ábrelos, copia lo que quieras conservar y borra el que sobra.',
  devExpertHtml: 'Haz que la app de sincronización omita <code>*.octapse-tmp</code> y <code>*.octapse-move</code>, los archivos temporales del guardado. El índice de búsqueda nunca está en la carpeta.',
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
