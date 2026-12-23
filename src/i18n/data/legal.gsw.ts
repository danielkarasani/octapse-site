// Swiss German (Schwiizerdütsch) text of the Privacy and Legal notice pages (src/i18n/strings/legal.ts), same shape as
// English. Drafted by Claude. Address: informal "du". Not checked by a lawyer; the Italian text binds.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { LegalText, PrivacyText } from '../strings/legal';

const csp = '<code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code>';

export const privacy: PrivacyText = {
  title: 'Dateschutz | Octapse',
  description: 'Was d App und d Websyte vo Octapse mit Date mached.',
  kicker: 'Dateschutz',
  h1: 'Dateschutz',
  ledeSimple: 'Was mit dine Date passiert, zerscht i eifache Wort. De ganz Text chunnt unde.',
  ledeExpert: 'D Richtlinie für d App und die Websyte, und dänn, wie d Websyte si duresetzt.',
  aria: 'Dateschutzerklärig',
  draft: 'Entwurf: De Text isch no nöd vo emne Aawalt prüeft worde. Verbindlich wird di italiänisch Fassig.',
  shortH: 'Churz gseit',
  shortLabels: { notes: 'Dini Notize bliibed bi dir.', sync: 'Sync isch dini Entscheidig.', site: 'Die Websyte speicheret nüt.', host: 'Ei Firma gseht din Bsuech.', ask: 'Du chasch frage.' },
  short: {
    notes: 'Si sind Dateie i dem Ordner, wo du uf dim Handy oder Computer wählsch. D App het kei Konto und schickt eus nüt.',
    sync: 'Nur wänn du en iischaltisch, schickt d App dini Notize, und nur a de Server, wo du iitreit häsch.',
    site: 'Kei Cookies, kei Tracking, nüt uf dim Gerät gspeicheret. De dunkel Modus und Eifach oder Expert bliibed nur gmerkt, solang dä Tab offe isch.',
    host: 'Cloudflare lieferet die Syte uus und gseht drum dini Internetadrässe, wie jede Webhoster.',
    ask: 'Schriib eus, wänn du wotsch wüsse, weli Date mir über dich händ, oder wänn mir si söled korrigiere oder lösche.',
  },
  shortNote: 'Die Zämefassig hilft dir bim Läse vom Text unde; zelle tuet de ganz Text.',
  fullH: 'De ganz Text',
  appH: 'Teil 1: D App Octapse',
  app: 'Octapse sammlet kei Persone-Date, schickt kei und git kei wiiter. D App het kei Konto, kei Analytics, kei Wärbig und kei Absturzbericht. Dini Notize bliibed i dem Ordner, wo du wählsch; Octapse liest und schriibt nur det, plus im eigete lokale Cache und i de Iistellige.',
  appFolder: 'Uf Android liged dini Notize im private App-Speicher oder i eme Ordner, wo du wählsch. Für en Ordner, wo du sälber wählsch, verlangt Android d Bewilligung «Zuegriff uf alli Dateie»; Octapse list und schriibt nur i dem Ordner.',
  appNet: 'Es paar optionali Teil chönd s Internet bruuche, zum Biispiil für d Vorschau vomne Weblink. Jede isch uus, bis du en iischaltisch, und kontaktiert nur Adrässe, wo du erlaubt häsch.',
  siteH: 'Teil 2: Die Websyte',
  donateHtml: 'Wänn du über d {donate} wotsch spände, passiert d Zahlig uf de Syte vom Dienst, wo du wählsch ({services}), nöd da. De Dienst git em Herausgeber wiiter, was du det iigisch, zum Biispiel din Name, dini E-Mail-Adrässe, de Betrag und e allfälligi Nachricht; de Herausgeber bruucht das nur, zum d Zahlig so uufzbewahre, wie s Gsetz es verlangt. Uf de Syte vo jedem Dienst gilt sini eigeti Dateschutzerklärig.',
  siteHtml: 'Die Syte setzt kei Cookies, speicheret nüt uf dim Gerät und ladt nüt vo andere Syte. Cloudflare verarbeitet dini IP-Adrässe, zum d Syte uuszliefere und vor Aagriff z schütze (berächtigts Interesse, DSGVO Art. 6 Abs. 1 lit. f); si wird nur für begränzti Ziit uufbewahrt, wie s d Dateschutzbestimmige vo Cloudflare beschriibed. Übermittlige i d USA stützed sich uf s EU-US Data Privacy Framework.',
  mail: 'Wänn du üs es E-Mail schriibsch, bruuched mir dini Adrässe und dini Nochricht nur, zum dir antworte und s beschribnige Problem z löse (berächtigts Interesse, DSGVO Art. 6 Abs. 1 lit. f). Uf dini Bitt lösched mir si.',
  github: 'Wänn du öppis uf GitHub mäldisch, sind dini Mäldig und din Kontoname det öffentlich, und es gilt d Dateschutzerklärig vo GitHub.',
  bothH: 'Beid Teil',
  controllerHtml: 'Verantwortlich: {controller}, {contact}.',
  rights: 'Du chasch Uuskunft über dini Date verlange, si la korrigiere oder lösche und de Verarbeitig widerspräche. Du chasch dich au bim Garante per la protezione dei dati personali beschwäre.',
  techH: 'Technischi Details',
  techHtml: [
    `Jedi Syte wird mit ${csp} und <code>frame-ancestors 'none'</code> gschickt: De Browser ladt Skripts, Styles, Schrifte, Bilder und Frames nur vo dere Syte.`,
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> schaltet Kamera, Mikrofon und Standort ab.',
    'S Design und d Wahl zwüsche Eifach und Expert sind im <code>window.name</code> vom Tab: kei Cookie, kei <code>localStorage</code> oder <code>sessionStorage</code>, nüt uf d Disk gschribe, weg, wänn de Tab zue gaht.',
    'De Build schlaht fehl, wänn e Syte e Datei vo emne andere Host ladt (<code>scripts/check-budget.mjs</code>); d Syte het kei Analytics- oder Tracking-Skript.',
    'D Biispielordner sind Zip-Dateie, wo mit de Syte baut und vo ihre uusgliferet wärded; eine abelade isch e gwöhnlichi Syte-Aafrag.',
  ],
  changed: 'Zletscht gänderet:',
  slots: { publisher: 'Herausgeber', contact: 'Kontaktadrässe', date: 'Datum' },
  donateLink: 'Spände-Syte',
};

