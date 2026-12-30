// Strings of /download and <DownloadCards /> in every language (src/i18n/index.ts). English file notes, platform
// summaries and the store note come from src/data/releases.json; German, Italian, Albanian and Chinese repeat them here, keyed the same.
// Fields ending in Html may hold <code>, <b> and <a>; they are rendered with set:html.
import type { Dict } from '../index';
import { download as download_fr, foldersLink as foldersLink_fr } from '../data/download.fr';
import { download as download_es, foldersLink as foldersLink_es } from '../data/download.es';
import { download as download_pt, foldersLink as foldersLink_pt } from '../data/download.pt';
import { download as download_pl, foldersLink as foldersLink_pl } from '../data/download.pl';
import { download as download_cs, foldersLink as foldersLink_cs } from '../data/download.cs';
import { download as download_tr, foldersLink as foldersLink_tr } from '../data/download.tr';
import { download as download_ja, foldersLink as foldersLink_ja } from '../data/download.ja';
import { download as download_ru, foldersLink as foldersLink_ru } from '../data/download.ru';
import { download as download_uk, foldersLink as foldersLink_uk } from '../data/download.uk';
import { download as download_sr, foldersLink as foldersLink_sr } from '../data/download.sr';
import { download as download_hr, foldersLink as foldersLink_hr } from '../data/download.hr';
import { download as download_bs, foldersLink as foldersLink_bs } from '../data/download.bs';
import { download as download_gsw, foldersLink as foldersLink_gsw } from '../data/download.gsw';
import { download as download_barit, foldersLink as foldersLink_barit } from '../data/download.bar-it';

export type Download = {
  title: string; // {where} = the platforms
  titlePlanned: string; // the title before the first public release: no "Download"
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  platformsH: string;
  noticeSimple: string;
  noticeExpert: string;
  pickH: string;
  androidHtml: string; // followed by storeLive or storeSoon
  storeLive: string;
  storeSoon: string;
  linuxHtml: string;
  elseLabel: string;
  needLinux: string; // on the Linux card
  newsHtml: string; // {feed}, {repo}; shown until the first public release
  newsLinks: { feed: string; repo: string };
  afterHtml: string; // {folders} = link to the example folders
  checkSimpleH: string;
  checkExpertH: string;
  checkSimpleHtml: string;
  checkExpertHtml: string; // {sums} = optional link to SHA256SUMS
  notes: string; // "Release notes"
  notesFor: string; // " for v0.1.1": {tag}
  endHeadline: string;
  endSub: string;
  endSimpleHeadline: string;
  endSimpleSub: string;
  endPrimary: string;
  endSecondary: string;
  // <DownloadCards />
  status: Record<'available' | 'later' | 'planned', string>;
  /** Shown only on the card of the visitor's own system (core.ts adds .here). */
  yours: string;
  laterSimple: string;
  laterExpert: string;
  macNotYet: string; // what the linked release does not have on macOS; remove a part once the Mac app has it
  firstStart: Record<string, string>; // what the system asks at the first start, keyed by platform id
  minAndroid: string; // {v}
  plain: Record<string, string>; // Simple file notes, keyed by file label
  fileNotes: Record<string, string>; // Expert file notes (English: releases.json)
  summaries: Record<string, string>; // platform summaries (English: releases.json)
  storeNotes: Record<string, string>; // store notes keyed by platform id (English: releases.json)
  getOn: string; // {store}
  follow: string;
};

