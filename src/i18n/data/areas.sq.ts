// Albanian text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Code, syntax and file extensions stay as in English;
// terms follow src/i18n/GLOSSARY.md and the app's Albanian term list.
import type { AreaId } from '../../data/usecases';
import type { AreaText } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Jeta e përditshme',
    eyebrow: 'Jeta personale dhe planifikim i qetë',
    headline: 'Mbani listat e blerjeve, planet e udhëtimeve, recetat dhe shënimet e ditës në një dosje të qetë.',
    simpleDesc: 'Shkruani lista të zakonshme, shënoni çfarë keni bërë ndërkohë dhe mbani fotot e recetat offline në telefonin dhe kompjuterin tuaj, pa llogari dhe pa reklama.',
    expertNote: 'Detyra bazë Markdown (- [ ] / @due), rreshta të shtuar nën ## Time log në shënimin e ditës, Day Queue opsionale dhe heqje automatike e vendndodhjes EXIF nga fotot.',
    examples: [
      { title: 'Blerjet e javës dhe punët e vogla', desc: 'Shënoni artikujt në telefon; rreshtat e kryer mbeten të rregullt si tekst i thjeshtë.', file: 'Plani-javor.md' },
      { title: 'Udhëtime dhe lista bagazhesh', desc: 'Mbani oraret e trenave, hartat dhe fotot offline në një dosje udhëtimi.', file: 'Ecje-në-Dolomite.md' },
      { title: 'Receta dhe shtëpia', desc: 'Lidhni recetat e preferuara, sasitë dhe kujtesat për punimet e rinovimit.', file: 'Receta.md' },
    ],
    demoLinks: ['Provoni shënimet e përditshme në demo'],
  },
  education: {
    tabLabel: 'Arsimi',
    eyebrow: 'Shkolla, universitete dhe mësimdhënie',
    headline: 'Mbani shënimet e leksioneve, përmbledhjet e leximeve dhe shkrimin me dorë në tablet krah për krah.',
    simpleDesc: 'E përshtatshme për studentë dhe mësues: mbani çdo lëndë në dosjen e vet, vizatoni shpjegime me laps dhe përgatitni fletë të rregullta offline.',
    expertNote: 'Formula KaTeX që vizatohen vetëm kur nevojiten, parapamje native Typst .typ (Beta), fletore .ink.svg të ndjeshme ndaj presionit dhe karta mësimi FSRS-6 të planifikuara.',
    examples: [
      { title: 'Shënime leksionesh dhe seminaresh', desc: 'Bashkoni skema të shkruara në tastierë me diagrame të vizatuara me dorë në tablet.', file: 'Shënime-leksioni.md' },
      { title: 'Plane mësimi dhe programe', desc: 'Organizoni temat e semestrit, datat e detyrave dhe fletë për t’u shtypur.', file: 'Plani-i-kursit.md' },
      { title: 'Përgatitja për provime', desc: 'Mblidhni formulat kryesore, listat e kontrollit dhe orë të qeta studimi.', file: 'Përgatitje-provimi.md' },
    ],
    demoLinks: ['Provoni shënimet e studimit në demo'],
  },
  literature: {
    tabLabel: 'Letërsia',
    eyebrow: 'Libra, ese dhe shkenca humane',
    headline: 'Lexoni thellë, ruani citate, lidhni tema dhe shkruani drafte të gjata pa rrëmujë.',
    simpleDesc: 'E krijuar për studiues të letërsisë, shkrimtarë dhe lexues: kapitujt, citatet me numër faqeje dhe lidhjet mes personazheve mbeten bashkë, në tekst të thjeshtë që zgjat.',
    expertNote: '[[wikilinks]] në të dy drejtimet, përmendje pa lidhje që kthehen në lidhje, poshtëshënime, tabela GFM, modaliteti i përqendrimit dhe skema harte mendore të ndërtuara nga titujt.',
    examples: [
      { title: 'Shënime për libra dhe artikuj', desc: 'Ruani citate të sakta, numra faqesh dhe mendime krah për krah.', file: 'Ditari-i-leximit.md' },
      { title: 'Ese dhe dorëshkrime', desc: 'Fshihni shiritat anësorë në modalitetin e përqendrimit dhe punoni vetëm me një kapitull.', file: 'Skema-e-librit.md' },
      { title: 'Tema dhe bibliografi', desc: 'Lidhni autorë, motive dhe burime, që idetë të ndiqen lehtë.', file: 'Harta-letrare.canvas' },
    ],
    demoLinks: ['Hapni skemën e shkrimit', 'Provoni pamjen e hartës mendore'],
  },
  design: {
    tabLabel: 'Dizajn dhe art',
    eyebrow: 'Mendje vizuale, studio dhe krijues',
    headline: 'Fiksoni referenca, skiconi faqosje me laps dhe mbani përshkrimet e projekteve pranë veprave tuaja.',
    simpleDesc: 'Rregulloni imazhe, shënime për ngjyrat dhe skica të shpejta në tabela vizuale të hapura, ndërsa komentet e klientëve dhe specifikimet e shtypit mbeten të shkruara me rregull.',
    expertNote: 'Kanavacë e pafundme .ink.svg për stilusin (shpërfillje e pëllëmbës, laso, gomë), tabela .canvas 1.0, tabelë e bardhë offline si ishull më vete dhe gjetje lokale e fotove të dyfishta.',
    examples: [
      { title: 'Moodboard vizuale', desc: 'Vendosni skica, shënime dhe korniza referimi bashkë në një tabelë.', file: 'Moodboard.canvas' },
      { title: 'Skica të shpejta me laps', desc: 'Hidhni kompozime ose logo në skedarë SVG të hapur, që shihen kudo.', file: 'Skica.ink.svg' },
      { title: 'Regjistri i ekspozitave dhe i studios', desc: 'Ndiqni kostot e materialeve, përmasat e kornizave dhe afatet e galerive.', file: 'Përshkrimi-i-studios.md' },
    ],
    demoLinks: ['Eksploroni tabelat vizuale', 'Provoni tabelën e bardhë dhe shkrimin me dorë'],
  },
  music: {
    tabLabel: 'Muzika',
    eyebrow: 'Ditarë ushtrimesh, tekste dhe kompozim këngësh',
    headline: 'Ruani tekste, akorde, lista këngësh dhe ditarë të qetë ushtrimesh offline.',
    simpleDesc: 'Shkruani strofat pastër, shënoni tempin ose tonalitetin anash, skiconi strukturën e këngëve dhe mbani shënimet e provave gati në telefon ose tablet.',
    expertNote: 'Blloqe me shkronja me gjerësi fikse për të radhitur akordet, kohëmatës i qetë përqendrimi me kronometër dhe Pomodoro, rreshta nën ## Time log dhe eksportim PDF offline (Beta).',
    examples: [
      { title: 'Këngë dhe akorde', desc: 'Tekstet, radha e strofave dhe ndërrimet e akordeve mbeten të lexueshme në skenë.', file: 'Skicë-kënge.md' },
      { title: 'Rutina ushtrimesh', desc: 'Shënoni pjesët që keni ushtruar dhe objektivat e tempit, pa numërues të zhurmshëm ditësh radhazi.', file: 'Ditari-i-ushtrimeve.md' },
      { title: 'Lista këngësh dhe koncerte', desc: 'Radha e këngëve, listat e kontrollit për pajisjet dhe shënimet për vendin, në një dosje.', file: 'Setlist.md' },
    ],
    demoLinks: ['Hapni shkrimin dhe planifikuesin'],
  },
  creative: {
    tabLabel: 'Krijimtari dhe media',
    eyebrow: 'Planifikim përmbajtjesh, skenarë dhe rrëfim',
    headline: 'Planifikoni me qetësi skenarë, seanca fotografike, kalendarë editorialë dhe postime për rrjetet sociale.',
    simpleDesc: 'Çojini idetë nga shkëndija e parë te pjesa e publikuar, me tabela të thjeshta gjendjeje, lista xhirimesh dhe përshkrime që nuk zhduken kurrë brenda një platforme sociale.',
    expertNote: 'Tabela Kanban të drejtuara nga etiketat #status/, tregues të qetë WIP, matrica Eisenhower 2x2 për përparësitë dhe storyboard .canvas.',
    examples: [
      { title: 'Kalendari editorial', desc: 'Ndiqni idetë nga drafti te data e planifikuar, me lista kontrolli javore.', file: 'Plani-i-përmbajtjes.md' },
      { title: 'Skenarë për video dhe podcast', desc: 'Lidhni me rregull shënimet e kërkimit, shenjat kohore dhe pyetjet për të ftuarit.', file: 'Episodi-012.md' },
      { title: 'Lista kontrolli për xhirime', desc: 'Mbani bashkë skemat e ndriçimit, shënimet për vendet dhe draftet e përshkrimeve.', file: 'Lista-e-xhirimeve.md' },
    ],
    demoLinks: ['Hapni përmbajtjet dhe Kanban'],
  },
  business: {
    tabLabel: 'Biznes dhe karrierë',
    eyebrow: 'Shënime pune, financa dhe planifikim karriere',
    headline: 'Organizoni takime, memo për klientët, buxhete dhe shënime karriere në skedarë që i mbani ju.',
    simpleDesc: 'Mbani veprimet nga takimet, supozimet tremujore, draftet e portofolit dhe përgatitjen për intervista në tekst të thjeshtë, që mund ta ruani si kopje rezervë dhe ta ndani me këdo.',
    expertNote: 'Modele të ndërlidhura të kostos për njësi, Market-BreakEven.ink.svg, paneli Sot, pamje detyrash Kanban/Eisenhower dhe sinkronizim WebDAV opsional (Beta e planifikuar).',
    examples: [
      { title: 'Takime dhe vazhdimi i tyre', desc: 'Shkruani veprimet brenda çdo shënimi takimi dhe rishikojini në një radhë të vetme.', file: 'Shënime-klientësh.md' },
      { title: 'Ekonomi dhe memo', desc: 'Mbani të lidhura buxhetet, supozimet dhe përmbledhjet e qarta të vendimeve.', file: 'Kosto-për-njësi.md' },
      { title: 'Karrierë dhe portofole', desc: 'Përditësoni me kohë draftet e CV-së, letrat e motivimit dhe historitë për intervista.', file: 'Shënime-karriere.md' },
    ],
    demoLinks: ['Provoni ekonominë dhe biznesin'],
  },
  software: {
    tabLabel: 'Softuer dhe informatikë',
    eyebrow: 'Zhvillues, arkitektë dhe studiues',
    headline: 'Mbani RFC, runbook, tabela arkitekture dhe specifikime në tekst të thjeshtë pranë punës suaj.',
    simpleDesc: 'Kërkim i shpejtë nga tastiera, blloqe kodi të pastra dhe tabela diagramesh në skedarë të zakonshëm, që punojnë mirë me Git dhe me çdo redaktues.',
    expertNote: 'SQLite FTS5 native në Rust mbi 100 000 shënime, këshilla tastiere me Ctrl+J, ruajtje atomike temp+rename, diff që ruajnë çdo bajt dhe grafi lokal i lidhjeve.',
    examples: [
      { title: 'Arkitekturë dhe RFC', desc: 'Versiononi vendimet teknike si Markdown të lexueshëm pranë diagrameve.', file: 'Arkitektura-API.md' },
      { title: 'Runbook operacionale', desc: 'Lista kontrolli për zgjidhjen e problemeve, të shpejta dhe të kërkueshme, plotësisht offline.', file: 'Runbooks.md' },
      { title: 'Punime kërkimore', desc: 'Lidhni benchmark, algoritme dhe diagrame sistemi në një graf të vetëm.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Hapni softuerin dhe tabelën e bardhë'],
  },
  engineering: {
    tabLabel: 'Inxhinieri',
    eyebrow: 'Energji, mekanikë, industri dhe kontroll',
    headline: 'Bashkoni fletët e dimensionimit, ekuacionet, verifikimet strukturore dhe skemat vektoriale të hapura.',
    simpleDesc: 'E ndërtuar me gjithë thellësinë për inxhinierë dhe studentë inxhinierie: bashkoni llogaritje, tabela komponentësh, shënime Kaizen dhe diagrame të qarta, të lexueshme edhe pas dekadash.',
    expertNote: 'Thellësi e plotë inxhinierike, Tier 1–3: KaTeX + Typst (Beta), diagrame vektoriale .ink.svg, tabela ngarkesash GFM, Kanban/Eisenhower, grafi lokal dhe diff pa rishkrime.',
    examples: [
      { title: 'Energji dhe mikrorrjete', desc: 'Dimensiononi bashkë panelet diellore PV, dispeçimin e baterive dhe kurbat ditore të ngarkesës.', file: 'Dispeçim-mikrorrjeti.ink.svg' },
      { title: 'Mekanikë dhe struktura', desc: 'Dokumentoni diagramet e forcës prerëse dhe të momentit përkulës të trarëve pranë verifikimeve të materialeve.', file: 'Tra-SFD-BMD.ink.svg' },
      { title: 'Industri dhe kontroll', desc: 'Ndiqni balancimin e taktit në linjën e montimit, hartat VSM dhe rregullimin e qarqeve PID.', file: 'Qarku-PID.ink.svg' },
    ],
    demoLinks: ['Dispeçimi i energjisë', 'Trau: SFD dhe BMD', 'Balancimi i linjës VSM', 'Qarku i kontrollit PID'],
  },
};
