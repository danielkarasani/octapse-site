// Spanish (es) strings of /contribute. Drafted by Claude.
// Neutral Spanish, informal "tú"; terms from octapse-translations glossary/es.md and src/i18n/GLOSSARY.md.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Ayuda a mejorar Octapse',
  description: 'Informa de un error, propón una idea, ayuda a traducir o comparte una carpeta de ejemplo para tu ámbito.',
  kicker: 'Colaborar',
  h1: 'Ayuda a mejorar Octapse',
  ledeSimple: 'No hace falta escribir código. Un informe de error claro, una palabra más acertada en tu idioma o una idea de carpeta para tu ámbito: todo ayuda.',
  ledeExpert: 'Por ahora el código de la app es privado, así que la ayuda llega a través de issues, traducciones y carpetas de ejemplo.',
  listLabel: 'Formas de ayudar',
  cards: {
    report: {
      h: 'Informa de un error o comparte una idea',
      simpleHtml: '¿Has encontrado algo que no funciona, o te gustaría que Octapse hiciera algo? {issue} en GitHub. ¿No tienes cuenta de GitHub? Escribe a {mail}.',
      expertHtml: '{issue}: un error o una idea por issue, con los pasos, lo que esperabas, lo que pasó, tu dispositivo y la versión de Octapse. Revisa primero los {issues}. Sin cuenta de GitHub: {mail}.',
    },
    translate: {
      h: 'Ayuda a traducir',
      simpleHtml: 'El sitio está en {count} idiomas. Propón una palabra más acertada, o ayuda a empezar un idioma nuevo, en el {translate}.',
      expertHtml: 'Los textos de la app y una lista de términos por idioma están en el {translate} (MIT). Propón cambios como pull requests; los idiomas nuevos parten de su plantilla.',
    },
    folders: {
      h: 'Comparte una idea de carpeta',
      simpleHtml: 'Muestra cómo usarías Octapse en tu ámbito: unas pocas notas breves en una carpeta, como las {folders}. Las buenas ideas pueden sumarse a ellas.',
      expertHtml: 'Una carpeta pequeña de archivos <code>.md</code> simples, escritos por ti y sin nada privado. Adjúntala como <code>.zip</code> a un issue nuevo. Mira las {folders} para ver el estilo.',
    },
    test: {
      h: 'Usa las versiones de prueba',
      simpleHtml: 'Instala una versión de prueba desde la {download} y cuéntanos qué falla. Las versiones de prueba aún pueden tener detalles sin pulir, así que guarda una copia de tu carpeta de notas.',
      expertHtml: 'Las versiones de prueba están en la {download}. Informa de las regresiones con la versión que copias en «Ajustes › Acerca de Octapse › Copy version info». Guarda una copia de seguridad de tu carpeta.',
    },
    word: {
      h: 'Cuéntaselo a alguien',
      simpleHtml: '¿Conoces a alguien que tiene las notas repartidas en muchas apps? Envíale un enlace a este sitio.',
      expertHtml: 'Un enlace desde tu propia página, tus notas o tu lista ayuda a que otras personas encuentren Octapse. El sitio no tiene botones para compartir, así que nada te rastrea.',
    },
  },
  links: { issue: 'Abre un issue', issues: 'issues abiertos', slot: 'nuestro correo del proyecto (próximamente)', support: 'página de ayuda', translate: 'repositorio de traducciones', folders: 'carpetas de ejemplo', download: 'página de descargas' },
  endHeadline: 'Gracias por ayudar.',
  endSecondary: 'Probar la demo',
};
