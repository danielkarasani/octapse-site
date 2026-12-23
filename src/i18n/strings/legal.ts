// Text of /privacy and /legal (and their /de, /it, /sq and /zh twins). Legal wording: drafted by Claude, not checked by a
// lawyer yet (gates.legalDraft); the Italian text is the one meant to become binding, so a change in meaning goes
// into every language at once. Fields ending in Html hold {placeholders} that the page fills:
// {donate} (link to /donate), {services} (names of the donation services in use),
// {controller} and {contact} (owner values or slots), {privacy} and {support} (links).
import type { Dict } from '../index';
import { privacy as privacy_fr, legal as legal_fr } from '../data/legal.fr';
import { privacy as privacy_es, legal as legal_es } from '../data/legal.es';
import { privacy as privacy_pt, legal as legal_pt } from '../data/legal.pt';
import { privacy as privacy_pl, legal as legal_pl } from '../data/legal.pl';
import { privacy as privacy_cs, legal as legal_cs } from '../data/legal.cs';
import { privacy as privacy_tr, legal as legal_tr } from '../data/legal.tr';
import { privacy as privacy_ja, legal as legal_ja } from '../data/legal.ja';
import { privacy as privacy_ru, legal as legal_ru } from '../data/legal.ru';
import { privacy as privacy_uk, legal as legal_uk } from '../data/legal.uk';
import { privacy as privacy_sr, legal as legal_sr } from '../data/legal.sr';
import { privacy as privacy_hr, legal as legal_hr } from '../data/legal.hr';
import { privacy as privacy_bs, legal as legal_bs } from '../data/legal.bs';
import { privacy as privacy_gsw, legal as legal_gsw } from '../data/legal.gsw';
import { privacy as privacy_barit, legal as legal_barit } from '../data/legal.bar-it';

export type PrivacyText = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  aria: string;
  draft: string;
  shortH: string;
  /** "In short" (Simple only); the sync line shows only with gates.syncBeta. */
  short: { notes: string; sync: string; site: string; host: string; ask: string };
  shortLabels: { notes: string; sync: string; site: string; host: string; ask: string };
  shortNote: string;
  fullH: string;
  appH: string;
  app: string;
  appFolder: string;
  appNet: string;
  siteH: string;
  donateHtml: string;
  siteHtml: string;
  mail: string;
  github: string;
  bothH: string;
  controllerHtml: string;
  rights: string;
  techH: string;
  techHtml: string[];
  changed: string;
  slots: { publisher: string; contact: string; date: string };
  donateLink: string;
};

export type LegalText = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  aria: string;
  draft: string;
  labels: { publisher: string; seat: string; address: string; mail: string };
  slots: { publisher: string; contact: string };
  seat: string; // the town, region and country the publisher is based in
  simpleHtml: string;
  expertHtml: string;
  links: { privacy: string; privacyPolicy: string; support: string; supportPage: string };
};

const csp = '<code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code>';

