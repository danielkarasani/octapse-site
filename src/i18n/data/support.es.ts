// Spanish (es) strings of /support. Drafted by Claude.
// Neutral Spanish, informal "tú"; terms from octapse-translations glossary/es.md and src/i18n/GLOSSARY.md.
// The app's menu names stay English, as on screen.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Soporte de Octapse',
  description: 'Cómo hacer una pregunta o informar de un error.',
  kicker: 'Soporte',
  h1: 'Preguntas e informes de errores',
  ledeSimple: '¿Te has atascado, has encontrado algo que no funciona o tienes una idea? Escríbenos. Basta con un mensaje corto con tus propias palabras.',
  ledeExpert: 'Las preguntas, los informes de errores y las ideas son bienvenidos. Un solo asunto por mensaje nos ayuda a responder más rápido.',
  contact: 'Contacto',
  howH: 'Cómo escribirnos',
  stepsHtml: [
    'Escribe a {mail}.',
    'Cuenta qué querías hacer y qué pasó en su lugar.',
    'Añade qué dispositivo usas, por ejemplo «teléfono con Android 15» o «portátil con Fedora».',
    'Añade la versión de Octapse: abre «Settings», luego «About», elige «Copy version info» y pégala en tu mensaje (por ahora la app está en inglés).',
  ],
  contactExpertHtml: 'Escribe a {mail} e incluye tu dispositivo, la versión de su sistema y la versión de Octapse («Settings › About › Copy version info»).',
  replyTime: 'Solemos responder en unos pocos días.',
  reportH: 'Un informe de error que ayuda',
  report: [
    'Los pasos que llevan al error, empezando por abrir la app.',
    'Lo que esperabas y lo que pasó en su lugar.',
    'Si también ocurre en una carpeta de notas nueva y vacía.',
    'Si la app se cierra o se queda congelada: más o menos cuándo pasó y qué estaba haciendo la app.',
  ],
  privacyH: 'Tus notas se quedan contigo',
  privacySimple: 'Por favor, no nos envíes tus notas. Si necesitamos una para encontrar un error, te pediremos esa nota concreta, y antes podrás quitarle cualquier cosa privada.',
  privacyExpert: 'Por favor, no nos envíes tus notas, salvo que te pidamos una nota para reproducir un error.',
  beforeH: 'Antes de escribir',
  beforeHtml: [
    'Las {guides} explican cómo traer tus notas y tenerlas en todos tus dispositivos.',
    'La {download} te ayuda a elegir el archivo correcto para tu dispositivo.',
    'La {demo} muestra cómo funciona todo, sin instalar nada.',
  ],
  beforeExpertHtml: 'Antes de escribir: las {guides} explican cómo traer tus notas y tenerlas en todos tus dispositivos.',
  translateH: 'Ayuda a traducir Octapse',
  translateSimpleHtml: 'Octapse se está traduciendo a más idiomas. Si una palabra suena mal o rara en el tuyo, puedes proponer otra más acertada en {translate}. No hace falta programar.',
  translateExpertHtml: 'Los textos de la app, una lista de términos por idioma y las reglas de estilo están en {translate} (MIT). Informa de un texto incorrecto con el formulario de issue «Translation error», o cambia <code>locales/&lt;code&gt;/</code> y abre un pull request; <code>CONTRIBUTING.md</code> explica cómo.',
  links: { guides: 'guías', download: 'página de descargas', demo: 'demo interactiva', slot: 'dirección de contacto', translate: 'octapse-translations en GitHub' },
};
