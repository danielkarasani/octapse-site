// Albanian text of the four tabs of <FeatureTabs /> and their previews, keyed by the ids of src/data/features.ts,
// which stays the English source and holds order, gates and Beta marks. Every list has the length and order of
// the English one; `named` replaces `html` when gates.appNames is on. Code, syntax and file extensions stay as in
// English; terms follow src/i18n/GLOSSARY.md and the app's Albanian term list (Ink = shkrim me dorë, Planner =
// planifikuesi, Link = lidhje); polite "ju"; quotation marks „…“.
import type { Feature } from '../../data/features';
import type { FeatureText, Previews } from '../strings/features';

export const tabs: Record<Feature['id'], FeatureText> = {
  notes: {
    label: 'Shënime dhe lidhje',
    simple: {
      headline: 'Shkruani shënime ashtu siç mendoni.',
      intro: 'Shkruani lirshëm, shtoni tituj dhe lista kontrolli dhe lidhni një shënim me një tjetër. Çdo shënim ruhet si skedar teksti i zakonshëm në një dosje që zgjidhni ju.',
      bullets: [
        { html: 'Hapni një dosje shënimesh që e keni tashmë; Octapse e lë çdo skedar siç ishte.' },
        { html: 'Gjeni çdo shënim ndërsa shkruani dhe riemërtoni një shënim pa prishur lidhjet drejt tij.' },
        { html: 'Tabelat, formulat matematikore dhe kodi mbeten të rregullta ndërsa shkruani.' },
        { html: 'Një pamje e qetë përqendrimi fsheh gjithçka përveç shënimit që keni përpara.' },
      ],
    },
    headline: 'Një redaktues i shpejtë Markdown që i respekton skedarët tuaj.',
    intro: 'Shkruani në parapamje të drejtpërdrejtë ose në Markdown të pastër, me <code>[[wikilinks]]</code>, <code>![[embeds]]</code> dhe lidhje kthyese të përfshira. Ndani panelet, lëvizni me tastierë ose kaloni te pamja e leximit, vetëm për lexim.',
    bullets: [
      {
        html: 'Hap dosje ekzistuese Markdown pa prekur asnjë skedar; kuti theksimi, <code>==highlights==</code>, <code>%%comments%%</code> dhe data me <code>📅</code>.',
        named: 'Hap dosje ekzistuese Markdown pa prekur asnjë skedar, edhe depot e Obsidian, duke e lënë të paprekur <code>.obsidian/</code>; kuti theksimi, <code>==highlights==</code>, <code>%%comments%%</code> dhe data me <code>📅</code>.',
      },
      { html: 'Kërkim ndërsa shkruani në të gjithë dosjen, përmendje pa lidhje për t’i kthyer në lidhje, riemërtim me ndryshime minimale te lidhjet dhe kërkim e zëvendësim në të gjithë dosjen, me parapamje.' },
      { html: 'Rrjeta tabelash, poshtëshënime, një shirit kopjimi te blloqet e kodit, ngjitje e zgjuar nga faqet e uebit dhe formula KaTeX me shiritin e vet të veglave.' },
      { html: 'Modaliteti i këshillave me <kbd>Ctrl</kbd> <kbd>J</kbd>, modaliteti i përqendrimit dhe dritare më vete në desktop.' },
    ],
    more: [
      { html: 'Front matter YAML ruhet saktësisht siç është shkruar.' },
      { html: 'Kërkim që shpërfill theksat dhe njëson drejtshkrimet gjermane.' },
      { html: 'Riemërtoni një shënim dhe çdo lidhje drejt tij përditësohet, me një zhbërje të vetme për gjithë ndryshimin.' },
      { html: 'Skedarë të vetëm <code>.md</code> të hapur drejtpërdrejt nga menaxheri i skedarëve.' },
    ],
  },
  tasks: {
    label: 'Detyra dhe planifikues',
    simple: {
      headline: 'Lista juaj e detyrave jeton brenda shënimeve tuaja.',
      intro: 'Shënoni një kutizë në çdo shënim dhe Octapse e mbledh në një listë të vetme. Pa aplikacion më vete për detyrat, pa numërues të kuq, pa bezdi.',
      bullets: [
        { html: 'Jepini një detyre një afat dhe ajo shfaqet atë ditë.' },
        { html: 'Renditni detyrat e sotme si të doni, me një kohëmatës kur ju duhet përqendrim.', tag: 'Opsionale' },
        { html: 'Një tabelë me kolona si „Për t’u bërë“, „Në punë“ dhe „Kryer“, nëse ju pëlqen ta shihni punën duke ecur.', tag: 'Opsionale' },
        { html: 'Një vështrim i shkurtër javor mbi atë që keni përfunduar.', tag: 'Opsionale' },
      ],
    },
    headline: 'Planifikim i thjeshtë, pa seri ditësh, pa distinktivë dhe pa blloqe kohe të ngurta.',
    intro: 'Octapse i lexon detyrat drejtpërdrejt nga shënimet tuaja dhe i shfaq aty ku punoni. Pa numërues të kuq vonesash, pa njoftime ngulmuese, pa bazë të dhënash më vete për detyrat.',
    bullets: [
      { html: 'Detyra <code>[ ]</code> <code>[/]</code> <code>[x]</code> <code>[-]</code> me <code>@due(…)</code>, <code>📅</code>, <code>@pri(…)</code>, <code>@est(…)</code> dhe një zgjedhës date dhe ore.' },
      { html: 'Një Day Queue e renditur me dorë dhe një pamje përqendrimi me kronometër ose me një kohëmatës Pomodoro që e aktivizoni vetë.', tag: 'Moduli i planifikuesit' },
      { html: 'Rreshta të thjeshtë <code>## Time log</code> në shënimin e ditës, objektiva javore (quest), një shënim rishikimi javor dhe një hartë nxehtësie e aktivitetit për 84 ditë.', tag: 'Moduli i planifikuesit' },
      { html: 'Kanban, Eisenhower dhe Sot: tre module më vete, secili i ngarkuar me faqe nga indeksi.', tag: 'Module opsionale' },
    ],
    more: [
      { html: 'Detyra që përsëriten, me orar të caktuar ose të numëruara nga dita kur i përfundoni.' },
      { html: 'Kohëzgjatje Pomodoro 25/5, 50/10 ose 90/20, të shfaqura si shirit i hollë ose si unazë.', tag: 'Moduli i planifikuesit' },
      { html: 'Kolonat Kanban vijnë nga etiketat <code>#status/</code>, me një numërim të thjeshtë të punës në vazhdim.', tag: 'Moduli Kanban' },
    ],
  },
  visual: {
    label: 'Mendim vizual',
    simple: {
      headline: 'Skiconi, vizatoni dhe hartëzoni idetë pranë shënimeve tuaja.',
      intro: 'Aktivizoni një mjet vizatimi vetëm kur një projekt ka nevojë për të. Vizatimet ruhen si skedarë të zakonshëm, që mund t’i hapin edhe programe të tjera.',
      bullets: [
        { html: 'Shkruani me dorë dhe vizatoni me laps në tablet; dora e mbështetur mbi ekran shpërfillet.', tag: 'Opsionale' },
        { html: 'Një tabelë e bardhë për diagrame të shpejta dhe tabela për të rregulluar idetë si karta mbi tryezë.', tag: 'Opsionale' },
        { html: 'Shihni titujt e një shënimi si hartë mendore dhe shihni si lidhen shënimet tuaja me njëri-tjetrin.', tag: 'Opsionale' },
      ],
    },
    headline: 'Skica, harta dhe diagrame, të ruajtura pranë shënimeve tuaja.',
    intro: 'Aktivizoni vetëm mjetin vizual që ju duhet për studim, kërkim ose arkitekturë. Çdo tabelë a vizatim ruhet si tekst i thjeshtë, JSON ose SVG standard.',
    bullets: [
      { html: 'Një kanavacë <code>.ink.svg</code> e ndjeshme ndaj presionit, me shpërfillje të pëllëmbës, gomë, laso dhe shënime të përfshira, e lexueshme në çdo shfletues.', tag: 'Moduli i shkrimit me dorë' },
      {
        html: 'Tabela të bardha në një ishull offline, me fonte të përfshira dhe lidhje te shënimet tuaja.',
        named: 'Tabela të bardha të përputhshme me Excalidraw, në një ishull offline, me fonte të përfshira dhe lidhje te shënimet tuaja.',
        tag: 'Moduli i tabelës së bardhë',
      },
      {
        html: 'Tabela <code>.canvas</code> me karta Markdown dhe harta mendore të vizatuara drejtpërdrejt nga një shënim, me importim dhe eksportim OPML.',
        named: 'Tabela <code>.canvas</code> (JSON Canvas) me karta Markdown dhe harta mendore të vizatuara drejtpërdrejt nga një shënim, me importim dhe eksportim OPML dhe FreeMind.',
        tag: 'Modulet e kanavacës dhe të hartës mendore',
      },
      { html: 'Një graf lokal me thellësi një ose dy lidhje dhe një graf i gjithë dosjes, i vendosur në një fill në sfond.', tag: 'Moduli i grafit' },
    ],
    more: [
      { html: 'Çdo modul vizual nis i çaktivizuar dhe nuk ngarkon asgjë derisa ta aktivizoni.' },
    ],
  },
  local: {
    label: 'Offline dhe privatësi',
    simple: {
      headline: 'Shënimet tuaja mbeten në pajisjen tuaj.',
      intro: 'Pa llogari, pa regjistrim dhe pa gjurmim. Octapse punon pa internet që në nisjen e parë.',
      bullets: [
        { html: 'Nëse aplikacioni mbyllet në mes të ruajtjes, shënimi juaj nuk dëmtohet.' },
        { html: 'Shënimet e fshira shkojnë fillimisht në një dosje koshi dhe ndryshimet e mëdha mund të zhbëhen.' },
        { html: 'Fotove që shtoni u hiqet vendndodhja.' },
        { html: 'Ktheni një shënim në një PDF të rregullt.' },
        { html: 'Mbani të njëjtat shënime në të gjitha pajisjet përmes serverit tuaj, nëse doni.' },
      ],
    },
    headline: 'Pa llogari, ruajtje që u qëndrojnë rrëzimeve, sinkronizim opsional.',
    intro: 'Gjithçka punon offline që në nisjen e parë. Funksionet e rrjetit mbeten të çaktivizuara derisa ta drejtoni një modul opsional te serveri juaj.',
    bullets: [
      { html: 'Çdo ruajtje shkruan një skedar të përkohshëm dhe e riemërton, e testuar me një proces të ndalur me forcë në mes të ruajtjes. Shënimet e fshira shkojnë te <code>.trash/</code>; pamje të çastit para ndryshimeve masive, me zhbërje.' },
      { html: 'Rikthim me parapamje të çdo ndryshimi dhe të dhëna vendndodhjeje të hequra nga fotot që shtoni.' },
      {
        html: 'Sinkronizim përmes WebDAV dhe HTTPS me serverin tuaj: kopje konflikti në vend të mbishkrimeve të heshtura, fjalëkalimet në mbajtësen e çelësave të sistemit.',
        named: 'Sinkronizim përmes WebDAV dhe HTTPS me serverin tuaj, për shembull Nextcloud: kopje konflikti në vend të mbishkrimeve të heshtura, fjalëkalimet në mbajtësen e çelësave të sistemit.',
        tag: 'Moduli i sinkronizimit',
      },
      { html: 'Parapamje Typst dhe eksportim në Markdown ose në një PDF të krijuar me Typst.', tag: 'Typst dhe eksportim' },
    ],
    more: [
      { html: 'Kopje rezervë <code>.zip</code> të planifikuara.', tag: 'Moduli i kopjeve rezervë' },
      { html: 'Shënim i shpejtë në Android me një hap të vetëm.' },
    ],
  },
};

