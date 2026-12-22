// Czech (cs) text of /cs/donate. Drafted by Claude.
// Informal "ty"; terms from octapse-translations glossary/cs.md and src/i18n/GLOSSARY.md.
import type { DonateText } from '../strings/donate';

export const donate: DonateText = {
  title: 'Podpořit | Octapse',
  description: 'Jak podpořit práci na Octapse částkou, kterou si zvolíš.',
  kicker: 'Podpořit',
  h1: 'Podpoř práci na Octapse',
  lede: 'Pokud ti Octapse pomáhá, můžeš jeho vývoj podpořit částkou, kterou si zvolíš.',
  chooseH: 'Vyber si službu',
  notes: {
    kofi: 'Jednorázový dar, bez účtu.',
    stripe: 'Přes Stripe, bez účtu. Mohou se tam objevit i další platební metody, které se používají ve tvé zemi.',
    githubsponsors: 'Jednorázově nebo měsíčně, s tvým účtem na GitHubu. GitHub si z osobních sponzorských darů nic nebere.',
    buymeacoffee: 'Jednorázový dar, bez účtu.',
    paypal: 'Přes tvůj účet PayPal.',
    liberapay: 'Opakované dary přes evropskou neziskovou organizaci; zaregistruješ se tam.',
  },
  labels: { stripe: 'Karta · Apple Pay · Google Pay' },
  bankHtml: 'Raději bankovním převodem? Napiš na {mail} a bankovní údaje dostaneš e-mailem.',
  payNote: 'Platba proběhne přímo na stránce služby, kde si zvolíš částku. Octapse tvoje platební údaje nikdy nevidí.',
  nothingBack: 'Nic za to nedostaneš a v aplikaci se nic nezmění: žádný odznak, žádná funkce navíc, žádné jméno v titulcích. Aplikace neví, kdo přispěl.',
  otherH: 'Další způsoby, jak pomoct',
  tell: 'Řekni o něm někomu, komu by se mohl líbit.',
  reportHtml: 'Nahlas chybu nebo se poděl o nápad, jak popisuje {support}.',
  translateHtml: 'Pomoz přeložit Octapse: {translate}.',
  thanks: 'Děkujeme všem, kdo Octapse podporují.',
  privacyHtml: 'Služba, kterou zvolíš, předá vydavateli to, co do ní zadáš, například tvé jméno, e-mailovou adresu, částku a případnou zprávu. Podrobnosti: {privacy}.',
  links: { support: 'stránka podpory', translate: 'octapse-translations na GitHubu', privacy: 'soukromí' },
};