export const privacy: Dict<PrivacyText> = {
  en: {
    title: 'Privacy | Octapse',
    description: 'What the Octapse app and website do with data.',
    kicker: 'Privacy',
    h1: 'Privacy',
    ledeSimple: 'What happens to your data, in plain words first. The full text follows below.',
    ledeExpert: 'The policy for the app and this website, followed by how the website enforces it.',
    aria: 'Privacy policy',
    draft: 'Draft: this text has not been checked by a lawyer yet. The Italian version will be the binding one.',
    shortH: 'In short',
    shortLabels: { notes: 'Your notes stay with you.', sync: 'Sync is your choice.', site: 'This website keeps nothing.', host: 'One company sees your visit.', ask: 'You can ask.' },
    short: {
      notes: 'They are files in the folder you pick on your phone or computer. The app has no account and sends nothing to us.',
      sync: 'Only if you switch it on does the app send your notes, and only to the server you entered.',
      site: 'No cookies, no tracking, nothing saved on your device. Dark mode and Simple or Expert are remembered only while this tab stays open.',
      host: 'Cloudflare delivers these pages, so it sees your internet address, as any web host does.',
      ask: 'Write to us to find out what data we hold about you, or to have it corrected or deleted.',
    },
    shortNote: 'This summary helps you read the text below; the full text is what counts.',
    fullH: 'The full text',
    appH: 'Part 1: The Octapse app',
    app: 'Octapse does not collect, transmit or share personal data. It has no account, no analytics, no advertising and no crash reporting. Your notes stay in the folder you choose; Octapse reads and writes only there, plus its local cache and settings.',
    appFolder: 'On Android, your notes live in the app’s private storage or in a folder you choose. For a folder you choose, Android asks you to allow “All files access”; Octapse reads and writes only in that folder.',
    appNet: 'Some optional parts can use the internet, for example to show a preview of a web link. Each is off until you switch it on, and contacts only addresses you have allowed.',
    siteH: 'Part 2: This website',
    donateHtml: 'If you choose to donate from the {donate}, the payment happens on the site of the service you pick ({services}), not here. That service passes on to the publisher what you enter there, such as your name, e-mail address, the amount and any message; the publisher uses it only to keep records of the payment as the law requires. Each service’s own privacy policy applies on its site.',
    siteHtml: 'This site sets no cookies, stores nothing on your device and loads nothing from other sites. Cloudflare processes your IP address to deliver pages and protect against attacks (legitimate interest, GDPR Art. 6(1)(f)); it is kept only for a limited time, as Cloudflare’s privacy terms describe. Transfers to the US rely on the EU-US Data Privacy Framework.',
    mail: 'If you write to us by e-mail, we use your address and your message only to answer you and to fix the problem you describe (legitimate interest, GDPR Art. 6(1)(f)). Ask us, and we delete them.',
    github: 'If you report something on GitHub, your report and your account name are public there, and GitHub’s own privacy policy applies.',
    bothH: 'Both parts',
    controllerHtml: 'Controller: {controller}, {contact}.',
    rights: 'You can ask for access, correction or erasure of your data and object to its processing. You can also complain to the Garante per la protezione dei dati personali.',
    techH: 'Technical details',
    techHtml: [
      `Every page is sent with ${csp} and <code>frame-ancestors 'none'</code>: the browser loads scripts, styles, fonts, images and frames from this site only.`,
      '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> turns off camera, microphone and location.',
      'The theme and the Simple/Expert choice live in the tab’s <code>window.name</code>: no cookie, no <code>localStorage</code> or <code>sessionStorage</code>, nothing written to disk, gone when the tab closes.',
      'The build fails if any page loads a file from another host (<code>scripts/check-budget.mjs</code>); the site has no analytics or tracking script.',
      'Example folders are zip files built with the site and served from it; downloading one is an ordinary page request.',
    ],
    changed: 'Last changed:',
    slots: { publisher: 'publisher', contact: 'contact address', date: 'date' },
    donateLink: 'donate page',
  },
  de: {
    title: 'Datenschutz | Octapse',
    description: 'Was die Octapse-App und diese Website mit Daten tun.',
    kicker: 'Datenschutz',
    h1: 'Datenschutz',
    ledeSimple: 'Was mit deinen Daten passiert, zuerst in einfachen Worten. Der vollständige Text folgt darunter.',
    ledeExpert: 'Die Datenschutzerklärung für die App und diese Website, danach, wie die Website sie technisch umsetzt.',
    aria: 'Datenschutzerklärung',
    draft: 'Entwurf: Dieser Text wurde noch nicht anwaltlich geprüft. Verbindlich wird die italienische Fassung sein.',
    shortH: 'Kurz gesagt',
    shortLabels: { notes: 'Deine Notizen bleiben bei dir.', sync: 'Ob du synchronisierst, entscheidest du.', site: 'Diese Website speichert nichts.', host: 'Ein Unternehmen sieht deinen Besuch.', ask: 'Du kannst nachfragen.' },
    short: {
      notes: 'Sie sind Dateien in dem Ordner, den du auf deinem Handy oder Computer wählst. Die App hat kein Konto und schickt uns nichts.',
      sync: 'Nur wenn du die Synchronisierung einschaltest, sendet die App deine Notizen, und nur an den Server, den du eingetragen hast.',
      site: 'Keine Cookies, kein Tracking, nichts auf deinem Gerät gespeichert. Dunkelmodus und Einfach oder Experte bleiben nur gemerkt, solange dieser Tab offen ist.',
      host: 'Cloudflare liefert diese Seiten aus und sieht deshalb deine Internetadresse, wie jeder Webhoster.',
      ask: 'Schreib uns, wenn du wissen willst, welche Daten wir über dich haben, oder wenn sie berichtigt oder gelöscht werden sollen.',
    },
    shortNote: 'Diese Zusammenfassung hilft beim Lesen des Textes unten; maßgeblich ist der vollständige Text.',
    fullH: 'Der vollständige Text',
    appH: 'Teil 1: Die Octapse-App',
    app: 'Octapse erhebt keine personenbezogenen Daten, überträgt keine und gibt keine weiter. Es gibt kein Konto, keine Analyse, keine Werbung und keine Absturzberichte. Deine Notizen bleiben in dem Ordner, den du wählst; Octapse liest und schreibt nur dort sowie in seinem lokalen Cache und seinen Einstellungen.',
    appFolder: 'Unter Android liegen deine Notizen im privaten App-Speicher oder in einem Ordner, den du wählst. Für einen selbst gewählten Ordner verlangt Android die Berechtigung „Zugriff auf alle Dateien“; Octapse liest und schreibt nur in diesem Ordner.',
    appNet: 'Einige optionale Teile können das Internet nutzen, zum Beispiel für die Vorschau eines Weblinks. Jeder ist aus, bis du ihn einschaltest, und kontaktiert nur Adressen, die du erlaubt hast.',
    siteH: 'Teil 2: Diese Website',
    donateHtml: 'Wenn du über die {donate} spendest, findet die Zahlung auf der Website des Dienstes statt, den du wählst ({services}), nicht hier. Dieser Dienst gibt an den Herausgeber weiter, was du dort eingibst, etwa deinen Namen, deine E-Mail-Adresse, den Betrag und eine Nachricht; der Herausgeber nutzt diese Angaben nur, um die Zahlung so aufzubewahren, wie es das Gesetz verlangt. Auf der Website jedes Dienstes gilt dessen eigene Datenschutzerklärung.',
    siteHtml: 'Diese Website setzt keine Cookies, speichert nichts auf deinem Gerät und lädt nichts von anderen Websites. Cloudflare verarbeitet deine IP-Adresse, um Seiten auszuliefern und vor Angriffen zu schützen (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO); sie wird nur für begrenzte Zeit gespeichert, wie es Cloudflares Datenschutzbestimmungen beschreiben. Übermittlungen in die USA stützen sich auf das EU-US Data Privacy Framework.',
    mail: 'Wenn du uns eine E-Mail schreibst, verwenden wir deine Adresse und deine Nachricht nur, um dir zu antworten und das beschriebene Problem zu beheben (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Auf deine Bitte löschen wir sie.',
    github: 'Wenn du etwas auf GitHub meldest, sind deine Meldung und dein Kontoname dort öffentlich, und es gilt die Datenschutzerklärung von GitHub.',
    bothH: 'Für beide Teile',
    controllerHtml: 'Verantwortlich: {controller}, {contact}.',
    rights: 'Du kannst Auskunft über deine Daten, ihre Berichtigung oder Löschung verlangen und der Verarbeitung widersprechen. Du kannst dich auch beim Garante per la protezione dei dati personali beschweren, der italienischen Datenschutzbehörde.',
    techH: 'Technische Details',
    techHtml: [
      `Jede Seite wird mit ${csp} und <code>frame-ancestors 'none'</code> gesendet: Der Browser lädt Skripte, Stylesheets, Schriften, Bilder und Frames nur von dieser Website.`,
      '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> schaltet Kamera, Mikrofon und Standort ab.',
      'Das Farbschema und die Wahl Einfach/Experte liegen in <code>window.name</code> des Tabs: kein Cookie, kein <code>localStorage</code> oder <code>sessionStorage</code>, nichts auf die Festplatte geschrieben, weg, sobald der Tab geschlossen wird.',
      'Der Build schlägt fehl, wenn eine Seite eine Datei von einem anderen Host lädt (<code>scripts/check-budget.mjs</code>); die Website hat kein Analyse- oder Tracking-Skript.',
      'Beispielordner sind ZIP-Dateien, die mit der Website gebaut und von ihr ausgeliefert werden; einen herunterzuladen ist ein gewöhnlicher Seitenaufruf.',
    ],
    changed: 'Zuletzt geändert:',
    slots: { publisher: 'Herausgeber', contact: 'Kontaktadresse', date: 'Datum' },
    donateLink: 'Spendenseite',
  },
  it: {
    title: 'Privacy | Octapse',
    description: 'Cosa fanno con i dati l’app Octapse e questo sito.',
    kicker: 'Privacy',
    h1: 'Privacy',
    ledeSimple: 'Cosa succede ai tuoi dati, prima in parole semplici. Il testo completo segue qui sotto.',
    ledeExpert: 'L’informativa per l’app e per questo sito, seguita da come il sito la applica tecnicamente.',
    aria: 'Informativa sulla privacy',
    draft: 'Bozza: questo testo non è ancora stato controllato da un avvocato. Questa versione italiana sarà quella vincolante.',
    shortH: 'In breve',
    shortLabels: { notes: 'Le tue note restano con te.', sync: 'La sincronizzazione la scegli tu.', site: 'Questo sito non conserva nulla.', host: 'Un’azienda vede la tua visita.', ask: 'Puoi chiedere.' },
    short: {
      notes: 'Sono file nella cartella che scegli sul telefono o sul computer. L’app non ha un account e non ci invia nulla.',
      sync: 'Solo se la attivi l’app invia le tue note, e solo al server che hai indicato.',
      site: 'Niente cookie, niente tracciamento, nulla salvato sul tuo dispositivo. Tema scuro e Semplice o Esperto vengono ricordati solo finché questa scheda resta aperta.',
      host: 'Cloudflare consegna queste pagine, quindi vede il tuo indirizzo internet, come qualsiasi hosting.',
      ask: 'Scrivici per sapere quali dati abbiamo su di te, o per farli correggere o cancellare.',
    },
    shortNote: 'Questo riassunto aiuta a leggere il testo qui sotto; fa fede il testo completo.',
    fullH: 'Il testo completo',
    appH: 'Parte 1: l’app Octapse',
    app: 'Octapse non raccoglie, non trasmette e non condivide dati personali. Non ha account, analisi, pubblicità né segnalazioni di arresti anomali. Le tue note restano nella cartella che scegli; Octapse legge e scrive solo lì, oltre che nella propria cache locale e nelle impostazioni.',
    appFolder: 'Su Android le tue note stanno nell’archiviazione privata dell’app oppure in una cartella che scegli. Per una cartella scelta da te, Android richiede l’autorizzazione «Accesso a tutti i file»; Octapse legge e scrive solo in quella cartella.',
    appNet: 'Alcune parti facoltative possono usare internet, per esempio per mostrare l’anteprima di un link. Ognuna è disattivata finché non la attivi e contatta solo indirizzi che hai consentito.',
    siteH: 'Parte 2: questo sito',
    donateHtml: 'Se scegli di donare dalla {donate}, il pagamento avviene sul sito del servizio che scegli ({services}), non qui. Quel servizio trasmette a chi pubblica Octapse ciò che inserisci lì, come nome, indirizzo e-mail, importo ed eventuale messaggio; chi pubblica Octapse li usa solo per conservare la registrazione del pagamento come richiesto dalla legge. Sul sito di ciascun servizio vale la sua informativa sulla privacy.',
    siteHtml: 'Questo sito non imposta cookie, non salva nulla sul tuo dispositivo e non carica nulla da altri siti. Cloudflare tratta il tuo indirizzo IP per consegnare le pagine e proteggerle dagli attacchi (legittimo interesse, art. 6, par. 1, lett. f) del GDPR); è conservato solo per un periodo limitato, come descritto nei termini sulla privacy di Cloudflare. I trasferimenti verso gli Stati Uniti si basano sul Data Privacy Framework UE-USA.',
    mail: 'Se ci scrivi per e-mail, usiamo il tuo indirizzo e il tuo messaggio solo per risponderti e risolvere il problema descritto (legittimo interesse, art. 6, par. 1, lett. f) del GDPR). Se lo chiedi, li cancelliamo.',
    github: 'Se segnali qualcosa su GitHub, la segnalazione e il nome del tuo account sono pubblici e vale l’informativa sulla privacy di GitHub.',
    bothH: 'Per entrambe le parti',
    controllerHtml: 'Titolare del trattamento: {controller}, {contact}.',
    rights: 'Puoi chiedere l’accesso ai tuoi dati, la loro rettifica o cancellazione e opporti al loro trattamento. Puoi anche presentare reclamo al Garante per la protezione dei dati personali.',
    techH: 'Dettagli tecnici',
    techHtml: [
      `Ogni pagina viene inviata con ${csp} e <code>frame-ancestors 'none'</code>: il browser carica script, fogli di stile, caratteri, immagini e frame solo da questo sito.`,
      '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> disattiva fotocamera, microfono e posizione.',
      'Il tema e la scelta Semplice/Esperto stanno in <code>window.name</code> della scheda: niente cookie, niente <code>localStorage</code> o <code>sessionStorage</code>, nulla scritto su disco, spariscono quando chiudi la scheda.',
      'La build fallisce se una pagina carica un file da un altro host (<code>scripts/check-budget.mjs</code>); il sito non ha script di analisi o di tracciamento.',
      'Le cartelle di esempio sono file zip creati insieme al sito e serviti da esso; scaricarne una è una normale richiesta di pagina.',
    ],
    changed: 'Ultima modifica:',
    slots: { publisher: 'titolare', contact: 'indirizzo di contatto', date: 'data' },
    donateLink: 'pagina delle donazioni',
  },
  sq: {
    title: 'Privatësia | Octapse',
    description: 'Çfarë bëjnë me të dhënat aplikacioni Octapse dhe ky sajt.',
    kicker: 'Privatësia',
    h1: 'Privatësia',
    ledeSimple: 'Çfarë ndodh me të dhënat tuaja, fillimisht me fjalë të thjeshta. Teksti i plotë vijon më poshtë.',
    ledeExpert: 'Politika e privatësisë për aplikacionin dhe për këtë sajt, e ndjekur nga mënyra si sajti e zbaton atë teknikisht.',
    aria: 'Politika e privatësisë',
    draft: 'Version paraprak: ky tekst nuk është kontrolluar ende nga një avokat. Versioni në italisht do të jetë ai detyrues.',
    shortH: 'Shkurt',
    shortLabels: { notes: 'Shënimet tuaja mbeten te ju.', sync: 'Sinkronizimi është zgjedhja juaj.', site: 'Ky sajt nuk ruan asgjë.', host: 'Një kompani e sheh vizitën tuaj.', ask: 'Mund të pyesni.' },
    short: {
      notes: 'Janë skedarë në dosjen që zgjidhni në telefonin ose kompjuterin tuaj. Aplikacioni nuk ka llogari dhe nuk na dërgon asgjë.',
      sync: 'Vetëm nëse e aktivizoni sinkronizimin, aplikacioni i dërgon shënimet tuaja, dhe vetëm te serveri që keni dhënë.',
      site: 'Pa cookies, pa gjurmim, asgjë e ruajtur në pajisjen tuaj. Tema e errët dhe zgjedhja „E thjeshtë“ ose „Ekspert“ mbahen mend vetëm sa kohë që kjo skedë mbetet e hapur.',
      host: 'Cloudflare i shpërndan këto faqe, prandaj e sheh adresën tuaj të internetit, si çdo shërbim strehimi uebi.',
      ask: 'Na shkruani për të mësuar çfarë të dhënash kemi për ju, ose për t’i korrigjuar apo fshirë ato.',
    },
    shortNote: 'Kjo përmbledhje ju ndihmon të lexoni tekstin më poshtë; vlen teksti i plotë.',
    fullH: 'Teksti i plotë',
    appH: 'Pjesa 1: Aplikacioni Octapse',
    app: 'Octapse nuk mbledh, nuk transmeton dhe nuk ndan të dhëna personale. Nuk ka as llogari, as analitikë, as reklama, as raportim të ndërprerjeve. Shënimet tuaja mbeten në dosjen që zgjidhni; Octapse lexon dhe shkruan vetëm aty, si dhe në memorien e vet lokale të përkohshme (cache) dhe në cilësimet e veta.',
    appFolder: 'Në Android, shënimet tuaja ruhen në hapësirën private të aplikacionit ose në një dosje që zgjidhni. Për një dosje që zgjidhni vetë, Android-i kërkon lejen „Qasje te të gjithë skedarët“; Octapse lexon dhe shkruan vetëm në atë dosje.',
    appNet: 'Disa pjesë opsionale mund të përdorin internetin, për shembull për të shfaqur parapamjen e një lidhjeje uebi. Secila është e çaktivizuar derisa ta aktivizoni dhe kontakton vetëm adresat që keni lejuar.',
    siteH: 'Pjesa 2: Ky sajt',
    donateHtml: 'Nëse zgjidhni të dhuroni nga {donate}, pagesa bëhet në sajtin e shërbimit që zgjidhni ({services}), jo këtu. Ai shërbim i përcjell botuesit atë që shkruani aty, si emrin tuaj, adresën e e-mailit, shumën dhe mesazhin, nëse ka; botuesi i përdor këto vetëm për të mbajtur regjistrimet e pagesës, siç e kërkon ligji. Në sajtin e çdo shërbimi zbatohet politika e vet e privatësisë.',
    siteHtml: 'Ky sajt nuk vendos cookies, nuk ruan asgjë në pajisjen tuaj dhe nuk ngarkon asgjë nga sajte të tjera. Cloudflare përpunon adresën tuaj IP për të shpërndarë faqet dhe për t’i mbrojtur nga sulmet (interes legjitim, neni 6(1)(f) i Rregullores së Përgjithshme për Mbrojtjen e të Dhënave, GDPR); ajo ruhet vetëm për një kohë të kufizuar, siç përshkruhet në kushtet e privatësisë të Cloudflare. Transferimet në SHBA mbështeten në kuadrin EU-US Data Privacy Framework.',
    mail: 'Nëse na shkruani me e-mail, adresën dhe mesazhin tuaj i përdorim vetëm për t’ju përgjigjur dhe për të zgjidhur problemin që përshkruani (interes legjitim, neni 6(1)(f) i GDPR). Nëse e kërkoni, i fshijmë.',
    github: 'Nëse raportoni diçka në GitHub, raporti dhe emri i llogarisë suaj janë publikë atje dhe vlen politika e privatësisë e GitHub.',
    bothH: 'Për të dyja pjesët',
    controllerHtml: 'Kontrolluesi i të dhënave: {controller}, {contact}.',
    rights: 'Mund të kërkoni qasje në të dhënat tuaja, korrigjimin ose fshirjen e tyre, dhe mund të kundërshtoni përpunimin e tyre. Mund të paraqisni gjithashtu ankesë te Garante per la protezione dei dati personali, autoriteti italian për mbrojtjen e të dhënave.',
    techH: 'Detaje teknike',
    techHtml: [
      `Çdo faqe dërgohet me ${csp} dhe <code>frame-ancestors 'none'</code>: shfletuesi ngarkon skripte, fletë stili, fonte, figura dhe korniza vetëm nga ky sajt.`,
      '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> çaktivizon kamerën, mikrofonin dhe vendndodhjen.',
      'Tema dhe zgjedhja „E thjeshtë“/„Ekspert“ ruhen në <code>window.name</code> të skedës: asnjë cookie, asnjë <code>localStorage</code> ose <code>sessionStorage</code>, asgjë e shkruar në disk, zhduken kur mbyllet skeda.',
      'Ndërtimi (build) dështon nëse ndonjë faqe ngarkon një skedar nga një host tjetër (<code>scripts/check-budget.mjs</code>); sajti nuk ka asnjë skript analitike ose gjurmimi.',
      'Dosjet shembull janë skedarë zip të ndërtuar bashkë me sajtin dhe të shërbyer prej tij; shkarkimi i njërës është një kërkesë e zakonshme faqeje.',
    ],
    changed: 'Ndryshuar së fundi:',
    slots: { publisher: 'botuesi', contact: 'adresa e kontaktit', date: 'data' },
    donateLink: 'faqja e dhurimeve',
  },
  zh: {
    title: '隐私 | Octapse',
    description: 'Octapse 应用和本网站如何处理数据。',
    kicker: '隐私',
    h1: '隐私',
    ledeSimple: '你的数据会怎样，先用简单的话说明。完整文本在下面。',
    ledeExpert: '适用于应用和本网站的隐私政策，以及本网站在技术上如何落实它。',
    aria: '隐私政策',
    draft: '草稿：本文本尚未经过律师审核。具有约束力的将是意大利语版本。',
    shortH: '简要说明',
    shortLabels: { notes: '你的笔记留在你身边。', sync: '是否同步由你决定。', site: '本网站不保存任何内容。', host: '有一家公司能看到你的访问。', ask: '你可以询问。' },
    short: {
      notes: '它们是你在手机或电脑上所选文件夹里的文件。应用没有账号，也不向我们发送任何内容。',
      sync: '只有在你开启同步后，应用才会发送你的笔记，而且只发送到你填写的服务器。',
      site: '没有 Cookie，没有跟踪，不在你的设备上保存任何东西。深色模式以及“简单”或“专家”的选择，只在这个标签页打开期间被记住。',
      host: 'Cloudflare 负责传送这些页面，因此和任何网站托管商一样，它能看到你的网络地址。',
      ask: '写信给我们，可以了解我们持有你的哪些数据，或要求更正、删除这些数据。',
    },
    shortNote: '这段摘要帮助你阅读下面的文本；以完整文本为准。',
    fullH: '完整文本',
    appH: '第 1 部分：Octapse 应用',
    app: 'Octapse 不收集、不传输、也不共享个人数据。它没有账号，没有分析统计，没有广告，也没有崩溃报告。你的笔记保存在你选择的文件夹里；Octapse 只在那里读写，此外只读写它的本地缓存和设置。',
    appFolder: '在 Android 上，你的笔记保存在应用私有存储中，或保存在你选择的文件夹里。若使用你选择的文件夹，Android 会要求授予“所有文件访问权限”；Octapse 只在该文件夹中读写。',
    appNet: '某些可选部分可以使用互联网，例如显示网页链接的预览。每一项在你开启之前都是关闭的，并且只联系你允许的地址。',
    siteH: '第 2 部分：本网站',
    donateHtml: '如果你选择通过{donate}捐助，付款在你所选服务（{services}）的网站上完成，而不是在这里。该服务会把你在那里填写的内容转交给发布者，例如你的姓名、电子邮件地址、金额和留言；发布者仅将这些信息用于按法律要求保存付款记录。在各服务的网站上，适用其各自的隐私政策。',
    siteHtml: '本网站不设置 Cookie，不在你的设备上存储任何内容，也不从其他网站加载任何内容。Cloudflare 处理你的 IP 地址，用于传送页面和防范攻击（正当利益，《通用数据保护条例》（GDPR）第 6 条第 1 款 (f) 项）；仅在有限时间内保存，具体见 Cloudflare 的隐私条款。向美国的传输依据欧盟-美国数据隐私框架（EU-US Data Privacy Framework）。',
    mail: '如果你给我们发电子邮件，我们只会用你的地址和邮件内容来回复你并解决你描述的问题（正当利益，GDPR 第 6 条第 1 款 (f) 项）。你提出要求后，我们会将其删除。',
    github: '如果你在 GitHub 上提交反馈，你的反馈和账号名在那里是公开的，并适用 GitHub 自己的隐私政策。',
    bothH: '适用于两个部分',
    controllerHtml: '数据控制者：{controller}，{contact}。',
    rights: '你可以要求查阅、更正或删除你的数据，并可以反对对其进行处理。你也可以向 Garante per la protezione dei dati personali（意大利数据保护机构）投诉。',
    techH: '技术细节',
    techHtml: [
      `每个页面发送时都带有 ${csp.replace('</code>, <code>', '</code>、<code>')} 和 <code>frame-ancestors 'none'</code>：浏览器只从本网站加载脚本、样式、字体、图片和框架。`,
      '<code>Referrer-Policy: no-referrer</code>；<code>Permissions-Policy</code> 关闭摄像头、麦克风和位置。',
      '主题和“简单/专家”的选择保存在标签页的 <code>window.name</code> 中：没有 Cookie，没有 <code>localStorage</code> 或 <code>sessionStorage</code>，不向磁盘写入任何内容，标签页关闭后即消失。',
      '如果任何页面从其他主机加载文件，构建就会失败（<code>scripts/check-budget.mjs</code>）；本网站没有分析统计或跟踪脚本。',
      '示例文件夹是随网站一起构建、由网站本身提供的 ZIP 文件；下载一个示例文件夹就是一次普通的页面请求。',
    ],
    changed: '最后修改：',
    slots: { publisher: '发布者', contact: '联系地址', date: '日期' },
    donateLink: '捐助页面',
  },
  fr: privacy_fr,
  es: privacy_es,
  pt: privacy_pt,
  pl: privacy_pl,
  cs: privacy_cs,
  tr: privacy_tr,
  ja: privacy_ja,
  ru: privacy_ru,
  uk: privacy_uk,
  sr: privacy_sr,
  hr: privacy_hr,
  bs: privacy_bs,
  gsw: privacy_gsw,
  'bar-it': privacy_barit,
};

