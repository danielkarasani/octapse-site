// Czech (cs) strings of /support. Drafted by Claude.
// Informal "ty"; terms from octapse-translations glossary/cs.md and src/i18n/GLOSSARY.md.
// The app's menu names stay English, as on screen, in Czech quotes.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Nápověda | Octapse',
  description: 'Jak položit otázku nebo nahlásit chybu.',
  kicker: 'Nápověda',
  h1: 'Otázky a hlášení chyb',
  ledeSimple: 'Nevíš si rady, něco nefunguje, nebo máš nápad? Napiš nám. Stačí krátká zpráva vlastními slovy.',
  ledeExpert: 'Otázky, hlášení chyb i nápady jsou vítané. Jedno téma na zprávu nám pomáhá odpovědět rychleji.',
  contact: 'Kontakt',
  howH: 'Jak nám napsat',
  stepsHtml: [
    'Napiš nám e-mail: {mail}.',
    'Popiš, co se mělo stát a co se stalo místo toho.',
    'Uveď, jaké zařízení používáš, například „telefon s Androidem 15“ nebo „notebook s Fedorou“.',
    'Uveď verzi Octapse: otevři „Settings“, pak „About“, zvol „Copy version info“ a vlož ji do zprávy (aplikace je zatím v angličtině).',
  ],
  contactExpertHtml: 'Napiš nám e-mail ({mail}) a uveď své zařízení, verzi jeho systému a verzi Octapse („Settings › About › Copy version info“).',
  replyTime: 'Obvykle odpovídáme do několika dnů.',
  reportH: 'Hlášení chyby, které pomůže',
  report: [
    'Kroky, které k chybě vedou, počínaje otevřením aplikace.',
    'Co se mělo stát a co se stalo místo toho.',
    'Jestli se to stává i v nové, prázdné složce s poznámkami.',
    'U pádu nebo zamrznutí: zhruba kdy se to stalo a co aplikace zrovna dělala.',
  ],
  privacyH: 'Tvoje poznámky zůstávají u tebe',
  privacySimple: 'Prosíme, neposílej nám své poznámky. Pokud nějakou budeme potřebovat k nalezení chyby, požádáme o tu jednu poznámku a ty z ní nejdřív můžeš odstranit cokoli soukromého.',
  privacyExpert: 'Prosíme, neposílej nám své poznámky, pokud si o jednu poznámku neřekneme kvůli reprodukci chyby.',
  beforeH: 'Než napíšeš',
  beforeHtml: [
    'Jak si poznámky přenést a mít je na všech zařízeních, vysvětlují {guides}.',
    'Správný soubor pro tvoje zařízení ti pomůže vybrat {download}.',
    'Jak všechno funguje, ukazuje {demo}, a nic se přitom neinstaluje.',
  ],
  beforeExpertHtml: 'Než napíšeš: jak si poznámky přenést a mít je na všech zařízeních, vysvětlují {guides}.',
  translateH: 'Pomoz přeložit Octapse',
  translateSimpleHtml: 'Octapse se překládá do dalších jazyků. Pokud nějaké slovo ve tvém jazyce zní špatně nebo neobratně, můžeš navrhnout výstižnější v repozitáři {translate}. Programovat k tomu nemusíš.',
  translateExpertHtml: 'Texty aplikace, seznam termínů pro každý jazyk a stylová pravidla jsou v repozitáři {translate} (MIT). Chybný text nahlas formulářem issue „Translation error“, nebo změň <code>locales/&lt;code&gt;/</code> a otevři pull request; postup popisuje <code>CONTRIBUTING.md</code>.',
  links: { guides: 'návody', download: 'stránka ke stažení', demo: 'interaktivní demo', slot: 'kontaktní adresa', translate: 'octapse-translations na GitHubu' },
};
