// Swiss German (Schwiizerdütsch) text of <ScreenshotGallery /> (src/i18n/strings/gallery.ts), same shape as English.
// Drafted by Claude. Address: informal "du", wording without address where natural.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Screenshots vo de App',
  desktop: {
    aria: 'Platzhalter für en echte Screenshot vo Octapse uf emne Linux-Desktop',
    badge: 'Platz für Desktop-Screenshot',
    note: 'Linux (Fedora KDE) · Hell & dunkel',
    title: 'Desktop · Linux',
    caption: 'Dateibaum, ruhige Notiz-Editor, Ufgabe und optionali Panels, sobald di definitiv Oberflächi da isch.',
  },
  tablet: {
    aria: 'Platzhalter für en echte Screenshot vo emne Android-Tablet mit Notize und Handschrift mit em Stift',
    badge: 'Platz für Tablet-Foto',
    note: 'Android-Tablet · Notize & Handschrift',
    title: 'Tablet · Android & Stift',
    caption: 'Notize nebenand, Läseaasicht und Handschrift-Notizbüecher, wo uf de Druck vom Stift reagiered.',
  },
  phone: {
    aria: 'Platzhalter für en echte Screenshot vo Octapse uf emne Android-Handy',
    badge: 'Platz für Handy',
    note: 'Android · Schnälli Notize',
    title: 'Handy · Android',
    caption: 'Erfasse mit eim Duume, Checkliste für Hüt und ruhigs Läse offline.',
  },
  statusHtml: '<strong>S Design entstaht no:</strong> D App überchunnt no Funktione und ihres definitive Uusgseh wird no verfeineret. Echti Screenshots vo Linux und Android ersetzed die Rahme.',
  roadmap: 'Roadmap aaluege',
  features: 'Funktione aaluege',
  migrate: 'Mit dim Ordner umstiige',
};
