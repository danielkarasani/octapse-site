// Bosnian (Latin) strings of /bs/whats-new (English and the field notes: src/i18n/strings/whatsnew.ts). Drafted by
// Claude. Address: informal "ti", impersonal where it reads naturally; quotes „…“; app labels stay English in quotes.
// Terms: the app's glossary/bs.md (Danas, Nadolazeće, povratne veze, dnevna bilješka, paleta naredbi, Postavke).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Šta je novo | Octapse',
  description: 'Šta se promijenilo u svakoj verziji Octapsea, jednostavnim riječima.',
  kicker: 'Šta je novo',
  h1: 'Šta se promijenilo, verziju po verziju.',
  ledeSimple: 'Svaka verzija Octapsea u nekoliko jednostavnih rečenica, od najnovije. Za detalje na vrhu pređi na „Stručno“.',
  ledeExpert: 'Bilješke o izdanjima po verziji, od najnovije. Testne verzije su predizdanja za testere; prva javna verzija je v0.1.1.',
  listLabel: 'Verzije',
  feed: 'Prati nove verzije u bilo kojem čitaču feedova preko {link}.',
  feedLink: 'adrese feeda',
  test: 'Testna verzija',
  entries: {
    'v0.1.1': {
      s: [
        'Prva javna verzija: za Linux, Android, Windows i Mac.',
        'Novo od zadnje testne verzije: zaključane bilješke, historija verzija, kalendar i podsjetnici, crteži i mentalne mape.',
        'Još nije isproban svaki uređaj. Ako nešto nije u redu, piši nam.',
      ],
      e: [
        'Prvo javno izdanje: Android aplikacija potpisana ključem izdanja, .deb, .rpm i .AppImage za Linux, instalacioni program za Windows, aplikacija za Mac sa Apple čipom i Intel.',
        'Zaključane bilješke, historija verzija, sigurnosne kopije koje se mogu vratiti, crteži, mentalne mape, kalendar, planer, podsjetnici, grafikoni i više formata izvoza.',
        'Provjereno automatskim testovima i na testnim računarima, još ne na pravom telefonu, pravom Windows računaru ni pri prvom pokretanju na privatnom Macu.',
        'Na Macu još nema: podsjetnika, snimanja zvuka, zaključavanja aplikacije i otvaranja bilješke iz Findera.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Pretraga pronalazi riječ bez obzira na akcente i velika slova: „cafe“ pronalazi „Café“, u mnogim jezicima i pismima.',
        'Datum koji nije pravi datum dobije malu oznaku umjesto da završi na tvojoj listi Danas.',
        'Spremanje čuva oznake i komentare koje je tvoj upravitelj datoteka dodao datoteci.',
      ],
      e: [
        'Jedno pravilo izjednačavanja za pretragu, brzo otvaranje, prijedloge [[ i traženje u bilješci: akcenti, veličina slova i varijante slova u svim pismima.',
        'Riječi se pronalaze unutar rečenica na kineskom, japanskom, tajlandskom, laoskom, kmerskom i burmanskom; dva slova pokreću pretragu po prefiksu.',
        'Preimenovanje ili brisanje prekinuto padom nudi poništavanje sljedeći put kad se folder otvori.',
        'Neispravan datum @due(…) označava se kao „not a date“ (nije datum) i izostavlja iz prikaza Danas i Nadolazeće.',
        'Mrežni folderi se ponovo skeniraju kad prozor dobije fokus; prošireni atributi datoteka ostaju sačuvani pri spremanju.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Traka za oblikovanje i na računarima: podebljano, naslovi, liste, tabele, slike i još, svako sa svojom prečicom na tastaturi.',
        'Matematička tastatura piše formule umjesto tebe, s grčkim slovima, strelicama i simbolima u karticama.',
        'Obojeni okviri u bilješkama i istaknuti tekst izgledaju onako kako su napisani.',
      ],
      e: [
        'Traka za oblikovanje na računaru s menijem „Insert“; prečice kao što su Ctrl+B, Ctrl+K, Ctrl+1–6 i Alt+F10 za prelazak na traku.',
        'Red za formule (∑ ili Alt+=): šest kartica koje umeću šablone $…$; Tab skače na sljedeće prazno mjesto.',
        'Istaknuti okviri s ikonom i strelicom za sklapanje, %%comments%%, ==highlights== i $$ blokovi preko praznih redova se iscrtavaju.',
        'Završeci redova (LF, CRLF ili miješano) ostaju tačno onakvi kakvi su bili kad se bilješka uređuje.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Prevuci kartice u redoslijed koji ti odgovara.',
        'Lakše za čitanje i korištenje bez miša: tamniji tekst, jasan okvir fokusa, viši redovi uz veliki sistemski tekst.',
        'Čitači ekrana imenuju svako dugme i odmah najavljuju probleme.',
      ],
      e: [
        'Promjena redoslijeda kartica prevlačenjem, dugim pritiskom ili s Ctrl+Shift+PageUp/PageDown.',
        'Telefoni: „Open a note by name“, „All commands“ (aplikacija je zasad na engleskom) i pretraga ograničena na jedan folder.',
        'Brzo otvaranje i prijedlozi [[ prepoznaju i pseudonime (aliase) bilješke.',
        'Prolaz za pristupačnost: kontrast, potpuno korištenje tastaturom s vidljivim fokusom, skalabilni redovi, imena i živa područja za čitače ekrana.',
        'Biblioteka za web adrese ažurirana nakon sigurnosnog upozorenja.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Dodavanje slika radi na Androidu.',
        'Fotografijama treba mnogo manje memorije.',
        'Bilo koja datoteka može ići u bilješku, a dodir je otvara u odgovarajućoj aplikaciji.',
      ],
      e: [
        'Popravljen uvoz slika na Androidu (m2.12 je odbijao datoteku).',
        'Slike se prikazuju iz kopije veličine ekrana u kešu aplikacije; originalna datoteka se nikad ne mijenja.',
        '![[name.png]] pronalazi sliku u bilo kojem folderu; ostale datoteke prikazuju se kao pločice s imenom i veličinom i otvaraju u sistemskoj aplikaciji. Programi i skripte se nikad ne otvaraju.',
        'Skripte i javascript: veze u bilješkama prikazuju se kao tekst i nikad se ne izvršavaju.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Slike u bilješkama: zalijepi, prevuci ili odaberi fotografiju i odmah se pojavi.',
        'Mala tačka pored bilješke kaže da li je sačuvana, i ako nije, zašto.',
        'Brže se pokreće kad folder sadrži mnogo bilješki.',
      ],
      e: [
        'Lijepljenje, prevlačenje ili birač fotografija kopira datoteku neizmijenjenu u folder priloga i upisuje Markdown vezu.',
        'Postojeće slike se prikazuju, iz Markdown veza na slike i iz ![[…]]; web adrese se nikad ne učitavaju.',
        'Tačka stanja spremanja objašnjava se na dodir ili duži pritisak.',
        'Brže pokretanje na već indeksiranom folderu.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Pretraga pokazuje svaki pogodak s njegovim redom i otvara bilješku tačno na toj riječi.',
        'Traži u bilješci s Ctrl+F, ili u meniju ⋯ na telefonima.',
        'Na tabletima i računarima dvije bilješke jedna pored druge.',
      ],
      e: [
        'Jedan red po pogotku s brojem pogodaka; red otvara bilješku s označenim pogotkom; povratak čuva tvoje mjesto.',
        'Traženje u bilješci zanemaruje akcente i velika slova, označava i broji svaki pogodak, uz ↑/↓.',
        'Paneli podijeljeni jedno pored drugog ili jedno ispod drugog (Ctrl+Alt+\\ i Ctrl+Alt+-), vraćeni nakon ponovnog pokretanja.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Vidi do kojih bilješki vodi neka bilješka, a ne samo koje bilješke vode do nje.',
        'Red s datumom pojavljuje se pod Nadolazeće i Danas, i bez kućice za štikliranje.',
        'Pomoć objašnjava svaki dio aplikacije.',
      ],
      e: [
        'Odlazne veze pored povratnih veza, svaka jednom s brojem; veze do bilješki koje još ne postoje dolaze posljednje.',
        'Redovi s datumom bez kućice pojavljuju se u Nadolazeće prije svog dana i u Danas na taj dan.',
        'Pretraga može korak po korak rasklopiti svaki odgovarajući red bilješke.',
        'Pomoć pokriva početni ekran, bilješke, zadatke i datume, današnju bilješku i Postavke.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Bilješke izgledaju oblikovano dok pišeš; red na kojem si pokazuje običan tekst.',
        'Formule se iscrtavaju kao prava matematika.',
        'Kartice na tabletima i računarima, a tvoje otvorene bilješke se vraćaju nakon ponovnog pokretanja.',
      ],
      e: [
        'Pregled uživo: naslovi, podebljano, veze i kod bez svojih oznaka; kućice koje se mogu dodirnuti; red s kursorom pokazuje Markdown.',
        '$…$ se iscrtava pomoću KaTeX-a, učitanog samo kad bilješka sadrži matematiku; Markdown izvor po bilješci s Ctrl+E.',
        'Traka kartica (Ctrl+Tab, Ctrl+W), vraćena nakon ponovnog pokretanja; naslovi iz frontmattera u listi bilješki.',
        'Povratne veze, Zadaci i Postavke pokazuju stanje indeksa; u Postavkama se može ponovo izgraditi.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Današnja bilješka: jedan dodir otvara današnju stranicu i pravi je prvi put.',
        'Odaberi kad ti počinje dan, za kasne večeri.',
      ],
      e: [
        'Dnevna bilješka preko dugmeta kalendara, Ctrl+D ili palete naredbi; folder, format imena i šablon u Postavkama; nikad ne prepisuje bilješku.',
        '„Day starts at“ (početak dana, 00:00–06:00) za Danas, dugmad za datum i dnevnu bilješku.',
        'Tekst zaglavlja se nikad ne odsijeca, a dugmad na tabletima zadržavaju punu veličinu za dodir.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Kartica Zadaci s listama Danas i Nadolazeće; štikliraj zadatke odmah tu.',
        'Nova ikona aplikacije.',
        'Lakše i brže, i u vrlo dugim bilješkama.',
      ],
      e: [
        'Danas (rok danas ili zakašnjelo) i Nadolazeće; štikliranje mijenja samo znak kućice (i Ctrl+L u uređivaču).',
        'Nova ikona aplikacije iz vektorskog crteža, oštra u svakoj veličini.',
        'Manje koda uređivača, manje događaja indeksa, manje memorije na velikim folderima, brzo kucanje u vrlo dugim pasusima.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Nove tople boje i Postavke za temu, naglasnu boju i veličinu teksta.',
        'Pretraga pokazuje koliko se često riječ pojavljuje u svakoj bilješci.',
      ],
      e: [
        'Postavke: tema, naglasna boja, veličina teksta.',
        'Pretraga pokazuje broj pogodaka po bilješci i odgovarajuće redove; pomoć prikazuje pregled teme na kojoj si.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Dugmad pokazuju svoje ime kad pokažeš na njih ili ih držiš.'],
      e: [
        'Opisi alata pri prelasku mišem i fokusu tastature (s prečicom) i pri dugom pritisku, bez pritiskanja dugmeta.',
        'Dodirna alatna traka reaguje kad se prst podigne.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Preimenuj bilješku i svaka veza do nje prati promjenu; obrisane bilješke idu u folder za smeće. Oboje se može poništiti.',
        'Pomoć u aplikaciji.',
      ],
      e: [
        'Preimenovanje s ažuriranjem veza i brisanje u .trash/, oboje s poništavanjem; meni dugim pritiskom, desnim klikom ili ⋯.',
        'Pomoć u aplikaciji (? i F1); povratne veze objašnjavaju same sebe i otvaraju se na pravom redu.',
        'm2.4.1: red s temama pomoći više nije stisnut na telefonima.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Upiši [[ da povežeš s drugom bilješkom, i prati vezu jednim dodirom.',
        'Donja traka na telefonima i ikona aplikacije na svakoj platformi.',
      ],
      e: [
        'Prijedlozi veza za [[, izgled veza i praćenje veze.',
        'Donja navigacija na telefonu; alatna traka za liste, matematiku, današnji datum i rokove.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Stižu pretraga, veze među bilješkama i oznake.',
        'Aplikacija se prilagođava telefonima, tabletima i računarima.',
      ],
      e: [
        'Indeks i navigacija: pretraga, povratne veze, oznake, brzo prebacivanje i paleta naredbi.',
        'Tri klase veličine rasporeda, bočna traka koja se može sakriti, dodirna traka za uređivanje; ponovno skeniranje pokazuje napredak.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Sasvim prvi test: otvori folder, vidi svoje bilješke, piši, i svaka izmjena se sama sačuva.'],
      e: ['Prvi dio: otvaranje foldera, lista, uređivanje, automatsko spremanje i rješavanje sukoba.'],
    },
  },
  endHeadline: 'Pogledaj šta već danas može.',
  endSecondary: 'Isprobaj interaktivni demo',
};
