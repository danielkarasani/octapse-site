// Strings of <AreasShowcase /> in every language (src/i18n/index.ts). The English tabs come from
// src/data/usecases.ts, which keeps ids, order and demo hrefs; German, Italian, Albanian and Chinese repeat every visible
// text in src/i18n/data/areas.de.ts, .it.ts, .sq.ts and .zh.ts, keyed by area id (demo link labels in the same order as the hrefs).
import type { Dict } from '../index';
import type { AreaId } from '../../data/usecases';
import { areas as areasDe } from '../data/areas.de';
import { areas as areasIt } from '../data/areas.it';
import { areas as areasSq } from '../data/areas.sq';
import { areas as areasZh } from '../data/areas.zh';
import { areasUi as areasUi_fr } from '../data/areas.fr';
import { areasUi as areasUi_es } from '../data/areas.es';
import { areasUi as areasUi_pt } from '../data/areas.pt';
import { areasUi as areasUi_pl } from '../data/areas.pl';
import { areasUi as areasUi_cs } from '../data/areas.cs';
import { areasUi as areasUi_tr } from '../data/areas.tr';
import { areasUi as areasUi_ja } from '../data/areas.ja';
import { areasUi as areasUi_ru } from '../data/areas.ru';
import { areasUi as areasUi_uk } from '../data/areas.uk';
import { areasUi as areasUi_sr } from '../data/areas.sr';
import { areasUi as areasUi_hr } from '../data/areas.hr';
import { areasUi as areasUi_bs } from '../data/areas.bs';
import { areasUi as areasUi_gsw } from '../data/areas.gsw';
import { areasUi as areasUi_barit } from '../data/areas.bar-it';

/** The visible text of one tab; ids, hrefs and the drawn vignettes stay those of src/data/usecases.ts. */
export type AreaText = {
  tabLabel: string;
  eyebrow: string;
  headline: string;
  simpleDesc: string;
  expertNote: string;
  examples: { title: string; desc: string; file: string }[];
  demoLinks: string[]; // labels, in the order of the English demoLinks
};

export type AreasUi = {
  tablist: string;
  technical: string;
  folder: string; // {area} = tab label
  svgCore: string; // the three boxes of the Software vignette
  svgDocs: string;
  svgNotes: string;
  texts: Partial<Record<AreaId, AreaText>>; // English: src/data/usecases.ts
};

export const areasUi: Dict<AreasUi> = {
  en: { tablist: 'Areas of application', technical: 'Technical note:', folder: '{area} folder', svgCore: 'Core', svgDocs: 'Docs', svgNotes: 'Notes', texts: {} },
  de: { tablist: 'Anwendungsbereiche', technical: 'Technischer Hinweis:', folder: 'Ordner {area}', svgCore: 'Core', svgDocs: 'Doku', svgNotes: 'Notizen', texts: areasDe },
  it: { tablist: 'Ambiti di applicazione', technical: 'Nota tecnica:', folder: 'Cartella {area}', svgCore: 'Core', svgDocs: 'Doc', svgNotes: 'Note', texts: areasIt },
  sq: { tablist: 'Fushat e përdorimit', technical: 'Shënim teknik:', folder: 'Dosja {area}', svgCore: 'Core', svgDocs: 'Dokumente', svgNotes: 'Shënime', texts: areasSq },
  zh: { tablist: '应用领域', technical: '技术说明：', folder: '{area}文件夹', svgCore: 'Core', svgDocs: '文档', svgNotes: '笔记', texts: areasZh },
  fr: areasUi_fr,
  es: areasUi_es,
  pt: areasUi_pt,
  pl: areasUi_pl,
  cs: areasUi_cs,
  tr: areasUi_tr,
  ja: areasUi_ja,
  ru: areasUi_ru,
  uk: areasUi_uk,
  sr: areasUi_sr,
  hr: areasUi_hr,
  bs: areasUi_bs,
  gsw: areasUi_gsw,
  'bar-it': areasUi_barit,
};
