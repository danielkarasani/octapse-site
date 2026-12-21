// Spanish (es) strings of /migrate, with the app card summaries keyed by slug (English: src/data/apps.ts).
// Drafted by Claude. Neutral Spanish, informal "tú"; terms from octapse-translations glossary/es.md and
// src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Cámbiate a Octapse | Trae tus notas',
  description: 'Abre tal como está una carpeta de notas en Markdown que ya tengas, o trae exportaciones en Markdown de otra app.',
  kicker: 'Migrar',
  h1: 'Trae tu carpeta. Conserva tus archivos.',
  ledeSimple: 'Octapse lee archivos normales en una carpeta que eliges tú. Si tus notas ya son archivos, solo tienes que abrir esa carpeta. Si están dentro de otra app, primero guarda una copia de ellas.',
  ledeExpert: 'Octapse trabaja con archivos Markdown simples en una carpeta que eliges tú. No hay nada a lo que importar: ábrelo con tus notas o con una exportación de otra app.',
  pathsH: 'Dos formas de empezar',
  option: 'Opción {n}',
  oneSimpleH: 'Tus notas ya son archivos',
  oneExpertH: 'Ya tienes archivos Markdown',
  oneSimple: 'Elige esa carpeta cuando Octapse se abra por primera vez. Octapse deja cada archivo tal como está hasta que lo editas, y entonces cambia solo lo que escribiste.',
  oneExpert: 'Elige la carpeta en la pantalla de bienvenida. Octapse no cambia ningún archivo hasta que editas uno, y entonces solo lo que cambiaste.',
  twoSimpleH: 'Tus notas están dentro de otra app',
  twoExpertH: 'Tus notas están en otra app',
  twoSimple: 'La mayoría de las apps de notas pueden guardar una copia de tus notas (a menudo se llama «exportar»). Elige Markdown, guarda la copia en una carpeta vacía y luego abre esa carpeta en Octapse. Los enlaces y las imágenes se conservan en la medida en que la otra app los incluya en la copia.',
  twoExpert: 'Expórtalas como Markdown a una carpeta vacía y luego abre esa carpeta. Las carpetas siguen siendo carpetas; los enlaces y los adjuntos siguen funcionando donde la exportación los conserva.',
  knowH: 'Bueno saberlo',
  knowHtml: [
    'Guardar una copia no cambia nada en la otra app. Tus notas allí siguen como están.',
    'Los archivos cuyo nombre termina en <code>.md</code> son Markdown: texto normal con un poco de formato, como un <code>#</code> delante de un título.',
    'Si la copia llega como archivo <code>.zip</code>, descomprímelo primero y luego abre la carpeta que contiene.',
    '¿Quieres echar un vistazo antes? Empieza con una de las {folders}.',
  ],
  folders: 'carpetas de ejemplo',
  appsH: 'Si vienes de otra app',
  appsSub: 'Guías breves, cada una comprobada con la versión actual.',
  readGuide: 'Leer la guía →',
  summaries: {
    obsidian: 'Abre tu carpeta de notas tal como está.',
    logseq: 'Abre directamente un grafo basado en archivos.',
    joplin: 'Exporta como Markdown y luego abre la carpeta.',
    upnote: 'Exporta como Markdown y luego abre la carpeta.',
    bear: 'Exporta las notas como Markdown con sus adjuntos.',
    'apple-notes': 'Exporta como Markdown o pega el texto.',
  },
  trademark: 'Cada producto mencionado es una marca registrada de su propietario. Octapse no está afiliado a ninguno de ellos.',
  endHeadline: '¿Quieres probarlo con tu propia carpeta de notas?',
  endSecondary: 'Explorar todas las funciones',
};
