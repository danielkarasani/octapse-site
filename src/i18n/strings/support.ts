// Strings of /support in every language (src/i18n/index.ts). {mail} is the contact address (or its slot) and
// {guides}, {download}, {demo} are links, filled in by the page. Fields ending in Html are rendered with set:html.
import type { Dict } from '../index';
import { support as support_fr } from '../data/support.fr';
import { support as support_es } from '../data/support.es';
import { support as support_pt } from '../data/support.pt';
import { support as support_pl } from '../data/support.pl';
import { support as support_cs } from '../data/support.cs';
import { support as support_tr } from '../data/support.tr';
import { support as support_ja } from '../data/support.ja';
import { support as support_ru } from '../data/support.ru';
import { support as support_uk } from '../data/support.uk';
import { support as support_sr } from '../data/support.sr';
import { support as support_hr } from '../data/support.hr';
import { support as support_bs } from '../data/support.bs';
import { support as support_gsw } from '../data/support.gsw';
import { support as support_barit } from '../data/support.bar-it';

export type Support = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  contact: string; // aria-label of the section
  howH: string;
  stepsHtml: string[]; // Simple numbered steps; the first holds {mail}
  contactExpertHtml: string; // holds {mail}
  replyTime: string; // under the contact, in both voices, once site.contactEmail is set (Proton sends no auto-reply)
  reportH: string;
  report: string[];
  privacyH: string;
  privacySimple: string;
  privacyExpert: string;
  beforeH: string;
  beforeHtml: string[]; // Simple list; hold {guides}, {download}, {demo}
  beforeExpertHtml: string; // holds {guides}
  translateH: string;
  translateSimpleHtml: string; // holds {translate}
  translateExpertHtml: string; // holds {translate}
  links: { guides: string; download: string; demo: string; slot: string; translate: string };
};

