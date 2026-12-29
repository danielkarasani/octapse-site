// Spanish strings of /whats-new (English and the field notes: src/i18n/strings/whatsnew.ts), every version in the
// Simple (`s`) and Expert (`e`) voice. Drafted by Claude. Address: informal "tú", neutral Spanish, «…» quotes.
// Terms: the app's glossary/es.md (Hoy, Próximas, nota diaria, retroenlace, cambio rápido, paleta de comandos).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Novedades | Octapse',
  description: 'Qué cambió en cada versión de Octapse, en palabras sencillas.',
  kicker: 'Novedades',
  h1: 'Qué cambió, versión a versión.',
  ledeSimple: 'Cada versión de Octapse en unas pocas frases sencillas, la más reciente primero. Cambia a «Experto» arriba para ver los detalles.',
  ledeExpert: 'Notas de versión, la más reciente primero. Las versiones de prueba son versiones preliminares para quienes prueban la app; la primera versión pública es v0.1.1.',
  listLabel: 'Versiones',
  feed: 'Sigue las nuevas versiones en cualquier lector de feeds con la {link}.',
  feedLink: 'dirección del feed',
  test: 'Versión de prueba',
  entries: {
    'v0.1.1': {
      s: [
        'La primera versión pública: para Linux, Android, Windows y Mac.',
        'Nuevo desde la última versión de prueba: notas bloqueadas, historial de versiones, calendario y recordatorios, dibujos y mapas mentales.',
        'Aún no se ha probado en todos los dispositivos. Si algo va mal, escríbenos.',
      ],
      e: [
        'Primera versión pública: app de Android firmada con la clave de publicación, .deb, .rpm y .AppImage para Linux, un instalador para Windows y una app para Mac con chip de Apple e Intel.',
        'Notas bloqueadas, historial de versiones, copias de seguridad que se pueden restaurar, lienzo, dibujos, mapas mentales, calendario, planificador, recordatorios, gráficos y más formatos de exportación.',
        'Comprobada con pruebas automáticas y en máquinas de prueba, aún no en un teléfono real, en un PC real con Windows ni en el primer inicio en un Mac particular.',
        'Aún no en Mac: recordatorios, grabación de sonido, el bloqueo de la app y abrir una nota desde el Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'La búsqueda encuentra una palabra sin importar acentos ni mayúsculas: «cafe» encuentra «Café», en muchos idiomas y alfabetos.',
        'Una fecha que no es una fecha real recibe una pequeña marca en lugar de acabar en tu lista «Hoy».',
        'Al guardar se conservan las etiquetas y los comentarios que tu gestor de archivos añadió a un archivo.',
      ],
      e: [
        'Una sola regla de normalización para la búsqueda, la apertura rápida, las sugerencias de [[ y buscar en la nota: acentos, mayúsculas y variantes de letras en todos los sistemas de escritura.',
        'Las palabras se encuentran dentro de frases en chino, japonés, tailandés, lao, jemer y birmano; dos letras inician una búsqueda por prefijo.',
        'Un renombrado o un borrado interrumpido por un cierre inesperado ofrece deshacerlo la próxima vez que se abre la carpeta.',
        'Una fecha @due(…) no válida se marca «not a date» (no es una fecha) y queda fuera de «Hoy» y «Próximas».',
        'Las carpetas de red se vuelven a escanear cuando la ventana recibe el foco; los atributos extendidos de los archivos se conservan al guardar.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Una barra de formato también en el ordenador: negrita, títulos, listas, tablas, imágenes y más, cada uno con su atajo de teclado.',
        'Un teclado matemático escribe las fórmulas por ti, con letras griegas, flechas y símbolos en pestañas.',
        'Los recuadros de color y los resaltados de tus notas se ven tal como los escribiste.',
      ],
      e: [
        'Barra de formato en el escritorio con un menú «Insert»; atajos como Ctrl+B, Ctrl+K, Ctrl+1–6 y Alt+F10 para pasar a la barra.',
        'Fila de matemáticas (∑ o Alt+=): seis pestañas que insertan plantillas $…$; Tab salta al siguiente hueco.',
        'Se muestran los avisos con icono y flecha de plegado, %%comments%%, ==highlights== y los bloques $$ que abarcan líneas en blanco.',
        'Los finales de línea (LF, CRLF o mezclados) quedan exactamente como estaban al editar una nota.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Arrastra las pestañas al orden que prefieras.',
        'Más fácil de leer y de usar sin ratón: texto más oscuro, un anillo de foco claro y filas más altas con texto grande del sistema.',
        'Los lectores de pantalla nombran cada botón y avisan de los problemas al momento.',
      ],
      e: [
        'Reordenar pestañas arrastrando, con pulsación larga o con Ctrl+Mayús+RePág/AvPág.',
        'Teléfonos: «Open a note by name», «All commands» y búsqueda limitada a una carpeta.',
        'La apertura rápida y las sugerencias de [[ también encuentran los alias de una nota.',
        'Revisión de accesibilidad: contraste, uso completo con teclado y foco visible, filas escalables, nombres y regiones dinámicas para lectores de pantalla.',
        'Una biblioteca de direcciones web actualizada tras un aviso de seguridad.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Añadir imágenes funciona en Android.',
        'Las fotos necesitan mucha menos memoria.',
        'Cualquier archivo puede ir en una nota, y al tocarlo se abre en la app adecuada.',
      ],
      e: [
        'Corrige la importación de imágenes en Android (m2.12 rechazaba el archivo).',
        'Las imágenes se muestran a partir de una copia del tamaño de la pantalla en la caché de la app; el archivo original nunca se modifica.',
        '![[name.png]] encuentra una imagen en cualquier carpeta; los demás archivos aparecen como chips con nombre y tamaño y se abren en la app del sistema. Los programas y scripts nunca se abren.',
        'Los scripts y los enlaces javascript: de las notas se muestran como texto y nunca se ejecutan.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Imágenes en las notas: pega, suelta o elige una foto, y aparece al instante.',
        'El puntito junto a una nota te dice si se guardó y, si no, por qué.',
        'Arranca más rápido cuando la carpeta tiene muchas notas.',
      ],
      e: [
        'Pegar, soltar o el selector de fotos copia el archivo sin cambios en una carpeta de adjuntos y escribe un enlace Markdown.',
        'Las imágenes existentes se muestran, desde enlaces de imagen Markdown y ![[…]]; las direcciones web nunca se cargan.',
        'El punto de estado de guardado se explica al tocarlo o mantenerlo pulsado.',
        'Inicio más rápido en una carpeta ya indexada.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'La búsqueda muestra cada coincidencia con su línea y abre la nota justo en esa palabra.',
        'Busca dentro de una nota con Ctrl+F, o desde el menú ⋯ en los teléfonos.',
        'En tabletas y ordenadores, dos notas una al lado de otra.',
      ],
      e: [
        'Una fila por coincidencia, con recuentos; una fila abre la nota con la coincidencia seleccionada; al volver atrás conservas tu posición.',
        'Buscar en la nota ignora acentos y mayúsculas, marca cada coincidencia y las cuenta, con ↑/↓.',
        'Paneles divididos en columnas o en filas (Ctrl+Alt+\\ y Ctrl+Alt+-), restaurados tras reiniciar.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Ve a qué notas enlaza una nota, no solo qué notas enlazan a ella.',
        'Una línea con fecha aparece en «Próximas» y en «Hoy», aunque no tenga casilla.',
        'La ayuda explica cada parte de la app.',
      ],
      e: [
        'Enlaces salientes junto a los retroenlaces, cada uno una vez con su recuento; los enlaces a notas que aún no existen van al final.',
        'Las líneas con fecha sin casilla aparecen en «Próximas» antes de su día y en «Hoy» ese mismo día.',
        'La búsqueda puede desplegar, paso a paso, cada línea coincidente de una nota.',
        'La ayuda cubre la pantalla de inicio, las notas, las tareas y las fechas, la nota de hoy y los ajustes.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Las notas se ven con formato mientras escribes; la línea en la que estás muestra el texto sin formato.',
        'Las fórmulas se dibujan como matemáticas de verdad.',
        'Pestañas en tabletas y ordenadores, y tus notas abiertas vuelven tras reiniciar.',
      ],
      e: [
        'Vista previa en vivo: títulos, negrita, enlaces y código sin sus marcas; casillas que se pueden tocar; la línea del cursor muestra el Markdown.',
        '$…$ se dibuja con KaTeX, que solo se carga cuando una nota contiene matemáticas; código Markdown por nota con Ctrl+E.',
        'Barra de pestañas (Ctrl+Tab, Ctrl+W), restaurada tras reiniciar; títulos del frontmatter en la lista de notas.',
        'Retroenlaces, tareas y ajustes muestran el estado del índice; desde los ajustes se puede reconstruir.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'La nota de hoy: un toque abre la página de hoy y la crea la primera vez.',
        'Elige cuándo empieza tu día, para las noches largas.',
      ],
      e: [
        'Nota diaria desde el botón del calendario, Ctrl+D o la paleta de comandos; carpeta, formato del nombre y plantilla en los ajustes; nunca sobrescribe una nota.',
        '«Day starts at» (00:00–06:00) para «Hoy», los botones de fecha y la nota diaria.',
        'El texto de la cabecera nunca se corta y los botones conservan su tamaño táctil completo en las tabletas.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Una pestaña de tareas con las listas «Hoy» y «Próximas»; marca las tareas como hechas ahí mismo.',
        'Un nuevo icono de la app.',
        'Más ligera y más rápida, incluso en notas muy largas.',
      ],
      e: [
        '«Hoy» (vencen hoy o están vencidas) y «Próximas»; marcar una tarea solo cambia el carácter de la casilla (también Ctrl+L en el editor).',
        'Nuevo icono de la app a partir de un dibujo vectorial, nítido en cualquier tamaño.',
        'Código del editor más pequeño, menos eventos del índice, menos memoria en carpetas grandes y escritura rápida en párrafos muy largos.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Nuevos colores cálidos, y ajustes para el tema, el color de acento y el tamaño del texto.',
        'La búsqueda muestra cuántas veces aparece una palabra en cada nota.',
      ],
      e: [
        'Ajustes: tema, color de acento, tamaño del texto.',
        'La búsqueda muestra el número de coincidencias por nota y las líneas coincidentes; la ayuda resume el tema en el que estás.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Los botones muestran su nombre cuando los señalas o los mantienes pulsados.'],
      e: [
        'Descripciones emergentes al pasar el ratón y con el foco del teclado (con el atajo) y con pulsación larga, sin activar el botón.',
        'La barra de herramientas táctil actúa al levantar el dedo.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Renombra una nota y todos los enlaces a ella la siguen; las notas borradas van a una carpeta de papelera. Ambas cosas se pueden deshacer.',
        'Ayuda dentro de la app.',
      ],
      e: [
        'Renombrar con actualización de enlaces y borrar a .trash/, ambos con «Undo»; menú con pulsación larga, clic derecho o ⋯.',
        'Ayuda en la app (? y F1); los retroenlaces se explican solos y abren la nota en la línea.',
        'm2.4.1: la fila de temas de ayuda ya no queda apretada en los teléfonos.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Escribe [[ para enlazar a otra nota y sigue un enlace con un toque.',
        'Una barra inferior en los teléfonos, y el icono de la app en todas las plataformas.',
      ],
      e: [
        'Sugerencias de enlaces con [[, estilo de los enlaces y seguir enlace.',
        'Navegación inferior en el teléfono; barra de herramientas para listas, matemáticas, la fecha de hoy y fechas límite.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Llegan la búsqueda, los enlaces entre notas y las etiquetas.',
        'La app se adapta a teléfonos, tabletas y ordenadores.',
      ],
      e: [
        'Índice y navegación: búsqueda, retroenlaces, etiquetas, cambio rápido y paleta de comandos.',
        'Tres clases de tamaño de diseño, barra lateral que se puede ocultar, barra de edición táctil; el nuevo escaneo muestra su progreso.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['La primera prueba de todas: abre una carpeta, ve tus notas, escribe, y cada cambio se guarda solo.'],
      e: ['Primera porción: abrir una carpeta, listar, editar, guardado automático y gestión de conflictos.'],
    },
  },
  endHeadline: 'Mira lo que ya puede hacer hoy.',
  endSecondary: 'Probar la demo interactiva',
};
