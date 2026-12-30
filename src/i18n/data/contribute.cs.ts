// Czech (cs) strings of /contribute. Drafted by Claude.
// Informal "ty"; terms from octapse-translations glossary/cs.md and src/i18n/GLOSSARY.md.
// Link texts stand in the nominative, so the sentences around {placeholders} are built to take it.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Pomoz vylepšit Octapse',
  description: 'Nahlas chybu, navrhni nápad, pomoz s překladem nebo se poděl o ukázkovou složku pro svůj obor.',
  kicker: 'Zapoj se',
  h1: 'Pomoz vylepšit Octapse',
  ledeSimple: 'Psát kód nemusíš. Pomůže srozumitelné hlášení chyby, výstižnější slovo ve tvém jazyce nebo nápad na složku pro tvůj obor.',
  ledeExpert: 'Kód aplikace je zatím soukromý, takže pomoc přichází přes issues, překlady a ukázkové složky.',
  listLabel: 'Jak pomoct',
  cards: {
    report: {
      h: 'Nahlas chybu nebo se poděl o nápad',
      simpleHtml: 'Něco nefunguje, nebo by ti Octapse mohl umět něco navíc? {issue} na GitHubu. Nemáš účet na GitHubu? Napiš na {mail}.',
      expertHtml: '{issue}: jedna chyba nebo jeden nápad na issue, s kroky, očekávaným a skutečným výsledkem, tvým zařízením a verzí Octapse. Nejdřív projdi {issues}. Bez účtu na GitHubu: {mail}.',
    },
    translate: {
      h: 'Pomoz s překladem',
      simpleHtml: 'Web je dostupný v {count} jazycích. Navrhnout výstižnější slovo nebo pomoct začít nový jazyk ti umožní {translate}.',
      expertHtml: 'Texty aplikace a seznam termínů pro každý jazyk obsahuje {translate} (MIT). Změny navrhuj jako pull requesty; nové jazyky začínají z jeho šablony.',
    },
    folders: {
      h: 'Poděl se o nápad na složku',
      simpleHtml: 'Ukaž, jak se dá Octapse používat ve tvém oboru: pár krátkých poznámek ve složce, jako jsou {folders}. Dobré nápady se k nim mohou přidat.',
      expertHtml: 'Malá složka obyčejných souborů <code>.md</code>, které jsou tvoje vlastní, bez čehokoli soukromého. Přilož ji jako <code>.zip</code> k novému issue. Styl ukazují {folders}.',
    },
    test: {
      h: 'Vyzkoušej testovací verze',
      simpleHtml: 'Testovací verze nabízí {download}. Jednu nainstaluj a dej nám vědět, co nefunguje. Testovací verze ještě nemusí být dotažené, proto si uchovej kopii své složky s poznámkami.',
      expertHtml: 'Testovací verze nabízí {download}. Regrese hlas s verzí z „Nastavení › O aplikaci Octapse › Copy version info“. Uchovej si zálohu své složky.',
    },
    word: {
      h: 'Řekni o tom někomu',
      simpleHtml: 'Znáš někoho, kdo má poznámky rozházené v mnoha aplikacích? Pošli mu odkaz na tento web.',
      expertHtml: 'Odkaz z tvé vlastní stránky, poznámek nebo seznamu pomůže ostatním Octapse najít. Web nemá tlačítka pro sdílení, takže tě nic nesleduje.',
    },
  },
  links: { issue: 'Založ issue', issues: 'otevřená issues', slot: 'náš projektový e-mail (již brzy)', support: 'stránka nápovědy', translate: 'repozitář překladů', folders: 'ukázkové složky', download: 'stránka ke stažení' },
  endHeadline: 'Díky, že pomáháš.',
  endSecondary: 'Vyzkoušet demo',
};
