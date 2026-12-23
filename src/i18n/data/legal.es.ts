// Spanish (es) text of /es/privacy and /es/legal. Drafted by Claude; not checked by a lawyer (gates.legalDraft);
// the Italian text is the one meant to become binding. Neutral Spanish, informal "tú"; terms from
// octapse-translations glossary/es.md and src/i18n/GLOSSARY.md.
import type { PrivacyText, LegalText } from '../strings/legal';

const csp = '<code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code>';

export const privacy: PrivacyText = {
  title: 'Privacidad | Octapse',
  description: 'Qué hacen con los datos la app y el sitio web de Octapse.',
  kicker: 'Privacidad',
  h1: 'Privacidad',
  ledeSimple: 'Qué pasa con tus datos, primero en palabras sencillas. El texto completo está más abajo.',
  ledeExpert: 'La política de la app y de este sitio web, seguida de cómo la aplica el sitio.',
  aria: 'Política de privacidad',
  draft: 'Borrador: este texto aún no lo ha revisado un abogado. La versión italiana será la vinculante.',
  shortH: 'En resumen',
  shortLabels: { notes: 'Tus notas se quedan contigo.', sync: 'La sincronización la decides tú.', site: 'Este sitio web no guarda nada.', host: 'Una empresa ve tu visita.', ask: 'Puedes preguntar.' },
  short: {
    notes: 'Son archivos en la carpeta que eliges en tu teléfono o tu computadora. La app no tiene cuenta y no nos envía nada.',
    sync: 'Solo si la activas, la app envía tus notas, y solo al servidor que indicaste.',
    site: 'Sin cookies, sin rastreo, nada guardado en tu dispositivo. El modo oscuro y la elección entre Sencillo y Experto se recuerdan solo mientras esta pestaña siga abierta.',
    host: 'Cloudflare entrega estas páginas, así que ve tu dirección de internet, como cualquier alojamiento web.',
    ask: 'Escríbenos para saber qué datos tenemos sobre ti, o para que los corrijamos o los borremos.',
  },
  shortNote: 'Este resumen te ayuda a leer el texto de abajo; lo que cuenta es el texto completo.',
  fullH: 'El texto completo',
  appH: 'Parte 1: la app Octapse',
  app: 'Octapse no recoge, transmite ni comparte datos personales. No tiene cuenta, ni analíticas, ni publicidad, ni informes de fallos. Tus notas se quedan en la carpeta que eliges; Octapse lee y escribe solo ahí, además de en su caché local y sus ajustes.',
  appFolder: 'En Android, tus notas están en el almacenamiento privado de la app o en una carpeta que elijas. Para una carpeta que elijas, Android pide el permiso «Acceso a todos los archivos»; Octapse solo lee y escribe en esa carpeta.',
  appNet: 'Algunas partes opcionales pueden usar internet, por ejemplo para mostrar la vista previa de un enlace web. Cada una está apagada hasta que la activas y solo contacta con direcciones que has permitido.',
  siteH: 'Parte 2: este sitio web',
  donateHtml: 'Si decides donar desde la {donate}, el pago se hace en el sitio del servicio que elijas ({services}), no aquí. Ese servicio transmite al editor lo que introduzcas allí, como tu nombre, tu dirección de correo electrónico, la cantidad y cualquier mensaje; el editor lo usa solo para llevar el registro del pago que exige la ley. En el sitio de cada servicio se aplica su propia política de privacidad.',
  siteHtml: 'Este sitio no instala cookies, no guarda nada en tu dispositivo y no carga nada de otros sitios. Cloudflare trata tu dirección IP para entregar las páginas y proteger contra ataques (interés legítimo, art. 6.1.f del RGPD); se conserva solo durante un tiempo limitado, como describen las condiciones de privacidad de Cloudflare. Las transferencias a EE. UU. se basan en el Marco de Privacidad de Datos UE-EE. UU.',
  mail: 'Si nos escribes por correo electrónico, usamos tu dirección y tu mensaje solo para responderte y resolver el problema que describes (interés legítimo, art. 6.1.f del RGPD). Si lo pides, los borramos.',
  github: 'Si informas de algo en GitHub, tu informe y el nombre de tu cuenta son públicos allí, y se aplica la política de privacidad de GitHub.',
  bothH: 'Ambas partes',
  controllerHtml: 'Responsable del tratamiento: {controller}, {contact}.',
  rights: 'Puedes solicitar el acceso, la rectificación o la supresión de tus datos y oponerte a su tratamiento. También puedes presentar una reclamación ante el Garante per la protezione dei dati personali.',
  techH: 'Detalles técnicos',
  techHtml: [
    `Cada página se envía con ${csp} y <code>frame-ancestors 'none'</code>: el navegador carga scripts, estilos, fuentes, imágenes y marcos solo desde este sitio.`,
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> desactiva la cámara, el micrófono y la ubicación.',
    'El tema y la elección entre Sencillo y Experto se guardan en el <code>window.name</code> de la pestaña: sin cookie, sin <code>localStorage</code> ni <code>sessionStorage</code>, nada escrito en el disco; desaparecen al cerrar la pestaña.',
    'La compilación falla si alguna página carga un archivo de otro host (<code>scripts/check-budget.mjs</code>); el sitio no tiene scripts de analítica ni de rastreo.',
    'Las carpetas de ejemplo son archivos zip generados con el sitio y servidos desde él; descargar uno es una petición de página normal.',
  ],
  changed: 'Última modificación:',
  slots: { publisher: 'editor', contact: 'dirección de contacto', date: 'fecha' },
  donateLink: 'página de donaciones',
};

export const legal: LegalText = {
  title: 'Aviso legal | Octapse',
  description: 'Datos del editor.',
  kicker: 'Aviso legal',
  h1: 'Aviso legal',
  ledeSimple: 'Todo sitio web tiene que decir quién lo gestiona. Estos son los datos de Octapse.',
  ledeExpert: 'Información del editor exigida por la ley italiana (D.Lgs. 70/2003, art. 7).',
  aria: 'Editor',
  draft: 'Borrador: este texto aún no lo ha revisado un abogado. La versión italiana («Note legali») será la vinculante.',
  labels: { publisher: 'Editor', seat: 'Con sede en', address: 'Dirección', mail: 'Correo electrónico' },
  slots: { publisher: 'editor', contact: 'dirección de contacto' },
  seat: 'Merano, Tirol del Sur, Italia',
  simpleHtml: '¿Una pregunta sobre la app, o algo que no funciona? La {support} explica cómo contactarnos. Lo que pasa con tus datos está en la {privacy}.',
  expertHtml: 'Protección de datos: {privacy}. Preguntas e informes de errores: {support}.',
  links: { privacy: 'página de privacidad', privacyPolicy: 'política de privacidad', support: 'ayuda', supportPage: 'página de ayuda' },
};
