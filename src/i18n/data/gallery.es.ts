// Spanish (es) strings of <ScreenshotGallery />: the three placeholder frames, the status note and its links.
// Drafted by Claude. Neutral Spanish, informal "tú"; terms from octapse-translations glossary/es.md and GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Capturas de pantalla de la app',
  desktop: {
    aria: 'Marco provisional para una captura de pantalla real de Octapse en un escritorio Linux',
    badge: 'Espacio para una captura de escritorio',
    note: 'Linux (Fedora KDE) · Claro y oscuro',
    title: 'Escritorio · Linux',
    caption: 'Árbol de archivos, editor de notas tranquilo, tareas y paneles opcionales cuando llegue la interfaz definitiva.',
  },
  tablet: {
    aria: 'Marco provisional para una captura de pantalla real de una tableta Android con notas y dibujos con lápiz',
    badge: 'Espacio para una foto de tableta',
    note: 'Tableta Android · Notas y tinta con lápiz',
    title: 'Tableta · Android y lápiz',
    caption: 'Notas en paralelo, vista de lectura y cuadernos de tinta sensibles a la presión.',
  },
  phone: {
    aria: 'Marco provisional para una captura de pantalla real de Octapse en un teléfono Android',
    badge: 'Espacio para el teléfono',
    note: 'Android · Notas rápidas',
    title: 'Teléfono · Android',
    caption: 'Captura con un pulgar, listas de Hoy y lectura tranquila sin conexión.',
  },
  statusHtml: '<strong>Diseño en curso:</strong> la app todavía está ganando funciones y su aspecto final se sigue puliendo. Capturas reales de Linux y Android sustituirán estos marcos.',
  roadmap: 'Ver la hoja de ruta',
  features: 'Explorar las funciones',
  migrate: 'Cambia con tu carpeta',
};
