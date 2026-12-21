// Spanish text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Address: informal "tú", neutral Spanish. Note names follow the workspace preview
// (Plan-semanal.md, Termodinámica-L04.md, Esquema-del-libro.md, Arquitectura-API.md); terms: the app's glossary/es.md.
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Día a día y personal',
    label: 'Día a día y personal',
    sTitle: 'Planifica tu semana, tus viajes y tus comidas en un solo sitio.',
    sDesc: 'Escribe listas de la compra, listas de equipaje y un diario breve. Marca una tarea en cualquier nota y también aparece como hecha en tu lista de hoy.',
    sModules: ['Notas y listas de tareas', 'Plan del día', 'Privacidad de fotos'],
    title: 'Organiza planes semanales, viajes, recetas y registros diarios de tiempo en texto sin formato.',
    desc: 'Escribe listas de comprobación, notas de compras y diarios en Markdown sin formato. Marca una tarea dentro de cualquier nota y pasa a tu cola de «Hoy» y al ## Time log del día.',
    modules: ['Núcleo: notas y tareas', 'Plan del día', 'Privacidad de fotos'],
    jumps: ['Abrir Plan-semanal.md en vista previa'],
  },
  study: {
    tab: 'Estudio e investigación',
    label: 'Estudio e investigación',
    sTitle: 'Guarda juntos los apuntes de clase, los bocetos y las fuentes de la tesis.',
    sDesc: 'Escribe tus apuntes junto a un dibujo hecho con el lápiz de la tableta, coloca tus fuentes en un tablero y convierte un capítulo en un PDF ordenado, todo sin internet.',
    sModules: ['Notas y matemáticas', 'Dibujo con lápiz', 'PDF ordenados (Beta)'],
    title: 'Guarda juntas las ecuaciones de clase, los bocetos a lápiz de la tableta y las fuentes de la tesis.',
    desc: 'Escribe apuntes de clase junto a diagramas .ink.svg sensibles a la presión, organiza la bibliografía en tableros .canvas y exporta PDF limpios con Typst, totalmente sin conexión.',
    modules: ['Núcleo + matemáticas', 'Tinta con lápiz óptico', 'PDF con Typst (Beta)'],
    jumps: ['Abrir Termodinámica-L04.md'],
  },
  writing: {
    tab: 'Trabajo y escritura',
    label: 'Trabajo, escritura y creatividad',
    sTitle: 'Planifica capítulos, da seguimiento a reuniones y escribe sin distracciones.',
    sDesc: 'Escribe un manuscrito largo o un briefing para el equipo, mueve las tareas pendientes por las columnas de un tablero y ve los títulos de tus capítulos como un mapa.',
    sModules: ['Escribir sin distracciones', 'Tableros', 'Mapas mentales'],
    title: 'Esboza capítulos, gestiona las acciones de las reuniones y escribe en la calma del modo enfoque.',
    desc: 'Redacta manuscritos largos o briefings de equipo, mueve las acciones por las columnas #status/ de un tablero Kanban y revisa la estructura en vivo en la vista de mapa mental.',
    modules: ['Modo enfoque', 'Tableros Kanban', 'Mapas mentales'],
    jumps: ['Abrir Esquema-del-libro.md', 'Abrir la vista de mapa mental'],
  },
  dev: {
    tab: 'Software y desarrollo',
    label: 'Software y arquitectura',
    sTitle: 'Guarda planes, guías prácticas y diagramas junto a tu código.',
    sDesc: 'Escribe notas con ejemplos de código, enlaza por su nombre las notas relacionadas y dibuja en una pizarra cómo encajan las partes de un sistema.',
    sModules: ['Notas', 'Pizarra', 'Mapa de enlaces'],
    title: 'Guarda RFC, runbooks locales y bocetos de arquitectura justo al lado de tu código.',
    desc: 'Escribe notas de arquitectura limpias con bloques de código, enlaza módulos con [[wikilinks]] y dibuja diagramas de sistemas en la isla de pizarra sin conexión.',
    modules: ['Núcleo en .md sin formato', 'Pizarra', 'Grafo local'],
    jumps: ['Abrir Arquitectura-API.md', 'Abrir la vista de pizarra'],
  },
  energy: {
    tab: 'Ingeniería',
    label: 'Energía, mecánica, industria y control',
    sTitle: 'Cálculos, dibujos y listas de comprobación para un proyecto de ingeniería.',
    sDesc: 'Guarda fórmulas, tablas de mediciones y notas de mejora junto a tus dibujos, guardados como archivos de imagen normales que se abren en cualquier navegador.',
    sModules: ['Notas y matemáticas', 'Dibujo con lápiz', 'Tablero de tarjetas y tableros'],
    title: 'Reúne en una carpeta el dimensionado de microrredes, las cargas de vigas, el equilibrado del takt y los lazos PID.',
    desc: 'Guarda funciones de transferencia, tablas estructurales y notas Kaizen de la línea de montaje junto a diagramas .ink.svg verificados en formato abierto, legibles dentro de diez años.',
    modules: ['Núcleo: notas + matemáticas', 'Tinta con lápiz óptico', 'Lienzo y Kanban'],
    jumps: ['Despacho de energía', 'Momento de la viga', 'Equilibrado de línea', 'Lazo PID'],
  },
  econ: {
    tab: 'Economía y finanzas',
    label: 'Economía y finanzas',
    sTitle: 'Conecta hipótesis de presupuesto, modelos de costes y notas de investigación.',
    sDesc: 'Enlaza tus fuentes por su nombre, calcula cuándo un plan empieza a pagarse solo, esboza un artículo como un mapa y comparte un informe limpio.',
    sModules: ['Notas enlazadas', 'Mapas mentales', 'PDF ordenados (Beta)'],
    title: 'Enlaza sin conexión hipótesis trimestrales, modelos de punto de equilibrio y memos de investigación.',
    desc: 'Enlaza fuentes con [[wikilinks]], modela la sensibilidad coste-volumen-beneficio, esboza artículos en la vista de mapa mental y exporta informes limpios para clientes.',
    modules: ['Núcleo: wikilinks', 'Mapas mentales', 'PDF con Typst (Beta)'],
    jumps: ['Abrir Market-BreakEven.ink.svg'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Casos de uso por ámbito',
  fileNames: { 'Weekly-Plan.md': 'Plan-semanal.md', 'Thermodynamics-L04.md': 'Termodinámica-L04.md', 'Lecture-Sketch.ink.svg': 'Boceto-de-clase.ink.svg', 'Book-Outline.md': 'Esquema-del-libro.md', 'Product-Launch.md': 'Lanzamiento-de-producto.md', 'API-Architecture.md': 'Arquitectura-API.md' },
  filesH: 'Archivos de la carpeta',
  toolsH: 'Herramientas usadas',
  fields,
};
