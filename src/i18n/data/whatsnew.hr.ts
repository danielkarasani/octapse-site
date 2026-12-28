// Croatian strings of /hr/whats-new (English and the field notes: src/i18n/strings/whatsnew.ts). Drafted by Claude.
// Address: informal "ti", impersonal where it reads naturally; quotes „…“; app labels stay English in quotes.
// Terms: the app's glossary/hr.md (Danas, Nadolazeće, povratne poveznice, dnevna bilješka, paleta naredbi).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Novosti | Octapse',
  description: 'Što se promijenilo u svakoj verziji Octapsea, jednostavnim riječima.',
  kicker: 'Novosti',
  h1: 'Što se promijenilo, verziju po verziju.',
  ledeSimple: 'Svaka verzija Octapsea u nekoliko jednostavnih rečenica, od najnovije. Za pojedinosti prebaci na vrhu na „Stručno“.',
  ledeExpert: 'Bilješke o izdanjima po verzijama, od najnovije. Testne verzije su predizdanja za testere; prva javna verzija je v0.1.1.',
  listLabel: 'Verzije',
  feed: 'Prati nove verzije u bilo kojem čitaču feedova preko ove poveznice: {link}.',
  feedLink: 'adresa feeda',
  test: 'Testna verzija',
  entries: {
    'v0.1.1': {
      s: [
        'Prva javna verzija: za Linux, Android, Windows i Mac.',
        'Novo od zadnje testne verzije: zaključane bilješke, povijest verzija, kalendar i podsjetnici, crteži i mentalne mape.',
        'Još nije isproban svaki uređaj. Ako nešto nije u redu, piši nam.',
      ],
      e: [
        'Prvo javno izdanje: Android aplikacija potpisana ključem izdanja, .deb, .rpm i .AppImage za Linux, instalacijski program za Windows, aplikacija za Mac s Apple čipom i Intel.',
        'Zaključane bilješke, povijest verzija, sigurnosne kopije koje se mogu vratiti, crteži, mentalne mape, kalendar, planer, podsjetnici, grafikoni i više formata izvoza.',
        'Provjereno automatskim testovima i na testnim računalima, još ne na pravom telefonu, pravom Windows računalu ni pri prvom pokretanju na privatnom Macu.',
        'Na Macu još nema: podsjetnika, snimanja zvuka, zaključavanja aplikacije i otvaranja bilješke iz Findera.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Pretraživanje pronalazi riječ bez obzira na naglaske i velika slova: „cafe“ pronalazi „Café“, u mnogim jezicima i pismima.',
        'Datum koji nije stvarni datum dobiva malu oznaku umjesto da završi na tvojem popisu „Danas“.',
        'Spremanje čuva oznake i komentare koje je tvoj upravitelj datoteka dodao datoteci.',
      ],
      e: [
        'Jedno pravilo izjednačavanja za pretraživanje, brzo otvaranje, prijedloge za [[ i traženje u bilješci: naglasci, velika i mala slova i inačice slova u svim pismima.',
        'Riječi se pronalaze unutar kineskih, japanskih, tajlandskih, laoskih, kmerskih i mjanmarskih rečenica; dva slova pokreću pretraživanje po prefiksu.',
        'Preimenovanje ili brisanje prekinuto rušenjem nudi poništavanje pri sljedećem otvaranju mape.',
        'Neispravan datum @due(…) označen je s „not a date“ (nije datum) i izostavljen iz prikaza Danas i Nadolazeće.',
        'Mrežne mape ponovno se skeniraju kad prozor dobije fokus; proširena svojstva datoteka ostaju sačuvana pri spremanju.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Alatna traka za oblikovanje i na računalima: podebljano, naslovi, popisi, tablice, slike i još toga, svaka stavka s prečacem na tipkovnici.',
        'Matematička tipkovnica piše formule umjesto tebe, s grčkim slovima, strelicama i simbolima u karticama.',
        'Obojeni okviri i isticanja u bilješkama izgledaju onako kako su napisani.',
      ],
      e: [
        'Alatna traka za oblikovanje na računalu s izbornikom Insert; prečaci kao Ctrl+B, Ctrl+K, Ctrl+1–6 i Alt+F10 za ulazak u alatnu traku.',
        'Matematički redak (∑ ili Alt+=): šest kartica koje umeću predloške $…$; Tab skače na sljedeće prazno mjesto.',
        'Istaknuti okviri s ikonom i strelicom za sklapanje, %%comments%%, ==highlights== i blokovi $$ preko praznih redaka se iscrtavaju.',
        'Završeci redaka (LF, CRLF ili mješoviti) ostaju točno onakvi kakvi su bili kad se bilješka uređuje.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Povuci kartice redoslijedom koji ti odgovara.',
        'Lakše za čitanje i korištenje bez miša: tamniji tekst, jasan okvir fokusa, viši retci uz veliki sustavski tekst.',
        'Čitači zaslona imenuju svaki gumb i odmah najavljuju probleme.',
      ],
      e: [
        'Promjena redoslijeda kartica povlačenjem, dugim pritiskom ili s Ctrl+Shift+PageUp/PageDown.',
        'Mobiteli: „Open a note by name“, „All commands“ (aplikacija je zasad na engleskom) i pretraživanje ograničeno na jednu mapu.',
        'Brzo otvaranje i prijedlozi za [[ prepoznaju i zamjenska imena (aliases) bilješke.',
        'Prolaz pristupačnosti: kontrast, potpuno korištenje tipkovnicom s vidljivim fokusom, skalabilni retci, imena i živa područja za čitače zaslona.',
        'Biblioteka za web-adrese ažurirana je nakon sigurnosnog upozorenja.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Dodavanje slika radi na Androidu.',
        'Fotografije trebaju mnogo manje memorije.',
        'Bilo koja datoteka može ući u bilješku, a dodir je otvara u odgovarajućoj aplikaciji.',
      ],
      e: [
        'Ispravlja uvoz slika na Androidu (m2.12 je odbijao datoteku).',
        'Slike se prikazuju iz kopije veličine zaslona u predmemoriji aplikacije; izvorna datoteka nikad se ne mijenja.',
        '![[name.png]] pronalazi sliku u bilo kojoj mapi; ostale datoteke prikazuju se kao oznake s imenom i veličinom i otvaraju se u sustavskoj aplikaciji. Programi i skripte nikad se ne otvaraju.',
        'Skripte i poveznice javascript: u bilješkama prikazuju se kao tekst i nikad se ne pokreću.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Slike u bilješkama: zalijepi, ispusti ili odaberi fotografiju i ona se odmah prikaže.',
        'Mala točka pokraj bilješke govori je li spremljena, a ako nije, zašto.',
        'Brže pokretanje kad mapa sadrži mnogo bilježaka.',
      ],
      e: [
        'Lijepljenje, ispuštanje ili birač fotografija kopira datoteku nepromijenjenu u mapu priloga i zapisuje Markdown poveznicu.',
        'Postojeće slike se prikazuju, iz Markdown poveznica na slike i iz ![[…]]; web-adrese se nikad ne učitavaju.',
        'Točka stanja spremanja objašnjava se na dodir ili zadržavanje.',
        'Brže pokretanje na već indeksiranoj mapi.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Pretraživanje prikazuje svaki pogodak s njegovim retkom i otvara bilješku točno na toj riječi.',
        'Traženje u bilješci s Ctrl+F ili u izborniku ⋯ na mobitelima.',
        'Na tabletima i računalima dvije bilješke jedna uz drugu.',
      ],
      e: [
        'Jedan redak po pogotku s brojem pogodaka; redak otvara bilješku s označenim pogotkom; povratak čuva tvoje mjesto.',
        'Traženje u bilješci zanemaruje naglaske i velika slova, označava i broji svaki pogodak, s ↑/↓.',
        'Podijeljena okna uz bok ili jedno ispod drugog (Ctrl+Alt+\\ i Ctrl+Alt+-), vraćena nakon ponovnog pokretanja.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Vidi na koje bilješke neka bilješka vodi, ne samo koje bilješke vode na nju.',
        'Redak s datumom pojavljuje se pod Nadolazeće i Danas, čak i bez kućice.',
        'Pomoć objašnjava svaki dio aplikacije.',
      ],
      e: [
        'Odlazne poveznice uz povratne poveznice, svaka jednom s brojem pojavljivanja; poveznice na bilješke koje još ne postoje dolaze zadnje.',
        'Retci s datumom bez kućice pojavljuju se u Nadolazeće prije svojeg dana i u Danas na taj dan.',
        'Pretraživanje može korak po korak otvoriti svaki odgovarajući redak bilješke.',
        'Pomoć obuhvaća početni zaslon, bilješke, zadatke i datume, današnju bilješku i postavke.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Bilješke izgledaju oblikovano dok pišeš; redak u kojem jesi pokazuje običan tekst.',
        'Formule se crtaju kao prava matematika.',
        'Kartice na tabletima i računalima, a tvoje otvorene bilješke vraćaju se nakon ponovnog pokretanja.',
      ],
      e: [
        'Pregled uživo: naslovi, podebljano, poveznice i kod bez svojih oznaka; kućice koje se mogu dodirnuti; redak s kursorom prikazuje Markdown.',
        '$…$ se iscrtava s KaTeX-om, koji se učitava samo kad bilješka sadrži matematiku; Markdown izvor po bilješci s Ctrl+E.',
        'Traka kartica (Ctrl+Tab, Ctrl+W), vraćena nakon ponovnog pokretanja; naslovi iz frontmattera na popisu bilježaka.',
        'Povratne poveznice, Zadaci i Postavke prikazuju stanje indeksa; u Postavkama ga se može ponovno izgraditi.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Današnja bilješka: jedan dodir otvara današnju stranicu i stvara je prvi put.',
        'Odaberi kada ti počinje dan, za kasne večeri.',
      ],
      e: [
        'Dnevna bilješka preko gumba kalendara, Ctrl+D ili palete naredbi; mapa, oblik imena i predložak u Postavkama; nikad ne prepisuje bilješku.',
        '„Day starts at“ (kada počinje dan, 00:00–06:00) za Danas, gumbe datuma i dnevnu bilješku.',
        'Tekst zaglavlja nikad nije odrezan, a gumbi na tabletima zadržavaju punu veličinu za dodir.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Kartica Zadaci s popisima Danas i Nadolazeće; zadatke možeš označiti kao obavljene odmah ondje.',
        'Nova ikona aplikacije.',
        'Lakše i brže, čak i u vrlo dugim bilješkama.',
      ],
      e: [
        'Danas (rok danas ili zakašnjelo) i Nadolazeće; označavanje mijenja samo znak kućice (u uređivaču i s Ctrl+L).',
        'Nova ikona aplikacije iz vektorskog crteža, oštra u svakoj veličini.',
        'Manje koda uređivača, manje događaja indeksa, manje memorije na velikim mapama, brzo tipkanje u vrlo dugim odlomcima.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Nove tople boje i postavke za temu, boju naglaska i veličinu teksta.',
        'Pretraživanje pokazuje koliko se često riječ pojavljuje u svakoj bilješci.',
      ],
      e: [
        'Postavke: tema, boja naglaska, veličina teksta.',
        'Pretraživanje prikazuje broj pogodaka po bilješci i odgovarajuće retke; pomoć daje pregled teme na kojoj jesi.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Gumbi pokazuju svoje ime kad pokažeš na njih ili ih zadržiš.'],
      e: [
        'Opisi alata pri prelasku mišem i fokusu tipkovnice (s prečacem) te pri dugom pritisku, bez pritiskanja gumba.',
        'Dodirna alatna traka reagira kad se prst podigne.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Preimenuj bilješku i svaka poveznica na nju to prati; izbrisane bilješke idu u mapu za smeće. Oboje se može poništiti.',
        'Pomoć unutar aplikacije.',
      ],
      e: [
        'Preimenovanje s ažuriranjem poveznica i brisanje u .trash/, oboje uz mogućnost poništavanja; izbornik dugim pritiskom, desnim klikom ili preko ⋯.',
        'Pomoć u aplikaciji (? i F1); povratne poveznice objašnjavaju se same i otvaraju se na retku.',
        'm2.4.1: redak s temama pomoći više nije stisnut na mobitelima.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Upiši [[ da povežeš drugu bilješku i prati poveznicu jednim dodirom.',
        'Donja traka na mobitelima i ikona aplikacije na svakoj platformi.',
      ],
      e: [
        'Prijedlozi poveznica za [[, izgled poveznica i praćenje poveznice.',
        'Donja navigacija na mobitelu; alatna traka za popise, matematiku, današnji datum i rokove.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Stižu pretraživanje, poveznice među bilješkama i oznake.',
        'Aplikacija se prilagođava mobitelima, tabletima i računalima.',
      ],
      e: [
        'Indeks i navigacija: pretraživanje, povratne poveznice, oznake, brzi prelazak i paleta naredbi.',
        'Tri razreda veličine rasporeda, bočna traka koja se može sakriti, dodirna alatna traka za uređivanje; ponovno skeniranje prikazuje svoj napredak.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Prvi test: otvori mapu, vidi svoje bilješke, piši, a svaka se promjena sama sprema.'],
      e: ['Prvi korak: otvaranje mape, popis, uređivanje, automatsko spremanje i rješavanje sukoba.'],
    },
  },
  endHeadline: 'Pogledaj što već danas može.',
  endSecondary: 'Isprobaj interaktivni demo',
};
