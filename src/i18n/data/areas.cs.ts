// Czech text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Drafted by Claude. Address: informal "ty" (singular
// imperative), never "vy". Terms: the app's glossary/cs.md and src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Všední den',
    eyebrow: 'Osobní život a klidné plánování',
    headline: 'Nákupní seznamy, plány cest, recepty a denní poznámky v jedné klidné složce.',
    simpleDesc: 'Piš obyčejné seznamy, odškrtávej průběžně a měj fotky i recepty offline ve vlastním telefonu a počítači, bez účtů a bez reklam.',
    expertNote: 'Základní úkoly v Markdownu (- [ ] / @due), řádky přidávané pod ## Time log v denní poznámce, volitelná Day Queue a automatické odstranění polohy z EXIF u fotek.',
    examples: [
      { title: 'Týdenní nákupy a pochůzky', desc: 'Odškrtávej položky v telefonu; hotové řádky zůstanou úhledné v obyčejném textu.', file: 'Týdenní-plán.md' },
      { title: 'Cesty a seznamy na balení', desc: 'Jízdní řády, mapy a fotky offline v jedné cestovní složce.', file: 'Túra-Dolomity.md' },
      { title: 'Recepty a domácnost', desc: 'Propoj oblíbené recepty, míry a připomínky k opravám.', file: 'Recepty.md' },
    ],
    demoLinks: ['Vyzkoušet poznámky pro všední den v ukázce'],
  },
  education: {
    tabLabel: 'Vzdělávání',
    eyebrow: 'Školy, univerzity a výuka',
    headline: 'Poznámky z přednášek, výpisky z četby a rukopis z tabletu vedle sebe.',
    simpleDesc: 'Pro studenty i učitele: každý předmět ve vlastní složce, vysvětlení nakreslená stylusem a čisté podklady připravené offline.',
    expertNote: 'Vzorce KaTeX vykreslené až ve chvíli, kdy jsou potřeba, nativní náhledy Typst .typ (Beta), sešity .ink.svg citlivé na přítlak a plánované kartičky FSRS-6.',
    examples: [
      { title: 'Poznámky z hodin a seminářů', desc: 'Spoj osnovy psané na klávesnici s ručně kreslenými schématy na tabletu.', file: 'Poznámky-z-přednášek.md' },
      { title: 'Plány hodin a sylaby', desc: 'Uspořádej témata semestru, termíny úkolů a podklady k tisku.', file: 'Plán-kurzu.md' },
      { title: 'Příprava na zkoušky', desc: 'Shromáždi klíčové vzorce, kontrolní seznamy a klidné studijní bloky.', file: 'Příprava-na-zkoušku.md' },
    ],
    demoLinks: ['Vyzkoušet studijní poznámky v ukázce'],
  },
  literature: {
    tabLabel: 'Literatura',
    eyebrow: 'Knihy, eseje a humanitní obory',
    headline: 'Čti do hloubky, ukládej citáty, propojuj témata a piš dlouhé koncepty bez nepořádku.',
    simpleDesc: 'Pro literární vědce, autory i čtenáře: kapitoly, citáty se stránkami a vztahy mezi postavami zůstanou propojené v trvanlivém obyčejném textu.',
    expertNote: 'Obousměrné [[wikilinks]], nepropojené zmínky převáděné na odkazy, poznámky pod čarou, tabulky GFM, režim soustředění a osnovy jako myšlenková mapa sestavené z nadpisů.',
    examples: [
      { title: 'Poznámky ke knihám a článkům', desc: 'Přesné citace, čísla stránek a vlastní úvahy vedle sebe.', file: 'Čtenářský-deník.md' },
      { title: 'Eseje a rukopisy', desc: 'V režimu soustředění skryj boční panely a věnuj se jediné kapitole.', file: 'Osnova-knihy.md' },
      { title: 'Témata a bibliografie', desc: 'Propoj autory, motivy a zdroje, aby se myšlenky daly snadno dohledat.', file: 'Literární-mapa.canvas' },
    ],
    demoLinks: ['Otevřít osnovu psaní', 'Vyzkoušet zobrazení myšlenkové mapy'],
  },
  design: {
    tabLabel: 'Design a umění',
    eyebrow: 'Vizuálně uvažující lidé, ateliéry a tvůrci',
    headline: 'Připínej reference, skicuj rozvržení perem a měj zadání projektu vedle své práce.',
    simpleDesc: 'Rozmísti obrázky, poznámky k barvám a hrubé skici na otevřené vizuální plochy, zatímco zpětná vazba klientů a tiskové specifikace zůstanou úhledně zapsané.',
    expertNote: 'Nekonečné plátno .ink.svg pro stylus (ignorování dlaně, laso, guma), plochy .canvas 1.0 a offline tabule jako samostatný ostrov.',
    examples: [
      { title: 'Vizuální moodboardy', desc: 'Skici, poznámky a referenční rámečky pohromadě na jedné ploše.', file: 'Moodboard.canvas' },
      { title: 'Rychlé náčrty perem', desc: 'Navrhuj kompozice nebo loga v otevřených souborech SVG, které se dají zobrazit všude.', file: 'Náčrty.ink.svg' },
      { title: 'Deník ateliéru a výstav', desc: 'Sleduj náklady na materiál, rozměry rámů a termíny galerií.', file: 'Zadání-ateliéru.md' },
    ],
    demoLinks: ['Prozkoumat vizuální plochy', 'Vyzkoušet tabuli a rukopis'],
  },
  music: {
    tabLabel: 'Hudba',
    eyebrow: 'Deníky cvičení, texty a psaní písní',
    headline: 'Texty, akordy, setlisty a klidné deníky cvičení offline.',
    simpleDesc: 'Piš sloky čistě, poznamenej si tempo nebo tóninu na okraj, načrtni stavbu písně a měj poznámky ze zkoušek po ruce v telefonu nebo tabletu.',
    expertNote: 'Bloky s pevnou šířkou písma pro zarovnání akordů, klidný časovač soustředění se stopkami a Pomodoro, řádky ## Time log a offline export do PDF (Beta).',
    examples: [
      { title: 'Psaní písní a akordy', desc: 'Text, pořadí slok a změny akordů zůstanou čitelné i na pódiu.', file: 'Koncept-písně.md' },
      { title: 'Cvičební rutiny', desc: 'Zapisuj cvičené skladby a cíle tempa bez dotěrných počítadel sérií.', file: 'Deník-cvičení.md' },
      { title: 'Setlisty a koncerty', desc: 'Pořadí písní, seznamy vybavení a poznámky ke klubu v jedné složce.', file: 'Setlist.md' },
    ],
    demoLinks: ['Otevřít psaní a plánovač'],
  },
  creative: {
    tabLabel: 'Tvorba a média',
    eyebrow: 'Plánování obsahu, scénáře a vyprávění',
    headline: 'Plánuj v klidu scénáře, focení, redakční kalendáře a příspěvky na sociální sítě.',
    simpleDesc: 'Proveď nápady od první jiskry až k hotovému dílu s jednoduchými stavovými nástěnkami, seznamy záběrů a popisky, které se nikdy neztratí v sociální síti.',
    expertNote: 'Kanban nástěnky řízené štítky #status/, klidné ukazatele WIP, Eisenhowerova matice 2x2 pro priority a storyboardy .canvas.',
    examples: [
      { title: 'Redakční kalendář', desc: 'Sleduj nápady od konceptu po naplánované vydání v týdenních kontrolních seznamech.', file: 'Plán-obsahu.md' },
      { title: 'Scénáře videí a podcastů', desc: 'Přehledně propoj poznámky z rešerše, časové značky a otázky pro hosty.', file: 'Epizoda-012.md' },
      { title: 'Kontrolní seznamy k natáčení', desc: 'Schémata světel, poznámky k lokacím a koncepty popisků pohromadě.', file: 'Seznam-záběrů.md' },
    ],
    demoLinks: ['Otevřít obsah a Kanban'],
  },
  business: {
    tabLabel: 'Byznys a kariéra',
    eyebrow: 'Pracovní poznámky, finance a plánování kariéry',
    headline: 'Porady, poznámky ke klientům, rozpočty a kariérní poznámky v souborech, které zůstávají tvoje.',
    simpleDesc: 'Úkoly z porad, čtvrtletní předpoklady, koncepty portfolia a přípravu na pohovory měj v obyčejném textu, který můžeš zálohovat a sdílet s kýmkoli.',
    expertNote: 'Navzájem propojené modely jednotkových nákladů, Market-BreakEven.ink.svg, přehled Dnes, zobrazení úkolů Kanban/Eisenhower a volitelná synchronizace přes WebDAV (plánovaná Beta).',
    examples: [
      { title: 'Porady a navazující kroky', desc: 'Zapisuj úkoly do libovolné poznámky z porady a procházej je v jedné frontě.', file: 'Poznámky-ke-klientům.md' },
      { title: 'Ekonomika a podklady', desc: 'Rozpočty, předpoklady a jasná shrnutí rozhodnutí zůstanou propojené.', file: 'Jednotková-ekonomika.md' },
      { title: 'Kariéra a portfolia', desc: 'Průběžně udržuj koncepty životopisu, motivační dopisy a příběhy k pohovorům.', file: 'Kariérní-poznámky.md' },
    ],
    demoLinks: ['Vyzkoušet ekonomiku a byznys'],
  },
  software: {
    tabLabel: 'Software a informatika',
    eyebrow: 'Vývojáři, architekti a výzkumníci',
    headline: 'RFC, runbooky, architektonické plochy a specifikace v obyčejném textu hned vedle tvé práce.',
    simpleDesc: 'Rychlé hledání z klávesnice, čisté bloky kódu a plochy se schématy v obyčejných souborech, které bez potíží fungují s Gitem a libovolným editorem.',
    expertNote: 'Nativní SQLite FTS5 v Rustu přes 100 000 poznámek, nápověda klávesnice přes Ctrl+J, atomické ukládání temp+rename, rozdíly zachovávající každý bajt a místní graf odkazů.',
    examples: [
      { title: 'Architektura a RFC', desc: 'Verzuj technická rozhodnutí jako čitelný Markdown vedle schémat.', file: 'Architektura-API.md' },
      { title: 'Provozní runbooky', desc: 'Rychlé a prohledávatelné postupy pro řešení potíží, zcela offline.', file: 'Runbooks.md' },
      { title: 'Výzkumné práce', desc: 'Propoj benchmarky, algoritmy a schémata systému v jednom grafu.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Otevřít software a tabuli'],
  },
  engineering: {
    tabLabel: 'Inženýrství',
    eyebrow: 'Energetika, strojírenství, průmysl a řízení',
    headline: 'Spoj dimenzační listy, rovnice, statické posudky a otevřená vektorová schémata.',
    simpleDesc: 'Do hloubky připraveno pro inženýry a studenty technických oborů: spoj výpočty, tabulky součástí, poznámky Kaizen a jasná schémata, čitelná i za desítky let.',
    expertNote: 'Plná inženýrská hloubka: KaTeX + Typst (Beta), vektorová schémata .ink.svg, tabulky zatížení GFM, Kanban/Eisenhower, místní graf a rozdíly bez přepisování.',
    examples: [
      { title: 'Energetika a mikrosítě', desc: 'Dimenzuj společně fotovoltaická pole, řízení baterií a denní křivky zatížení.', file: 'Dispečink-mikrosítě.ink.svg' },
      { title: 'Strojírenství a stavební konstrukce', desc: 'Dokumentuj průběhy posouvajících sil a ohybových momentů nosníků vedle posudků materiálu.', file: 'Nosník-SFD-BMD.ink.svg' },
      { title: 'Průmysl a řízení provozu', desc: 'Sleduj vyvážení taktu montážní linky, mapy VSM a ladění regulačních smyček PID.', file: 'Smyčka-PID.ink.svg' },
    ],
    demoLinks: ['Energetický dispečink', 'Nosník: SFD a BMD', 'Vyvážení linky VSM', 'Regulační smyčka PID'],
  },
};

export const areasUi: AreasUi = { tablist: 'Oblasti použití', technical: 'Technická poznámka:', folder: 'Složka {area}', svgCore: 'Core', svgDocs: 'Dokumentace', svgNotes: 'Poznámky', texts: areas };
