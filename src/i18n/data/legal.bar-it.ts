// South Tyrolean (Südtirolerisch) text of /privacy and /legal (src/i18n/strings/legal.ts), same shape as English.
// Drafted by Claude, not checked by a lawyer; the Italian text is the one meant to become binding.
// Address: informal "du", lower case. Terms and spelling: octapse-translations glossary/bar-IT.md, then src/i18n/GLOSSARY.md.
import type { LegalText, PrivacyText } from '../strings/legal';

const csp = '<code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code>';

export const privacy: PrivacyText = {
  title: 'Datenschutz | Octapse',
  description: 'Wos die Octapse-App und die Website mit Daten tuan.',
  kicker: 'Datenschutz',
  h1: 'Datenschutz',
  ledeSimple: 'Wos mit deine Daten passiert, zerst in einfachen Wörtern. Der vollständige Text kimmp drunter.',
  ledeExpert: 'Die Datenschutzerklärung fir die App und die Website, donoch, wia die Website sie technisch umsetzt.',
  aria: 'Datenschutzerklärung',
  draft: 'Entwurf: Der Text isch no nit va an Anwalt gprüft worn. Verbindlich werd die italienische Fassung sein.',
  shortH: 'Kurz gsogt',
  shortLabels: { notes: 'Deine Notizn bleibn bei dir.', sync: 'Ob du synchronisiersch, entscheidsch du.', site: 'Die Website speichert nix.', host: 'A Unternehmen sieht deinen Besuch.', ask: 'Du konnsch nochfragn.' },
  short: {
    notes: 'Sie sein Dateien in dem Ordner, den du auf deinem Handy oder Computer wählsch. Die App hot koa Konto und schickt ins nix.',
    sync: 'Nur wenn du die Synchronisierung einschaltsch, schickt die App deine Notizn, und nur an den Server, den du eingetragn hosch.',
    site: 'Koane Cookies, koa Tracking, nix auf deinem Gerät gspeichert. Dunkelmodus und Einfach oder Experte bleibn nur gmerkt, solong der Tab offen isch.',
    host: 'Cloudflare liefert die Seiten aus und sieht drum deine Internetadresse, wia jeder Webhoster.',
    ask: 'Schreib ins, wenn du wissn willsch, welche Daten mir iber dich hobn, oder wenn sie berichtigt oder glöscht werdn solln.',
  },
  shortNote: 'Die Zusammenfassung hilft beim Lesn vom Text untn; maßgeblich isch der vollständige Text.',
  fullH: 'Der vollständige Text',
  appH: 'Teil 1: Die Octapse-App',
  app: 'Octapse erhebt koane personenbezogenen Daten, überträgt koane und gibt koane weiter. Es gibt koa Konto, koa Analyse, koa Werbung und koane Absturzberichte. Deine Notizn bleibn in dem Ordner, den du wählsch; Octapse liest und schreibt nur do sowie in seinem lokalen Cache und seinen Einstellungen.',
  appFolder: 'Unter Android liegen deine Notizn im privaten App-Speicher oder in an Ordner, den du wählsch. Fir an selber gewählten Ordner verlangt Android die Berechtigung „Zugriff auf olle Dateien“; Octapse liest und schreibt nur in dem Ordner.',
  appNet: 'A poor optionale Teile kennen des Internet nutzn, zum Beispiel fir die Vorschau van an Weblink. Jeder isch aus, bis du ihn einschaltsch, und kontaktiert lei Adressn, de du erlaubt hosch.',
  siteH: 'Teil 2: Die Website',
  donateHtml: 'Wenn du iber die {donate} spendesch, lauft die Zahlung auf der Website vom Dienst, den du wählsch ({services}), nit do. Der Dienst gibt an den Herausgeber weiter, wos du do eingibsch, etwa deinen Nomen, deine E-Mail-Adresse, den Betrag und a Nachricht; der Herausgeber nutzt die Angaben nur, um die Zahlung so aufzubewahrn, wia es des Gesetz verlangt. Auf der Website va jedem Dienst gilt sei eigene Datenschutzerklärung.',
  siteHtml: 'Die Website setzt koane Cookies, speichert nix auf deinem Gerät und ladt nix va andere Websites. Cloudflare verarbeitet deine IP-Adresse, um Seiten auszuliefern und vor Angriffen zu schützn (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO); sie werd lei fir begrenzte Zeit gspeichert, wia’s die Datenschutzbestimmungen va Cloudflare beschreibn. Übermittlungen in die USA stützn sich auf des EU-US Data Privacy Framework.',
  mail: 'Wenn du ins a E-Mail schreibsch, verwendn mir deine Adress und deine Nochricht lei, um dir z’ontwortn und des beschriebene Problem z’behebn (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Af deine Bitt löschn mir sie.',
  github: 'Wenn du eppes af GitHub meldesch, sein deine Meldung und dei Kontoname dort öffentlich, und es gilt die Datenschutzerklärung va GitHub.',
  bothH: 'Fir beide Teile',
  controllerHtml: 'Verantwortlich: {controller}, {contact}.',
  rights: 'Du konnsch Auskunft iber deine Daten, ihre Berichtigung oder Löschung verlangen und der Verarbeitung widersprechen. Du konnsch dich auch beim Garante per la protezione dei dati personali beschwern, der italienischen Datenschutzbehörde.',
  techH: 'Technische Details',
  techHtml: [
    `Jede Seite werd mit ${csp} und <code>frame-ancestors 'none'</code> gschickt: Der Browser ladt Skripte, Stylesheets, Schriften, Bilder und Frames nur va der Website.`,
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> schaltet Kamera, Mikrofon und Standort ab.',
    'Des Farbschema und die Wahl Einfach/Experte liegn in <code>window.name</code> vom Tab: koa Cookie, koa <code>localStorage</code> oder <code>sessionStorage</code>, nix auf die Festplatte gschriebn, weg, sobald der Tab zuagmocht werd.',
    'Der Build schlagt fehl, wenn a Seite a Datei va an anderen Host ladt (<code>scripts/check-budget.mjs</code>); die Website hot koa Analyse- oder Tracking-Skript.',
    'Beispielordner sein ZIP-Dateien, die mit der Website gbaut und va ihr ausgeliefert werdn; oan herunterzuladn isch a gewöhnlicher Seitenaufruf.',
  ],
  changed: 'Zuletzt gändert:',
  slots: { publisher: 'Herausgeber', contact: 'Kontaktadresse', date: 'Datum' },
  donateLink: 'Spendenseite',
};

