// Serbian (sr, Cyrillic) strings of <Gallery /> on the homepage. Drafted by Claude.
// Informal "ти"; terms from octapse-translations glossary/sr.md and src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Снимци екрана апликације',
  desktop: {
    aria: 'Оквир за прави снимак екрана Octapse-а на Linux рачунару',
    badge: 'Место за снимак екрана рачунара',
    note: 'Linux (Fedora KDE) · светла и тамна тема',
    title: 'Рачунар · Linux',
    caption: 'Стабло датотека, мирни уређивач белешки, задаци и опциони панели, кад стигне коначни изглед.',
  },
  tablet: {
    aria: 'Оквир за прави снимак екрана Android таблета са белешкама и рукописом оловком',
    badge: 'Место за фотографију таблета',
    note: 'Android таблет · белешке и рукопис оловком',
    title: 'Таблет · Android и оловка',
    caption: 'Белешке једна поред друге, приказ за читање и свеске за рукопис које осећају притисак оловке.',
  },
  phone: {
    aria: 'Оквир за прави снимак екрана Octapse-а на Android телефону',
    badge: 'Место за телефон',
    note: 'Android · брзе белешке',
    title: 'Телефон · Android',
    caption: 'Брза белешка једним палцем, листе за потврду у приказу „Данас“ и мирно читање без интернета.',
  },
  statusHtml: '<strong>Дизајн је у изради:</strong> апликација још добија функције, а њен коначни изглед се дотерује. Прави снимци екрана са Linux-а и Android-а замениће ове оквире.',
  roadmap: 'Погледај план развоја',
  features: 'Истражи функције',
  migrate: 'Пренеси своју фасциклу',
};
