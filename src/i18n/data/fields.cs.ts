// Czech text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Note names follow the workspace preview (Týdenní-plán.md, Termodynamika-L04.md, Osnova-knihy.md,
// Architektura-API.md); diagram files keep their names. Address: informal "ty", never "vy".
// Terms: the app's glossary/cs.md (rukopis, myšlenková mapa, tabule, plátno, plánovač).
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Všední den a osobní život',
    label: 'Všední den a osobní život',
    sTitle: 'Naplánuj si týden, cesty a jídla na jednom místě.',
    sDesc: 'Piš nákupní seznamy, seznamy na balení a krátký deník. Odškrtni úkol v libovolné poznámce a jako hotový se ukáže i v seznamu na dnešek.',
    sModules: ['Poznámky a seznamy úkolů', 'Denní plánovač', 'Soukromí fotek'],
    title: 'Týdenní plány, cesty, recepty a denní záznamy času v obyčejném textu.',
    desc: 'Piš kontrolní seznamy, nákupní poznámky a denní deníky v prostém Markdownu. Odškrtni úkol v libovolné poznámce a propíše se do fronty Dnes i do denního ## Time log.',
    modules: ['Jádro: poznámky a úkoly', 'Denní plánovač', 'Soukromí fotek'],
    jumps: ['Otevřít Týdenní-plán.md v náhledu'],
  },
  study: {
    tab: 'Studium a výzkum',
    label: 'Studium a výzkum',
    sTitle: 'Poznámky z přednášek, náčrty a zdroje k diplomce pohromadě.',
    sDesc: 'Piš poznámky vedle kresby z pera na tabletu, rozlož si zdroje na plochu a udělej z kapitoly úhledné PDF, to vše bez internetu.',
    sModules: ['Poznámky a matematika', 'Kreslení perem', 'Úhledná PDF (Beta)'],
    title: 'Rovnice z přednášek, náčrty stylusem na tabletu a zdroje k diplomce pohromadě.',
    desc: 'Piš poznámky z přednášek vedle schémat .ink.svg citlivých na přítlak, mapuj literaturu na plochách .canvas a exportuj čistá PDF z Typstu, zcela offline.',
    modules: ['Jádro + matematika', 'Rukopis stylusem', 'PDF z Typstu (Beta)'],
    jumps: ['Otevřít Termodynamika-L04.md'],
  },
  writing: {
    tab: 'Práce a psaní',
    label: 'Práce, psaní a tvorba',
    sTitle: 'Plánuj kapitoly, sleduj úkoly z porad a piš bez rušení.',
    sDesc: 'Piš dlouhý rukopis nebo týmové zadání, přesouvej úkoly po nástěnce se sloupci a podívej se na nadpisy kapitol jako na mapu.',
    sModules: ['Psaní bez rušení', 'Nástěnky', 'Myšlenkové mapy'],
    title: 'Osnovy kapitol, úkoly z porad a psaní v klidném režimu soustředění.',
    desc: 'Piš dlouhé rukopisy nebo týmová zadání, přesouvej úkoly mezi sloupci Kanbanu #status/ a sleduj strukturu živě v zobrazení myšlenkové mapy.',
    modules: ['Režim soustředění', 'Kanban nástěnky', 'Myšlenkové mapy'],
    jumps: ['Otevřít Osnova-knihy.md', 'Otevřít zobrazení myšlenkové mapy'],
  },
  dev: {
    tab: 'Software a vývoj',
    label: 'Software a architektura',
    sTitle: 'Plány, návody a schémata hned vedle kódu.',
    sDesc: 'Piš poznámky s ukázkami kódu, propojuj související poznámky podle názvu a na tabuli načrtni, jak do sebe části systému zapadají.',
    sModules: ['Poznámky', 'Tabule', 'Mapa odkazů'],
    title: 'RFC, místní runbooky a náčrty architektury hned vedle tvého kódu.',
    desc: 'Piš čisté poznámky k architektuře s bloky kódu, propojuj moduly pomocí [[wikilinks]] a kresli schémata systému na offline ostrově tabule.',
    modules: ['Jádro z prostých .md', 'Tabule', 'Místní graf'],
    jumps: ['Otevřít Architektura-API.md', 'Otevřít zobrazení tabule'],
  },
  energy: {
    tab: 'Inženýrství',
    label: 'Energetika, strojírenství, průmysl a řízení',
    sTitle: 'Výpočty, výkresy a kontrolní seznamy pro inženýrský projekt.',
    sDesc: 'Měj vzorce, tabulky měření a poznámky ke zlepšením vedle výkresů, uložených jako běžné obrázkové soubory, které otevře každý webový prohlížeč.',
    sModules: ['Poznámky a matematika', 'Kreslení perem', 'Plátno a nástěnky'],
    title: 'Dimenzování mikrosítě, zatížení nosníku, vyvážení taktu a smyčky PID v jedné složce.',
    desc: 'Ukládej přenosové funkce, tabulky konstrukcí a poznámky Kaizen z montážní linky vedle ověřených otevřených schémat .ink.svg, čitelných i za deset let.',
    modules: ['Jádro: poznámky + matematika', 'Rukopis stylusem', 'Plátno a Kanban'],
    jumps: ['Energetický dispečink', 'Moment nosníku', 'Vyvážení linky', 'Smyčka PID'],
  },
  econ: {
    tab: 'Ekonomika a finance',
    label: 'Ekonomika a finance',
    sTitle: 'Propoj předpoklady rozpočtu, nákladové modely a poznámky z výzkumu.',
    sDesc: 'Propojuj zdroje podle názvu, spočítej, kdy se plán začne vyplácet, rozvrhni článek jako mapu a sdílej čistou zprávu.',
    sModules: ['Propojené poznámky', 'Myšlenkové mapy', 'Úhledná PDF (Beta)'],
    title: 'Čtvrtletní předpoklady, modely bodu zvratu a výzkumné podklady propojené offline.',
    desc: 'Propojuj zdroje pomocí [[wikilinks]], modeluj citlivost nákladů, objemu a zisku, rozvrhuj články v zobrazení myšlenkové mapy a exportuj čisté zprávy pro klienty.',
    modules: ['Jádro: wikilinks', 'Myšlenkové mapy', 'PDF z Typstu (Beta)'],
    jumps: ['Otevřít Market-BreakEven.ink.svg'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Případy použití podle oboru',
  fileNames: { 'Weekly-Plan.md': 'Týdenní-plán.md', 'Thermodynamics-L04.md': 'Termodynamika-L04.md', 'Lecture-Sketch.ink.svg': 'Náčrt-z-přednášky.ink.svg', 'Book-Outline.md': 'Osnova-knihy.md', 'Product-Launch.md': 'Uvedení-produktu.md', 'API-Architecture.md': 'Architektura-API.md' },
  filesH: 'Soubory ve složce',
  toolsH: 'Použité nástroje',
  fields,
};