export const legal: LegalText = {
  title: 'Impressum | Octapse',
  description: 'Angaben zum Herausgeber.',
  kicker: 'Impressum',
  h1: 'Impressum',
  ledeSimple: 'Jede Website muss sogn, wer sie betreibt. Des sein die Angaben fir Octapse.',
  ledeExpert: 'Angaben zum Herausgeber noch italienischem Recht (D.Lgs. 70/2003, Art. 7).',
  aria: 'Herausgeber',
  draft: 'Entwurf: Der Text isch no nit va an Anwalt gprüft worn. Verbindlich werd die italienische Fassung (Note legali) sein.',
  labels: { publisher: 'Herausgeber', seat: 'Sitz', address: 'Adress', mail: 'E-Mail' },
  slots: { publisher: 'Herausgeber', contact: 'Kontaktadresse' },
  seat: 'Meran, Südtirol, Italien',
  simpleHtml: 'A Frage zur App, oder geat eppes nit? Auf der {support} steht, wia du ins erreichsch. Wos mit deine Daten passiert, steht auf der {privacy}.',
  expertHtml: 'Datenschutz: {privacy}. Fragen und Fehlermeldungen: {support}.',
  links: { privacy: 'Datenschutzseite', privacyPolicy: 'Datenschutzerklärung', support: 'Hilf', supportPage: 'Hilf-Seite' },
};
