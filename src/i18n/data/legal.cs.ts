// Czech (cs) text of /cs/privacy and /cs/legal. Drafted by Claude; not checked by a lawyer (gates.legalDraft);
// the Italian text is the one meant to become binding. Informal "ty"; terms from octapse-translations
// glossary/cs.md and src/i18n/GLOSSARY.md.
import type { PrivacyText, LegalText } from '../strings/legal';

const csp = '<code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code>';

export const privacy: PrivacyText = {
  title: 'Soukromí | Octapse',
  description: 'Co aplikace a web Octapse dělají s daty.',
  kicker: 'Soukromí',
  h1: 'Soukromí',
  ledeSimple: 'Co se děje s tvými daty, nejdřív jednoduchými slovy. Celé znění následuje níže.',
  ledeExpert: 'Zásady pro aplikaci a tento web, a pak to, jak je web dodržuje.',
  aria: 'Zásady ochrany osobních údajů',
  draft: 'Koncept: tento text zatím nezkontroloval právník. Závazná bude italská verze.',
  shortH: 'Ve zkratce',
  shortLabels: { notes: 'Tvoje poznámky zůstávají u tebe.', sync: 'O synchronizaci rozhoduješ ty.', site: 'Tento web nic neukládá.', host: 'Tvou návštěvu vidí jedna firma.', ask: 'Můžeš se zeptat.' },
  short: {
    notes: 'Jsou to soubory ve složce, kterou si vybereš v telefonu nebo počítači. Aplikace nemá účet a nic nám neposílá.',
    sync: 'Aplikace posílá tvoje poznámky jen tehdy, když synchronizaci zapneš, a jen na server, který zadáš.',
    site: 'Žádné cookies, žádné sledování, nic uloženého ve tvém zařízení. Tmavý režim a volba mezi „Jednoduše“ a „Odborně“ se pamatují jen po dobu, kdy je tato karta otevřená.',
    host: 'Tyto stránky doručuje Cloudflare, takže vidí tvou internetovou adresu, jako každý webový hosting.',
    ask: 'Napiš nám, pokud chceš vědět, jaké údaje o tobě máme, nebo je nechat opravit či smazat.',
  },
  shortNote: 'Toto shrnutí ti pomůže číst text níže; rozhoduje celé znění.',
  fullH: 'Celé znění',
  appH: 'Část 1: aplikace Octapse',
  app: 'Octapse neshromažďuje, nepřenáší ani nesdílí osobní údaje. Nemá účet, analytiku, reklamu ani hlášení pádů. Tvoje poznámky zůstávají ve složce, kterou si vybereš; Octapse čte a zapisuje jen tam a navíc do své místní mezipaměti a nastavení.',
  appFolder: 'Na Androidu jsou tvé poznámky v soukromém úložišti aplikace, nebo ve složce, kterou vybereš. Pro složku, kterou si vybereš, vyžaduje Android oprávnění „Přístup ke všem souborům“; Octapse čte a zapisuje jen v této složce.',
  appNet: 'Některé volitelné části mohou používat internet, například k zobrazení náhledu webového odkazu. Každá je vypnutá, dokud ji nezapneš, a spojuje se jen s adresami, které povolíš.',
  siteH: 'Část 2: tento web',
  donateHtml: 'Pokud se rozhodneš přispět (viz {donate}), platba proběhne na webu služby, kterou si vybereš ({services}), ne tady. Tato služba předá vydavateli to, co do ní zadáš, například tvé jméno, e-mailovou adresu, částku a případnou zprávu; vydavatel to používá jen k evidenci platby, jak vyžaduje zákon. Na webu každé služby platí její vlastní zásady ochrany osobních údajů.',
  siteHtml: 'Tento web nenastavuje cookies, nic neukládá do tvého zařízení a nic nenačítá z jiných webů. Cloudflare zpracovává tvou IP adresu, aby doručil stránky a chránil je před útoky (oprávněný zájem, čl. 6 odst. 1 písm. f) GDPR); uchovává ji jen po omezenou dobu, jak popisují zásady ochrany soukromí Cloudflare. Předávání do USA se opírá o rámec EU-USA pro ochranu osobních údajů (Data Privacy Framework).',
  mail: 'Když nám napíšeš e-mail, použijeme tvou adresu a zprávu jen k odpovědi a k vyřešení popsaného problému (oprávněný zájem, čl. 6 odst. 1 písm. f) GDPR). Na požádání je smažeme.',
  github: 'Když něco nahlásíš na GitHubu, je tvé hlášení i název účtu tam veřejný a platí zásady ochrany soukromí GitHubu.',
  bothH: 'Obě části',
  controllerHtml: 'Správce údajů: {controller}, {contact}.',
  rights: 'Můžeš požádat o přístup ke svým údajům, jejich opravu nebo výmaz a vznést námitku proti jejich zpracování. Stížnost můžeš podat také u Garante per la protezione dei dati personali.',
  techH: 'Technické podrobnosti',
  techHtml: [
    `Každá stránka se odesílá s ${csp} a <code>frame-ancestors 'none'</code>: prohlížeč načítá skripty, styly, písma, obrázky a rámce jen z tohoto webu.`,
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> vypíná kameru, mikrofon a polohu.',
    'Motiv a volba „Jednoduše“ nebo „Odborně“ jsou uložené v <code>window.name</code> karty: žádná cookie, žádné <code>localStorage</code> ani <code>sessionStorage</code>, nic zapsaného na disk; po zavření karty zmizí.',
    'Sestavení selže, pokud kterákoli stránka načítá soubor z jiného hostitele (<code>scripts/check-budget.mjs</code>); web nemá žádný analytický ani sledovací skript.',
    'Ukázkové složky jsou soubory zip sestavené spolu s webem a doručované z něj; stažení jedné z nich je běžný požadavek na stránku.',
  ],
  changed: 'Naposledy změněno:',
  slots: { publisher: 'vydavatel', contact: 'kontaktní adresa', date: 'datum' },
  donateLink: 'stránka Podpořit',
};

export const legal: LegalText = {
  title: 'Právní informace | Octapse',
  description: 'Údaje o vydavateli.',
  kicker: 'Právní informace',
  h1: 'Právní informace',
  ledeSimple: 'Každý web musí uvádět, kdo ho provozuje. Tady jsou údaje o Octapse.',
  ledeExpert: 'Informace o vydavateli vyžadované italským právem (D.Lgs. 70/2003, čl. 7).',
  aria: 'Vydavatel',
  draft: 'Koncept: tento text zatím nezkontroloval právník. Závazná bude italská verze („Note legali“).',
  labels: { publisher: 'Vydavatel', seat: 'Sídlo', address: 'Adresa', mail: 'E-mail' },
  slots: { publisher: 'vydavatel', contact: 'kontaktní adresa' },
  seat: 'Merano, Jižní Tyrolsko, Itálie',
  simpleHtml: 'Máš otázku k aplikaci, nebo něco nefunguje? Jak nás kontaktovat, popisuje {support}. Co se děje s tvými daty, popisuje {privacy}.',
  expertHtml: 'Ochrana osobních údajů: {privacy}. Otázky a hlášení chyb: {support}.',
  links: { privacy: 'stránka o soukromí', privacyPolicy: 'zásady ochrany osobních údajů', support: 'nápověda', supportPage: 'stránka nápovědy' },
};