export const download: Dict<Download> = {
  en: {
    title: 'Download Octapse for {where}',
    titlePlanned: 'Octapse for {where}',
    description: 'Get Octapse for {where}. Notes stay plain Markdown files in a folder you choose.',
    kicker: 'Download',
    h1: 'Download Octapse',
    ledeSimple: 'Pick your device below. Your notes stay in a folder you choose.',
    ledeExpert: 'One app for each platform. Your notes stay in a folder you choose.',
    platformsH: 'Platforms',
    noticeSimple: 'Not ready yet: the download buttons appear here with the first public version. Until then, this page shows what will be offered.',
    noticeExpert: 'Pre-release preview: direct package links and SHA-256 checksums will go live with the first public v0.1.1 release.',
    needLinux: 'Needs a 64-bit PC (x86-64) with Ubuntu 22.04, Debian 12 or newer, or a current Fedora.',
    newsHtml: 'Want to know when it is ready? Follow the {feed} in a news reader, or choose Watch at the {repo}. No e-mail address needed here.',
    newsLinks: { feed: 'news feed', repo: 'download repository on GitHub' },
    pickH: 'Not sure which one you need?',
    androidHtml: '<b>Android phone or tablet:</b> take the <code>.apk</code> file and open it on your device (Android asks once whether to allow it)',
    storeLive: ', or get Octapse from Google Play.',
    storeSoon: '. Octapse is also coming to Google Play.',
    linuxHtml: '<b>Computer with Linux:</b> Fedora takes the <code>.rpm</code>, Ubuntu and Debian take the <code>.deb</code>. Not sure which Linux you have? Take the <code>.AppImage</code>: one file you start directly, without installing.',
    elseLabel: 'Something else:',
    afterHtml: '<b>After installing:</b> open Octapse and pick a folder for your notes, or make a new one. You can also start from one of the {folders}.',
    checkSimpleH: 'Optional: make sure a file is genuine',
    checkExpertH: 'How to check a download',
    checkSimpleHtml: 'Each file comes with a long code, its checksum. If your file’s code matches the published one, the file arrived complete and unchanged. Most people can skip this; switch to <strong>Expert</strong> at the top for the steps.',
    checkExpertHtml: "Compare the file's SHA-256 with the one listed in <code>SHA256SUMS</code>{sums}. On Linux: <code>sha256sum file</code>.",
    notes: 'Release notes',
    notesFor: ' for {tag}',
    endHeadline: 'Already have Markdown notes?',
    endSub: 'Point Octapse at any existing folder without converting or importing files.',
    endSimpleHeadline: 'Already keep notes in a folder?',
    endSimpleSub: 'Open the folder you already have. Nothing is converted, and nothing is moved.',
    endPrimary: 'Try live demo',
    endSecondary: 'How to switch',
    status: { available: 'Available', later: 'Soon', planned: 'Soon' },
    yours: 'Your device',
    laterSimple: 'Windows 10 and 11, once it has been tested on real computers.',
    laterExpert: 'Windows 10 and 11, once it passes its first-start check on real machines.',
    macNotYet: 'Not on the Mac yet: reminders, sound recording, the app lock, and opening a note from the Finder.',
    firstStart: {
      android: 'Notes in the app’s private storage are deleted when you uninstall Octapse. Choose another folder for notes you want to keep.',
      windows: 'The installer is not signed, so Windows may show a warning before it runs.',
      macos: 'macOS blocks the first start, because Octapse is not registered with Apple. Open it once and close the message. Then open System Settings › Privacy & Security, scroll down and choose “Open Anyway”.',
    },
    minAndroid: 'Android {v} or newer.',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'if unsure', '.apk': 'phone or tablet', '.exe': 'installer', '.dmg': 'Mac' },
    fileNotes: {},
    summaries: {},
    storeNotes: {},
    getOn: 'Get it on {store}',
    follow: 'Follow new releases',
  },
  de: {
    title: 'Octapse für {where} herunterladen',
    titlePlanned: 'Octapse für {where}',
    description: 'Octapse für {where}. Notizen bleiben einfache Markdown-Dateien in einem Ordner deiner Wahl.',
    kicker: 'Download',
    h1: 'Octapse herunterladen',
    ledeSimple: 'Wähle unten dein Gerät. Deine Notizen bleiben in einem Ordner, den du aussuchst.',
    ledeExpert: 'Eine App pro Plattform. Deine Notizen bleiben in einem Ordner deiner Wahl.',
    platformsH: 'Plattformen',
    noticeSimple: 'Noch nicht so weit: Die Download-Knöpfe erscheinen hier mit der ersten öffentlichen Version. Bis dahin zeigt diese Seite, was es geben wird.',
    noticeExpert: 'Vorschau vor dem Release: Direkte Paket-Links und SHA-256-Prüfsummen gehen mit dem ersten öffentlichen Release v0.1.1 online.',
    needLinux: 'Braucht einen 64-Bit-PC (x86-64) mit Ubuntu 22.04, Debian 12 oder neuer, oder einem aktuellen Fedora.',
    newsHtml: 'Willst du wissen, wann es so weit ist? Folge dem {feed} in einem Feedreader, oder wähle „Watch“ beim {repo}. Hier brauchst du keine E-Mail-Adresse.',
    newsLinks: { feed: 'Neuigkeiten-Feed', repo: 'Download-Repository auf GitHub' },
    pickH: 'Nicht sicher, welche Datei du brauchst?',
    androidHtml: '<b>Android-Handy oder -Tablet:</b> Nimm die Datei <code>.apk</code> und öffne sie auf deinem Gerät (Android fragt einmal, ob du das erlaubst)',
    storeLive: ', oder hol dir Octapse bei Google Play.',
    storeSoon: '. Octapse kommt auch zu Google Play.',
    linuxHtml: '<b>Computer mit Linux:</b> Für Fedora nimm die <code>.rpm</code>, für Ubuntu und Debian die <code>.deb</code>. Du weißt nicht, welches Linux du hast? Nimm die <code>.AppImage</code>: eine einzige Datei, die du direkt startest, ohne Installation.',
    elseLabel: 'Etwas anderes:',
    afterHtml: '<b>Nach der Installation:</b> Öffne Octapse und wähle einen Ordner für deine Notizen, oder leg einen neuen an. Du kannst auch mit einem der {folders} beginnen.',
    checkSimpleH: 'Freiwillig: prüfen, ob eine Datei echt ist',
    checkExpertH: 'So prüfst du einen Download',
    checkSimpleHtml: 'Zu jeder Datei gibt es einen langen Code, ihre Prüfsumme. Stimmt der Code deiner Datei mit dem veröffentlichten überein, ist die Datei vollständig und unverändert angekommen. Die meisten können das überspringen; wechsle oben auf <strong>Experte</strong> für die Schritte.',
    checkExpertHtml: 'Vergleiche die SHA-256 der Datei mit dem Eintrag in <code>SHA256SUMS</code>{sums}. Unter Linux: <code>sha256sum datei</code>.',
    notes: 'Versionshinweise',
    notesFor: ' zu {tag}',
    endHeadline: 'Schon Notizen in Markdown?',
    endSub: 'Öffne mit Octapse jeden vorhandenen Ordner, ohne Dateien umzuwandeln oder zu importieren.',
    endSimpleHeadline: 'Deine Notizen liegen schon in einem Ordner?',
    endSimpleSub: 'Öffne einfach den Ordner, den du schon hast. Nichts wird umgewandelt, nichts verschoben.',
    endPrimary: 'Demo ausprobieren',
    endSecondary: 'So steigst du um',
    status: { available: 'Erhältlich', later: 'Bald', planned: 'Bald' },
    yours: 'Dein Gerät',
    laterSimple: 'Windows 10 und 11, sobald es auf echten Computern getestet ist.',
    laterExpert: 'Windows 10 und 11, sobald es den Erststart-Test auf echten Rechnern besteht.',
    macNotYet: 'Auf dem Mac noch nicht dabei: Erinnerungen, Tonaufnahme, die App-Sperre und das Öffnen einer Notiz aus dem Finder.',
    firstStart: {
      android: 'Notizen im privaten App-Speicher werden gelöscht, wenn du Octapse deinstallierst. Wähle für Notizen, die bleiben sollen, einen anderen Ordner.',
      windows: 'Das Installationsprogramm ist nicht signiert, deshalb zeigt Windows vor dem Start vielleicht eine Warnung.',
      macos: 'macOS blockiert den ersten Start, weil Octapse nicht bei Apple registriert ist. Öffne die App einmal und schließ die Meldung. Öffne dann Systemeinstellungen › Datenschutz und Sicherheit, scrolle nach unten und wähle „Dennoch öffnen“.',
    },
    minAndroid: 'Android {v} oder neuer.',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'wenn unsicher', '.apk': 'Handy oder Tablet', '.exe': 'Installationsprogramm', '.dmg': 'Mac' },
    fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'die meisten Distributionen', '.apk': 'Handys und Tablets', '.exe': 'Installationsprogramm', '.dmg': 'Apple-Chip und Intel' },
    summaries: {
      linux: 'Für Fedora und andere Distributionen.',
      android: 'Handys und Tablets, auch mit Stift. Für einen Notizordner außerhalb des privaten App-Speichers verlangt Android die Berechtigung „Zugriff auf alle Dateien“.',
      windows: 'Windows 10 und 11.',
      macos: 'macOS 13.3 oder neuer, Apple-Chip und Intel.',
      ios: 'Geplant, noch ohne Termin.',
    },
    storeNotes: { android: 'Kommt zu Google Play.' },
    getOn: 'Bei {store} holen',
    follow: 'Neuen Versionen folgen',
  },
  it: {
    title: 'Scarica Octapse per {where}',
    titlePlanned: 'Octapse per {where}',
    description: 'Octapse per {where}. Le note restano semplici file Markdown in una cartella che scegli tu.',
    kicker: 'Download',
    h1: 'Scarica Octapse',
    ledeSimple: 'Scegli qui sotto il tuo dispositivo. Le tue note restano in una cartella che scegli tu.',
    ledeExpert: "Un'app per ogni piattaforma. Le note restano in una cartella a tua scelta.",
    platformsH: 'Piattaforme',
    noticeSimple: 'Non ancora pronto: i pulsanti di download compariranno qui con la prima versione pubblica. Fino ad allora questa pagina mostra cosa verrà offerto.',
    noticeExpert: 'Anteprima pre-release: i link diretti ai pacchetti e i checksum SHA-256 arriveranno con la prima release pubblica v0.1.1.',
    needLinux: 'Serve un PC a 64 bit (x86-64) con Ubuntu 22.04, Debian 12 o versioni successive, oppure una Fedora attuale.',
    newsHtml: 'Vuoi sapere quando è pronto? Segui il {feed} in un lettore di feed, oppure scegli «Watch» nel {repo}. Qui non serve un indirizzo e-mail.',
    newsLinks: { feed: 'feed delle novità', repo: 'repository dei download su GitHub' },
    pickH: 'Non sai quale ti serve?',
    androidHtml: '<b>Telefono o tablet Android:</b> prendi il file <code>.apk</code> e aprilo sul dispositivo (Android chiede una volta se permetterlo)',
    storeLive: ', oppure scarica Octapse da Google Play.',
    storeSoon: '. Octapse arriverà anche su Google Play.',
    linuxHtml: "<b>Computer con Linux:</b> per Fedora prendi il <code>.rpm</code>, per Ubuntu e Debian il <code>.deb</code>. Non sai quale Linux hai? Prendi l'<code>.AppImage</code>: un unico file che avvii direttamente, senza installarlo.",
    elseLabel: 'Altro:',
    afterHtml: "<b>Dopo l'installazione:</b> apri Octapse e scegli una cartella per le tue note, oppure creane una nuova. Puoi anche partire da una delle {folders}.",
    checkSimpleH: 'Facoltativo: verifica che un file sia autentico',
    checkExpertH: 'Come verificare un download',
    checkSimpleHtml: 'Ogni file ha un lungo codice, il suo checksum. Se il codice del tuo file coincide con quello pubblicato, il file è arrivato completo e intatto. Quasi tutti possono saltare questo passaggio; passa a <strong>Esperto</strong> in alto per i passaggi.',
    checkExpertHtml: "Confronta l'SHA-256 del file con quello elencato in <code>SHA256SUMS</code>{sums}. Su Linux: <code>sha256sum file</code>.",
    notes: 'Note di rilascio',
    notesFor: ' di {tag}',
    endHeadline: 'Hai già note in Markdown?',
    endSub: 'Apri con Octapse qualsiasi cartella esistente, senza convertire né importare file.',
    endSimpleHeadline: 'Tieni già le note in una cartella?',
    endSimpleSub: 'Apri la cartella che hai già. Niente viene convertito, niente viene spostato.',
    endPrimary: 'Prova la demo',
    endSecondary: 'Come passare a Octapse',
    status: { available: 'Disponibile', later: 'Presto', planned: 'Presto' },
    yours: 'Il tuo dispositivo',
    laterSimple: 'Windows 10 e 11, dopo le prove su computer veri.',
    laterExpert: 'Windows 10 e 11, quando supera il test del primo avvio su macchine reali.',
    macNotYet: 'Sul Mac mancano ancora: promemoria, registrazione audio, blocco dell’app e apertura di una nota dal Finder.',
    firstStart: {
      android: 'Le note nell’archiviazione privata dell’app vengono eliminate quando disinstalli Octapse. Per le note da conservare scegli un’altra cartella.',
      windows: 'Il programma di installazione non è firmato, quindi Windows può mostrare un avviso prima di avviarlo.',
      macos: 'macOS blocca il primo avvio, perché Octapse non è registrato presso Apple. Apri l\'app una volta e chiudi il messaggio. Poi apri Impostazioni di Sistema › Privacy e sicurezza, scorri in basso e scegli «Apri comunque».',
    },
    minAndroid: 'Android {v} o successivo.',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'nel dubbio', '.apk': 'telefono o tablet', '.exe': 'programma di installazione', '.dmg': 'Mac' },
    fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'quasi tutte le distribuzioni', '.apk': 'telefoni e tablet', '.exe': 'programma di installazione', '.dmg': 'chip Apple e Intel' },
    summaries: {
      linux: 'Per Fedora e altre distribuzioni.',
      android: 'Telefoni e tablet, anche con penna. Per una cartella delle note fuori dall’archiviazione privata dell’app, Android richiede l’autorizzazione «Accesso a tutti i file».',
      windows: 'Windows 10 e 11.',
      macos: 'macOS 13.3 o successivo, chip Apple e Intel.',
      ios: 'In programma, ancora senza data.',
    },
    storeNotes: { android: 'In arrivo su Google Play.' },
    getOn: 'Scarica da {store}',
    follow: 'Segui le nuove versioni',
  },
  sq: {
    title: 'Shkarkoni Octapse për {where}',
    titlePlanned: 'Octapse për {where}',
    description: 'Merrni Octapse për {where}. Shënimet mbeten skedarë të thjeshtë Markdown në një dosje që zgjidhni ju.',
    kicker: 'Shkarkimi',
    h1: 'Shkarkoni Octapse',
    ledeSimple: 'Zgjidhni pajisjen tuaj më poshtë. Shënimet tuaja mbeten në një dosje që zgjidhni ju.',
    ledeExpert: 'Një aplikacion për çdo platformë. Shënimet tuaja mbeten në një dosje që zgjidhni ju.',
    platformsH: 'Platformat',
    noticeSimple: 'Ende jo gati: butonat e shkarkimit shfaqen këtu me versionin e parë publik. Deri atëherë, kjo faqe tregon çfarë do të ofrohet.',
    noticeExpert: 'Parapamje para versionit të parë: lidhjet e drejtpërdrejta të paketave dhe shumat e kontrollit SHA-256 do të dalin me versionin e parë publik v0.1.1.',
    needLinux: 'Kërkon një PC 64-bit (x86-64) me Ubuntu 22.04, Debian 12 ose më të ri, ose një Fedora aktuale.',
    newsHtml: 'Doni ta dini kur të jetë gati? Ndiqni {feed} në një lexues lajmesh, ose zgjidhni «Watch» te {repo}. Këtu nuk nevojitet adresë e-mail.',
    newsLinks: { feed: 'burimin e lajmeve', repo: 'depoja e shkarkimeve në GitHub' },
    pickH: 'Nuk jeni të sigurt cilin ju duhet?',
    androidHtml: '<b>Telefon ose tablet Android:</b> merrni skedarin <code>.apk</code> dhe hapeni në pajisjen tuaj (Android pyet një herë nëse ta lejojë)',
    storeLive: ', ose merreni Octapse nga Google Play.',
    storeSoon: '. Octapse do të vijë edhe në Google Play.',
    linuxHtml: '<b>Kompjuter me Linux:</b> për Fedora merrni <code>.rpm</code>, për Ubuntu dhe Debian merrni <code>.deb</code>. Nuk e dini cilin Linux keni? Merrni <code>.AppImage</code>: një skedar i vetëm që e nisni drejtpërdrejt, pa instalim.',
    elseLabel: 'Diçka tjetër:',
    afterHtml: '<b>Pas instalimit:</b> hapni Octapse dhe zgjidhni një dosje për shënimet tuaja, ose krijoni një të re. Mund të nisni edhe nga një prej {folders}.',
    checkSimpleH: 'Opsionale: sigurohuni që një skedar është origjinal',
    checkExpertH: 'Si të kontrolloni një shkarkim',
    checkSimpleHtml: 'Çdo skedar vjen me një kod të gjatë, shumën e tij të kontrollit. Nëse kodi i skedarit tuaj përputhet me atë të publikuar, skedari ka mbërritur i plotë dhe i pandryshuar. Shumica e njerëzve mund ta kapërcejnë këtë; kaloni te <strong>Ekspert</strong> në krye për hapat.',
    checkExpertHtml: 'Krahasoni SHA-256 të skedarit me atë që është në listën <code>SHA256SUMS</code>{sums}. Në Linux: <code>sha256sum file</code>.',
    notes: 'Shënimet e versionit',
    notesFor: ' për {tag}',
    endHeadline: 'Keni tashmë shënime Markdown?',
    endSub: 'Hapni me Octapse çdo dosje ekzistuese, pa konvertuar ose importuar skedarë.',
    endSimpleHeadline: 'I mbani tashmë shënimet në një dosje?',
    endSimpleSub: 'Hapni dosjen që keni tashmë. Asgjë nuk konvertohet dhe asgjë nuk zhvendoset.',
    endPrimary: 'Provoni demonstrimin',
    endSecondary: 'Si të kaloni në Octapse',
    status: { available: 'Në dispozicion', later: 'Së shpejti', planned: 'Së shpejti' },
    yours: 'Pajisja juaj',
    laterSimple: 'Windows 10 dhe 11, pasi të jetë provuar në kompjuterë të vërtetë.',
    laterExpert: 'Windows 10 dhe 11, pasi të kalojë kontrollin e nisjes së parë në makina reale.',
    macNotYet: 'Në Mac mungojnë ende: kujtesat, regjistrimi i zërit, kyçja e aplikacionit dhe hapja e një shënimi nga Finder.',
    firstStart: {
      android: 'Shënimet në hapësirën private të aplikacionit fshihen kur çinstaloni Octapse. Për shënimet që doni t’i ruani, zgjidhni një dosje tjetër.',
      windows: 'Programi i instalimit nuk është i nënshkruar, prandaj Windows mund të shfaqë një paralajmërim para nisjes.',
      macos: 'macOS e bllokon nisjen e parë, sepse Octapse nuk është i regjistruar te Apple. Hapeni një herë dhe mbylleni mesazhin. Pastaj hapni System Settings › Privacy & Security, zbritni poshtë dhe zgjidhni “Open Anyway”.',
    },
    minAndroid: 'Android {v} ose më i ri.',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'nëse nuk jeni të sigurt', '.apk': 'telefon ose tablet', '.exe': 'programi i instalimit', '.dmg': 'Mac' },
    fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'shumica e shpërndarjeve', '.apk': 'telefona dhe tabletë', '.exe': 'programi i instalimit', '.dmg': 'çip Apple dhe Intel' },
    summaries: {
      linux: 'Për Fedora dhe shpërndarje të tjera.',
      android: 'Telefona dhe tabletë, edhe me laps elektronik. Për një dosje shënimesh jashtë hapësirës private të aplikacionit, Android-i kërkon lejen „Qasje te të gjithë skedarët“.',
      windows: 'Windows 10 dhe 11.',
      macos: 'macOS 13.3 ose më i ri, çip Apple dhe Intel.',
      ios: 'Në plan, ende pa datë.',
    },
    storeNotes: { android: 'Së shpejti në Google Play.' },
    getOn: 'Merreni në {store}',
    follow: 'Ndiqni versionet e reja',
  },
  zh: {
    title: '下载适用于 {where} 的 Octapse',
    titlePlanned: '适用于 {where} 的 Octapse',
    description: '获取适用于 {where} 的 Octapse。笔记始终是你所选文件夹里的纯 Markdown 文件。',
    kicker: '下载',
    h1: '下载 Octapse',
    ledeSimple: '在下面选择你的设备。你的笔记保存在你选择的文件夹里。',
    ledeExpert: '每个平台一个应用。笔记保存在你选择的文件夹里。',
    platformsH: '平台',
    noticeSimple: '还没准备好：第一个公开版本发布时，下载按钮会出现在这里。在此之前，本页展示将要提供的内容。',
    noticeExpert: '发布前预览：直接的安装包链接和 SHA-256 校验和将随第一个公开版本 v0.1.1 上线。',
    needLinux: '需要 64 位电脑（x86-64），系统为 Ubuntu 22.04、Debian 12 或更新版本，或当前版本的 Fedora。',
    newsHtml: '想知道何时可用？在新闻阅读器中订阅{feed}，或在 {repo}选择“Watch”。这里不需要电子邮件地址。',
    newsLinks: { feed: '更新订阅源', repo: 'GitHub 上的下载页面' },
    pickH: '不确定该选哪个？',
    androidHtml: '<b>Android 手机或平板：</b>下载 <code>.apk</code> 文件，在设备上打开它（Android 会询问一次是否允许）',
    storeLive: '，或者从 Google Play 获取 Octapse。',
    storeSoon: '。Octapse 也即将上架 Google Play。',
    linuxHtml: '<b>装 Linux 的电脑：</b>Fedora 用 <code>.rpm</code>，Ubuntu 和 Debian 用 <code>.deb</code>。不确定自己用的是哪种 Linux？选 <code>.AppImage</code>：一个文件，直接启动，无需安装。',
    elseLabel: '其他设备：',
    afterHtml: '<b>安装之后：</b>打开 Octapse，为笔记选择一个文件夹，或者新建一个。你也可以从一个{folders}开始。',
    checkSimpleH: '可选：确认文件真实可靠',
    checkExpertH: '如何校验下载的文件',
    checkSimpleHtml: '每个文件都有一串很长的代码，叫作校验和。如果你的文件的代码与公布的一致，说明文件完整无损、没有被改动。大多数人可以跳过这一步；想看具体步骤，请在顶部切换到<strong>专家</strong>。',
    checkExpertHtml: '把文件的 SHA-256 与 <code>SHA256SUMS</code>{sums} 中列出的值进行比较。在 Linux 上：<code>sha256sum 文件名</code>。',
    notes: '版本说明',
    notesFor: '（{tag}）',
    endHeadline: '已经有 Markdown 笔记了？',
    endSub: '让 Octapse 直接打开任何现有文件夹，无需转换或导入文件。',
    endSimpleHeadline: '你的笔记已经放在一个文件夹里？',
    endSimpleSub: '打开你已有的文件夹即可。不会转换任何内容，也不会移动任何东西。',
    endPrimary: '试用在线演示',
    endSecondary: '如何迁移',
    status: { available: '可用', later: '即将推出', planned: '即将推出' },
    yours: '你的设备',
    laterSimple: 'Windows 10 和 11，在真实电脑上测试过之后推出。',
    laterExpert: 'Windows 10 和 11，在真实机器上通过首次启动检查之后推出。',
    macNotYet: 'Mac 上暂时还没有：提醒、录音、应用锁，以及从“访达”打开笔记。',
    firstStart: {
      android: '放在应用私有存储中的笔记，会在卸载 Octapse 时一并删除。想保留的笔记请放在其他文件夹。',
      windows: '安装程序没有签名，所以 Windows 可能会在运行前显示警告。',
      macos: 'Octapse 没有在 Apple 注册，所以 macOS 会阻止第一次启动。先打开一次并关闭提示，再打开“系统设置”›“隐私与安全性”，向下滚动，选择“仍要打开”。',
    },
    minAndroid: '需要 Android {v} 或更高版本。',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu、Debian', '.AppImage': '不确定时选这个', '.apk': '手机或平板', '.exe': '安装程序', '.dmg': 'Mac' },
    fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian、Ubuntu', '.AppImage': '大多数发行版', '.apk': '手机和平板', '.exe': '安装程序', '.dmg': 'Apple 芯片和 Intel' },
    summaries: {
      linux: '适用于 Fedora 和其他发行版。',
      android: '手机和平板，也支持手写笔输入。若把笔记放在应用私有存储之外的文件夹，Android 会要求授予“所有文件访问权限”。',
      windows: 'Windows 10 和 11。',
      macos: 'macOS 13.3 或更高版本，Apple 芯片和 Intel。',
      ios: '已在计划中，暂无日期。',
    },
    storeNotes: { android: '即将上架 Google Play。' },
    getOn: '在 {store} 获取',
    follow: '关注新版本',
  },
  fr: download_fr,
  es: download_es,
  pt: download_pt,
  pl: download_pl,
  cs: download_cs,
  tr: download_tr,
  ja: download_ja,
  ru: download_ru,
  uk: download_uk,
  sr: download_sr,
  hr: download_hr,
  bs: download_bs,
  gsw: download_gsw,
  'bar-it': download_barit,
};

/** The link text of the example folders inside afterHtml. */
export const foldersLink: Dict<string> = { en: 'example folders', de: 'Beispielordner', it: 'cartelle di esempio', sq: 'dosjeve shembull', zh: '示例文件夹', fr: foldersLink_fr, es: foldersLink_es, pt: foldersLink_pt, pl: foldersLink_pl, cs: foldersLink_cs, tr: foldersLink_tr, ja: foldersLink_ja, ru: foldersLink_ru, uk: foldersLink_uk, sr: foldersLink_sr, hr: foldersLink_hr, bs: foldersLink_bs, gsw: foldersLink_gsw, 'bar-it': foldersLink_barit };
