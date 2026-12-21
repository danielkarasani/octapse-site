// Spanish values of `tips`, `start` and `cols` in src/data/samples.ts ("Start here.md" of the example folders).
// Drafted by Claude; neutral Spanish, informal "tú". Terms: the app's glossary/es.md (octapse-translations) and
// src/i18n/GLOSSARY.md. [[Links]] name the notes in samples/es/<slug>/; app button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Marca un artículo en [[Compras]]: sale al momento de la lista de tareas pendientes.', 'Añade tus propias fechas en [[Fechas del colegio]]: escribe el día dentro de @due(…) detrás de cualquier línea.'],
  'trip-to-lisbon': ['Abre [[Día a día]] en el teléfono: funciona sin cobertura, también en el avión.', 'Dibuja con el dedo o con un lápiz sobre el boceto de la ruta al final de [[Día a día]].'],
  recipes: ['Sigue el enlace de [[Menú semanal]] a [[Lasaña]] y luego mira los retroenlaces.', 'Desmarca algo en [[Despensa]]: se suma a los demás artículos pendientes en la lista de tareas.'],
  'health-fitness': ['Añade una fila a la tabla de [[Registro de entrenamiento]] después de tu próximo paseo o carrera.', 'Abre [[Recordatorios]]: las tareas que se repiten vuelven solas cuando las marcas.'],
  money: ['Pon tus propias cifras en [[Presupuesto 2027]]: la tabla sigue siendo legible como texto sin formato.', 'Revisa [[Suscripciones]] antes de cada fecha de renovación.'],
  wedding: ['Abre [[Tablero]] como tablero: cada tarea de la boda es una tarjeta que mueves de la primera a la última columna.', 'Añade un invitado en [[Invitados]] y ponle una fecha límite a la respuesta.'],
  semester: ['Copia [[Clase 01]] para cada clase nueva.', 'Abre [[Exámenes]] en la vista de calendario para ver las semanas antes de cada examen.'],
  thesis: ['Enlaza una nota de lectura nueva con [[Fuentes]] y mírala en los retroenlaces.', 'Exporta [[Capítulo 1]] a PDF cuando esté listo para tu director de tesis.'],
  'learning-spanish': ['Busca una palabra de [[Vocabulario]] y verás todas las notas que la usan.', 'Marca la tarea diaria en [[Práctica]]: mañana vuelve.'],
  'lesson-plans': ['Copia [[Clase 7B]] para tus otros grupos.', 'Abre [[Preparar el lunes]] el domingo por la noche y ve marcando el lunes por la mañana.'],
  'job-search': ['Abre [[Solicitudes]] como tablero: {jobCols} son columnas.', 'Mueve una tarjeta a otra columna: en el archivo solo cambia su etiqueta de estado.'],
  'small-shop': ['Abre [[Pedidos]]: las bolsas de regalo tienen prioridad alta.', 'Dibuja tu propio escaparate junto al de [[Pedidos]].'],
  clients: ['Abre la matriz de Eisenhower: las tareas con prioridad alta y fecha cercana caen en «Do first».', 'Copia [[Cliente Rossi]] para cada cliente nuevo.'],
  meetings: ['Escribe la próxima reunión como una nota nueva con su fecha como nombre, por ejemplo [[2027-01-12]].', 'Cada acción de cada nota de reunión aparece en una sola lista de tareas, sin copiar nada.'],
  novel: ['Activa el modo enfoque en [[Capítulo 03]]: todo lo demás se desvanece.', 'Haz clic en el enlace a Teo en [[Capítulo 03]] para saltar a su parte de [[Personajes]].'],
  songwriting: ['Pon la grabación demo junto a [[Letra Tren nocturno]] y enlázala desde la nota.', 'Imprime [[Repertorio]] en letra grande para el escenario.'],
  'design-portfolio': ['Dibuja con un lápiz digital sobre el boceto de ambiente de [[Serie de carteles]].', 'Añade cada ronda de comentarios a [[Comentarios]] con la fecha.'],
  'content-calendar': ['Abre [[Ideas]] como tablero: {contentCols} son columnas entre la primera y la última.', 'Mira en el calendario las fechas de publicación de [[Plan de publicación]].'],
  'lab-notebook': ['Empieza cada día con una nota nueva con la fecha como nombre, por ejemplo [[2027-02-03]].', 'La fórmula de [[Protocolo]] se muestra como fórmula matemática cuando el módulo de matemáticas está activado.'],
  'bridge-project': ['Abre [[Revisión]] como tablero para seguir la revisión del proyecto.', 'Las fórmulas de [[Cargas]] se muestran como fórmulas matemáticas; el bloque Typst se representa cuando el módulo Typst está activado.'],
  'side-project': ['Pon esta carpeta en un repositorio git: cada cambio en una nota se ve línea a línea.', 'Dale una prioridad a cada error nuevo en [[Errores]]: @pri(high), @pri(medium) o @pri(low).'],
};

export const start: StartText = {
  file: 'Empieza aquí.md',
  title: 'Empieza aquí: {name}',
  intro: 'Esta es una carpeta de ejemplo de la web de Octapse. Cada archivo es texto sin formato que cualquier editor puede abrir.',
  tryH: 'Prueba esto',
  howH: 'Cómo usarla',
  how: ['Descomprime la descarga.', 'En Octapse, abre esta carpeta o muévela a la carpeta que ya usas.', 'Cambia, renombra o borra lo que quieras. Las notas son tuyas.'],
  goodH: 'Conviene saber',
  dates: 'Las fechas son ejemplos de principios de 2027. Cámbialas por las tuyas.',
  own: 'Añade aquí también tus propios archivos, como {own}. Octapse los guarda junto a las notas.',
  or: ' o ',
  extras: 'Los tableros, el calendario, los bocetos, las matemáticas y la matriz de Eisenhower son módulos opcionales. Activa los que quieras en los ajustes (Settings; por ahora la aplicación está en inglés).',
  all: 'Ejemplos de Octapse',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '«enviada», «entrevista» y «oferta»',
  contentCols: '«escrito» y «grabado»',
};
