// Strings of <AreasShowcase /> in every language (src/i18n/index.ts). The English tabs come from
// src/data/usecases.ts, which keeps ids, order and demo hrefs; German, Italian, Albanian and Chinese repeat every visible
// text in src/i18n/data/areas.de.ts, .it.ts, .sq.ts and .zh.ts, keyed by area id (demo link labels in the same order as the hrefs).
import type { Dict } from '../index';
import type { AreaId } from '../../data/usecases';
import { areas as areasDe } from '../data/areas.de';
import { areas as areasIt } from '../data/areas.it';
import { areas as areasSq } from '../data/areas.sq';
import { areas as areasZh } from '../data/areas.zh';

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

type AreasUi = {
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
};
