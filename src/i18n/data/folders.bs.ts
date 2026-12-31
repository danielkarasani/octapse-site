// Bosnian text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Drafted by Claude; informal "ti", Latin script,
// ijekavian; terms from octapse-translations glossary/bs.md and src/i18n/GLOSSARY.md. Same rules as there: card
// text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
import type { FolderGroup } from '../../data/folders';
import type { FolderText, FoldersUi } from '../strings/folders';

export const ui: Omit<FoldersUi, 'groups' | 'cards'> = {
  legend: 'Prikaži primjere foldera za',
  all: 'Svi folderi: {n}',
  gridLabel: 'Primjeri foldera',
  filesLabel: 'Primjeri datoteka u folderu „{name}“',
  getLabel: 'Primjer foldera „{name}“: preuzmi datoteku .zip', // begins with the visible text (axe: label-content-name-mismatch)
  get: 'Primjer foldera',
  kindNote: 'Bilješka (.md)',
  kindSketch: 'Skica',
  kindAttachment: 'Prilog',
  samplesSimple: 'Uz svaku karticu ide gotov primjer foldera sa stvarnim bilješkama. Raspakuj ga, otvori u aplikaciji Octapse i prilagodi sebi.',
  samplesExpertHtml: 'Svaki primjer foldera koristi vlastitu sintaksu aplikacije Octapse: zadatke s <code>@due</code>, <code>@pri</code> i <code>@recur</code>, bilješke Kanban ploča s kolonama <code>#status/</code>, matematiku i skice <code>.ink.svg</code>. Priloge dodaješ po svom izboru.',
  getAll: 'Preuzmi sve primjere, ukupno {n} (.zip)',
};

export const groups: Record<FolderGroup, string> = {
  life: 'Dom i život',
  study: 'Studij i nastava',
  work: 'Posao i biznis',
  creative: 'Kreativno',
  technical: 'Nauka i tehnika',
};