export const support: Dict<Support> = {
  en: {
    title: 'Octapse support',
    description: 'How to ask a question or report a bug.',
    kicker: 'Support',
    h1: 'Questions and bug reports',
    ledeSimple: 'Stuck, found something that does not work, or have an idea? Write to us. A short message in your own words is enough.',
    ledeExpert: 'Questions, bug reports and ideas are welcome. One issue per message helps us answer faster.',
    contact: 'Contact',
    howH: 'How to write to us',
    stepsHtml: [
      'Write to {mail}.',
      'Say what you wanted to do and what happened instead.',
      'Add which device you use, for example “phone with Android 15” or “laptop with Fedora”.',
      'Add the Octapse version: open Settings, then About, then choose Copy version info, and paste it into your message.',
    ],
    contactExpertHtml: 'Write to {mail} and include your device, its system version and the Octapse version (Settings › About › Copy version info).',
    replyTime: 'We usually answer within a few days.',
    reportH: 'A bug report that helps',
    report: [
      'The steps that lead to the bug, starting from opening the app.',
      'What you expected and what happened instead.',
      'Whether it also happens in a new, empty notes folder.',
      'For a crash or a freeze: roughly when it happened, and what the app was doing.',
    ],
    privacyH: 'Your notes stay with you',
    privacySimple: 'Please do not send your notes. If we need one to find a bug, we will ask for that one note, and you can remove anything private from it first.',
    privacyExpert: 'Please do not send your notes, unless we ask for one note to reproduce a bug.',
    beforeH: 'Before you write',
    beforeHtml: [
      'The {guides} explain how to bring notes over and keep them on every device.',
      'The {download} helps you pick the right file for your device.',
      'The {demo} shows how things work, with nothing to install.',
    ],
    beforeExpertHtml: 'Before you write: the {guides} explain how to bring notes over and keep them on every device.',
    translateH: 'Help translate Octapse',
    translateSimpleHtml: 'Octapse is being translated into more languages. If a word sounds wrong or clumsy in yours, you can suggest a better one at {translate}. No programming needed.',
    translateExpertHtml: 'The app’s texts, a term list per language and the style rules are in {translate} (MIT). Report a wrong text with the Translation error issue form, or change <code>locales/&lt;code&gt;/</code> and open a pull request; <code>CONTRIBUTING.md</code> explains how.',
    links: { guides: 'guides', download: 'download page', demo: 'interactive demo', slot: 'contact address', translate: 'octapse-translations on GitHub' },
  },
  de: {
    title: 'Octapse Support',
    description: 'So stellst du eine Frage oder meldest einen Fehler.',
    kicker: 'Support',
    h1: 'Fragen und Fehlermeldungen',
    ledeSimple: 'Du kommst nicht weiter, etwas funktioniert nicht, oder du hast eine Idee? Schreib uns. Eine kurze Nachricht in deinen eigenen Worten reicht.',
    ledeExpert: 'Fragen, Fehlermeldungen und Ideen sind willkommen. Ein Thema pro Nachricht hilft uns, schneller zu antworten.',
    contact: 'Kontakt',
    howH: 'So schreibst du uns',
    stepsHtml: [
      'Schreib an {mail}.',
      'Beschreib, was du tun wolltest und was stattdessen passiert ist.',
      'Nenn dein Gerät, zum Beispiel „Handy mit Android 15“ oder „Laptop mit Fedora“.',
      'Füge die Octapse-Version hinzu: Öffne Settings, dann About, wähle Copy version info und füge sie in deine Nachricht ein (die App ist vorerst auf Englisch).',
    ],
    contactExpertHtml: 'Schreib an {mail} und nenn dein Gerät, die Systemversion und die Octapse-Version (Settings › About › Copy version info).',
    replyTime: 'Wir antworten meist innerhalb weniger Tage.',
    reportH: 'Eine Fehlermeldung, die weiterhilft',
    report: [
      'Die Schritte bis zum Fehler, ab dem Öffnen der App.',
      'Was du erwartet hast und was stattdessen passiert ist.',
      'Ob es auch in einem neuen, leeren Notizordner passiert.',
      'Bei einem Absturz oder Hänger: ungefähr wann es passiert ist und was die App gerade gemacht hat.',
    ],
    privacyH: 'Deine Notizen bleiben bei dir',
    privacySimple: 'Bitte schick uns keine Notizen. Brauchen wir eine, um einen Fehler zu finden, fragen wir nach genau dieser einen Notiz, und du kannst vorher alles Private daraus entfernen.',
    privacyExpert: 'Bitte schick keine Notizen, außer wir fragen nach einer Notiz, um einen Fehler nachzustellen.',
    beforeH: 'Bevor du schreibst',
    beforeHtml: [
      'Die {guides} erklären, wie du Notizen mitnimmst und sie auf allen Geräten hast.',
      'Die {download} hilft dir, die richtige Datei für dein Gerät zu finden.',
      'Die {demo} zeigt, wie alles funktioniert, ganz ohne Installation.',
    ],
    beforeExpertHtml: 'Bevor du schreibst: Die {guides} erklären, wie du Notizen mitnimmst und sie auf allen Geräten hast.',
    translateH: 'Hilf beim Übersetzen von Octapse',
    translateSimpleHtml: 'Octapse wird in weitere Sprachen übersetzt. Klingt ein Wort in deiner Sprache falsch oder holprig, kannst du unter {translate} ein besseres vorschlagen. Programmieren musst du dafür nicht.',
    translateExpertHtml: 'Die Texte der App, eine Begriffsliste je Sprache und die Stilregeln liegen in {translate} (MIT). Melde einen falschen Text über das Issue-Formular „Translation error“ oder ändere <code>locales/&lt;code&gt;/</code> und öffne einen Pull-Request; <code>CONTRIBUTING.md</code> erklärt, wie.',
    links: { guides: 'Anleitungen', download: 'Download-Seite', demo: 'interaktive Demo', slot: 'Kontaktadresse', translate: 'octapse-translations auf GitHub' },
  },
  it: {
    title: 'Assistenza Octapse',
    description: 'Come fare una domanda o segnalare un errore.',
    kicker: 'Assistenza',
    h1: 'Domande e segnalazioni di errori',
    ledeSimple: 'Sei bloccato, qualcosa non funziona o hai un’idea? Scrivici. Basta un breve messaggio con parole tue.',
    ledeExpert: 'Domande, segnalazioni di errori e idee sono benvenute. Un solo argomento per messaggio ci aiuta a rispondere prima.',
    contact: 'Contatto',
    howH: 'Come scriverci',
    stepsHtml: [
      'Scrivi a {mail}.',
      'Racconta cosa volevi fare e cosa è successo invece.',
      'Indica il tuo dispositivo, per esempio «telefono con Android 15» o «portatile con Fedora».',
      'Aggiungi la versione di Octapse: apri Settings, poi About, scegli Copy version info e incollala nel messaggio (per ora l’app è in inglese).',
    ],
    contactExpertHtml: 'Scrivi a {mail} indicando il dispositivo, la versione del sistema e la versione di Octapse (Settings › About › Copy version info).',
    replyTime: 'Di solito rispondiamo entro pochi giorni.',
    reportH: 'Una segnalazione che aiuta',
    report: [
      "I passaggi che portano all'errore, a partire dall'apertura dell'app.",
      'Cosa ti aspettavi e cosa è successo invece.',
      'Se succede anche in una cartella di note nuova e vuota.',
      "Per un arresto o un blocco: più o meno quando è successo e cosa stava facendo l'app.",
    ],
    privacyH: 'Le tue note restano con te',
    privacySimple: 'Per favore non inviarci le tue note. Se ce ne serve una per trovare un errore, chiediamo proprio quella nota, e prima puoi togliere tutto ciò che è privato.',
    privacyExpert: 'Per favore non inviare le tue note, a meno che non ti chiediamo una nota per riprodurre un errore.',
    beforeH: 'Prima di scrivere',
    beforeHtml: [
      'Le {guides} spiegano come portare le note in Octapse e averle su ogni dispositivo.',
      'La {download} ti aiuta a scegliere il file giusto per il tuo dispositivo.',
      'La {demo} mostra come funziona tutto, senza installare nulla.',
    ],
    beforeExpertHtml: 'Prima di scrivere: le {guides} spiegano come portare le note in Octapse e averle su ogni dispositivo.',
    translateH: 'Aiuta a tradurre Octapse',
    translateSimpleHtml: 'Octapse viene tradotto in altre lingue. Se una parola nella tua lingua suona sbagliata o goffa, puoi proporne una più adatta su {translate}. Non serve saper programmare.',
    translateExpertHtml: 'I testi dell’app, un elenco dei termini per ogni lingua e le regole di stile sono in {translate} (MIT). Segnala un testo sbagliato con il modulo di issue «Translation error», oppure modifica <code>locales/&lt;code&gt;/</code> e apri una pull request; <code>CONTRIBUTING.md</code> spiega come.',
    links: { guides: 'guide', download: 'pagina di download', demo: 'demo interattiva', slot: 'indirizzo di contatto', translate: 'octapse-translations su GitHub' },
  },
  sq: {
    title: 'Ndihma për Octapse',
    description: 'Si të bëni një pyetje ose të njoftoni një gabim.',
    kicker: 'Ndihma',
    h1: 'Pyetje dhe njoftime gabimesh',
    ledeSimple: 'Keni ngecur, keni gjetur diçka që nuk punon, apo keni një ide? Na shkruani. Mjafton një mesazh i shkurtër me fjalët tuaja.',
    ledeExpert: 'Pyetjet, njoftimet e gabimeve dhe idetë janë të mirëpritura. Një çështje për mesazh na ndihmon të përgjigjemi më shpejt.',
    contact: 'Kontakti',
    howH: 'Si të na shkruani',
    stepsHtml: [
      'Shkruani te {mail}.',
      'Tregoni çfarë donit të bënit dhe çfarë ndodhi në vend të kësaj.',
      'Shtoni cilën pajisje përdorni, për shembull „telefon me Android 15“ ose „laptop me Fedora“.',
      'Shtoni versionin e Octapse: hapni Settings, pastaj About, zgjidhni Copy version info dhe ngjiteni në mesazhin tuaj (aplikacioni për momentin është në anglisht).',
    ],
    contactExpertHtml: 'Shkruani te {mail} dhe përfshini pajisjen tuaj, versionin e sistemit të saj dhe versionin e Octapse (Settings › About › Copy version info).',
    replyTime: 'Zakonisht përgjigjemi brenda pak ditësh.',
    reportH: 'Një njoftim gabimi që ndihmon',
    report: [
      'Hapat që çojnë te gabimi, duke nisur nga hapja e aplikacionit.',
      'Çfarë prisnit dhe çfarë ndodhi në vend të kësaj.',
      'Nëse ndodh edhe në një dosje shënimesh të re dhe bosh.',
      'Për një ndërprerje ose ngrirje: afërsisht kur ndodhi dhe çfarë po bënte aplikacioni.',
    ],
    privacyH: 'Shënimet tuaja mbeten te ju',
    privacySimple: 'Ju lutemi mos na dërgoni shënimet tuaja. Nëse na duhet një për të gjetur një gabim, do t’ju kërkojmë pikërisht atë shënim, dhe mund të hiqni më parë prej tij gjithçka private.',
    privacyExpert: 'Ju lutemi mos dërgoni shënimet tuaja, përveç nëse ju kërkojmë një shënim për të riprodhuar një gabim.',
    beforeH: 'Para se të shkruani',
    beforeHtml: [
      'Lexoni {guides}: shpjegojnë si t’i sillni shënimet dhe t’i mbani në çdo pajisje.',
      'Shihni {download}: ju ndihmon të zgjidhni skedarin e duhur për pajisjen tuaj.',
      'Provoni {demo}: tregon si punojnë gjërat, pa instaluar asgjë.',
    ],
    beforeExpertHtml: 'Para se të shkruani: {guides} shpjegojnë si t’i sillni shënimet dhe t’i mbani në çdo pajisje.',
    translateH: 'Ndihmoni në përkthimin e Octapse',
    translateSimpleHtml: 'Octapse po përkthehet në më shumë gjuhë. Nëse një fjalë tingëllon e gabuar ose e ngathët në gjuhën tuaj, mund të propozoni një më të përshtatshme te {translate}. Nuk nevojitet programim.',
    translateExpertHtml: 'Tekstet e aplikacionit, një listë termash për çdo gjuhë dhe rregullat e stilit ndodhen në {translate} (MIT). Njoftoni një tekst të gabuar me formularin e çështjes „Translation error“, ose ndryshoni <code>locales/&lt;code&gt;/</code> dhe hapni një pull request; <code>CONTRIBUTING.md</code> shpjegon si.',
    links: { guides: 'udhëzuesit', download: 'faqen e shkarkimit', demo: 'demon interaktive', slot: 'adresa e kontaktit', translate: 'octapse-translations në GitHub' },
  },
  zh: {
    title: 'Octapse 支持',
    description: '如何提问或报告问题。',
    kicker: '支持',
    h1: '问题与错误报告',
    ledeSimple: '遇到困难、发现有东西不能用，或者有个想法？写信给我们。用你自己的话写一段简短的留言就够了。',
    ledeExpert: '欢迎提问、报告错误和提出想法。每条消息只说一件事，能帮我们更快回复。',
    contact: '联系方式',
    howH: '怎样给我们写信',
    stepsHtml: [
      '写信到 {mail}。',
      '说明你想做什么，结果却发生了什么。',
      '写上你用的设备，例如“Android 15 手机”或“装 Fedora 的笔记本电脑”。',
      '附上 Octapse 的版本：打开 Settings，再打开 About，选择 Copy version info，然后粘贴到你的消息里（应用暂时只有英文界面）。',
    ],
    contactExpertHtml: '写信到 {mail}，并附上你的设备、系统版本和 Octapse 版本（Settings › About › Copy version info）。',
    replyTime: '我们通常会在几天内回复。',
    reportH: '有帮助的错误报告',
    report: [
      '从打开应用开始，到出现错误为止的操作步骤。',
      '你预期的结果，以及实际发生的情况。',
      '在一个新的空笔记文件夹里是否也会出现。',
      '如果是崩溃或卡死：大约发生在什么时候，当时应用在做什么。',
    ],
    privacyH: '你的笔记留在你身边',
    privacySimple: '请不要发送你的笔记。如果我们需要某条笔记来查找错误，会只向你要那一条，你可以先删去其中所有私人内容。',
    privacyExpert: '请不要发送你的笔记，除非我们为了复现错误向你要某一条笔记。',
    beforeH: '写信之前',
    beforeHtml: [
      '{guides}讲解如何把笔记迁移过来，并在每台设备上使用。',
      '{download}帮你为自己的设备选对文件。',
      '{demo}展示各项功能如何使用，无需安装任何东西。',
    ],
    beforeExpertHtml: '写信之前：{guides}讲解如何把笔记迁移过来，并在每台设备上使用。',
    translateH: '帮助翻译 Octapse',
    translateSimpleHtml: 'Octapse 正在被翻译成更多语言。如果某个词在你的语言里听起来不对或别扭，你可以在 {translate} 提出更好的说法。不需要会编程。',
    translateExpertHtml: '应用的文本、每种语言的术语表和风格规则都在 {translate}（MIT）。发现错误文本，可以用 Translation error 问题表单报告，或者修改 <code>locales/&lt;code&gt;/</code> 并提交拉取请求；<code>CONTRIBUTING.md</code> 说明了具体做法。',
    links: { guides: '指南', download: '下载页面', demo: '交互式演示', slot: '联系地址', translate: 'GitHub 上的 octapse-translations' },
  },
  fr: support_fr,
  es: support_es,
  pt: support_pt,
  pl: support_pl,
  cs: support_cs,
  tr: support_tr,
  ja: support_ja,
  ru: support_ru,
  uk: support_uk,
  sr: support_sr,
  hr: support_hr,
  bs: support_bs,
  gsw: support_gsw,
  'bar-it': support_barit,
};
