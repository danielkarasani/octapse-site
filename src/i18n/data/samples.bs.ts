// Bosnian text of the example-folder downloads (src/data/samples.ts): the tips, the generated "Počni ovdje.md"
// and the board columns of samples/bs/<slug>/. Drafted by Claude; informal "ti" (imperatives), no gendered forms
// addressed to the reader; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md. [[Links]] name
// the notes in samples/bs/<slug>/ (the card's `files` in folders.bs.ts), mostly after the word "bilješka" so they
// need no Bosnian case ending. App button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['Označi stavku u bilješci [[Kupovina]]: odmah nestaje s liste otvorenih zadataka.', 'Dodaj svoje datume u bilješku [[Školski datumi]]: upiši dan u @due(…) na kraju bilo kojeg reda.'],
  'trip-to-lisbon': ['Otvori bilješku [[Dan po dan]] na telefonu: radi bez signala, i u avionu.', 'Crtaj prstom ili olovkom po skici rute na kraju bilješke [[Dan po dan]].'],
  recipes: ['Prati vezu iz bilješke [[Plan obroka]] do bilješke [[Lazanje]], a zatim pogledaj povratne veze.', 'Ukloni kvačicu s nečega u bilješci [[Ostava]]: stavka se pridružuje ostalim otvorenim stavkama na listi zadataka.'],
  'health-fitness': ['Nakon sljedeće šetnje ili trčanja dodaj red u tabelu u bilješci [[Dnevnik treninga]].', 'Otvori bilješku [[Podsjetnici]]: zadaci koji se ponavljaju sami se vraćaju kad ih označiš.'],
  money: ['Upiši svoje brojeve u bilješku [[Budžet 2027]]: tabela ostaje čitljiva kao običan tekst.', 'Pogledaj bilješku [[Pretplate]] prije svakog datuma obnove.'],
  wedding: ['Otvori bilješku [[Ploča]] kao Kanban ploču: svaki zadatak za vjenčanje je kartica koju pomjeraš od prve do posljednje kolone.', 'Dodaj gosta u bilješku [[Gosti]] i postavi rok za odgovor.'],
  semester: ['Kopiraj bilješku [[Predavanje 01]] za svako novo predavanje.', 'Otvori bilješku [[Ispiti]] u prikazu kalendara da vidiš sedmice prije svakog ispita.'],
  thesis: ['Poveži novu bilješku s čitanja s bilješkom [[Izvori]] i vidi je među povratnim vezama.', 'Izvezi bilješku [[Poglavlje 1]] u PDF kad bude spremna za mentora.'],
  'learning-spanish': ['Potraži riječ iz bilješke [[Vokabular]] i vidi svaku bilješku u kojoj se pojavljuje.', 'Označi dnevni zadatak u bilješci [[Vježbe]]: sutra se vraća.'],
  'lesson-plans': ['Kopiraj bilješku [[Razred 7B]] za ostale razrede.', 'Otvori bilješku [[Priprema za ponedjeljak]] u nedjelju uveče i označavaj stavke u ponedjeljak ujutro.'],
  'job-search': ['Otvori bilješku [[Prijave]] kao Kanban ploču: {jobCols} su kolone.', 'Premjesti karticu u drugu kolonu: u datoteci se mijenja samo njena statusna oznaka.'],
  'small-shop': ['Otvori bilješku [[Narudžbe]]: poklon-kese imaju visok prioritet.', 'Skiciraj svoj izlog pored onog u bilješci [[Narudžbe]].'],
  clients: ['Otvori Eisenhowerovu matricu: zadaci s visokim prioritetom i bliskim rokom završe u „Do first“.', 'Kopiraj bilješku [[Klijent Rossi]] za svakog novog klijenta.'],
  meetings: ['Zapiši sljedeći sastanak kao novu bilješku nazvanu po datumu, na primjer [[2027-01-12]].', 'Svako zaduženje iz svake bilješke sa sastanka vidi se na jednoj listi zadataka, bez prepisivanja.'],
  novel: ['Uključi način fokusa u bilješci [[Poglavlje 03]]: sve ostalo se povlači u pozadinu.', 'Klikni vezu do Tea u bilješci [[Poglavlje 03]] da skočiš na njegov dio u bilješci [[Likovi]].'],
  songwriting: ['Stavi demo snimak pored bilješke [[Tekst Noćni voz]] i poveži ga iz bilješke.', 'Odštampaj bilješku [[Setlista]] velikim slovima za binu.'],
  'design-portfolio': ['Crtaj olovkom za ekran preko skice atmosfere u bilješci [[Serija plakata]].', 'Dodaj svaki krug komentara s datumom u bilješku [[Komentari]].'],
  'content-calendar': ['Otvori bilješku [[Ideje]] kao Kanban ploču: {contentCols} su kolone između prve i posljednje.', 'Pogledaj u kalendaru datume objava iz bilješke [[Plan objava]].'],
  'lab-notebook': ['Počni svaki dan novom bilješkom nazvanom po datumu, na primjer [[2027-02-03]].', 'Formula u bilješci [[Protokol]] prikazuje se kao matematika kad je modul za matematiku uključen.'],
  'bridge-project': ['Otvori bilješku [[Pregled]] kao Kanban ploču da pratiš pregled projekta.', 'Formule u bilješci [[Opterećenja]] prikazuju se kao matematika; Typst blok se iscrtava kad je modul Typst uključen.'],
  'side-project': ['Stavi ovaj folder u git repozitorij: svaka promjena u bilješci vidi se red po red.', 'Daj svakoj novoj grešci u bilješci [[Greške]] prioritet: @pri(high), @pri(medium) ili @pri(low).'],
};

export const start: StartText = {
  file: 'Počni ovdje.md',
  title: 'Počni ovdje: {name}',
  intro: 'Ovo je primjer foldera sa stranice Octapse. Svaka datoteka u njemu je običan tekst koji otvara bilo koji uređivač.',
  tryH: 'Isprobaj',
  howH: 'Kako ga koristiti',
  how: ['Raspakuj preuzetu datoteku.', 'Otvori ovaj folder u aplikaciji Octapse ili ga premjesti u folder koji već koristiš.', 'Mijenjaj, preimenuj ili briši šta god želiš. Bilješke su tvoje.'],
  goodH: 'Dobro je znati',
  dates: 'Datumi su primjeri s početka 2027. godine. Zamijeni ih svojim.',
  own: 'Ovdje dodaj i svoje datoteke, na primjer {own}. Octapse ih čuva pored bilješki.',
  or: ' ili ',
  extras: 'Kanban ploče, kalendar, skice, matematika i Eisenhowerova matrica su moduli po izboru. Uključi one koje želiš u postavkama (Settings; aplikacija je zasad na engleskom).',
  all: 'Primjeri za Octapse',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '„poslano“, „razgovor“ i „ponuda“',
  contentCols: '„napisano“ i „snimljeno“',
};
