// Czech (cs) strings of /guides. Drafted by Claude.
// Informal "ty"; terms from octapse-translations glossary/cs.md (Inbox stays Inbox, vault = úložiště) and GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Návody k Octapse',
  description: 'Měj stejné poznámky v telefonu, tabletu i počítači. Použij soubory, které už máš, nebo si z jiné aplikace ulož kopii poznámek a otevři ji.',
  kicker: 'Návody',
  h1: 'Návody',
  ledeSimple: 'Krátké stránky, které tě provedou vždy jednou věcí. Každá odpovídá verzi Octapse, kterou si můžeš stáhnout, takže návod se objeví, jakmile je hotová část, kterou vysvětluje.',
  ledeExpert: 'Krátké praktické stránky. Každá popisuje Octapse tak, jak je v aktuálním vydání.',
  allH: 'Všechny návody',
  migrate: { h: 'Přecházíš z jiné aplikace', simple: 'Použij soubory, které už máš, nebo si z jiné aplikace ulož kopii poznámek a otevři ji.', expert: 'Otevři složku svého úložiště tak, jak je, nebo přines export v Markdownu.' },
  compare: { h: 'Octapse vedle jiných aplikací na poznámky', text: 'Kam {n} jiných aplikací ukládá tvé poznámky, jak je synchronizují a co exportují, se zdrojem u každého tvrzení. V angličtině.' },
  read: 'Číst →',
  devices: { h: 'Tvoje poznámky na všech zařízeních', simple: 'Měj stejné poznámky v telefonu, tabletu i počítači.', expert: 'Udržuj jednu složku s poznámkami v telefonu, tabletu i počítači.' },
  devIntro: 'Tvoje poznámky jsou obyčejné soubory, takže je přenese každá aplikace, která udržuje složku na dvou zařízeních stejnou. Octapse k tomu nepotřebuje účet.',
  devSteps: ['V telefonu měj poznámky ve složce, kterou si vybereš, ne v soukromém úložišti aplikace. To ostatní aplikace nevidí.', 'Na obě zařízení nainstaluj aplikaci, která synchronizuje složky, a sdílej v ní složku s poznámkami.', 'Začni zařízením, na kterém už poznámky jsou. Na druhém nech složku prázdnou, dokud synchronizace neskončí.', 'Otevři složku v Octapse na obou zařízeních. V telefonu Octapse hledá změny, když se do aplikace vrátíš nebo obnovíš složku s poznámkami.'],
  devClash: 'Když změníš stejnou poznámku na obou zařízeních najednou, většina synchronizačních aplikací nechá obě verze jako dva soubory. Otevři oba, zkopíruj, co chceš zachovat, a přebytečný smaž.',
  devExpertHtml: 'Nech synchronizační aplikaci vynechat <code>*.octapse-tmp</code> a <code>*.octapse-move</code>, krátkodobé soubory při ukládání. Vyhledávací index ve složce nikdy není.',
  newH: 'S Octapse začínáš?',
  newHtml: [
    'Nejdřív si vyzkoušej, jaké to je: {demo} běží v tvém prohlížeči a nic se neinstaluje.',
    'Začni něčím, co už funguje: podívej se na {folders}, jednu z nich si stáhni a otevři.',
    'Chceš instalovat? Správný soubor pro tvoje zařízení ti pomůže vybrat {download}.',
  ],
  links: { demo: 'interaktivní demo', folders: 'ukázkové složky', download: 'stránka ke stažení' },
  endHeadline: 'Chceš Octapse vyzkoušet hned teď?',
  endSecondary: 'Otevřít interaktivní demo',
};
