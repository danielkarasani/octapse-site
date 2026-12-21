// Bosnian (Latin) text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays
// the English source and holds order and demo hrefs. Drafted by Claude. Address: informal "ti", impersonal where it
// reads naturally. Terms: the app's glossary/bs.md (bilješka, folder, Planer) and src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Svakodnevica',
    eyebrow: 'Lični život i mirno planiranje',
    headline: 'Liste za kupovinu, planovi putovanja, recepti i dnevne bilješke u jednom tihom folderu.',
    simpleDesc: 'Piši obične liste, štikliraj stavke usput i drži fotografije i recepte offline na svom telefonu i računaru, bez korisničkih računa i reklama.',
    expertNote: 'Osnovni Markdown zadaci (- [ ] / @due), unosi ## Time log dodani u dnevnu bilješku, opcionalni Day Queue i automatsko uklanjanje EXIF lokacije s fotografija.',
    examples: [
      { title: 'Sedmična kupovina i obaveze', desc: 'Štikliraj stavke na telefonu; završeni redovi ostaju uredni u običnom tekstu.', file: 'Sedmični-plan.md' },
      { title: 'Putovanja i liste za pakovanje', desc: 'Drži redove vožnje vozova, mape i fotografije offline u jednom folderu za putovanje.', file: 'Planinarenje-Dolomiti.md' },
      { title: 'Recepti i kuća', desc: 'Poveži omiljene recepte, mjere i podsjetnike za renoviranje.', file: 'Recepti.md' },
    ],
    demoLinks: ['Isprobaj svakodnevne bilješke u demu'],
  },
  education: {
    tabLabel: 'Obrazovanje',
    eyebrow: 'Škole, univerziteti i nastava',
    headline: 'Bilješke s predavanja, sažeci lektire i rukopis s tableta jedno pored drugog.',
    simpleDesc: 'Za učenike, studente i nastavnike: svaki predmet u svom folderu, objašnjenja skicirana olovkom za ekran i uredni materijali pripremljeni offline.',
    expertNote: 'Lijeno iscrtavanje KaTeX formula, nativni Typst .typ pregledi (Beta), .ink.svg sveske osjetljive na pritisak i planirane FSRS-6 kartice za učenje.',
    examples: [
      { title: 'Bilješke s časova i seminara', desc: 'Spoji otkucane sažetke s rukom crtanim dijagramima na tabletu.', file: 'Bilješke-s-predavanja.md' },
      { title: 'Planovi časova i programi', desc: 'Organizuj teme semestra, rokove zadaća i materijale za štampu.', file: 'Plan-kursa.md' },
      { title: 'Ponavljanje za ispit', desc: 'Skupi ključne formule, kontrolne liste i mirne sesije učenja.', file: 'Priprema-za-ispit.md' },
    ],
    demoLinks: ['Isprobaj bilješke za učenje u demu'],
  },
  literature: {
    tabLabel: 'Književnost',
    eyebrow: 'Knjige, eseji i humanističke nauke',
    headline: 'Čitaj pažljivo, čuvaj citate, povezuj teme i piši duge nacrte bez nereda.',
    simpleDesc: 'Za proučavaoce književnosti, pisce i čitaoce: poglavlja, citati sa stranicama i veze među likovima ostaju povezani u trajnom običnom tekstu.',
    expertNote: 'Dvosmjerne [[wikilinks]] veze, pretvaranje nepovezanih spominjanja u veze, fusnote, GFM tabele, način fokusa i obrisi mape uma izgrađeni iz naslova.',
    examples: [
      { title: 'Bilješke o knjigama i radovima', desc: 'Drži tačne citate, brojeve stranica i razmišljanja jedno pored drugog.', file: 'Dnevnik-čitanja.md' },
      { title: 'Eseji i rukopisi', desc: 'Sakrij bočne panele u načinu fokusa da se posvetiš jednom poglavlju.', file: 'Plan-knjige.md' },
      { title: 'Teme i bibliografije', desc: 'Poveži autore, motive i izvore da se tok misli lako prati.', file: 'Književna-mapa.canvas' },
    ],
    demoLinks: ['Otvori plan pisanja', 'Isprobaj prikaz mape uma'],
  },
  design: {
    tabLabel: 'Dizajn i umjetnost',
    eyebrow: 'Vizuelni mislioci, studiji i stvaraoci',
    headline: 'Prikvači reference, skiciraj raspored olovkom i drži opise projekata pored svojih radova.',
    simpleDesc: 'Slaži slike, bilješke o bojama i grube skice na otvorenim vizuelnim tablama, a povratne informacije klijenata i specifikacije za štampu drži uredno zapisane.',
    expertNote: 'Beskrajno .ink.svg platno za olovku (odbacivanje dlana, laso, gumica), .canvas 1.0 table i offline bijela tabla kao zasebno ostrvo.',
    examples: [
      { title: 'Vizuelne table raspoloženja', desc: 'Postavi skice, bilješke i okvire s referencama zajedno na jednu tablu.', file: 'Moodboard.canvas' },
      { title: 'Brze skice olovkom', desc: 'Skiciraj kompozicije ili logotipe u otvorenim SVG datotekama koje se mogu pogledati bilo gdje.', file: 'Minijature.ink.svg' },
      { title: 'Dnevnik studija i izložbi', desc: 'Prati troškove materijala, dimenzije ramova i rokove galerija.', file: 'Opis-studija.md' },
    ],
    demoLinks: ['Istraži vizuelne table', 'Isprobaj bijelu tablu i rukopis'],
  },
  music: {
    tabLabel: 'Muzika',
    eyebrow: 'Dnevnici vježbanja, tekstovi i pisanje pjesama',
    headline: 'Drži tekstove, akorde, setliste i mirne dnevnike vježbanja offline.',
    simpleDesc: 'Piši strofe čisto, zabilježi tempo ili tonalitet na margini, skiciraj građu pjesme i drži bilješke s proba spremne na telefonu ili tabletu.',
    expertNote: 'Blokovi fiksne širine za poravnanje akorda, miran tajmer fokusa sa štopericom i Pomodorom, redovi ## Time log i offline izvoz u PDF (Beta).',
    examples: [
      { title: 'Pisanje pjesama i akordi', desc: 'Tekst, redoslijed strofa i promjene akorda ostaju čitljivi na bini.', file: 'Nacrt-pjesme.md' },
      { title: 'Rutine vježbanja', desc: 'Zapiši uvježbane komade i ciljeve tempa bez napadnih brojača nizova.', file: 'Dnevnik-vježbanja.md' },
      { title: 'Setliste i nastupi', desc: 'Redoslijed pjesama, liste opreme i bilješke o prostoru u jednom folderu.', file: 'Setlista.md' },
    ],
    demoLinks: ['Otvori pisanje i Planer'],
  },
  creative: {
    tabLabel: 'Kreativa i mediji',
    eyebrow: 'Planiranje sadržaja, scenariji i pripovijedanje',
    headline: 'Mirno planiraj scenarije, fotografisanja, uređivačke kalendare i objave na društvenim mrežama.',
    simpleDesc: 'Vodi ideje od prve iskre do objavljenog rada uz jednostavne table stanja, liste kadrova i opise koji nikad ne nestaju u nekoj društvenoj mreži.',
    expertNote: 'Kanban ploče vođene oznakama #status/, mirni WIP pokazatelji, Eisenhowerova matrica 2x2 za prioritete i .canvas knjige snimanja.',
    examples: [
      { title: 'Uređivački kalendar', desc: 'Prati ideje od nacrta do zakazanog datuma kroz sedmične kontrolne liste.', file: 'Plan-sadržaja.md' },
      { title: 'Scenariji za video i podcast', desc: 'Uredno poveži bilješke istraživanja, vremenske oznake i pitanja za goste.', file: 'Epizoda-012.md' },
      { title: 'Kontrolne liste za snimanje', desc: 'Drži zajedno sheme rasvjete, bilješke o lokacijama i nacrte opisa.', file: 'Lista-kadrova.md' },
    ],
    demoLinks: ['Otvori sadržaj i Kanban'],
  },
  business: {
    tabLabel: 'Posao i karijera',
    eyebrow: 'Poslovne bilješke, finansije i planiranje karijere',
    headline: 'Organizuj sastanke, bilješke za klijente, budžete i bilješke o karijeri u datotekama koje ostaju kod tebe.',
    simpleDesc: 'Drži zaključke sa sastanaka, kvartalne pretpostavke, nacrte portfolija i pripremu za razgovore za posao u običnom tekstu koji možeš kopirati na sigurno i podijeliti s bilo kim.',
    expertNote: 'Međusobno povezani modeli jediničnih troškova, Market-BreakEven.ink.svg, kontrolna tabla Danas, prikazi zadataka Kanban/Eisenhower i opcionalna WebDAV sinhronizacija (planirana Beta).',
    examples: [
      { title: 'Sastanci i naredni koraci', desc: 'Zapiši zadatke u bilo koju bilješku sa sastanka i pregledaj ih u jednom redu.', file: 'Bilješke-klijenti.md' },
      { title: 'Ekonomija i službene bilješke', desc: 'Drži budžete, pretpostavke i jasne sažetke odluka povezane.', file: 'Jedinična-ekonomija.md' },
      { title: 'Karijera i portfoliji', desc: 'S vremenom razvijaj nacrte biografije, propratna pisma i priče za razgovore za posao.', file: 'Bilješke-karijera.md' },
    ],
    demoLinks: ['Isprobaj ekonomiju i posao'],
  },
  software: {
    tabLabel: 'Softver i informatika',
    eyebrow: 'Programeri, arhitekti i istraživači',
    headline: 'Drži RFC-ove, runbookove, table arhitekture i specifikacije u običnom tekstu pored svog rada.',
    simpleDesc: 'Brza pretraga s tastature, čisti blokovi koda i table s dijagramima u običnim datotekama koje glatko rade s Gitom i bilo kojim uređivačem.',
    expertNote: 'Nativni Rust SQLite FTS5 nad 100.000 bilješki, savjeti za tastaturu na Ctrl+J, atomsko spremanje temp+rename, poređenja koja čuvaju svaki bajt i lokalni graf veza.',
    examples: [
      { title: 'Arhitektura i RFC-ovi', desc: 'Verzioniraj tehničke odluke kao čitljiv Markdown pored dijagrama.', file: 'API-arhitektura.md' },
      { title: 'Operativni runbookovi', desc: 'Kontrolne liste za rješavanje problema, brze i pretražive, potpuno offline.', file: 'Runbooks.md' },
      { title: 'Istraživački radovi', desc: 'Poveži mjerenja, algoritme i dijagrame sistema u jednom grafu.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Otvori softver i bijelu tablu'],
  },
  engineering: {
    tabLabel: 'Inženjerstvo',
    eyebrow: 'Energetika, mašinstvo, industrija i upravljanje',
    headline: 'Objedini listove dimenzioniranja, jednačine, statičke provjere i otvorene vektorske sheme.',
    simpleDesc: 'Napravljeno s punom dubinom za inženjere i studente tehnike: spoji proračune, tabele komponenti, Kaizen bilješke i jasne dijagrame čitljive i za nekoliko decenija.',
    expertNote: 'Puna inženjerska dubina: KaTeX + Typst (Beta), .ink.svg vektorski dijagrami, GFM tabele opterećenja, Kanban/Eisenhower, lokalni graf i poređenja bez prepisivanja datoteke.',
    examples: [
      { title: 'Energetika i mikromreže', desc: 'Dimenzioniraj zajedno solarne PV nizove, rad baterija i dnevne krive opterećenja.', file: 'Raspodjela-mikromreže.ink.svg' },
      { title: 'Mašinstvo i konstrukcije', desc: 'Dokumentuj dijagrame transverzalnih sila i momenata savijanja grede pored provjera materijala.', file: 'Greda-SFD-BMD.ink.svg' },
      { title: 'Industrija i upravljanje', desc: 'Prati balansiranje takta montažne linije, VSM mape i podešavanje PID petlji.', file: 'PID-petlja.ink.svg' },
    ],
    demoLinks: ['Raspodjela energije', 'Greda: SFD i BMD', 'Balansiranje linije VSM', 'PID regulaciona petlja'],
  },
};

export const areasUi: AreasUi = { tablist: 'Oblasti primjene', technical: 'Tehnička napomena:', folder: 'Folder {area}', svgCore: 'Core', svgDocs: 'Dokumentacija', svgNotes: 'Bilješke', texts: areas };