export const legal: LegalText = {
  title: 'Impressum | Octapse',
  description: 'Aagabe zum Herausgeber.',
  kicker: 'Impressum',
  h1: 'Impressum',
  ledeSimple: 'Jedi Websyte muess säge, wer si betriibt. Das sind d Aagabe für Octapse.',
  ledeExpert: 'Aagabe zum Herausgeber nach italiänischem Rächt (D.Lgs. 70/2003, Art. 7).',
  aria: 'Herausgeber',
  draft: 'Entwurf: De Text isch no nöd vo emne Aawalt prüeft worde. Verbindlich wird di italiänisch Fassig (Note legali).',
  labels: { publisher: 'Herausgeber', seat: 'Sitz', address: 'Adrässe', mail: 'E-Mail' },
  slots: { publisher: 'Herausgeber', contact: 'Kontaktadrässe' },
  seat: 'Meran, Südtirol, Italie',
  simpleHtml: 'E Frag zur App, oder öppis lauft nöd? Uf de {support} staht, wie du eus erreichsch. Was mit dine Date passiert, staht uf de {privacy}.',
  expertHtml: 'Dateschutz: {privacy}. Frage und Fehlerbericht: {support}.',
  links: { privacy: 'Dateschutz-Syte', privacyPolicy: 'Dateschutzerklärig', support: 'Hilf', supportPage: 'Hilf-Syte' },
};