export const previews: Previews = {
  cap: 'Parapamje interaktive. Para nisjes do të zëvendësohet me pamje të vërteta ekrani.',
  notes: {
    treeSimple: 'Fundjavë në Lisbonë',
    treeExpert: 'Përmbledhje e projektit dhe e kantierit',
    modes: 'Redaktim ose lexim',
    edit: { label: 'Redakto', say: 'Pamja e redaktimit aktive: Markdown i drejtpërdrejtë në skedarë të thjeshtë.' },
    read: { label: 'Vetëm lexim', say: 'Pamja e leximit aktive: lidhjet mbeten të klikueshme.' },
    callout: 'Shënim',
    calloutSimple: 'Biletat e trenit u rezervuan; hoteli duhet ende të konfirmohet.',
    tableSimple: [['Zëri', 'Kosto', 'Gjendja'], ['Treni', '64 €', 'Rezervuar'], ['Hoteli', '2 netë', 'Për t’u konfirmuar']],
    calloutExpert: 'Shifrat e energjisë dhe të pikës tremujore të barazimit u verifikuan offline.',
    tableExpert: [['Treguesi', 'Vlera', 'Fusha'], ['Kulmi PV', '108 kW', 'Energji'], ['Pika e barazimit', '800 copë', 'Ekonomi']],
    hints: 'Demo e këshillave të tastierës',
    keys: [
      { label: 'Hap', say: 'U hap një shënim nga lista.' },
      { label: 'Ndaj', say: 'U hap një shënim i dytë krah për krah.' },
      { label: 'Lidh', say: 'U fut një lidhje te një shënim tjetër.' },
      { label: 'Kërko', say: 'Kërkoni në të gjitha shënimet ndërsa shkruani' },
    ],
    statusSimple: 'Klikoni një shkronjë për të shkuar drejt te një veprim, ose kaloni te „Vetëm lexim“.',
    statusExpert: 'Klikoni një këshillë tasti për lëvizjen me Ctrl+J, ose kaloni te modaliteti „Vetëm lexim“.',
  },
  tasks: {
    views: 'Ndërrimi i pamjes së detyrave',
    boardSimple: 'Tabela',
    prioSimple: 'Përparësitë',
    add: '+ Shto kartë',
    addCards: ['Verifiko objektivat OEE', 'Dërgo draftin e faturës', 'Kontrollo balancimin e rotorit'],
    cols: { next: 'Për t’u bërë', doing: 'Në punë', done: 'Kryer' },
    cards: { next: ['Rishiko buxhetin', 'Kurba e mikrorrjetit'], doing: ['Kontrolli i llogaritjes së traut'], done: ['Etapat e T1'] },
    eisen: [
      { q: 'Bëj së pari', x: 'Rishiko buxhetin javor' },
      { q: 'Planifiko', x: 'Simulimi i kulmit BESS' },
      { q: 'Delego', x: 'Regjistri i kronometrit të stacionit S3' },
      { q: 'Më vonë', x: 'Arkivo ofertat e vjetra' },
    ],
    statusSimple: 'Klikoni një kartë për ta çuar përpara, ose kaloni te Përparësitë.',
    statusExpert: 'Klikoni çdo kartë për ta kaluar në kolonën tjetër, ose kaloni te Eisenhower.',
    added: 'U shtua „{x}“.',
    moved: '„{x}“ u zhvendos te {col}.',
    done: 'kryer',
    open: 'e hapur',
  },
  graph: {
    treeSimple: 'Shënime të lidhura',
    treeExpert: 'Grafi lokal i lidhjeve',
    depth: 'Ndërrimi i thellësisë së grafit',
    one: { label: '1 lidhje', say: 'Thellësia 1: vetëm lidhjet e drejtpërdrejta.' },
    two: { label: '2 lidhje', say: 'Thellësia 2: përfshin edhe shënimet fqinje.' },
    aria: 'Graf interaktiv i lidhjeve mes fushave',
    nodes: {
      weekly: { label: 'Plani-javor', say: 'Plani-javor.md · qendra që lidh 4 fusha' },
      energy: { label: 'Mikrorrjeti-PV', say: 'Mikrorrjeti-PV.md · 2 lidhje · dispeçim 120 kWp' },
      beam: { label: 'Llogaritje-trau', say: 'Llogaritje-trau.md · 2 lidhje · rast ngarkese me SFD dhe BMD' },
      econ: { label: 'Kosto-njësie', say: 'Kosto-për-njësi.md · 2 lidhje · model i pikës së barazimit' },
      ind: { label: 'Balancimi', say: 'Montimi-VSM.md · 1 lidhje · linjë me takt 45 s' },
      daily: { label: 'Dita', say: '2026-12-17.md · 1 lidhje · shënim i ditës në thellësi 2' },
    },
    statusSimple: 'Klikoni një shënim për të parë me se lidhet.',
    statusExpert: 'Plani-javor.md · klikoni një nyje ose ndërroni thellësinë mes 1 dhe 2 lidhjesh.',
  },
  modules: {
    settings: 'Cilësimet',
    extras: 'Shtesa',
    modules: 'Module',
    simulate: 'Simulo ruajtjen',
    steps: ['1/4: Shkruan .tmp (origjinali i paprekur)', '2/4: Zbraz buferin dhe fsync()', '3/4: Riemërtim atomik .tmp -> .md', '4/4: Skedari i paprekur (0 shkrime të pjesshme).'],
    names: { planner: 'Planifikuesi', ink: 'Shkrim me dorë', whiteboard: 'Tabelë e bardhë', graph: 'Grafi', typst: 'PDF Typst', sync: 'Sinkronizim' },
    statusSimple: 'Aktive: Planifikuesi dhe Shkrim me dorë. Prekni një çelës për të aktivizuar ose çaktivizuar një shtesë.',
    statusExpert: 'Aktive: Planifikuesi, Shkrim me dorë · modulet e çaktivizuara nuk krijojnë asnjë tabelë në indeks.',
    active: 'Aktive: {x} ({n} të çaktivizuara).',
    none: 'Aktive: vetëm shënime dhe detyra (modulet opsionale të çaktivizuara).',
    atomic: 'Shkrim atomik gati: skedar i përkohshëm → fsync → riemërtim.',
  },
};