export const cards: Record<string, FolderText> = {
  // Dom i život
  'home-family': { name: 'Dom i porodica', who: 'Domaćinstva', desc: 'Zajednička lista za kupovinu, kućni poslovi, školski datumi i bilješke o garanciji koje nikad ne možeš pronaći.', files: ['Kupovina.md', 'Kućni poslovi.md', 'Školski datumi.md', 'Garancija za bojler.pdf'], tool: 'Zadaci s rokom @due' },
  'trip-to-lisbon': { name: 'Put u Lisabon', who: 'Putnici', desc: 'Lista za pakovanje, karte, plan dan po dan i skica rute, čitljivi bez interneta u avionu.', files: ['Pakovanje.md', 'Dan po dan.md', 'Karte.pdf', 'Ruta.ink.svg'], tool: 'Prilozi dostupni offline' },
  recipes: { name: 'Recepti', who: 'Kuhanje kod kuće', desc: 'Omiljena jela povezana sa sedmičnim planom obroka; neoznačene stavke skupljaju se na listi zadataka.', files: ['Lazanje.md', 'Plan obroka.md', 'Ostava.md'], tool: 'Veze i povratne veze' },
  'health-fitness': { name: 'Zdravlje i kondicija', who: 'Svako', desc: 'Dnevnik treninga, pitanja za doktora i podsjetnici za lijekove koji ostaju na tvom uređaju.', files: ['Dnevnik treninga.md', 'Pitanja za doktora.md', 'Podsjetnici.md'], tool: 'Dnevne bilješke' },
  money: { name: 'Novac', who: 'Svako', desc: 'Mjesečni budžet, pretplate za otkazivanje i porezni dokumenti, privatno i offline.', files: ['Budžet 2027.md', 'Pretplate.md', 'Porezni dokumenti.md'], tool: 'Tabele u običnom tekstu' },
  wedding: { name: 'Vjenčanje', who: 'Organizacija događaja', desc: 'Lista gostiju, ideje za prostor, skica rasporeda sjedenja i ploča zadataka od danas do velikog dana.', files: ['Gosti.md', 'Prostori za proslavu.md', 'Raspored sjedenja.ink.svg', 'Ploča.md'], tool: 'Kanban ploča' },
  // Studij i nastava
  semester: { name: 'Semestar', who: 'Studenti', desc: 'Jedna bilješka po predavanju, datumi ispita na jednoj listi i brze skice onoga što je bilo na tabli.', files: ['Predavanje 01.md', 'Ispiti.md', 'Skica s table.ink.svg'], tool: 'Kalendar u mreži mjeseca' },
  thesis: { name: 'Završni rad', who: 'Studenti i istraživači', desc: 'Poglavlja, bilješke s čitanja povezane s izvorima i vremenski plan u kojem je rok uvijek na vidiku.', files: ['Poglavlje 1.md', 'Izvori.md', 'Vremenski plan.md'], tool: 'Izvoz u PDF' },
  'learning-spanish': { name: 'Učenje španskog', who: 'Oni koji uče jezike', desc: 'Nove riječi, bilješke iz gramatike i dnevna lista vježbi, a pretraga sve pronađe za tren.', files: ['Vokabular.md', 'Gramatika.md', 'Vježbe.md'], tool: 'Pretraga cijelog teksta' },
  'lesson-plans': { name: 'Planovi časova', who: 'Nastavnici', desc: 'Planovi za svaki razred, radni listovi kao PDF i lista onoga što treba pripremiti prije ponedjeljka.', files: ['Razred 7B.md', 'Radni list.pdf', 'Priprema za ponedjeljak.md'], tool: 'Dnevni planer' },
  // Posao i biznis
  'job-search': { name: 'Traženje posla', who: 'Oni koji mijenjaju karijeru', desc: 'Prijave kao kartice koje idu od poslanih do razgovora, s bilješkama sa svakog razgovora.', files: ['Prijave.md', 'Bilješke s razgovora.md', 'CV.pdf'], tool: 'Statusne kolone Kanbana' },
  'small-shop': { name: 'Mala radnja', who: 'Vlasnici radnji', desc: 'Dobavljači, narudžbe koje treba poslati, promjene radnog vremena i ideje za izlog.', files: ['Dobavljači.md', 'Narudžbe.md', 'Ideje za izlog.ink.svg'], tool: 'Zadaci iz svih bilješki' },
  clients: { name: 'Klijenti', who: 'Frilenseri', desc: 'Jedna bilješka po klijentu, zapisnici sa sastanaka i fakture za naplatu, poredani po onome što je danas važno.', files: ['Klijent Rossi.md', 'Zapisnici.md', 'Fakture.md'], tool: 'Eisenhowerova matrica' },
  meetings: { name: 'Sastanci', who: 'Timovi i rukovodioci', desc: 'Dnevni redovi i odluke u običnom tekstu; zaduženja postaju zadaci bez prepisivanja.', files: ['2027-01-12.md', 'Odluke.md', 'Zaduženja.md'], tool: 'Day Queue' },
  // Kreativno
  novel: { name: 'Roman', who: 'Pisci', desc: 'Poglavlja, likovi i pregled zapleta koji možeš preslagivati; način fokusa skriva sve ostalo.', files: ['Poglavlje 03.md', 'Likovi.md', 'Zaplet.md'], tool: 'Način fokusa i pregled' },
  songwriting: { name: 'Pisanje pjesama', who: 'Muzičari', desc: 'Tekstovi, akordi, setliste i glasovni snimci kao prilozi, sve jedno pored drugog.', files: ['Tekst Noćni voz.md', 'Akordi.md', 'Setlista.md', 'Demo.m4a'], tool: 'Prilozi' },
  'design-portfolio': { name: 'Dizajnerski portfolio', who: 'Dizajneri i umjetnici', desc: 'Opisi projekata, skice atmosfere nacrtane olovkom za ekran i komentari iz svakog kruga.', files: ['Serija plakata.md', 'Moodboard.ink.svg', 'Komentari.md'], tool: 'Skice olovkom za ekran' },
  'content-calendar': { name: 'Kalendar sadržaja', who: 'Kreatori', desc: 'Ideje za videe, scenariji i sedmični plan objava na jednoj ploči, od ideje do objave.', files: ['Ideje.md', 'Scenarij epizode 12.md', 'Plan objava.md'], tool: 'Kanban i kalendar' },
  // Nauka i tehnika
  'lab-notebook': { name: 'Laboratorijski dnevnik', who: 'Naučnici', desc: 'Datirani zapisi eksperimenata, formule i tabele rezultata u datotekama koje nadžive svaku aplikaciju.', files: ['2027-02-03.md', 'Protokol.md', 'Rezultati.md'], tool: 'Matematika s KaTeX-om' },
  'bridge-project': { name: 'Projekat mosta', who: 'Inženjeri', desc: 'Proračuni opterećenja, skice rukom, specifikacija i ploča zadataka za pregled projekta.', files: ['Opterećenja.md', 'Greda.ink.svg', 'Specifikacija.md', 'Pregled.md'], tool: 'Traka za matematiku i Typst' },
  'side-project': { name: 'Projekat u slobodno vrijeme', who: 'Programeri', desc: 'Bilješke o arhitekturi, isječci koda, lista grešaka i kontrolna lista izdanja pod kontrolom verzija.', files: ['Arhitektura.md', 'Greške.md', 'Izdanje 0.3.md'], tool: 'Obične datoteke u gitu' },
};
