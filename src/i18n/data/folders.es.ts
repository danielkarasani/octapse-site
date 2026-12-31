// Spanish text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Drafted by Claude; neutral Spanish, informal "tú".
// Same rules as there: card text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
// Terms: the app's glossary/es.md (octapse-translations) and src/i18n/GLOSSARY.md.
import type { FolderGroup } from '../../data/folders';
import type { FolderText } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: 'Casa y vida',
  study: 'Estudios y docencia',
  work: 'Trabajo y negocio',
  creative: 'Creatividad',
  technical: 'Ciencia y técnica',
};

export const cards: Record<string, FolderText> = {
  // Casa y vida
  'home-family': { name: 'Casa y familia', who: 'Hogares', desc: 'La lista de la compra compartida, las tareas de casa, las fechas del colegio y esas garantías que nunca encuentras.', files: ['Compras.md', 'Tareas de casa.md', 'Fechas del colegio.md', 'Garantía de la caldera.pdf'], tool: 'Tareas con fechas @due' },
  'trip-to-lisbon': { name: 'Viaje a Lisboa', who: 'Viajeros', desc: 'Lista de equipaje, billetes, un plan día a día y un boceto de la ruta, legibles sin conexión en el avión.', files: ['Equipaje.md', 'Día a día.md', 'Billetes.pdf', 'Ruta.ink.svg'], tool: 'Adjuntos sin conexión' },
  recipes: { name: 'Recetas', who: 'Quienes cocinan en casa', desc: 'Platos favoritos enlazados a un menú semanal; lo que queda sin marcar se reúne en la lista de tareas.', files: ['Lasaña.md', 'Menú semanal.md', 'Despensa.md'], tool: 'Enlaces y retroenlaces' },
  'health-fitness': { name: 'Salud y deporte', who: 'Cualquiera', desc: 'Registro de entrenamiento, preguntas para el médico y recordatorios de medicación que se quedan en tu dispositivo.', files: ['Registro de entrenamiento.md', 'Preguntas para el médico.md', 'Recordatorios.md'], tool: 'Notas diarias' },
  money: { name: 'Dinero', who: 'Cualquiera', desc: 'Un presupuesto mensual, suscripciones que cancelar y papeles de impuestos, en privado y sin conexión.', files: ['Presupuesto 2027.md', 'Suscripciones.md', 'Papeles de impuestos.md'], tool: 'Tablas en texto sin formato' },
  wedding: { name: 'Boda', who: 'Quienes organizan eventos', desc: 'Lista de invitados, ideas de lugares, un boceto de las mesas y un tablero de tareas hasta el gran día.', files: ['Invitados.md', 'Lugares.md', 'Mesas.ink.svg', 'Tablero.md'], tool: 'Tablero Kanban' },
  // Estudios y docencia
  semester: { name: 'Semestre', who: 'Estudiantes', desc: 'Una nota por clase, las fechas de examen en una sola lista y bocetos rápidos de lo que había en la pizarra.', files: ['Clase 01.md', 'Exámenes.md', 'Boceto de la pizarra.ink.svg'], tool: 'Calendario por meses' },
  thesis: { name: 'Tesis', who: 'Estudiantes e investigadores', desc: 'Capítulos, notas de lectura enlazadas a las fuentes y un cronograma que mantiene a la vista la fecha límite.', files: ['Capítulo 1.md', 'Fuentes.md', 'Cronograma.md'], tool: 'Exportar a PDF' },
  'learning-spanish': { name: 'Aprender español', who: 'Quienes aprenden idiomas', desc: 'Palabras nuevas, apuntes de gramática y una lista de práctica diaria, todo localizable al instante.', files: ['Vocabulario.md', 'Gramática.md', 'Práctica.md'], tool: 'Búsqueda de texto completo' },
  'lesson-plans': { name: 'Planes de clase', who: 'Docentes', desc: 'Planes por grupo, fichas en PDF y una lista de lo que hay que preparar antes del lunes.', files: ['Clase 7B.md', 'Ficha de trabajo.pdf', 'Preparar el lunes.md'], tool: 'Planificador diario' },
  // Trabajo y negocio
  'job-search': { name: 'Búsqueda de empleo', who: 'Quienes cambian de rumbo', desc: 'Solicitudes como tarjetas que pasan de enviada a entrevista, con notas de cada conversación.', files: ['Solicitudes.md', 'Notas de entrevistas.md', 'CV.pdf'], tool: 'Columnas de estado Kanban' },
  'small-shop': { name: 'Pequeña tienda', who: 'Quienes tienen una tienda', desc: 'Proveedores, pedidos pendientes, cambios de horario e ideas para el escaparate.', files: ['Proveedores.md', 'Pedidos.md', 'Ideas para el escaparate.ink.svg'], tool: 'Tareas de todas las notas' },
  clients: { name: 'Clientes', who: 'Autónomos', desc: 'Una nota por cliente, actas de reuniones y facturas por cobrar, ordenadas según lo que importa hoy.', files: ['Cliente Rossi.md', 'Actas.md', 'Facturas.md'], tool: 'Matriz de Eisenhower' },
  meetings: { name: 'Reuniones', who: 'Equipos y responsables', desc: 'Órdenes del día y decisiones en texto sin formato; las acciones se convierten en tareas sin copiarlas.', files: ['2027-01-12.md', 'Decisiones.md', 'Acciones.md'], tool: 'Day Queue' },
  // Creatividad
  novel: { name: 'Novela', who: 'Quienes escriben', desc: 'Capítulos, personajes y un esquema de la trama que puedes reordenar; el modo enfoque oculta todo lo demás.', files: ['Capítulo 03.md', 'Personajes.md', 'Trama.md'], tool: 'Modo enfoque y esquema' },
  songwriting: { name: 'Canciones', who: 'Músicos', desc: 'Letras, acordes, repertorios y notas de voz adjuntas, todo junto.', files: ['Letra Tren nocturno.md', 'Acordes.md', 'Repertorio.md', 'Demo.m4a'], tool: 'Adjuntos' },
  'design-portfolio': { name: 'Portafolio de diseño', who: 'Diseñadores y artistas', desc: 'Descripciones de proyectos, bocetos de ambiente dibujados con lápiz digital y los comentarios de cada ronda.', files: ['Serie de carteles.md', 'Moodboard.ink.svg', 'Comentarios.md'], tool: 'Bocetos con lápiz digital' },
  'content-calendar': { name: 'Calendario de contenidos', who: 'Creadores de contenido', desc: 'Ideas de vídeos, guiones y un plan semanal de publicación en un tablero, de la idea a la publicación.', files: ['Ideas.md', 'Guion ep12.md', 'Plan de publicación.md'], tool: 'Kanban y calendario' },
  // Ciencia y técnica
  'lab-notebook': { name: 'Cuaderno de laboratorio', who: 'Científicos', desc: 'Experimentos con fecha, fórmulas y tablas de resultados en archivos que duran más que cualquier aplicación.', files: ['2027-02-03.md', 'Protocolo.md', 'Resultados.md'], tool: 'Matemáticas con KaTeX' },
  'bridge-project': { name: 'Proyecto de puente', who: 'Ingenieros', desc: 'Cálculos de cargas, bocetos a mano, especificaciones y un tablero de tareas para la revisión del proyecto.', files: ['Cargas.md', 'Viga.ink.svg', 'Especificación.md', 'Revisión.md'], tool: 'Barra de matemáticas y Typst' },
  'side-project': { name: 'Proyecto personal', who: 'Desarrolladores', desc: 'Notas de arquitectura, fragmentos de código, una lista de errores y una lista para el lanzamiento, bajo control de versiones.', files: ['Arquitectura.md', 'Errores.md', 'Lanzamiento.md'], tool: 'Archivos sin formato en git' },
};
