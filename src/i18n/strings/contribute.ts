// Strings of /contribute in every language (src/i18n/index.ts). Fields ending in Html are rendered with set:html;
// the page fills {issue} (new GitHub issue), {issues} (open issues), {mail} (contact address or its slot),
// {support}, {translate}, {folders} and {download} with links. Card order: report, translate, folders, test, word.
// The "test" card shows only once releases.json publicTestVersions is true (owner 2026-12-19).
import type { Dict } from '../index';
import { contribute as contribute_fr } from '../data/contribute.fr';
import { contribute as contribute_es } from '../data/contribute.es';
import { contribute as contribute_pt } from '../data/contribute.pt';
import { contribute as contribute_pl } from '../data/contribute.pl';
import { contribute as contribute_cs } from '../data/contribute.cs';
import { contribute as contribute_tr } from '../data/contribute.tr';
import { contribute as contribute_ja } from '../data/contribute.ja';
import { contribute as contribute_ru } from '../data/contribute.ru';
import { contribute as contribute_uk } from '../data/contribute.uk';
import { contribute as contribute_sr } from '../data/contribute.sr';
import { contribute as contribute_hr } from '../data/contribute.hr';
import { contribute as contribute_bs } from '../data/contribute.bs';
import { contribute as contribute_gsw } from '../data/contribute.gsw';
import { contribute as contribute_barit } from '../data/contribute.bar-it';

export type Card = { h: string; simpleHtml: string; expertHtml: string };
export type Contribute = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  listLabel: string; // aria-label of the card list
  cards: { report: Card; translate: Card; folders: Card; test: Card; word: Card };
  links: { issue: string; issues: string; slot: string; support: string; translate: string; folders: string; download: string };
  endHeadline: string;
  endSecondary: string;
};

