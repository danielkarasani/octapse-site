// Czech (cs) strings of /guides. Drafted by Claude.
// Informal "ty"; terms from octapse-translations glossary/cs.md (Inbox stays Inbox, vault = úložiště) and GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Návody k Octapse',
  description: 'Měj poznámky na všech zařízeních, zapisuj jedním krokem nebo si přenes poznámky z jiné aplikace.',
  kicker: 'Návody',
  h1: 'Návody',
  ledeSimple: 'Krátké stránky, které tě provedou vždy jednou věcí. Každá odpovídá verzi Octapse, kterou si můžeš stáhnout, takže návod se objeví, jakmile je hotová část, kterou vysvětluje.',
  ledeExpert: 'Krátké praktické stránky. Každá popisuje Octapse tak, jak je v aktuálním vydání.',
  allH: 'Všechny návody',
  migrate: { h: 'Přecházíš z jiné aplikace', simple: 'Použij soubory, které už máš, nebo si z jiné aplikace ulož kopii poznámek a otevři ji.', expert: 'Otevři složku svého úložiště tak, jak je, nebo přines export v Markdownu.' },
  read: 'Číst →',
  devices: { h: 'Tvoje poznámky na všech zařízeních', simple: 'Měj stejné poznámky v telefonu, tabletu i počítači.', expert: 'Udržuj jednu složku s poznámkami v telefonu, tabletu i počítači.' },
  capture: { h: 'Rychlý zápis', simple: 'Zapiš si myšlenku jedním krokem. Uloží se do jedné poznámky, tvého Inboxu, a roztřídíš ji později.', expert: 'Zapiš myšlenku jedním krokem do své poznámky Inbox.' },
  laterSimple: 'Přijde s verzí, kterou vysvětluje.',
  laterExpert: 'Vyjde s vydáním, které popisuje.',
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
