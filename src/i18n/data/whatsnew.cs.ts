// Czech strings of /cs/whats-new (English and the field notes: src/i18n/strings/whatsnew.ts). Drafted by Claude.
// Address: informal "ty", never "vy"; quotes „…“; key names stay English, as on Czech keyboards (Ctrl, Shift, PageUp).
// Terms: the app's glossary/cs.md (Dnes, Nadcházející, Nastavení, zpětné odkazy, denní poznámka, paleta příkazů).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Novinky | Octapse',
  description: 'Co se změnilo v každé verzi Octapse, jednoduchými slovy.',
  kicker: 'Novinky',
  h1: 'Co se změnilo, verzi po verzi.',
  ledeSimple: 'Každá verze Octapse v několika jednoduchých větách, nejnovější nahoře. Podrobnosti uvidíš po přepnutí na „Expert“ nahoře.',
  ledeExpert: 'Poznámky k vydání po verzích, nejnovější nahoře. Testovací verze jsou předběžná vydání pro testery; první veřejná verze je v0.1.1.',
  listLabel: 'Verze',
  feed: 'Nové verze můžeš sledovat v libovolné čtečce kanálů přes {link}.',
  feedLink: 'adresu kanálu',
  test: 'Testovací verze',
  entries: {
    'v0.1.1': {
      s: [
        'První veřejná verze: pro Linux, Android, Windows a Mac.',
        'Nové od poslední testovací verze: zamčené poznámky, historie verzí, kalendář a připomenutí, kresby a myšlenkové mapy.',
        'Ještě není vyzkoušené každé zařízení. Když něco nefunguje, napiš nám.',
      ],
      e: [
        'První veřejné vydání: aplikace pro Android podepsaná klíčem vydání, .deb, .rpm a .AppImage pro Linux, instalátor pro Windows, aplikace pro Mac s čipem Apple i Intel.',
        'Zamčené poznámky, historie verzí, zálohy k obnovení, kresby, myšlenkové mapy, kalendář, plánovač, připomenutí, grafy a více formátů exportu.',
        'Ověřeno automatickými testy a na testovacích strojích, zatím ne na skutečném telefonu, skutečném počítači s Windows ani při prvním spuštění na soukromém Macu.',
        'Na Macu zatím chybí: připomenutí, nahrávání zvuku, zámek aplikace a otevření poznámky z Finderu.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Hledání najde slovo bez ohledu na diakritiku a velká písmena: „cafe“ najde „Café“, v mnoha jazycích a písmech.',
        'Datum, které není skutečné datum, dostane malou značku, místo aby se objevilo v seznamu Dnes.',
        'Ukládání zachová štítky a komentáře, které k souboru přidal správce souborů.',
      ],
      e: [
        'Jedno pravidlo sjednocení pro hledání, rychlé přepínání, návrhy po [[ a hledání v poznámce: diakritika, velikost písmen a varianty znaků napříč písmy.',
        'Slova se najdou i uvnitř vět v čínštině, japonštině, thajštině, laoštině, khmerštině a barmštině; dvě písmena spustí hledání podle předpony.',
        'Přejmenování nebo smazání přerušené pádem nabídne vrácení při dalším otevření složky.',
        'Neplatné datum @due(…) se označí „not a date“ (není datum) a nezobrazí se v seznamech Dnes a Nadcházející.',
        'Síťové složky se znovu prohledají, když okno získá fokus; rozšířené atributy souborů přežijí uložení.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Panel formátování i na počítači: tučné písmo, nadpisy, seznamy, tabulky, obrázky a další, každé s klávesovou zkratkou.',
        'Matematická klávesnice za tebe napíše vzorce, s řeckými písmeny, šipkami a symboly na kartách.',
        'Barevné rámečky a zvýraznění vypadají tak, jak byly napsány.',
      ],
      e: [
        'Panel formátování na počítači s nabídkou „Insert“; zkratky jako Ctrl+B, Ctrl+K, Ctrl+1–6 a Alt+F10 pro přechod do panelu.',
        'Řada matematiky (∑ nebo Alt+=): šest karet, které vkládají šablony $…$; Tab skočí na další prázdné pole.',
        'Vykreslují se upozornění (callouts) s ikonou a šipkou sbalení, %%comments%%, ==highlights== a bloky $$ přes prázdné řádky.',
        'Konce řádků (LF, CRLF nebo smíšené) zůstanou při úpravě poznámky přesně takové, jaké byly.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Karty si přetáhni do pořadí, jaké chceš.',
        'Snazší čtení i ovládání bez myši: tmavší text, zřetelný rámeček výběru, vyšší řádky při velkém systémovém písmu.',
        'Čtečky obrazovky pojmenují každé tlačítko a problémy ohlásí hned.',
      ],
      e: [
        'Změna pořadí karet přetažením, dlouhým stiskem nebo Ctrl+Shift+PageUp/PageDown.',
        'Telefony: „Open a note by name“, „All commands“ a hledání omezené na jednu složku.',
        'Rychlé přepínání a návrhy po [[ najdou i aliasy poznámky.',
        'Úpravy přístupnosti: kontrast, plné ovládání klávesnicí s viditelným fokusem, škálovatelné řádky, názvy a živé oblasti pro čtečky obrazovky.',
        'Knihovna pro webové adresy aktualizována po bezpečnostním upozornění.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Přidávání obrázků funguje na Androidu.',
        'Fotky potřebují mnohem méně paměti.',
        'Do poznámky můžeš dát jakýkoli soubor a klepnutím ho otevřeš ve správné aplikaci.',
      ],
      e: [
        'Opraven import obrázků na Androidu (m2.12 soubor odmítala).',
        'Obrázky se zobrazují z kopie o velikosti obrazovky v mezipaměti aplikace; původní soubor se nikdy nemění.',
        '![[name.png]] najde obrázek v libovolné složce; ostatní soubory se zobrazí jako štítky s názvem a velikostí a otevřou se v systémové aplikaci. Programy a skripty se nikdy neotevírají.',
        'Skripty a odkazy javascript: v poznámkách se zobrazí jako text a nikdy se nespustí.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Obrázky v poznámkách: vlož, přetáhni nebo vyber fotku a hned se zobrazí.',
        'Malá tečka vedle poznámky ti řekne, jestli se uložila, a pokud ne, tak proč.',
        'Rychlejší start, když složka obsahuje hodně poznámek.',
      ],
      e: [
        'Vložení, přetažení nebo výběr fotky zkopíruje soubor beze změny do složky příloh a zapíše odkaz v Markdownu.',
        'Zobrazí se i existující obrázky, z obrázkových odkazů Markdownu a ![[…]]; webové adresy se nikdy nenačítají.',
        'Tečka stavu uložení se vysvětlí po klepnutí nebo podržení.',
        'Rychlejší start u složky, která už je zaindexovaná.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Hledání ukáže každou shodu s jejím řádkem a otevře poznámku přímo na tom slově.',
        'Hledání v poznámce přes Ctrl+F, na telefonech v nabídce ⋯.',
        'Na tabletech a počítačích dvě poznámky vedle sebe.',
      ],
      e: [
        'Jeden řádek na shodu, s počty; řádek otevře poznámku s označenou shodou; návrat zpět zachová tvoje místo.',
        'Hledání v poznámce ignoruje diakritiku a velká písmena, označí a spočítá každou shodu, s ↑/↓.',
        'Rozdělení panelů vedle sebe nebo pod sebe (Ctrl+Alt+\\ a Ctrl+Alt+-), obnovené po restartu.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Uvidíš, na které poznámky poznámka odkazuje, nejen které poznámky odkazují na ni.',
        'Řádek s datem se objeví v seznamech Nadcházející a Dnes, i bez zaškrtávacího políčka.',
        'Nápověda vysvětluje každou část aplikace.',
      ],
      e: [
        'Odchozí odkazy vedle zpětných odkazů, každý jednou s počtem; odkazy na poznámky, které ještě neexistují, jsou poslední.',
        'Řádky s datem bez zaškrtávacího políčka se objeví v seznamu Nadcházející před svým dnem a v seznamu Dnes v ten den.',
        'Hledání umí krok za krokem rozbalit každý odpovídající řádek poznámky.',
        'Nápověda pokrývá domovskou obrazovku, poznámky, úkoly a data, dnešní poznámku a Nastavení.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Poznámky vypadají naformátované už při psaní; řádek, na kterém jsi, ukazuje prostý text.',
        'Vzorce se kreslí jako skutečná matematika.',
        'Karty na tabletech a počítačích a otevřené poznámky se po restartu vrátí.',
      ],
      e: [
        'Živý náhled: nadpisy, tučné písmo, odkazy a kód bez značek; klepatelná zaškrtávací políčka; řádek s kurzorem ukazuje Markdown.',
        '$…$ se vykresluje přes KaTeX, načtený jen tehdy, když poznámka obsahuje matematiku; zdrojový Markdown pro každou poznámku přes Ctrl+E.',
        'Lišta karet (Ctrl+Tab, Ctrl+W), obnovená po restartu; nadpisy z frontmatter v seznamu poznámek.',
        'Zpětné odkazy, Úkoly a Nastavení ukazují stav indexu; v Nastavení ho lze znovu sestavit.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Dnešní poznámka: jedno klepnutí otevře dnešní stránku a poprvé ji vytvoří.',
        'Vyber si, kdy začíná tvůj den, pro pozdní večery.',
      ],
      e: [
        'Denní poznámka z tlačítka kalendáře, přes Ctrl+D nebo paletu příkazů; složka, formát názvu a šablona v Nastavení; nikdy nepřepíše poznámku.',
        '„Day starts at“ (00:00–06:00) pro Dnes, tlačítka data a denní poznámku.',
        'Text v záhlaví se nikdy neořízne a tlačítka si na tabletech zachovají plnou dotykovou velikost.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Karta Úkoly se seznamy Dnes a Nadcházející; úkoly odškrtáš přímo tam.',
        'Nová ikona aplikace.',
        'Lehčí a rychlejší, i ve velmi dlouhých poznámkách.',
      ],
      e: [
        'Dnes (s termínem dnes nebo po termínu) a Nadcházející; odškrtnutí změní jen znak zaškrtávacího políčka (v editoru také Ctrl+L).',
        'Nová ikona aplikace z vektorové kresby, ostrá v každé velikosti.',
        'Menší kód editoru, méně událostí indexu, méně paměti u velkých složek, rychlé psaní ve velmi dlouhých odstavcích.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Nové teplé barvy a Nastavení pro motiv, zvýrazňovací barvu a velikost textu.',
        'Hledání ukazuje, jak často se slovo vyskytuje v každé poznámce.',
      ],
      e: [
        'Nastavení: motiv, zvýrazňovací barva, velikost textu.',
        'Hledání ukazuje počty shod a odpovídající řádky pro každou poznámku; nápověda shrne téma, na kterém jsi.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Tlačítka ukážou svůj název, když na ně namíříš nebo je podržíš.'],
      e: [
        'Popisky při najetí myší a při fokusu klávesnice (se zkratkou) a při dlouhém stisku, bez stisknutí tlačítka.',
        'Dotykový panel nástrojů reaguje, až když prst zvedneš.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Přejmenuj poznámku a každý odkaz na ni ji následuje; smazané poznámky jdou do složky koše. Obojí jde vrátit.',
        'Nápověda přímo v aplikaci.',
      ],
      e: [
        'Přejmenování s úpravou odkazů a smazání do .trash/, obojí s „Undo“; nabídka dlouhým stiskem, pravým tlačítkem nebo přes ⋯.',
        'Nápověda v aplikaci (? a F1); zpětné odkazy se samy vysvětlí a otevřou se na daném řádku.',
        'm2.4.1: řádek témat nápovědy už není na telefonech stlačený.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Napiš [[ a odkážeš na jinou poznámku; odkaz otevřeš klepnutím.',
        'Spodní lišta na telefonech a ikona aplikace na každé platformě.',
      ],
      e: [
        'Návrhy odkazů po [[, styl odkazů a přechod na odkaz.',
        'Spodní navigace na telefonu; panel nástrojů pro seznamy, matematiku, dnešní datum a termíny.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Přichází hledání, odkazy mezi poznámkami a štítky.',
        'Aplikace se přizpůsobí telefonům, tabletům i počítačům.',
      ],
      e: [
        'Index a navigace: hledání, zpětné odkazy, štítky, rychlé přepínání a paleta příkazů.',
        'Tři třídy velikosti rozvržení, skrývatelný boční panel, dotykový panel pro úpravy; nové prohledání ukazuje průběh.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Úplně první test: otevři složku, uvidíš své poznámky, piš a každá změna se uloží sama.'],
      e: ['První část: otevření složky, seznam, úpravy, automatické ukládání a řešení konfliktů.'],
    },
  },
  endHeadline: 'Podívej se, co umí už dnes.',
  endSecondary: 'Vyzkoušet interaktivní ukázku',
};