export const contribute: Dict<Contribute> = {
  en: {
    title: 'Help make Octapse better',
    description: 'Report a bug, suggest an idea, help translate or share an example folder for your field.',
    kicker: 'Contribute',
    h1: 'Help make Octapse better',
    ledeSimple: 'You do not need to write code. A clear bug report, a better word in your language or a folder idea for your field all help.',
    ledeExpert: 'The app’s code is private for now, so help happens through issues, translations and example folders.',
    listLabel: 'Ways to help',
    cards: {
      report: {
        h: 'Report a bug or share an idea',
        simpleHtml: 'Found something that does not work, or wish Octapse could do something? {issue} on GitHub. No GitHub account? Write to {mail}.',
        expertHtml: '{issue}: one bug or idea per issue, with the steps, what you expected, what happened, your device and the Octapse version. Check the {issues} first. Without a GitHub account: {mail}.',
      },
      translate: {
        h: 'Help translate',
        simpleHtml: 'The site comes in {count} languages. Suggest a better word, or help start a new language, in the {translate}.',
        expertHtml: 'The app’s texts and a term list per language live in the {translate} (MIT). Propose changes as pull requests; new languages start from its template.',
      },
      folders: {
        h: 'Share a folder idea',
        simpleHtml: 'Show how you would use Octapse in your field: a few short notes in a folder, like the {folders}. Good ideas can join them.',
        expertHtml: 'A small folder of plain <code>.md</code> files, written by you, with nothing private in it. Attach it as a <code>.zip</code> to a new issue. See the {folders} for the style.',
      },
      test: {
        h: 'Try test versions',
        simpleHtml: 'Install a test version from the {download} and tell us what breaks. Test versions can still have rough edges, so keep a copy of your notes folder.',
        expertHtml: 'Test versions are on the {download}. Report regressions with the version from Settings › About › Copy version info. Keep a backup of your folder.',
      },
      word: {
        h: 'Tell someone',
        simpleHtml: 'Know someone whose notes are spread across many apps? Send them a link to this site.',
        expertHtml: 'A link from your own page, notes or list helps others find Octapse. The site has no share buttons, so nothing tracks you.',
      },
    },
    links: { issue: 'Open an issue', issues: 'open issues', slot: 'our project e-mail (coming soon)', support: 'Help page', translate: 'translations repository', folders: 'example folders', download: 'Download page' },
    endHeadline: 'Thank you for helping.',
    endSecondary: 'Try the demo',
  },
  de: {
    title: 'Hilf mit, Octapse besser zu machen',
    description: 'Melde einen Fehler, schlag eine Idee vor, hilf beim Übersetzen oder teile einen Beispielordner für dein Fach.',
    kicker: 'Mitmachen',
    h1: 'Hilf mit, Octapse besser zu machen',
    ledeSimple: 'Du musst nicht programmieren können. Eine klare Fehlermeldung, ein besseres Wort in deiner Sprache oder eine Ordneridee für dein Fach helfen schon.',
    ledeExpert: 'Der Code der App ist vorerst privat. Mithelfen geht über Issues, Übersetzungen und Beispielordner.',
    listLabel: 'Wege mitzuhelfen',
    cards: {
      report: {
        h: 'Fehler melden oder Idee teilen',
        simpleHtml: 'Etwas funktioniert nicht, oder du wünschst dir etwas von Octapse? {issue} auf GitHub. Kein GitHub-Konto? Schreib an {mail}.',
        expertHtml: '{issue}: ein Fehler oder eine Idee pro Issue, mit den Schritten, dem erwarteten und dem tatsächlichen Ergebnis, deinem Gerät und der Octapse-Version. Sieh zuerst bei den {issues} nach. Ohne GitHub-Konto: {mail}.',
      },
      translate: {
        h: 'Beim Übersetzen helfen',
        simpleHtml: 'Die Website gibt es in {count} Sprachen. Schlag im {translate} ein besseres Wort vor oder hilf, eine neue Sprache zu beginnen.',
        expertHtml: 'Die Texte der App und eine Begriffsliste pro Sprache liegen im {translate} (MIT). Änderungen kommen als Pull Request; eine neue Sprache beginnt mit der Vorlage dort.',
      },
      folders: {
        h: 'Eine Ordneridee teilen',
        simpleHtml: 'Zeig, wie du Octapse in deinem Fach nutzen würdest: ein paar kurze Notizen in einem Ordner, wie die {folders}. Gute Ideen können dazukommen.',
        expertHtml: 'Ein kleiner Ordner mit einfachen <code>.md</code>-Dateien, von dir geschrieben, ohne Privates. Häng ihn als <code>.zip</code> an ein neues Issue. Den Stil zeigen die {folders}.',
      },
      test: {
        h: 'Testversionen ausprobieren',
        simpleHtml: 'Installiere eine Testversion von der {download} und sag uns, was nicht klappt. Testversionen können noch Ecken und Kanten haben, also behalte eine Kopie deines Notizordners.',
        expertHtml: 'Testversionen gibt es auf der {download}. Melde Rückschritte mit der Version aus Einstellungen › Über Octapse › Versionsangaben kopieren. Behalte eine Sicherung deines Ordners.',
      },
      word: {
        h: 'Weitersagen',
        simpleHtml: 'Du kennst jemanden, dessen Notizen über viele Apps verstreut sind? Schick ihm oder ihr einen Link zu dieser Seite.',
        expertHtml: 'Ein Link von deiner eigenen Seite, deinen Notizen oder deiner Liste hilft anderen, Octapse zu finden. Die Seite hat keine Teilen-Knöpfe, also verfolgt dich nichts.',
      },
    },
    links: { issue: 'Öffne ein Issue', issues: 'offenen Issues', slot: 'unsere Projekt-E-Mail (folgt bald)', support: 'Hilfeseite', translate: 'Übersetzungs-Repository', folders: 'Beispielordner', download: 'Download-Seite' },
    endHeadline: 'Danke, dass du mithilfst.',
    endSecondary: 'Demo ausprobieren',
  },
  it: {
    title: 'Aiuta a migliorare Octapse',
    description: 'Segnala un errore, proponi un’idea, aiuta a tradurre o condividi una cartella di esempio per il tuo campo.',
    kicker: 'Contribuire',
    h1: 'Aiuta a migliorare Octapse',
    ledeSimple: 'Non serve saper programmare. Una segnalazione chiara, una parola più adatta nella tua lingua o un’idea di cartella per il tuo campo aiutano già.',
    ledeExpert: 'Per ora il codice dell’app è privato: si contribuisce con issue, traduzioni e cartelle di esempio.',
    listLabel: 'Modi per aiutare',
    cards: {
      report: {
        h: 'Segnala un errore o condividi un’idea',
        simpleHtml: 'Qualcosa non funziona, o vorresti che Octapse facesse qualcosa? {issue} su GitHub. Non hai un account GitHub? Scrivi a {mail}.',
        expertHtml: '{issue}: un errore o un’idea per issue, con i passaggi, il risultato atteso e quello ottenuto, il tuo dispositivo e la versione di Octapse. Controlla prima le {issues}. Senza account GitHub: {mail}.',
      },
      translate: {
        h: 'Aiuta a tradurre',
        simpleHtml: 'Il sito è disponibile in {count} lingue. Proponi una parola più adatta, o aiuta ad avviare una nuova lingua, nel {translate}.',
        expertHtml: 'I testi dell’app e un elenco di termini per lingua si trovano nel {translate} (MIT). Le modifiche arrivano come pull request; una nuova lingua parte dal modello presente lì.',
      },
      folders: {
        h: 'Condividi un’idea di cartella',
        simpleHtml: 'Mostra come useresti Octapse nel tuo campo: qualche breve nota in una cartella, come le {folders}. Le idee riuscite possono aggiungersi.',
        expertHtml: 'Una piccola cartella di semplici file <code>.md</code>, scritti da te, senza nulla di privato. Allegala come <code>.zip</code> a una nuova issue. Lo stile è quello delle {folders}.',
      },
      test: {
        h: 'Prova le versioni di test',
        simpleHtml: 'Installa una versione di test dalla {download} e dicci cosa non va. Le versioni di test possono avere ancora qualche imperfezione, quindi tieni una copia della tua cartella di note.',
        expertHtml: 'Le versioni di test sono nella {download}. Segnala le regressioni con la versione da Impostazioni › Informazioni su Octapse › Copy version info. Tieni un backup della tua cartella.',
      },
      word: {
        h: 'Passaparola',
        simpleHtml: 'Conosci qualcuno con le note sparse in tante app? Mandagli un link a questo sito.',
        expertHtml: 'Un link dalla tua pagina, dalle tue note o da una tua lista aiuta altri a trovare Octapse. Il sito non ha pulsanti di condivisione, quindi niente ti traccia.',
      },
    },
    links: { issue: 'Apri una issue', issues: 'issue aperte', slot: 'la nostra e-mail di progetto (in arrivo)', support: 'pagina di aiuto', translate: 'repository delle traduzioni', folders: 'cartelle di esempio', download: 'pagina Download' },
    endHeadline: 'Grazie per il tuo aiuto.',
    endSecondary: 'Prova la demo',
  },
  sq: {
    title: 'Ndihmoni ta bëjmë Octapse më të mirë',
    description: 'Raportoni një gabim, propozoni një ide, ndihmoni me përkthimin ose ndani një dosje shembull për fushën tuaj.',
    kicker: 'Kontribuoni',
    h1: 'Ndihmoni ta bëjmë Octapse më të mirë',
    ledeSimple: 'Nuk ju duhet të dini të programoni. Një raport i qartë gabimi, një fjalë më e mirë në gjuhën tuaj ose një ide dosjeje për fushën tuaj ndihmojnë.',
    ledeExpert: 'Kodi i aplikacionit për momentin është privat, ndaj ndihma vjen përmes issue-ve, përkthimeve dhe dosjeve shembull.',
    listLabel: 'Mënyra për të ndihmuar',
    cards: {
      report: {
        h: 'Raportoni një gabim ose ndani një ide',
        simpleHtml: 'Diçka nuk funksionon, apo dëshironi që Octapse të bëjë diçka? {issue} në GitHub. Nuk keni llogari GitHub? Shkruani te {mail}.',
        expertHtml: '{issue}: një gabim ose një ide për çdo issue, me hapat, çfarë prisnit, çfarë ndodhi, pajisjen tuaj dhe versionin e Octapse. Shikoni fillimisht {issues}. Pa llogari GitHub: {mail}.',
      },
      translate: {
        h: 'Ndihmoni me përkthimin',
        simpleHtml: 'Faqja është në {count} gjuhë. Propozoni një fjalë më të mirë, ose ndihmoni të nisë një gjuhë e re, te {translate}.',
        expertHtml: 'Tekstet e aplikacionit dhe një listë termash për çdo gjuhë ndodhen te {translate} (MIT). Ndryshimet propozohen si pull request; një gjuhë e re nis nga shablloni që gjendet aty.',
      },
      folders: {
        h: 'Ndani një ide dosjeje',
        simpleHtml: 'Tregoni si do ta përdornit Octapse në fushën tuaj: disa shënime të shkurtra në një dosje, si {folders}. Idetë e mira mund t’u shtohen atyre.',
        expertHtml: 'Një dosje e vogël me skedarë të thjeshtë <code>.md</code>, të shkruar nga ju, pa asgjë private. Bashkëngjiteni si <code>.zip</code> te një issue e re. Stilin e tregojnë {folders}.',
      },
      test: {
        h: 'Provoni versionet e testimit',
        simpleHtml: 'Instaloni një version testimi nga {download} dhe na tregoni çfarë nuk shkon. Versionet e testimit mund të kenë ende mangësi, ndaj mbani një kopje të dosjes suaj të shënimeve.',
        expertHtml: 'Versionet e testimit janë te {download}. Raportoni regresionet me versionin nga Cilësimet › Rreth Octapse › Copy version info. Mbani një kopje rezervë të dosjes suaj.',
      },
      word: {
        h: 'Tregojuni të tjerëve',
        simpleHtml: 'Njihni dikë që i ka shënimet të shpërndara në shumë aplikacione? Dërgojini një lidhje për këtë faqe.',
        expertHtml: 'Një lidhje nga faqja, shënimet ose lista juaj i ndihmon të tjerët ta gjejnë Octapse. Faqja nuk ka butona ndarjeje, ndaj asgjë nuk ju gjurmon.',
      },
    },
    links: { issue: 'Hapni një issue', issues: 'issue-t e hapura', slot: 'e-mailin e projektit (së shpejti)', support: 'faqja e ndihmës', translate: 'depoja e përkthimeve', folders: 'dosjet shembull', download: 'faqja e shkarkimit' },
    endHeadline: 'Faleminderit që ndihmoni.',
    endSecondary: 'Provoni demon',
  },
  zh: {
    title: '一起让 Octapse 更好',
    description: '报告问题、提出想法、帮忙翻译，或为你的领域分享一个示例文件夹。',
    kicker: '参与',
    h1: '一起让 Octapse 更好',
    ledeSimple: '不需要会写代码。一份清楚的问题报告、你的语言里一个更好的词，或者为你的领域设计的一个文件夹，都很有帮助。',
    ledeExpert: '应用的代码暂时不公开，所以参与方式是 issue、翻译和示例文件夹。',
    listLabel: '参与方式',
    cards: {
      report: {
        h: '报告问题或分享想法',
        simpleHtml: '发现有地方不好用，或者希望 Octapse 能做某件事？在 GitHub 上{issue}。没有 GitHub 账号？写信到 {mail}。',
        expertHtml: '{issue}：每个 issue 只写一个问题或想法，附上操作步骤、预期结果、实际结果、你的设备和 Octapse 版本。请先查看{issues}。没有 GitHub 账号：{mail}。',
      },
      translate: {
        h: '帮忙翻译',
        simpleHtml: '本网站有 {count} 种语言版本。可以在{translate}里建议更好的用词，或者帮忙开始一种新语言。',
        expertHtml: '应用的文本和每种语言的术语表都在{translate}里（MIT）。修改以 pull request 提交；新语言从那里的模板开始。',
      },
      folders: {
        h: '分享一个文件夹创意',
        simpleHtml: '展示你会怎样在自己的领域里用 Octapse：一个文件夹里放几条简短的笔记，就像{folders}那样。好的创意可以加入其中。',
        expertHtml: '一个小文件夹，里面是你自己写的普通 <code>.md</code> 文件，不含任何隐私内容。打包成 <code>.zip</code> 附在新 issue 里。风格可参考{folders}。',
      },
      test: {
        h: '试用测试版本',
        simpleHtml: '从{download}安装测试版本，告诉我们哪里出了问题。测试版本可能还不够完善，请保留一份笔记文件夹的副本。',
        expertHtml: '测试版本在{download}。报告回归问题时，请附上“设置 › 关于 Octapse › Copy version info”里的版本。请备份你的文件夹。',
      },
      word: {
        h: '告诉别人',
        simpleHtml: '认识笔记散落在很多应用里的人吗？把这个网站的链接发给他们。',
        expertHtml: '从你自己的网页、笔记或列表里加一个链接，能帮别人找到 Octapse。网站没有分享按钮，所以不会追踪你。',
      },
    },
    links: { issue: '提交 issue', issues: '已有的 issue', slot: '我们的项目邮箱（即将提供）', support: '帮助页面', translate: '翻译仓库', folders: '示例文件夹', download: '下载页面' },
    endHeadline: '谢谢你的帮助。',
    endSecondary: '试试演示',
  },
  fr: contribute_fr,
  es: contribute_es,
  pt: contribute_pt,
  pl: contribute_pl,
  cs: contribute_cs,
  tr: contribute_tr,
  ja: contribute_ja,
  ru: contribute_ru,
  uk: contribute_uk,
  sr: contribute_sr,
  hr: contribute_hr,
  bs: contribute_bs,
  gsw: contribute_gsw,
  'bar-it': contribute_barit,
};
