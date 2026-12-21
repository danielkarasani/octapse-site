// South Tyrolean (Südtirolerisch) text of the screenshot gallery (src/i18n/strings/gallery.ts), same shape as English.
// Drafted by Claude. Address: informal "du", lower case.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Bildschirmfotos va der App',
  desktop: {
    aria: 'Platzhalter fir a echtes Bildschirmfoto va Octapse auf an Linux-Desktop',
    badge: 'Platz fir a Desktop-Bildschirmfoto',
    note: 'Linux (Fedora KDE) · Hell & dunkel',
    title: 'Desktop · Linux',
    caption: 'Dateibaum, ruhiger Notizeditor, Aufgobn und optionale Seitenleisten, sobald die endgültige Oberfläche kimmp.',
  },
  tablet: {
    aria: 'Platzhalter fir a echtes Bildschirmfoto va an Android-Tablet mit Notizn und Stiftzeichnungen',
    badge: 'Platz fir a Tablet-Foto',
    note: 'Android-Tablet · Notizn & Stift',
    title: 'Tablet · Android & Stift',
    caption: 'Notizn nebnanond, Leseansicht und druckempfindliche Notizbücher fir den Stift.',
  },
  phone: {
    aria: 'Platzhalter fir a echtes Bildschirmfoto va Octapse auf an Android-Handy',
    badge: 'Platz fir a Handy-Bild',
    note: 'Android · Schnellerfassung',
    title: 'Handy · Android',
    caption: 'Notiern mit an Daumen, Checklisten in „Heit“ und ruhiges Lesn offline.',
  },
  statusHtml: '<strong>Design in Arbeit:</strong> Die App kriagt no neue Funktionen, und ihr endgültiges Ausschaun werd no verfeinert. Echte Bildschirmfotos va Linux und Android ersetzn donn die Rahmen.',
  roadmap: 'Roadmap anschaun',
  features: 'Funktionen entdeckn',
  migrate: 'Mit deinem Ordner umsteign',
};
