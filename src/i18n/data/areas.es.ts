// Spanish text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts (the English source,
// which holds order and demo hrefs), plus the component's own labels. Drafted by Claude.
// Address: informal "tú", neutral Spanish. Terms: the app's glossary/es.md; code, syntax and file extensions stay.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Día a día',
    eyebrow: 'Vida personal y planificación tranquila',
    headline: 'Guarda listas de la compra, planes de viaje, recetas y notas diarias en una carpeta tranquila.',
    simpleDesc: 'Escribe listas normales, marca lo que vas haciendo y guarda fotos y recetas sin conexión en tu propio teléfono y ordenador, sin cuentas ni anuncios.',
    expertNote: 'Tareas Markdown básicas (- [ ] / @due), líneas añadidas bajo ## Time log en la nota diaria, Day Queue opcional y eliminación automática de la ubicación EXIF en las fotos.',
    examples: [
      { title: 'Compra semanal y recados', desc: 'Marca artículos en el teléfono; las líneas hechas quedan ordenadas en texto sin formato.', file: 'Plan-semanal.md' },
      { title: 'Viajes y listas de equipaje', desc: 'Guarda horarios de tren, mapas y fotos sin conexión en una carpeta de viaje.', file: 'Ruta-Dolomitas.md' },
      { title: 'Recetas y notas de casa', desc: 'Enlaza tus recetas favoritas, medidas y recordatorios de la reforma.', file: 'Recetas.md' },
    ],
    demoLinks: ['Prueba las notas del día a día en la demo'],
  },
  education: {
    tabLabel: 'Educación',
    eyebrow: 'Colegios, universidades y docencia',
    headline: 'Junta apuntes de clase, resúmenes de lecturas y escritura a mano en la tableta, uno al lado del otro.',
    simpleDesc: 'Pensado para estudiantes y docentes: cada asignatura en su propia carpeta, explicaciones dibujadas con lápiz óptico y hojas limpias preparadas sin conexión.',
    expertNote: 'Fórmulas KaTeX que se dibujan solo cuando hace falta, vista previa nativa de Typst .typ (Beta), cuadernos .ink.svg sensibles a la presión y tarjetas de estudio FSRS-6 planificadas.',
    examples: [
      { title: 'Apuntes de clase y seminario', desc: 'Combina esquemas escritos con teclado y diagramas dibujados a mano en una tableta.', file: 'Apuntes-de-clase.md' },
      { title: 'Planes de clase y programas', desc: 'Organiza los temas del curso, las fechas de entrega y hojas para imprimir.', file: 'Plan-del-curso.md' },
      { title: 'Repaso para exámenes', desc: 'Reúne fórmulas clave, listas de comprobación y ratos de estudio tranquilos.', file: 'Preparar-examen.md' },
    ],
    demoLinks: ['Prueba las notas de estudio en la demo'],
  },
  literature: {
    tabLabel: 'Literatura',
    eyebrow: 'Libros, ensayos y humanidades',
    headline: 'Lee a fondo, guarda citas, conecta temas y escribe borradores largos sin desorden.',
    simpleDesc: 'Pensado para estudiosos de la literatura, escritores y lectores: capítulos, citas con página y relaciones entre personajes quedan enlazados en texto sin formato que perdura.',
    expertNote: '[[wikilinks]] en ambas direcciones, menciones sin enlace que se convierten en enlaces, notas al pie, tablas GFM, modo enfoque y esquemas de mapa mental basados en los encabezados.',
    examples: [
      { title: 'Notas de libros y artículos', desc: 'Guarda citas exactas, números de página y reflexiones una al lado de otra.', file: 'Diario-de-lectura.md' },
      { title: 'Ensayos y manuscritos', desc: 'Oculta las barras laterales en el modo enfoque para concentrarte en un solo capítulo.', file: 'Esquema-del-libro.md' },
      { title: 'Temas y bibliografías', desc: 'Enlaza autores, motivos y fuentes para que las ideas se sigan con facilidad.', file: 'Mapa-literario.canvas' },
    ],
    demoLinks: ['Abre el esquema de escritura', 'Prueba la vista de mapa mental'],
  },
  design: {
    tabLabel: 'Diseño y arte',
    eyebrow: 'Mentes visuales, estudios y creadores',
    headline: 'Fija referencias, esboza maquetas con lápiz y guarda los briefings junto a tu obra.',
    simpleDesc: 'Coloca imágenes, notas de color y bocetos rápidos en tableros visuales abiertos, mientras los comentarios de clientes y las especificaciones de impresión quedan bien anotados.',
    expertNote: 'Lienzo infinito .ink.svg para lápiz óptico (rechazo de la palma, lazo, borrador), tableros .canvas 1.0 y pizarra sin conexión como isla aparte.',
    examples: [
      { title: 'Moodboards visuales', desc: 'Pon bocetos, notas y marcos de referencia juntos en un tablero.', file: 'Moodboard.canvas' },
      { title: 'Miniaturas rápidas a lápiz', desc: 'Esboza composiciones o logotipos en archivos SVG abiertos que se ven en cualquier parte.', file: 'Miniaturas.ink.svg' },
      { title: 'Registro de exposiciones y estudio', desc: 'Controla costes de materiales, medidas de marcos y plazos de galerías.', file: 'Briefing-del-estudio.md' },
    ],
    demoLinks: ['Explora los tableros visuales', 'Prueba la pizarra y la escritura a mano'],
  },
  music: {
    tabLabel: 'Música',
    eyebrow: 'Registros de práctica, letras y composición',
    headline: 'Guarda letras, hojas de acordes, setlists y registros de práctica tranquilos sin conexión.',
    simpleDesc: 'Escribe las estrofas con limpieza, anota el tempo o la tonalidad al margen, esboza la estructura de las canciones y ten las notas del ensayo listas en el teléfono o la tableta.',
    expertNote: 'Bloques de ancho fijo para alinear acordes, temporizador de concentración tranquilo con cronómetro y Pomodoro, líneas bajo ## Time log y exportación a PDF sin conexión (Beta).',
    examples: [
      { title: 'Composición y acordes', desc: 'Letras, orden de estrofas y cambios de acorde quedan legibles en el escenario.', file: 'Borrador-cancion.md' },
      { title: 'Rutinas de práctica', desc: 'Anota las piezas trabajadas y los objetivos de tempo sin contadores de rachas ruidosos.', file: 'Registro-de-practica.md' },
      { title: 'Setlists y conciertos', desc: 'Orden de canciones, listas de equipo y notas del local en una sola carpeta.', file: 'Setlist.md' },
    ],
    demoLinks: ['Abre la escritura y el Planificador'],
  },
  creative: {
    tabLabel: 'Creatividad y medios',
    eyebrow: 'Planificación de contenidos, guiones y narración',
    headline: 'Planifica con calma guiones, sesiones de fotos, calendarios editoriales y publicaciones en redes sociales.',
    simpleDesc: 'Lleva las ideas de la primera chispa a la pieza publicada con tableros de estado sencillos, listas de planos y textos que nunca desaparecen dentro de una red social.',
    expertNote: 'Tableros Kanban guiados por etiquetas #status/, indicadores WIP discretos, matriz de Eisenhower 2x2 para prioridades y storyboards en .canvas.',
    examples: [
      { title: 'Calendario editorial', desc: 'Sigue las ideas del borrador a la fecha programada con listas semanales.', file: 'Plan-de-contenidos.md' },
      { title: 'Guiones de vídeo y pódcast', desc: 'Enlaza con orden notas de investigación, marcas de tiempo y preguntas para invitados.', file: 'Episodio-012.md' },
      { title: 'Listas para rodajes', desc: 'Mantén juntos esquemas de iluminación, notas de localizaciones y borradores de textos.', file: 'Lista-de-planos.md' },
    ],
    demoLinks: ['Abre contenidos y Kanban'],
  },
  business: {
    tabLabel: 'Empresa y carrera',
    eyebrow: 'Notas de trabajo, finanzas y planificación profesional',
    headline: 'Organiza reuniones, memos para clientes, presupuestos y notas de carrera en archivos que guardas tú.',
    simpleDesc: 'Guarda las acciones de las reuniones, las hipótesis trimestrales, los borradores del portafolio y la preparación de entrevistas en texto sin formato que puedes copiar y compartir con cualquiera.',
    expertNote: 'Modelos de costes unitarios enlazados entre sí, Market-BreakEven.ink.svg, panel «Hoy», vistas de tareas Kanban/Eisenhower y sincronización WebDAV opcional (Beta planificada).',
    examples: [
      { title: 'Reuniones y seguimiento', desc: 'Escribe las acciones dentro de cualquier nota de reunión y revísalas en una sola cola.', file: 'Notas-de-clientes.md' },
      { title: 'Economía y memos', desc: 'Mantén enlazados presupuestos, hipótesis y resúmenes claros de decisiones.', file: 'Costes-unitarios.md' },
      { title: 'Carrera y portafolios', desc: 'Mantén al día borradores de CV, cartas de presentación e historias para entrevistas.', file: 'Notas-de-carrera.md' },
    ],
    demoLinks: ['Prueba economía y empresa'],
  },
  software: {
    tabLabel: 'Software e informática',
    eyebrow: 'Desarrolladores, arquitectos e investigadores',
    headline: 'Guarda RFC, runbooks, tableros de arquitectura y especificaciones en texto sin formato junto a tu trabajo.',
    simpleDesc: 'Búsqueda rápida desde el teclado, bloques de código limpios y tableros de diagramas en archivos normales que funcionan sin problemas con Git y cualquier editor.',
    expertNote: 'SQLite FTS5 nativo en Rust sobre 100.000 notas, pistas de teclado con Ctrl+J, guardado atómico temp+rename, diffs que conservan cada byte y grafo local de enlaces.',
    examples: [
      { title: 'Arquitectura y RFC', desc: 'Versiona decisiones técnicas como Markdown legible junto a los diagramas.', file: 'Arquitectura-API.md' },
      { title: 'Runbooks de operaciones', desc: 'Listas de resolución de problemas rápidas y fáciles de buscar, totalmente sin conexión.', file: 'Runbooks.md' },
      { title: 'Artículos de investigación', desc: 'Enlaza benchmarks, algoritmos y diagramas de sistemas en un solo grafo.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Abre software y pizarra'],
  },
  engineering: {
    tabLabel: 'Ingeniería',
    eyebrow: 'Energía, mecánica, industria y control',
    headline: 'Une hojas de dimensionado, ecuaciones, comprobaciones estructurales y esquemas vectoriales abiertos.',
    simpleDesc: 'Hecho a fondo para ingenieros y estudiantes de ingeniería: combina cálculos, tablas de componentes, notas Kaizen y diagramas claros que se podrán leer dentro de décadas.',
    expertNote: 'Profundidad de ingeniería completa: KaTeX + Typst (Beta), diagramas vectoriales .ink.svg, tablas de cargas GFM, Kanban/Eisenhower, grafo local y diffs sin reescrituras.',
    examples: [
      { title: 'Energía y microrredes', desc: 'Dimensiona juntos paneles solares FV, despacho de baterías y curvas de carga diarias.', file: 'Despacho-microrred.ink.svg' },
      { title: 'Mecánica y estructuras', desc: 'Documenta los diagramas de cortante y flector de las vigas junto a las comprobaciones de materiales.', file: 'Viga-SFD-BMD.ink.svg' },
      { title: 'Industria y control', desc: 'Sigue el equilibrado del takt en la línea de montaje, los mapas VSM y el ajuste de lazos PID.', file: 'Lazo-PID.ink.svg' },
    ],
    demoLinks: ['Despacho de energía', 'Viga: SFD y BMD', 'Equilibrado de línea VSM', 'Lazo de control PID'],
  },
};

export const areasUi: AreasUi = { tablist: 'Ámbitos de aplicación', technical: 'Nota técnica:', folder: 'Carpeta {area}', svgCore: 'Core', svgDocs: 'Docs', svgNotes: 'Notas', texts: areas };
