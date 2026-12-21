// Croatian text of the example-folder downloads (src/data/samples.ts): the tips, the generated "Počni ovdje.md"
// and the board columns of samples/hr/<slug>/. Drafted by Claude; informal "ti" (imperatives), no gendered forms
// addressed to the reader; terms from octapse-translations glossary/hr.md and src/i18n/GLOSSARY.md.
// [[Links]] name the notes in samples/hr/<slug>/ (the card's `files` in folders.hr.ts). App button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Označi stavku u bilješci [[Kupovina]]: odmah nestaje s popisa otvorenih zadataka.', 'Dodaj vlastite datume u bilješku [[Školski datumi]]: upiši dan u @due(…) na kraju bilo kojeg retka.'],
  'trip-to-lisbon': ['Otvori [[Dan po dan]] na mobitelu: radi bez signala, i u avionu.', 'Crtaj prstom ili olovkom po skici rute na kraju bilješke [[Dan po dan]].'],
  recipes: ['Slijedi poveznicu iz bilješke [[Jelovnik]] do bilješke [[Lazanje]], zatim pogledaj povratne poveznice.', 'Ukloni kvačicu s nečega u bilješci [[Smočnica]]: stavka se pridružuje ostalim otvorenim stavkama na popisu zadataka.'],
  'health-fitness': ['Nakon sljedeće šetnje ili trčanja dodaj redak u tablicu u bilješci [[Dnevnik treninga]].', 'Otvori [[Podsjetnici]]: zadaci koji se ponavljaju vraćaju se sami nakon označavanja.'],
  money: ['Upiši vlastite brojke u bilješku [[Proračun 2027]]: tablica ostaje čitljiva kao običan tekst.', 'Pogledaj bilješku [[Pretplate]] prije svakog datuma obnove.'],
  wedding: ['Otvori bilješku [[Ploča]] kao Kanban ploču: svaki zadatak za vjenčanje kartica je koju premještaš od prvog do zadnjeg stupca.', 'Dodaj gosta u bilješku [[Gosti]] i postavi rok za odgovor.'],
  semester: ['Kopiraj [[Predavanje 01]] za svako novo predavanje.', 'Otvori [[Ispiti]] u prikazu kalendara da vidiš tjedne prije svakog ispita.'],
  thesis: ['Poveži novu bilješku iz literature s bilješkom [[Izvori]] i vidi je među povratnim poveznicama.', 'Izvezi [[Poglavlje 1]] u PDF kad bude spremno za mentora.'],
  'learning-spanish': ['Potraži riječ iz bilješke [[Vokabular]] i vidi svaku bilješku u kojoj se pojavljuje.', 'Označi dnevni zadatak u bilješci [[Vježba]]: sutra se vraća.'],
  'lesson-plans': ['Kopiraj bilješku [[Razred 7B]] za ostale razrede.', 'Otvori [[Priprema za ponedjeljak]] u nedjelju navečer i označavaj stavke u ponedjeljak ujutro.'],
  'job-search': ['Otvori [[Prijave]] kao Kanban ploču: {jobCols} su stupci.', 'Premjesti karticu u drugi stupac: u datoteci se mijenja samo njezina oznaka statusa.'],
  'small-shop': ['Otvori [[Narudžbe]]: vrećice za poklone imaju visok prioritet.', 'Skiciraj vlastiti izlog pokraj onoga u bilješci [[Narudžbe]].'],
  clients: ['Otvori Eisenhowerovu matricu: zadaci s visokim prioritetom i bliskim rokom završavaju u „Do first“.', 'Kopiraj bilješku [[Klijent Rossi]] za svakog novog klijenta.'],
  meetings: ['Zapiši sljedeći sastanak kao novu bilješku nazvanu po datumu, na primjer [[2027-01-12]].', 'Svaki zadatak iz svake bilješke sa sastanka vidi se na jednom popisu zadataka, bez prepisivanja.'],
  novel: ['Uključi način fokusa u bilješci [[Poglavlje 03]]: sve ostalo blijedi.', 'Klikni poveznicu na Tea u bilješci [[Poglavlje 03]] da skočiš na njegov dio u bilješci [[Likovi]].'],
  songwriting: ['Stavi demo snimku uz bilješku [[Tekst Noćni vlak]] i poveži je iz bilješke.', 'Ispiši bilješku [[Popis pjesama]] velikim slovima za pozornicu.'],
  'design-portfolio': ['Crtaj olovkom za zaslon preko skice atmosfere u bilješci [[Serija plakata]].', 'Dodaj svaki krug komentara s datumom u bilješku [[Komentari]].'],
  'content-calendar': ['Otvori [[Ideje]] kao Kanban ploču: {contentCols} su stupci između prvog i zadnjeg.', 'Pogledaj u kalendaru datume objava iz bilješke [[Plan objava]].'],
  'lab-notebook': ['Započni svaki dan novom bilješkom nazvanom po datumu, na primjer [[2027-02-03]].', 'Formula u bilješci [[Protokol]] prikazuje se kao matematika kad je modul za matematiku uključen.'],
  'bridge-project': ['Otvori [[Pregled]] kao Kanban ploču da pratiš pregled projekta.', 'Formule u bilješci [[Opterećenja]] prikazuju se kao matematika; blok Typst iscrtava se kad je modul Typst uključen.'],
  'side-project': ['Stavi ovu mapu u git repozitorij: svaka promjena u bilješci vidi se redak po redak.', 'Svakoj novoj grešci u bilješci [[Greške]] dodijeli prioritet: @pri(high), @pri(medium) ili @pri(low).'],
};

export const start: StartText = {
  file: 'Počni ovdje.md',
  title: 'Počni ovdje: {name}',
  intro: 'Ovo je mapa s primjerima s web-stranice Octapsea. Svaka datoteka u njoj je običan tekst koji može otvoriti bilo koji uređivač teksta.',
  tryH: 'Isprobaj ovo',
  howH: 'Kako je koristiti',
  how: ['Raspakiraj preuzetu datoteku.', 'U Octapseu otvori ovu mapu ili je premjesti u mapu koju već koristiš.', 'Mijenjaj, preimenuj ili briši što god želiš. Bilješke su tvoje.'],
  goodH: 'Dobro je znati',
  dates: 'Datumi su primjeri s početka 2027. Zamijeni ih svojima.',
  own: 'Ovdje dodaj i vlastite datoteke, na primjer {own}. Octapse ih čuva uz bilješke.',
  or: ' ili ',
  extras: 'Kanban ploče, kalendar, skice, matematika i Eisenhowerova matrica dodatni su moduli. Uključi one koje želiš u postavkama (Settings; aplikacija je zasad na engleskom).',
  all: 'Primjeri za Octapse',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '„poslano“, „razgovor“ i „ponuda“',
  contentCols: '„napisano“ i „snimljeno“',
};