export const legal: Dict<LegalText> = {
  en: {
    title: 'Legal notice | Octapse',
    description: 'Publisher details.',
    kicker: 'Legal notice',
    h1: 'Legal notice',
    ledeSimple: 'Every website has to say who runs it. These are the details for Octapse.',
    ledeExpert: 'Publisher information required by Italian law (D.Lgs. 70/2003, art. 7).',
    aria: 'Publisher',
    draft: 'Draft: this text has not been checked by a lawyer yet. The Italian version (Note legali) will be the binding one.',
    labels: { publisher: 'Publisher', seat: 'Based in', address: 'Registered address', mail: 'E-mail' },
    slots: { publisher: 'publisher', contact: 'contact address' },
    seat: 'Merano, South Tyrol, Italy',
    simpleHtml: 'A question about the app, or something that does not work? The {support} says how to reach us. What happens to your data is on the {privacy}.',
    expertHtml: 'Data protection: {privacy}. Questions and bug reports: {support}.',
    links: { privacy: 'privacy page', privacyPolicy: 'privacy policy', support: 'help', supportPage: 'help page' },
  },
  de: {
    title: 'Impressum | Octapse',
    description: 'Angaben zum Herausgeber.',
    kicker: 'Impressum',
    h1: 'Impressum',
    ledeSimple: 'Jede Website muss sagen, wer sie betreibt. Das sind die Angaben für Octapse.',
    ledeExpert: 'Angaben zum Herausgeber nach italienischem Recht (D.Lgs. 70/2003, Art. 7).',
    aria: 'Herausgeber',
    draft: 'Entwurf: Dieser Text wurde noch nicht anwaltlich geprüft. Verbindlich wird die italienische Fassung (Note legali) sein.',
    labels: { publisher: 'Herausgeber', seat: 'Sitz', address: 'Anschrift', mail: 'E-Mail' },
    slots: { publisher: 'Herausgeber', contact: 'Kontaktadresse' },
    seat: 'Meran, Südtirol, Italien',
    simpleHtml: 'Eine Frage zur App, oder funktioniert etwas nicht? Auf der {support} steht, wie du uns erreichst. Was mit deinen Daten passiert, steht auf der {privacy}.',
    expertHtml: 'Datenschutz: {privacy}. Fragen und Fehlermeldungen: {support}.',
    links: { privacy: 'Datenschutzseite', privacyPolicy: 'Datenschutzerklärung', support: 'Hilfe', supportPage: 'Hilfeseite' },
  },
  it: {
    title: 'Note legali | Octapse',
    description: 'Dati di chi pubblica il sito.',
    kicker: 'Note legali',
    h1: 'Note legali',
    ledeSimple: 'Ogni sito deve dire chi lo gestisce. Questi sono i dati per Octapse.',
    ledeExpert: 'Informazioni su chi pubblica il sito, richieste dalla legge italiana (D.Lgs. 70/2003, art. 7).',
    aria: 'Titolare del sito',
    draft: 'Bozza: questo testo non è ancora stato controllato da un avvocato. Questa versione italiana sarà quella vincolante.',
    labels: { publisher: 'Titolare del sito', seat: 'Sede', address: 'Indirizzo', mail: 'E-mail' },
    slots: { publisher: 'titolare', contact: 'indirizzo di contatto' },
    seat: 'Merano, Alto Adige, Italia',
    simpleHtml: 'Hai una domanda sull’app, o qualcosa non funziona? La {support} spiega come raggiungerci. Cosa succede ai tuoi dati è scritto nella {privacy}.',
    expertHtml: 'Protezione dei dati: {privacy}. Domande e segnalazioni di errori: {support}.',
    links: { privacy: 'pagina sulla privacy', privacyPolicy: 'informativa sulla privacy', support: 'aiuto', supportPage: 'pagina di aiuto' },
  },
  sq: {
    title: 'Njoftim ligjor | Octapse',
    description: 'Të dhënat për botuesin e sajtit.',
    kicker: 'Njoftim ligjor',
    h1: 'Njoftim ligjor',
    ledeSimple: 'Çdo sajt duhet të thotë kush e drejton. Këto janë të dhënat për Octapse.',
    ledeExpert: 'Informacioni për botuesin që kërkon ligji italian (D.Lgs. 70/2003, neni 7).',
    aria: 'Botuesi',
    draft: 'Version paraprak: ky tekst nuk është kontrolluar ende nga një avokat. Versioni në italisht (Note legali) do të jetë ai detyrues.',
    labels: { publisher: 'Botuesi', seat: 'Me qendër në', address: 'Adresa', mail: 'E-mail' },
    slots: { publisher: 'botuesi', contact: 'adresa e kontaktit' },
    seat: 'Merano, Tiroli i Jugut, Itali',
    simpleHtml: 'Keni një pyetje për aplikacionin, apo diçka nuk punon? Në {support} shpjegohet si të na kontaktoni. Çfarë ndodh me të dhënat tuaja, e gjeni në {privacy}.',
    expertHtml: 'Mbrojtja e të dhënave: {privacy}. Pyetje dhe njoftime gabimesh: {support}.',
    links: { privacy: 'faqen e privatësisë', privacyPolicy: 'politika e privatësisë', support: 'ndihma', supportPage: 'faqen e ndihmës' },
  },
  zh: {
    title: '法律声明 | Octapse',
    description: '发布者信息。',
    kicker: '法律声明',
    h1: '法律声明',
    ledeSimple: '每个网站都必须说明由谁运营。以下是 Octapse 的相关信息。',
    ledeExpert: '依据意大利法律（D.Lgs. 70/2003，第 7 条）须提供的发布者信息。',
    aria: '发布者',
    draft: '草稿：本文本尚未经过律师审核。具有约束力的将是意大利语版本（Note legali）。',
    labels: { publisher: '发布者', seat: '所在地', address: '注册地址', mail: '电子邮件' },
    slots: { publisher: '发布者', contact: '联系地址' },
    seat: '意大利南蒂罗尔梅拉诺',
    simpleHtml: '对应用有疑问，或者有东西不能用？{support}说明了如何联系我们。你的数据会怎样，请看{privacy}。',
    expertHtml: '数据保护：{privacy}。问题与错误报告：{support}。',
    links: { privacy: '隐私页面', privacyPolicy: '隐私政策', support: '帮助', supportPage: '帮助页面' },
  },
  fr: legal_fr,
  es: legal_es,
  pt: legal_pt,
  pl: legal_pl,
  cs: legal_cs,
  tr: legal_tr,
  ja: legal_ja,
  ru: legal_ru,
  uk: legal_uk,
  sr: legal_sr,
  hr: legal_hr,
  bs: legal_bs,
  gsw: legal_gsw,
  'bar-it': legal_barit,
};
