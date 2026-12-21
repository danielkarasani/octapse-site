// Czech text of the example-folder downloads (src/data/samples.ts): the tips, the generated "Začni tady.md"
// and the board columns of samples/cs/<slug>/. Drafted by Claude; informal "ty", never "vy"; terms from
// octapse-translations glossary/cs.md and src/i18n/GLOSSARY.md. [[Links]] name the notes in samples/cs/<slug>/
// (the card's `files` in folders.cs.ts), after the word "poznámka" so they need no Czech case ending.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Odškrtni položku v poznámce [[Nákupy]]: hned zmizí ze seznamu otevřených úkolů.', 'Doplň vlastní termíny do poznámky [[Školní termíny]]: za libovolný řádek napiš den do @due(…).'],
  'trip-to-lisbon': ['Otevři poznámku [[Den po dni]] v telefonu: funguje bez signálu, i v letadle.', 'Kresli prstem nebo stylusem do náčrtu trasy na konci poznámky [[Den po dni]].'],
  recipes: ['Klikni na odkaz z poznámky [[Jídelníček]] na poznámku [[Lasagne]] a pak se podívej na zpětné odkazy.', 'Zruš zaškrtnutí u položky v poznámce [[Spíž]]: přidá se k ostatním otevřeným položkám v seznamu úkolů.'],
  'health-fitness': ['Po další procházce nebo běhu přidej řádek do tabulky v poznámce [[Tréninkový deník]].', 'Otevři poznámku [[Připomínky]]: opakované úkoly se po odškrtnutí samy vrátí.'],
  money: ['Vyplň vlastní čísla v poznámce [[Rozpočet 2027]]: tabulka zůstane čitelná i jako prostý text.', 'Před každým obnovením předplatného se podívej do poznámky [[Předplatné]].'],
  wedding: ['Otevři poznámku [[Nástěnka]] jako Kanban nástěnku: každý svatební úkol je karta, kterou posuneš od prvního sloupce k poslednímu.', 'Přidej hosta do poznámky [[Hosté]] a dej odpovědi termín.'],
  semester: ['Ke každé nové přednášce si zkopíruj poznámku [[Přednáška 01]].', 'Otevři poznámku [[Zkoušky]] v zobrazení kalendáře a uvidíš týdny před každou zkouškou.'],
  thesis: ['Propoj novou poznámku z četby s poznámkou [[Zdroje]] a uvidíš ji ve zpětných odkazech.', 'Až bude poznámka [[Kapitola 1]] připravená k předání vedoucímu práce, exportuj ji do PDF.'],
  'learning-spanish': ['Vyhledej slovo z poznámky [[Slovíčka]] a uvidíš každou poznámku, která ho používá.', 'Odškrtni denní úkol v poznámce [[Procvičování]]: zítra se vrátí.'],
  'lesson-plans': ['Zkopíruj poznámku [[Třída 7B]] i na ostatní třídy.', 'V neděli večer otevři poznámku [[Příprava na pondělí]] a v pondělí ráno odškrtávej.'],
  'job-search': ['Otevři poznámku [[Žádosti o práci]] jako Kanban nástěnku: {jobCols} jsou sloupce.', 'Přesuň kartu do jiného sloupce: v souboru se změní jen její stavový štítek.'],
  'small-shop': ['Otevři poznámku [[Objednávky]]: dárkové tašky mají vysokou prioritu.', 'Nakresli vlastní výlohu vedle té v poznámce [[Objednávky]].'],
  clients: ['Otevři Eisenhowerovu matici: úkoly s vysokou prioritou a blízkým termínem skončí v „Do first“.', 'Ke každému novému klientovi zkopíruj poznámku [[Klient Rossi]].'],
  meetings: ['Další poradu zapiš jako novou poznámku pojmenovanou podle data, třeba [[2027-01-12]].', 'Každý úkol z každé poznámky z porady se objeví v jednom seznamu úkolů, bez kopírování.'],
  novel: ['Zapni v poznámce [[Kapitola 03]] režim soustředění: všechno ostatní ustoupí do pozadí.', 'Klikni v poznámce [[Kapitola 03]] na odkaz Teo a přeskočíš na jeho část v poznámce [[Postavy]].'],
  songwriting: ['Ulož demo nahrávku vedle poznámky [[Text Noční vlak]] a odkaž na ni z poznámky.', 'Vytiskni poznámku [[Setlist]] velkým písmem na pódium.'],
  'design-portfolio': ['Kresli stylusem přes náčrt nálady v poznámce [[Série plakátů]].', 'Každé kolo připomínek zapiš s datem do poznámky [[Zpětná vazba]].'],
  'content-calendar': ['Otevři poznámku [[Nápady]] jako Kanban nástěnku: {contentCols} jsou sloupce mezi prvním a posledním.', 'Termíny zveřejnění z poznámky [[Plán zveřejňování]] uvidíš v kalendáři.'],
  'lab-notebook': ['Každý den začni novou poznámkou pojmenovanou podle data, třeba [[2027-02-03]].', 'Vzorec v poznámce [[Protokol]] se zobrazí jako matematika, když je zapnutý matematický modul.'],
  'bridge-project': ['Otevři poznámku [[Revize]] jako Kanban nástěnku a sleduj revizi návrhu.', 'Vzorce v poznámce [[Zatížení]] se zobrazí jako matematika; blok Typst se vykreslí, když je zapnutý modul Typst.'],
  'side-project': ['Dej tuto složku do git repozitáře: každá změna poznámky je vidět řádek po řádku.', 'Každé nové chybě v poznámce [[Chyby]] dej prioritu: @pri(high), @pri(medium) nebo @pri(low).'],
};

export const start: StartText = {
  file: 'Začni tady.md',
  title: 'Začni tady: {name}',
  intro: 'Tohle je ukázková složka z webu Octapse. Každý soubor v ní je prostý text, který otevře jakýkoli editor.',
  tryH: 'Vyzkoušej',
  howH: 'Jak ji použít',
  how: ['Rozbal stažený soubor.', 'V Octapse otevři tuto složku, nebo ji přesuň do složky, kterou už používáš.', 'Cokoli změň, přejmenuj nebo smaž. Poznámky jsou tvoje.'],
  goodH: 'Dobré vědět',
  dates: 'Data jsou příklady ze začátku roku 2027. Nahraď je vlastními.',
  own: 'Přidej sem i vlastní soubory, třeba {own}. Octapse je uchová vedle poznámek.',
  or: ' nebo ',
  extras: 'Nástěnky, kalendář, kreslení, matematika a Eisenhowerova matice jsou volitelné moduly. Zapni si ty, které chceš, v nastavení (Settings; aplikace je zatím v angličtině).',
  all: 'Ukázky Octapse',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '„odeslaná“, „pohovor“ a „nabídka“',
  contentCols: '„napsáno“ a „natočeno“',
};
