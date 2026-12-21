// Czech (cs) strings of <ScreenshotGallery />: the three placeholder frames, the status note and its links.
// Drafted by Claude. Informal "ty"; terms from octapse-translations glossary/cs.md and src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Snímky obrazovky aplikace',
  desktop: {
    aria: 'Zástupný rámeček pro skutečný snímek obrazovky Octapse na linuxovém počítači',
    badge: 'Místo pro snímek z počítače',
    note: 'Linux (Fedora KDE) · Světlý a tmavý',
    title: 'Počítač · Linux',
    caption: 'Strom souborů, klidný editor poznámek, úkoly a volitelné panely, až vyjde konečné rozhraní.',
  },
  tablet: {
    aria: 'Zástupný rámeček pro skutečný snímek obrazovky tabletu s Androidem s poznámkami a rukopisem perem',
    badge: 'Místo pro fotku tabletu',
    note: 'Tablet s Androidem · Poznámky a rukopis perem',
    title: 'Tablet · Android a pero',
    caption: 'Poznámky vedle sebe, režim čtení a sešity pro rukopis citlivé na přítlak.',
  },
  phone: {
    aria: 'Zástupný rámeček pro skutečný snímek obrazovky Octapse na telefonu s Androidem',
    badge: 'Místo pro telefon',
    note: 'Android · Rychlé poznámky',
    title: 'Telefon · Android',
    caption: 'Rychlý zápis jedním palcem, seznamy úkolů na Dnes a klidné čtení offline.',
  },
  statusHtml: '<strong>Návrh se dokončuje:</strong> aplikace stále získává nové funkce a její konečný vzhled se ladí. Tyto rámečky nahradí skutečné snímky obrazovky z Linuxu a Androidu.',
  roadmap: 'Zobrazit plán vývoje',
  features: 'Prozkoumat funkce',
  migrate: 'Přejdi i se svou složkou',
};
