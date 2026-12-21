// Croatian text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Drafted by Claude. Address: informal "ti", impersonal where
// it reads naturally. Terms: the app's glossary/hr.md and src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Svakodnevica',
    eyebrow: 'Privatni život i mirno planiranje',
    headline: 'Popisi za kupnju, planovi putovanja, recepti i dnevne bilješke u jednoj mirnoj mapi.',
    simpleDesc: 'Piši obične popise, prekriži stavke kako ih obaviš i čuvaj fotografije i recepte offline na svojem mobitelu i računalu, bez računa i oglasa.',
    expertNote: 'Osnovni Markdown zadaci (- [ ] / @due), unosi ## Time log dodani u dnevnu bilješku, neobavezni Day Queue i automatsko uklanjanje EXIF lokacije s fotografija.',
    examples: [
      { title: 'Tjedna kupnja i obveze', desc: 'Prekriži stavke na mobitelu; obavljeni retci ostaju uredni u običnom tekstu.', file: 'Tjedni-plan.md' },
      { title: 'Putovanja i popisi za pakiranje', desc: 'Čuvaj vozne redove, karte i fotografije offline u jednoj putnoj mapi.', file: 'Planinarenje-Dolomiti.md' },
      { title: 'Recepti i kuća', desc: 'Poveži omiljene recepte, mjere i podsjetnike za renovaciju.', file: 'Recepti.md' },
    ],
    demoLinks: ['Isprobaj svakodnevne bilješke u demu'],
  },
  education: {
    tabLabel: 'Obrazovanje',
    eyebrow: 'Škole, fakulteti i poučavanje',
    headline: 'Bilješke s predavanja, sažeci lektire i rukopis s tableta jedno uz drugo.',
    simpleDesc: 'Za učenike, studente i nastavnike: svaki predmet u svojoj mapi, objašnjenja skicirana olovkom za zaslon i uredni materijali pripremljeni offline.',
    expertNote: 'Odgođeno iscrtavanje KaTeX formula, izvorni Typst .typ pregledi (Beta), .ink.svg bilježnice osjetljive na pritisak i planirane FSRS-6 kartice za učenje.',
    examples: [
      { title: 'Bilješke s nastave i seminara', desc: 'Spoji natipkane nacrte s rukom crtanim dijagramima na tabletu.', file: 'Bilješke-s-predavanja.md' },
      { title: 'Planovi sati i nastavni programi', desc: 'Organiziraj teme semestra, rokove zadaća i materijale za ispis.', file: 'Plan-kolegija.md' },
      { title: 'Ponavljanje za ispit', desc: 'Skupljaj ključne formule, kontrolne popise i mirne sate učenja.', file: 'Priprema-za-ispit.md' },
    ],
    demoLinks: ['Isprobaj bilješke za učenje u demu'],
  },
  literature: {
    tabLabel: 'Književnost',
    eyebrow: 'Knjige, eseji i humanistika',
    headline: 'Čitaj pažljivo, spremaj citate, povezuj teme i piši duge nacrte bez nereda.',
    simpleDesc: 'Za proučavatelje književnosti, autore i čitatelje: poglavlja, citati s brojem stranice i veze među likovima ostaju povezani u trajnom običnom tekstu.',
    expertNote: 'Dvosmjerne [[wikilinks]] poveznice, pretvaranje nepovezanih spomena u poveznice, fusnote, GFM tablice, način fokusa i nacrti mentalne mape izgrađeni iz naslova.',
    examples: [
      { title: 'Bilješke o knjigama i radovima', desc: 'Čuvaj točne citate, brojeve stranica i razmišljanja jedno uz drugo.', file: 'Dnevnik-čitanja.md' },
      { title: 'Eseji i rukopisi', desc: 'Sakrij bočne trake u načinu fokusa i usredotoči se na jedno poglavlje.', file: 'Nacrt-knjige.md' },
      { title: 'Teme i bibliografije', desc: 'Poveži autore, motive i izvore kako bi se tok misli lako pratio.', file: 'Književna-mapa.canvas' },
    ],
    demoLinks: ['Otvori nacrt za pisanje', 'Isprobaj prikaz mentalne mape'],
  },
  design: {
    tabLabel: 'Dizajn i umjetnost',
    eyebrow: 'Vizualni mislioci, studiji i stvaratelji',
    headline: 'Prikvači reference, skiciraj raspored olovkom i drži opise projekata uz svoje radove.',
    simpleDesc: 'Slaži slike, bilješke o bojama i grube skice na otvorenim vizualnim pločama, a povratne informacije klijenata i specifikacije za tisak drži uredno zapisane.',
    expertNote: 'Beskonačno .ink.svg platno za olovku (odbacivanje dlana, laso, gumica), .canvas 1.0 ploče i offline bijela ploča kao zaseban otok.',
    examples: [
      { title: 'Vizualne ploče raspoloženja', desc: 'Stavi skice, bilješke i referentne okvire zajedno na jednu ploču.', file: 'Moodboard.canvas' },
      { title: 'Brze skice olovkom', desc: 'Skiciraj kompozicije ili logotipe u otvorenim SVG datotekama koje se mogu pregledati bilo gdje.', file: 'Minijature.ink.svg' },
      { title: 'Dnevnik studija i izložbi', desc: 'Prati troškove materijala, dimenzije okvira i rokove galerija.', file: 'Opis-studija.md' },
    ],
    demoLinks: ['Istraži vizualne ploče', 'Isprobaj bijelu ploču i rukopis'],
  },
  music: {
    tabLabel: 'Glazba',
    eyebrow: 'Dnevnici vježbanja, tekstovi i pisanje pjesama',
    headline: 'Čuvaj tekstove, akorde, popise pjesama za nastup i mirne dnevnike vježbanja offline.',
    simpleDesc: 'Piši strofe čisto, bilježi tempo ili tonalitet na margini, skiciraj građu pjesme i drži bilješke s proba spremne na mobitelu ili tabletu.',
    expertNote: 'Blokovi stalne širine za poravnanje akorda, mirni mjerač fokusa sa štopericom i Pomodorom, retci ## Time log i offline izvoz u PDF (Beta).',
    examples: [
      { title: 'Pjesme i akordi', desc: 'Tekst, redoslijed strofa i izmjene akorda ostaju čitljivi na pozornici.', file: 'Nacrt-pjesme.md' },
      { title: 'Planovi vježbanja', desc: 'Bilježi vježbane skladbe i ciljeve tempa bez napadnih brojača nizova.', file: 'Dnevnik-vježbanja.md' },
      { title: 'Popisi pjesama i nastupi', desc: 'Redoslijed pjesama, popisi opreme i bilješke o prostoru u jednoj mapi.', file: 'Setlista.md' },
    ],
    demoLinks: ['Otvori pisanje i Planer'],
  },
  creative: {
    tabLabel: 'Kreativa i mediji',
    eyebrow: 'Planiranje sadržaja, scenariji i pripovijedanje',
    headline: 'Mirno planiraj scenarije, fotografiranja, urednički kalendar i objave na društvenim mrežama.',
    simpleDesc: 'Vodi ideje od prve iskre do objave uz jednostavne ploče stanja, popise kadrova i opise koji nikad ne nestaju u nekoj društvenoj mreži.',
    expertNote: 'Kanban ploče vođene oznakama #status/, mirni WIP pokazatelji, Eisenhowerova matrica 2x2 za prioritete i .canvas scenopisi.',
    examples: [
      { title: 'Urednički kalendar', desc: 'Prati ideje od nacrta do zakazanog datuma kroz tjedne kontrolne popise.', file: 'Plan-sadržaja.md' },
      { title: 'Scenariji za video i podcast', desc: 'Uredno poveži bilješke istraživanja, vremenske oznake i pitanja za goste.', file: 'Epizoda-012.md' },
      { title: 'Kontrolni popisi za snimanje', desc: 'Drži skice rasvjete, bilješke o lokacijama i nacrte opisa na jednom mjestu.', file: 'Popis-kadrova.md' },
    ],
    demoLinks: ['Otvori sadržaj i Kanban'],
  },
  business: {
    tabLabel: 'Posao i karijera',
    eyebrow: 'Poslovne bilješke, financije i planiranje karijere',
    headline: 'Organiziraj sastanke, bilješke za klijente, proračune i bilješke o karijeri u datotekama koje ostaju kod tebe.',
    simpleDesc: 'Čuvaj zaključke sa sastanaka, tromjesečne pretpostavke, nacrte portfelja i pripremu za razgovore za posao u običnom tekstu koji lako spremiš u sigurnosnu kopiju i podijeliš s bilo kim.',
    expertNote: 'Međusobno povezani modeli jediničnih troškova, Market-BreakEven.ink.svg, nadzorna ploča Danas, prikazi zadataka Kanban/Eisenhower i neobavezna WebDAV sinkronizacija (planirana Beta).',
    examples: [
      { title: 'Sastanci i daljnji koraci', desc: 'Zapiši radnje u bilo koju bilješku sa sastanka i pregledaj ih u jednom redu.', file: 'Bilješke-klijenti.md' },
      { title: 'Ekonomija i službene bilješke', desc: 'Drži proračune, pretpostavke i jasne sažetke odluka međusobno povezane.', file: 'Jedinična-ekonomika.md' },
      { title: 'Karijera i portfelji', desc: 'S vremenom razvijaj nacrte životopisa, motivacijska pisma i priče za razgovore za posao.', file: 'Bilješke-karijera.md' },
    ],
    demoLinks: ['Isprobaj ekonomiju i posao'],
  },
  software: {
    tabLabel: 'Softver i računarstvo',
    eyebrow: 'Programeri, arhitekti i istraživači',
    headline: 'Drži RFC-ove, runbookove, ploče arhitekture i specifikacije u običnom tekstu uz svoj rad.',
    simpleDesc: 'Brzo pretraživanje tipkovnicom, čisti blokovi koda i ploče s dijagramima u običnim datotekama koje glatko rade s Gitom i svakim uređivačem.',
    expertNote: 'Izvorni SQLite FTS5 u Rustu na 100 000 bilježaka, tipkovni savjeti pod Ctrl+J, atomska spremanja temp+rename, razlike koje čuvaju svaki bajt i lokalni graf poveznica.',
    examples: [
      { title: 'Arhitektura i RFC-ovi', desc: 'Verzioniraj tehničke odluke kao čitljiv Markdown uz dijagrame.', file: 'API-arhitektura.md' },
      { title: 'Operativni runbookovi', desc: 'Kontrolni popisi za otklanjanje kvarova, brzi i pretraživi, potpuno offline.', file: 'Runbooks.md' },
      { title: 'Istraživački radovi', desc: 'Poveži mjerenja, algoritme i dijagrame sustava u jednom grafu.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Otvori softver i bijelu ploču'],
  },
  engineering: {
    tabLabel: 'Inženjerstvo',
    eyebrow: 'Energetika, strojarstvo, industrija i automatika',
    headline: 'Objedini listove dimenzioniranja, jednadžbe, statičke provjere i otvorene vektorske sheme.',
    simpleDesc: 'Izrađeno do pune dubine za inženjere i studente tehnike: spoji izračune, tablice komponenata, Kaizen bilješke i jasne dijagrame čitljive i za nekoliko desetljeća.',
    expertNote: 'Puna inženjerska dubina: KaTeX + Typst (Beta), .ink.svg vektorski dijagrami, GFM tablice opterećenja, Kanban/Eisenhower, lokalni graf i razlike bez prepisivanja datoteke.',
    examples: [
      { title: 'Energetika i mikromreže', desc: 'Zajedno dimenzioniraj fotonaponska polja, rad baterija i dnevne krivulje opterećenja.', file: 'Dispečiranje-mikromreže.ink.svg' },
      { title: 'Strojarstvo i konstrukcije', desc: 'Dokumentiraj dijagrame poprečnih sila i momenata savijanja greda uz provjere materijala.', file: 'Greda-SFD-BMD.ink.svg' },
      { title: 'Industrija i automatika', desc: 'Prati uravnoteženje takta montažne linije, VSM mape i ugađanje PID petlji.', file: 'PID-petlja.ink.svg' },
    ],
    demoLinks: ['Dispečiranje energije', 'Greda: SFD i BMD', 'Uravnoteženje linije VSM', 'PID regulacijska petlja'],
  },
};

export const areasUi: AreasUi = { tablist: 'Područja primjene', technical: 'Tehnička napomena:', folder: 'Mapa {area}', svgCore: 'Core', svgDocs: 'Dokumentacija', svgNotes: 'Bilješke', texts: areas };
