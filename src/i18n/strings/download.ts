// Strings of /download and <DownloadCards /> in every language (src/i18n/index.ts). English file notes, platform
// summaries and the store note come from src/data/releases.json; German, Italian and Albanian repeat them here, keyed the same.
// Fields ending in Html may hold <code>, <b> and <a>; they are rendered with set:html.
import type { Dict } from '../index';

type Download = {
  title: string; // {where} = the platforms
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
  notYetWin: string; // Windows not released yet
  notYetApple: string; // Windows released
  afterHtml: string; // {folders} = link to the example folders
  checkSimpleH: string;
  checkExpertH: string;
  checkSimpleHtml: string;
  checkExpertHtml: string; // {sums} = optional link to SHA256SUMS
  notes: string; // "Release notes"
  notesFor: string; // " for v0.1.0": {tag}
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
    description: 'Get Octapse for {where}. Notes stay plain Markdown files in a folder you choose.',
    kicker: 'Download',
    h1: 'Download Octapse',
    ledeSimple: 'Pick your device below. Your notes stay in a folder you choose, and if you ever remove Octapse, your notes stay where they are.',
    ledeExpert: 'One app for each platform. Your notes stay in a folder you choose; uninstalling Octapse leaves them where they are.',
    platformsH: 'Platforms',
    noticeSimple: 'Not ready yet: the download buttons appear here with the first public version. Until then, this page shows what will be offered.',
    noticeExpert: 'Pre-release preview: direct package links and SHA-256 checksums will go live with the first public v0.1.0 release.',
    pickH: 'Not sure which one you need?',
    androidHtml: '<b>Android phone or tablet:</b> take the <code>.apk</code> file and open it on your device (Android asks once whether to allow it)',
    storeLive: ', or get Octapse from Google Play.',
    storeSoon: '. Octapse is also coming to Google Play.',
    linuxHtml: '<b>Computer with Linux:</b> Fedora takes the <code>.rpm</code>, Ubuntu and Debian take the <code>.deb</code>. Not sure which Linux you have? Take the <code>.AppImage</code>: one file you start directly, without installing.',
    elseLabel: 'Something else:',
    notYetWin: 'Windows comes later; Mac, iPhone and iPad after launch.',
    notYetApple: 'Mac, iPhone and iPad come after launch.',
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
    status: { available: 'Available', later: 'Later', planned: 'After launch' },
    yours: 'Your device',
    laterSimple: 'Later: Windows 10 and 11, once it has been tested on real computers.',
    laterExpert: 'Later: Windows 10 and 11, once it passes its first-start check on real machines.',
    minAndroid: 'Android {v} or newer.',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'if unsure', '.apk': 'phone or tablet' },
    fileNotes: {},
    summaries: {},
    storeNotes: {},
    getOn: 'Get it on {store}',
    follow: 'Follow new releases',
  },
  de: {
    title: 'Octapse für {where} herunterladen',
    description: 'Octapse für {where}. Notizen bleiben einfache Markdown-Dateien in einem Ordner deiner Wahl.',
    kicker: 'Download',
    h1: 'Octapse herunterladen',
    ledeSimple: 'Wähle unten dein Gerät. Deine Notizen bleiben in einem Ordner, den du aussuchst. Und wenn du Octapse einmal entfernst, bleiben deine Notizen, wo sie sind.',
    ledeExpert: 'Eine App pro Plattform. Deine Notizen bleiben in einem Ordner deiner Wahl; deinstallierst du Octapse, bleiben sie dort.',
    platformsH: 'Plattformen',
    noticeSimple: 'Noch nicht so weit: Die Download-Knöpfe erscheinen hier mit der ersten öffentlichen Version. Bis dahin zeigt diese Seite, was es geben wird.',
    noticeExpert: 'Vorschau vor dem Release: Direkte Paket-Links und SHA-256-Prüfsummen gehen mit dem ersten öffentlichen Release v0.1.0 online.',
    pickH: 'Nicht sicher, welche Datei du brauchst?',
    androidHtml: '<b>Android-Handy oder -Tablet:</b> Nimm die Datei <code>.apk</code> und öffne sie auf deinem Gerät (Android fragt einmal, ob du das erlaubst)',
    storeLive: ', oder hol dir Octapse bei Google Play.',
    storeSoon: '. Octapse kommt auch zu Google Play.',
    linuxHtml: '<b>Computer mit Linux:</b> Für Fedora nimm die <code>.rpm</code>, für Ubuntu und Debian die <code>.deb</code>. Du weißt nicht, welches Linux du hast? Nimm die <code>.AppImage</code>: eine einzige Datei, die du direkt startest, ohne Installation.',
    elseLabel: 'Etwas anderes:',
    notYetWin: 'Windows kommt später, Mac, iPhone und iPad nach dem Start.',
    notYetApple: 'Mac, iPhone und iPad kommen nach dem Start.',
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
    status: { available: 'Erhältlich', later: 'Später', planned: 'Nach dem Start' },
    yours: 'Dein Gerät',
    laterSimple: 'Später: Windows 10 und 11, sobald es auf echten Computern getestet ist.',
    laterExpert: 'Später: Windows 10 und 11, sobald es den Erststart-Test auf echten Rechnern besteht.',
    minAndroid: 'Android {v} oder neuer.',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'wenn unsicher', '.apk': 'Handy oder Tablet' },
    fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'die meisten Distributionen', '.apk': 'Handys und Tablets', '.exe': 'Installationsprogramm' },
    summaries: {
      linux: 'Für Fedora und andere Distributionen.',
      android: 'Handys und Tablets, auch mit Stift. Beim ersten Start fragt Octapse nach Zugriff auf deinen Notizordner.',
      windows: 'Windows 10 und 11.',
      apple: 'Geplant, noch ohne Termin.',
    },
    storeNotes: { android: 'Kommt zu Google Play.' },
    getOn: 'Bei {store} holen',
    follow: 'Neuen Versionen folgen',
  },
  it: {
    title: 'Scarica Octapse per {where}',
    description: 'Octapse per {where}. Le note restano semplici file Markdown in una cartella che scegli tu.',
    kicker: 'Download',
    h1: 'Scarica Octapse',
    ledeSimple: 'Scegli qui sotto il tuo dispositivo. Le tue note restano in una cartella che scegli tu, e se un giorno rimuovi Octapse, le note restano dove sono.',
    ledeExpert: "Un'app per ogni piattaforma. Le note restano in una cartella a tua scelta; disinstallando Octapse rimangono lì.",
    platformsH: 'Piattaforme',
    noticeSimple: 'Non ancora pronto: i pulsanti di download compariranno qui con la prima versione pubblica. Fino ad allora questa pagina mostra cosa verrà offerto.',
    noticeExpert: 'Anteprima pre-release: i link diretti ai pacchetti e i checksum SHA-256 arriveranno con la prima release pubblica v0.1.0.',
    pickH: 'Non sai quale ti serve?',
    androidHtml: '<b>Telefono o tablet Android:</b> prendi il file <code>.apk</code> e aprilo sul dispositivo (Android chiede una volta se permetterlo)',
    storeLive: ', oppure scarica Octapse da Google Play.',
    storeSoon: '. Octapse arriverà anche su Google Play.',
    linuxHtml: "<b>Computer con Linux:</b> per Fedora prendi il <code>.rpm</code>, per Ubuntu e Debian il <code>.deb</code>. Non sai quale Linux hai? Prendi l'<code>.AppImage</code>: un unico file che avvii direttamente, senza installarlo.",
    elseLabel: 'Altro:',
    notYetWin: 'Windows arriva più avanti; Mac, iPhone e iPad dopo il lancio.',
    notYetApple: 'Mac, iPhone e iPad arrivano dopo il lancio.',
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
    status: { available: 'Disponibile', later: 'Più avanti', planned: 'Dopo il lancio' },
    yours: 'Il tuo dispositivo',
    laterSimple: 'Più avanti: Windows 10 e 11, dopo le prove su computer veri.',
    laterExpert: 'Più avanti: Windows 10 e 11, quando supera il test del primo avvio su macchine reali.',
    minAndroid: 'Android {v} o successivo.',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'nel dubbio', '.apk': 'telefono o tablet' },
    fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'quasi tutte le distribuzioni', '.apk': 'telefoni e tablet', '.exe': 'programma di installazione' },
    summaries: {
      linux: 'Per Fedora e altre distribuzioni.',
      android: 'Telefoni e tablet, anche con penna. Al primo avvio Octapse chiede l’accesso alla cartella delle note.',
      windows: 'Windows 10 e 11.',
      apple: 'In programma, ancora senza data.',
    },
    storeNotes: { android: 'In arrivo su Google Play.' },
    getOn: 'Scarica da {store}',
    follow: 'Segui le nuove versioni',
  },
  sq: {
    title: 'Shkarkoni Octapse për {where}',
    description: 'Merrni Octapse për {where}. Shënimet mbeten skedarë të thjeshtë Markdown në një dosje që zgjidhni ju.',
    kicker: 'Shkarkimi',
    h1: 'Shkarkoni Octapse',
    ledeSimple: 'Zgjidhni pajisjen tuaj më poshtë. Shënimet tuaja mbeten në një dosje që zgjidhni ju, dhe nëse e hiqni ndonjëherë Octapse, shënimet mbeten aty ku janë.',
    ledeExpert: 'Një aplikacion për çdo platformë. Shënimet tuaja mbeten në një dosje që zgjidhni ju; çinstalimi i Octapse i lë aty ku janë.',
    platformsH: 'Platformat',
    noticeSimple: 'Ende jo gati: butonat e shkarkimit shfaqen këtu me versionin e parë publik. Deri atëherë, kjo faqe tregon çfarë do të ofrohet.',
    noticeExpert: 'Parapamje para versionit të parë: lidhjet e drejtpërdrejta të paketave dhe shumat e kontrollit SHA-256 do të dalin me versionin e parë publik v0.1.0.',
    pickH: 'Nuk jeni të sigurt cilin ju duhet?',
    androidHtml: '<b>Telefon ose tablet Android:</b> merrni skedarin <code>.apk</code> dhe hapeni në pajisjen tuaj (Android pyet një herë nëse ta lejojë)',
    storeLive: ', ose merreni Octapse nga Google Play.',
    storeSoon: '. Octapse do të vijë edhe në Google Play.',
    linuxHtml: '<b>Kompjuter me Linux:</b> për Fedora merrni <code>.rpm</code>, për Ubuntu dhe Debian merrni <code>.deb</code>. Nuk e dini cilin Linux keni? Merrni <code>.AppImage</code>: një skedar i vetëm që e nisni drejtpërdrejt, pa instalim.',
    elseLabel: 'Diçka tjetër:',
    notYetWin: 'Windows vjen më vonë; Mac, iPhone dhe iPad pas lançimit.',
    notYetApple: 'Mac, iPhone dhe iPad vijnë pas lançimit.',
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
    status: { available: 'Në dispozicion', later: 'Më vonë', planned: 'Pas lançimit' },
    yours: 'Pajisja juaj',
    laterSimple: 'Më vonë: Windows 10 dhe 11, pasi të jetë provuar në kompjuterë të vërtetë.',
    laterExpert: 'Më vonë: Windows 10 dhe 11, pasi të kalojë kontrollin e nisjes së parë në makina reale.',
    minAndroid: 'Android {v} ose më i ri.',
    plain: { '.rpm': 'Fedora', '.deb': 'Ubuntu, Debian', '.AppImage': 'nëse nuk jeni të sigurt', '.apk': 'telefon ose tablet' },
    fileNotes: { '.rpm': 'Fedora', '.deb': 'Debian, Ubuntu', '.AppImage': 'shumica e shpërndarjeve', '.apk': 'telefona dhe tabletë', '.exe': 'programi i instalimit' },
    summaries: {
      linux: 'Për Fedora dhe shpërndarje të tjera.',
      android: 'Telefona dhe tabletë, edhe me laps elektronik. Në nisjen e parë Octapse kërkon qasje në dosjen e shënimeve tuaja.',
      windows: 'Windows 10 dhe 11.',
      apple: 'Në plan, ende pa datë.',
    },
    storeNotes: { android: 'Së shpejti në Google Play.' },
    getOn: 'Merreni në {store}',
    follow: 'Ndiqni versionet e reja',
  },
};

/** The link text of the example folders inside afterHtml. */
export const foldersLink: Dict<string> = { en: 'example folders', de: 'Beispielordner', it: 'cartelle di esempio', sq: 'dosjeve shembull' };
