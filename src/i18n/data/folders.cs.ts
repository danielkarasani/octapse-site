// Czech text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order, plus the Czech strings of the band (`ui`).
// Drafted by Claude; informal "ty", never "vy"; terms from octapse-translations glossary/cs.md and
// src/i18n/GLOSSARY.md. Card text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
import type { FolderGroup } from '../../data/folders';
import type { FolderText, FoldersUi } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: 'Domov a život',
  study: 'Studium a výuka',
  work: 'Práce a podnikání',
  creative: 'Tvorba',
  technical: 'Věda a technika',
};

export const cards: Record<string, FolderText> = {
  // Domov a život
  'home-family': { name: 'Domov a rodina', who: 'Domácnosti', desc: 'Společný nákupní seznam, domácí práce, školní termíny a záruční listy, které se nikdy nedají najít.', files: ['Nákupy.md', 'Domácí práce.md', 'Školní termíny.md', 'Záruka kotle.pdf'], tool: 'Úkoly s termínem @due' },
  'trip-to-lisbon': { name: 'Výlet do Lisabonu', who: 'Cestovatelé', desc: 'Seznam věcí na cestu, letenky, plán den po dni a náčrt trasy, čitelné offline i v letadle.', files: ['Balení.md', 'Den po dni.md', 'Letenky.pdf', 'Trasa.ink.svg'], tool: 'Přílohy offline' },
  recipes: { name: 'Recepty', who: 'Vaření doma', desc: 'Oblíbená jídla propojená s týdenním jídelníčkem; nezaškrtnuté položky se sejdou v seznamu úkolů.', files: ['Lasagne.md', 'Jídelníček.md', 'Spíž.md'], tool: 'Odkazy a zpětné odkazy' },
  'health-fitness': { name: 'Zdraví a kondice', who: 'Kdokoli', desc: 'Tréninkový deník, otázky na lékaře a připomínky léků, které zůstávají na tvém vlastním zařízení.', files: ['Tréninkový deník.md', 'Otázky na lékaře.md', 'Připomínky.md'], tool: 'Denní poznámky' },
  money: { name: 'Peníze', who: 'Kdokoli', desc: 'Měsíční rozpočet, předplatné ke zrušení a daňové doklady, soukromě a offline.', files: ['Rozpočet 2027.md', 'Předplatné.md', 'Daňové doklady.md'], tool: 'Tabulky v prostém textu' },
  wedding: { name: 'Svatba', who: 'Plánování akcí', desc: 'Seznam hostů, nápady na místo konání, náčrt zasedacího pořádku a nástěnka úkolů až do velkého dne.', files: ['Hosté.md', 'Místa konání.md', 'Zasedací pořádek.ink.svg', 'Nástěnka.md'], tool: 'Kanban nástěnka' },
  // Studium a výuka
  semester: { name: 'Semestr', who: 'Studující', desc: 'Jedna poznámka na každou přednášku, termíny zkoušek v jednom seznamu a rychlé náčrty toho, co bylo na tabuli.', files: ['Přednáška 01.md', 'Zkoušky.md', 'Náčrt z tabule.ink.svg'], tool: 'Kalendář s měsíční mřížkou' },
  thesis: { name: 'Diplomová práce', who: 'Studium a výzkum', desc: 'Kapitoly, poznámky z četby propojené se zdroji a harmonogram, který drží termín odevzdání na očích.', files: ['Kapitola 1.md', 'Zdroje.md', 'Harmonogram.md'], tool: 'Export do PDF' },
  'learning-spanish': { name: 'Učím se španělsky', who: 'Studium jazyků', desc: 'Nová slovíčka, poznámky ke gramatice a denní seznam procvičování, vše dohledatelné během okamžiku.', files: ['Slovíčka.md', 'Gramatika.md', 'Procvičování.md'], tool: 'Fulltextové hledání' },
  'lesson-plans': { name: 'Přípravy na hodiny', who: 'Pedagogové', desc: 'Plány jednotlivých tříd, pracovní listy v PDF a seznam toho, co připravit do pondělí.', files: ['Třída 7B.md', 'Pracovní list.pdf', 'Příprava na pondělí.md'], tool: 'Denní plánovač' },
  // Práce a podnikání
  'job-search': { name: 'Hledání práce', who: 'Změna kariéry', desc: 'Žádosti jako karty, které se posouvají od odeslání k pohovoru, s poznámkami z každého rozhovoru.', files: ['Žádosti o práci.md', 'Poznámky z pohovorů.md', 'Životopis.pdf'], tool: 'Stavové sloupce Kanban nástěnky' },
  'small-shop': { name: 'Malý obchod', who: 'Majitelé obchodů', desc: 'Dodavatelé, objednávky k zadání, změny otevírací doby a nápady na výlohu.', files: ['Dodavatelé.md', 'Objednávky.md', 'Nápady na výlohu.ink.svg'], tool: 'Úkoly ze všech poznámek' },
  clients: { name: 'Klienti', who: 'Práce na volné noze', desc: 'Jedna poznámka na klienta, zápisy z jednání a faktury s termínem, seřazené podle toho, co je dnes důležité.', files: ['Klient Rossi.md', 'Zápisy z jednání.md', 'Faktury.md'], tool: 'Eisenhowerova matice' },
  meetings: { name: 'Porady', who: 'Týmy a vedení', desc: 'Programy a rozhodnutí v prostém textu; z akčních bodů se stanou úkoly bez kopírování.', files: ['2027-01-12.md', 'Rozhodnutí.md', 'Úkoly z porad.md'], tool: 'Day Queue' },
  // Tvorba
  novel: { name: 'Román', who: 'Psaní', desc: 'Kapitoly, postavy a osnova děje, kterou lze přeskládat; režim soustředění skryje všechno ostatní.', files: ['Kapitola 03.md', 'Postavy.md', 'Děj.md'], tool: 'Režim soustředění a osnova' },
  songwriting: { name: 'Psaní písní', who: 'Hudba', desc: 'Texty, akordy, setlisty a hlasové nahrávky jako přílohy, vše vedle sebe.', files: ['Text Noční vlak.md', 'Akordy.md', 'Setlist.md', 'Demo.m4a'], tool: 'Přílohy' },
  'design-portfolio': { name: 'Designové portfolio', who: 'Design a výtvarné umění', desc: 'Popisy projektů, náčrty nálady kreslené stylusem a zpětná vazba z každého kola.', files: ['Série plakátů.md', 'Moodboard.ink.svg', 'Zpětná vazba.md'], tool: 'Náčrty stylusem' },
  'content-calendar': { name: 'Obsahový kalendář', who: 'Tvorba obsahu', desc: 'Nápady na videa, scénáře a týdenní plán zveřejňování na jedné nástěnce, od nápadu po zveřejnění.', files: ['Nápady.md', 'Scénář díl 12.md', 'Plán zveřejňování.md'], tool: 'Kanban a kalendář' },
  // Věda a technika
  'lab-notebook': { name: 'Laboratorní deník', who: 'Věda', desc: 'Datované záznamy pokusů, vzorce a tabulky výsledků v souborech, které přežijí jakoukoli aplikaci.', files: ['2027-02-03.md', 'Protokol.md', 'Výsledky.md'], tool: 'Matematika s KaTeX' },
  'bridge-project': { name: 'Projekt mostu', who: 'Inženýrství', desc: 'Výpočty zatížení, ruční náčrty, specifikace a nástěnka úkolů k revizi návrhu.', files: ['Zatížení.md', 'Nosník.ink.svg', 'Specifikace.md', 'Revize.md'], tool: 'Matematický panel nástrojů a Typst' },
  'side-project': { name: 'Vedlejší projekt', who: 'Vývoj softwaru', desc: 'Poznámky k architektuře, úryvky kódu, seznam chyb a kontrolní seznam k vydání ve správě verzí.', files: ['Architektura.md', 'Chyby.md', 'Verze 0.3.md'], tool: 'Prosté soubory v gitu' },
};

export const ui: Omit<FoldersUi, 'groups' | 'cards'> = {
  legend: 'Zobrazit ukázkové složky z oblasti',
  all: 'Všech {n}',
  gridLabel: 'Ukázkové složky',
  filesLabel: 'Ukázkové soubory ve složce {name}',
  getLabel: 'Ukázková složka „{name}“: stáhnout soubor .zip', // begins with the visible text (axe: label-content-name-mismatch)
  get: 'Ukázková složka',
  kindNote: 'Poznámka (.md)',
  kindSketch: 'Náčrt',
  kindAttachment: 'Příloha',
  samplesSimple: 'Ke každé kartě patří hotová ukázková složka se skutečnými poznámkami. Rozbal ji, otevři v Octapse a přizpůsob si ji.',
  samplesExpertHtml: 'Každá ukázková složka používá vlastní syntaxi Octapse: úkoly s <code>@due</code>, <code>@pri</code> a <code>@recur</code>, poznámky Kanban nástěnek se sloupci <code>#status/</code>, matematiku a náčrty <code>.ink.svg</code>. Přílohy si doplníš podle sebe.',
  getAll: 'Stáhnout všech {n} ukázek (.zip)',
};
