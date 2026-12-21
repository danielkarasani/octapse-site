// Czech (cs) strings of the /demo page frame. Drafted by Claude.
// Informal "ty"; terms from octapse-translations glossary/cs.md and src/i18n/GLOSSARY.md.
// The steps name the demo's tabs as the Czech workspace is expected to show them (Plánovač, Grafika).
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Interaktivní demo | Octapse',
  description: 'Vyzkoušej si přímo v prohlížeči pracovní prostor Octapse, 6 složek podle oborů, přepínače volitelných modulů v bočním panelu a vestavěné pracovní nástroje.',
  kicker: 'Interaktivní demo',
  h1: 'Vyzkoušej Octapse v prohlížeči.',
  ledeSimple: 'Napodobenina aplikace s ukázkovou složkou poznámek. Klikej, kam chceš: nic z toho, co tu uděláš, se neuloží a nic se neinstaluje.',
  ledeExpert: 'Proklikej se poznámkami z běžného dne, studia, psaní, vývoje softwaru, inženýrství a financí, zapínej a vypínej volitelné moduly a vyzkoušej šest vestavěných nástrojů. Před vydáním tyto náhledy nahradí skutečné záběry z aplikace.',
  jumpAria: 'Přejít na část dema',
  jump: [['Aplikace', 'Pracovní prostor'], ['Ukázkové složky', 'Podle oboru'], ['Doplňky', 'Volitelné moduly'], ['Šikovné nástroje', 'Pracovní nástroje']],
  wsH: 'Interaktivní náhled pracovního prostoru',
  noticeHtml: 'Toto je zobrazení v jednoduché řeči. Formáty souborů, zkratky a specifikace uvidíš po přepnutí na <strong>Odborně</strong> nahoře na stránce.',
  stepsAria: 'Jak to vyzkoušet',
  stepsHtml: [
    '<b>Vyber poznámku</b> ze seznamu poznámek, třeba týdenní plán nebo osnovu knihy.',
    '<b>Zaškrtni políčko.</b> Stejný úkol se změní v Plánovači i přímo v souboru.',
    '<b>Přepni zobrazení</b> nahoře: „Plánovač“ ukazuje dnešní seznam a časovač, „Vizuální“ ukazuje kresby a mapy.',
  ],
  fields: {
    hSimple: 'Jedna složka pro každou oblast tvého života',
    hExpert: 'Podívej se, jak různé projekty uspořádávají složku',
    subSimple: 'Vyber oblast, podívej se, co taková složka obsahuje, a pak otevři její poznámku v aplikaci nahoře.',
    subExpert: 'Vyber oblast, podívej se, co zůstává v její složce, a otevři ji přímo v náhledu pracovního prostoru nahoře.',
  },
  modules: {
    hSimple: 'Zapni jen ty doplňky, které chceš',
    hExpert: 'Vyzkoušej zapínání a vypínání volitelných modulů',
    subSimple: 'Octapse začíná poznámkami a seznamy úkolů. Všechno ostatní je doplněk, který si zapneš podle potřeby, takže nabídky zůstávají krátké.',
    subExpert: 'Přepínej vypínače a sleduj, jak nabídky zůstávají přehledné, dokud nástroj nezapneš.',
  },
  tools: {
    hSimple: 'Malé nástroje na každodenní práci',
    hExpert: 'Vyzkoušej naživo 6 pracovních nástrojů',
    subSimple: 'Rozhodni, co má přednost, vytvoř úhledné PDF, bezpečně přejmenuj soubory, ochraň své fotky a rychle si něco zapiš.',
    subExpert: 'Řazení do pořadí po dvojicích, export do PDF přes Typst, plánované citace v PDF, hromadné přejmenování s možností vrátit zpět, zálohy s odstraněním EXIF kvůli soukromí a rychlý zápis.',
  },
  endHeadline: 'Chceš to zkusit s vlastní složkou?',
  endSecondary: 'Prozkoumat všechny funkce',
};
