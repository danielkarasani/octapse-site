// Czech (cs) strings of /migrate, with the app card summaries keyed by slug (English: src/data/apps.ts).
// Drafted by Claude. Informal "ty"; terms from octapse-translations glossary/cs.md (vault = úložiště) and
// src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Přejdi na Octapse | Vezmi si s sebou své poznámky',
  description: 'Otevři existující složku s poznámkami v Markdownu tak, jak je, nebo přines exporty v Markdownu z jiné aplikace.',
  kicker: 'Přechod',
  h1: 'Přines svou složku. Soubory zůstanou tvoje.',
  ledeSimple: 'Octapse čte obyčejné soubory ve složce, kterou si vybereš. Pokud už jsou tvoje poznámky soubory, stačí tu složku otevřít. Pokud jsou uvnitř jiné aplikace, nejdřív si z nich ulož kopii.',
  ledeExpert: 'Octapse pracuje s obyčejnými soubory Markdown ve složce, kterou si vybereš. Není kam importovat: nasměruj ho na své poznámky, nebo na export z jiné aplikace.',
  pathsH: 'Dvě cesty, jak začít',
  option: 'Možnost {n}',
  oneSimpleH: 'Tvoje poznámky už jsou soubory',
  oneExpertH: 'Soubory Markdown už máš',
  oneSimple: 'Tu složku vyber, když se Octapse poprvé spustí. Octapse nechá každý soubor tak, jak je, dokud ho neupravíš, a pak změní jen to, co napíšeš.',
  oneExpert: 'Vyber složku na úvodní obrazovce („Welcome“). Octapse nezmění žádný soubor, dokud nějaký neupravíš, a pak jen to, co změníš.',
  twoSimpleH: 'Tvoje poznámky jsou uvnitř jiné aplikace',
  twoExpertH: 'Tvoje poznámky jsou v jiné aplikaci',
  twoSimple: 'Většina aplikací na poznámky umí uložit kopii tvých poznámek (často se tomu říká „export“). Zvol Markdown, ulož kopii do prázdné složky a pak tu složku otevři v Octapse. Odkazy a obrázky se přenesou do té míry, do jaké je druhá aplikace do kopie zahrne.',
  twoExpert: 'Exportuj je jako Markdown do prázdné složky a pak tu složku otevři. Složky zůstanou složkami; odkazy a přílohy fungují dál tam, kde je export zachová.',
  knowH: 'Dobré vědět',
  knowHtml: [
    'Uložením kopie se v druhé aplikaci nic nezmění. Tvoje poznámky tam zůstanou, jak jsou.',
    'Soubory, jejichž název končí na <code>.md</code>, jsou Markdown: obyčejný text s trochou formátování, například <code>#</code> před nadpisem.',
    'Pokud kopie přijde jako soubor <code>.zip</code>, nejdřív ho rozbal a pak otevři složku uvnitř.',
    'Chceš se nejdřív porozhlédnout? Začni s jednou z těchto složek: {folders}.',
  ],
  folders: 'ukázkové složky',
  appsH: 'Přecházíš z jiné aplikace',
  appsSub: 'Krátké návody, každý ověřený s aktuálním vydáním.',
  readGuide: 'Přečíst návod →',
  summaries: {
    obsidian: 'Otevři složku svého úložiště tak, jak je.',
    logseq: 'Otevři přímo graf založený na souborech.',
    joplin: 'Exportuj jako Markdown a pak otevři složku.',
    upnote: 'Exportuj jako Markdown a pak otevři složku.',
    bear: 'Exportuj poznámky jako Markdown i s přílohami.',
    'apple-notes': 'Exportuj jako Markdown, nebo vlož text.',
  },
  trademark: 'Každý uvedený produkt je ochrannou známkou svého vlastníka. Octapse není s žádným z nich spojen.',
  endHeadline: 'Chceš to zkusit s vlastní složkou poznámek?',
  endSecondary: 'Prozkoumat všechny funkce',
};
