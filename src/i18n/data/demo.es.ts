// Spanish (es) strings of the /demo page frame. Drafted by Claude.
// Neutral Spanish, informal "tú"; terms from octapse-translations glossary/es.md and src/i18n/GLOSSARY.md.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Demo interactiva | Octapse',
  description: 'Prueba en tu navegador el espacio de trabajo de Octapse, 6 carpetas por ámbito, los interruptores de los módulos opcionales de la barra lateral y las herramientas de trabajo integradas.',
  kicker: 'Demo interactiva',
  h1: 'Prueba Octapse en tu navegador.',
  ledeSimple: 'Una copia simulada de la app con una carpeta de notas de ejemplo. Haz clic donde quieras: nada de lo que hagas aquí se guarda y no se instala nada.',
  ledeExpert: 'Recorre notas del día a día, de estudio, de escritura, de software, de ingeniería y de finanzas, activa o desactiva módulos opcionales y prueba seis herramientas integradas. Antes del lanzamiento, capturas reales de la app sustituirán estas vistas previas.',
  jumpAria: 'Ir a una sección de la demo',
  jump: [['La app', 'Espacio de trabajo'], ['Carpetas de ejemplo', 'Por ámbito'], ['Extras', 'Módulos opcionales'], ['Herramientas útiles', 'Herramientas de trabajo']],
  wsH: 'Vista previa interactiva del espacio de trabajo',
  noticeHtml: 'Esta es la vista en lenguaje sencillo. Para formatos de archivo, atajos y especificaciones, cambia a <strong>Experto</strong> arriba en la página.',
  stepsAria: 'Cómo probarlo',
  stepsHtml: [
    '<b>Elige una nota</b> de la lista de notas, por ejemplo el plan semanal o el esquema del libro.',
    '<b>Marca una casilla.</b> La misma tarea se actualiza en el Planificador y en el propio archivo.',
    '<b>Cambia la vista</b> arriba: «Planificador» muestra la lista de hoy y un temporizador, «Gráficos» muestra dibujos y mapas mentales.',
  ],
  fields: {
    hSimple: 'Una carpeta para cada parte de tu vida',
    hExpert: 'Mira cómo organizan una carpeta distintos proyectos',
    subSimple: 'Elige un ámbito para ver qué contiene una carpeta así y luego abre su nota en la app de arriba.',
    subExpert: 'Elige un ámbito para ver qué se guarda en su carpeta y ábrelo directamente en la vista previa del espacio de trabajo de arriba.',
  },
  modules: {
    hSimple: 'Activa solo los extras que quieras',
    hExpert: 'Prueba a activar o desactivar módulos opcionales',
    subSimple: 'Octapse empieza con notas y listas de tareas. Todo lo demás es un extra que activas tú, así los menús siguen siendo cortos.',
    subExpert: 'Usa los interruptores para ver cómo los menús siguen despejados hasta que activas una herramienta.',
  },
  tools: {
    hSimple: 'Pequeñas herramientas para las tareas de cada día',
    hExpert: 'Prueba 6 herramientas de trabajo en directo',
    subSimple: 'Decide qué va primero, crea un PDF ordenado, cambia nombres con seguridad, protege tus fotos y apunta cosas rápido.',
    subExpert: 'Clasificación por pares, exportación a PDF con Typst, citas en PDF (planificadas), cambio de nombre masivo con deshacer, copias de seguridad EXIF para la privacidad y captura rápida.',
  },
  endHeadline: '¿Quieres probarlo con tu propia carpeta?',
  endSecondary: 'Explorar todas las funciones',
};
