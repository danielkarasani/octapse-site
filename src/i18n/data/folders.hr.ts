// Croatian text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Drafted by Claude; informal "ti", impersonal wording
// where a sentence would need a gendered form; terms from octapse-translations glossary/hr.md and src/i18n/GLOSSARY.md.
// Same rules as there: card text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
import type { FolderGroup } from '../../data/folders';
import type { FolderText, FoldersUi } from '../strings/folders';

export const ui: Omit<FoldersUi, 'groups' | 'cards'> = {
  legend: 'Prikaži primjere mapa za',
  all: 'Sve ({n})',
  gridLabel: 'Primjeri mapa',
  filesLabel: 'Primjeri datoteka u mapi „{name}“',
  getLabel: 'Primjer mape „{name}“: preuzmi datoteku .zip', // begins with the visible text (axe: label-content-name-mismatch)
  get: 'Primjer mape',
  kindNote: 'Bilješka (.md)',
  kindSketch: 'Skica',
  kindAttachment: 'Prilog',
  samplesSimple: 'Uz svaku karticu ide gotova mapa s primjerima pravih bilješki. Raspakiraj je, otvori u Octapseu i prilagodi sebi.',
  samplesExpertHtml: 'Svaka mapa s primjerima koristi Octapseovu vlastitu sintaksu: zadatke s <code>@due</code>, <code>@pri</code> i <code>@recur</code>, bilješke Kanban ploča sa stupcima <code>#status/</code>, matematiku i skice <code>.ink.svg</code>. Priloge dodaješ po svom izboru.',
  getAll: 'Preuzmi sve primjere: {n} (.zip)',
};

export const groups: Record<FolderGroup, string> = {
  life: 'Dom i svakodnevica',
  study: 'Studij i nastava',
  work: 'Posao i poslovanje',
  creative: 'Kreativno',
  technical: 'Znanost i tehnika',
};

export const cards: Record<string, FolderText> = {
  // Dom i svakodnevica
  'home-family': { name: 'Dom i obitelj', who: 'Kućanstva', desc: 'Zajednički popis za kupovinu, kućni poslovi, školski datumi i bilješke o jamstvu koje se nikad ne mogu pronaći.', files: ['Kupovina.md', 'Kućni poslovi.md', 'Školski datumi.md', 'Jamstvo za bojler.pdf'], tool: 'Zadaci s rokom @due' },
  'trip-to-lisbon': { name: 'Putovanje u Lisabon', who: 'Putnici', desc: 'Popis za pakiranje, karte, plan dan po dan i skica rute, čitljivi bez interneta i u avionu.', files: ['Pakiranje.md', 'Dan po dan.md', 'Karte.pdf', 'Ruta.ink.svg'], tool: 'Prilozi dostupni offline' },
  recipes: { name: 'Recepti', who: 'Kućni kuhari', desc: 'Omiljena jela povezana s tjednim jelovnikom; neoznačene stavke skupljaju se na popisu zadataka.', files: ['Lazanje.md', 'Jelovnik.md', 'Smočnica.md'], tool: 'Poveznice i povratne poveznice' },
  'health-fitness': { name: 'Zdravlje i kondicija', who: 'Svatko', desc: 'Dnevnik treninga, pitanja za liječnika i podsjetnici za lijekove koji ostaju na tvom vlastitom uređaju.', files: ['Dnevnik treninga.md', 'Pitanja za liječnika.md', 'Podsjetnici.md'], tool: 'Dnevne bilješke' },
  money: { name: 'Novac', who: 'Svatko', desc: 'Mjesečni proračun, pretplate za otkazivanje i porezni dokumenti, privatno i bez interneta.', files: ['Proračun 2027.md', 'Pretplate.md', 'Porezni dokumenti.md'], tool: 'Tablice u običnom tekstu' },
  wedding: { name: 'Vjenčanje', who: 'Organizatori događanja', desc: 'Popis gostiju, ideje za lokaciju, skica rasporeda sjedenja i ploča zadataka od danas do velikog dana.', files: ['Gosti.md', 'Lokacije.md', 'Raspored sjedenja.ink.svg', 'Ploča.md'], tool: 'Kanban ploča' },
  // Studij i nastava
  semester: { name: 'Semestar', who: 'Studenti', desc: 'Jedna bilješka po predavanju, datumi ispita na jednom popisu i brze skice onoga što je bilo na ploči.', files: ['Predavanje 01.md', 'Ispiti.md', 'Skica s ploče.ink.svg'], tool: 'Kalendar u mjesečnom prikazu' },
  thesis: { name: 'Diplomski rad', who: 'Studenti i istraživači', desc: 'Poglavlja, bilješke iz literature povezane s izvorima i vremenski plan u kojem je rok uvijek na vidiku.', files: ['Poglavlje 1.md', 'Izvori.md', 'Vremenski plan.md'], tool: 'Izvoz u PDF' },
  'learning-spanish': { name: 'Učenje španjolskog', who: 'Svi koji uče jezike', desc: 'Nove riječi, bilješke o gramatici i dnevni popis za vježbu, sve pretraživo u trenu.', files: ['Vokabular.md', 'Gramatika.md', 'Vježba.md'], tool: 'Pretraživanje cijelog teksta' },
  'lesson-plans': { name: 'Planovi nastave', who: 'Nastavnici', desc: 'Planovi za svaki razred, radni listovi u PDF-u i popis onoga što treba pripremiti prije ponedjeljka.', files: ['Razred 7B.md', 'Radni list.pdf', 'Priprema za ponedjeljak.md'], tool: 'Dnevni planer' },
  // Posao i poslovanje
  'job-search': { name: 'Traženje posla', who: 'Oni koji mijenjaju karijeru', desc: 'Prijave kao kartice koje putuju od poslanih do razgovora, s bilješkama za svaki razgovor.', files: ['Prijave.md', 'Bilješke s razgovora.md', 'Životopis.pdf'], tool: 'Kanban stupci statusa' },
  'small-shop': { name: 'Mala trgovina', who: 'Vlasnici trgovina', desc: 'Dobavljači, narudžbe koje treba poslati, promjene radnog vremena i ideje za izlog.', files: ['Dobavljači.md', 'Narudžbe.md', 'Ideje za izlog.ink.svg'], tool: 'Zadaci iz svih bilješki' },
  clients: { name: 'Klijenti', who: 'Slobodnjaci', desc: 'Jedna bilješka po klijentu, zapisnici sa sastanaka i računi za naplatu, poredani prema onome što je danas važno.', files: ['Klijent Rossi.md', 'Zapisnici.md', 'Računi.md'], tool: 'Eisenhowerova matrica' },
  meetings: { name: 'Sastanci', who: 'Timovi i voditelji', desc: 'Dnevni redovi i odluke u običnom tekstu; dogovoreni koraci postaju zadaci bez prepisivanja.', files: ['2027-01-12.md', 'Odluke.md', 'Zadaci.md'], tool: 'Day Queue' },
  // Kreativno
  novel: { name: 'Roman', who: 'Pisci', desc: 'Poglavlja, likovi i pregled radnje koji se može preslagivati; način fokusa skriva sve ostalo.', files: ['Poglavlje 03.md', 'Likovi.md', 'Radnja.md'], tool: 'Način fokusa i pregled' },
  songwriting: { name: 'Pisanje pjesama', who: 'Glazbenici', desc: 'Tekstovi, akordi, popisi pjesama za nastupe i glasovne snimke kao prilozi, sve jedno uz drugo.', files: ['Tekst Noćni vlak.md', 'Akordi.md', 'Popis pjesama.md', 'Demo.m4a'], tool: 'Prilozi' },
  'design-portfolio': { name: 'Dizajnerski portfolio', who: 'Dizajneri i umjetnici', desc: 'Opisi projekata, skice atmosfere crtane olovkom za zaslon i komentari iz svakog kruga.', files: ['Serija plakata.md', 'Moodboard.ink.svg', 'Komentari.md'], tool: 'Skice olovkom' },
  'content-calendar': { name: 'Kalendar sadržaja', who: 'Autori sadržaja', desc: 'Ideje za videa, scenariji i tjedni plan objava na jednoj ploči, od ideje do objave.', files: ['Ideje.md', 'Scenarij epizode 12.md', 'Plan objava.md'], tool: 'Kanban i kalendar' },
  // Znanost i tehnika
  'lab-notebook': { name: 'Laboratorijski dnevnik', who: 'Znanstvenici', desc: 'Datirani zapisi pokusa, formule i tablice rezultata u datotekama koje nadžive svaku aplikaciju.', files: ['2027-02-03.md', 'Protokol.md', 'Rezultati.md'], tool: 'Matematika s KaTeX-om' },
  'bridge-project': { name: 'Projekt mosta', who: 'Inženjeri', desc: 'Proračuni opterećenja, skice rukom, specifikacije i ploča zadataka za pregled projekta.', files: ['Opterećenja.md', 'Greda.ink.svg', 'Specifikacija.md', 'Pregled.md'], tool: 'Alatna traka za matematiku i Typst' },
  'side-project': { name: 'Osobni projekt', who: 'Programeri', desc: 'Bilješke o arhitekturi, isječci koda, popis grešaka i kontrolni popis za izdanje pod kontrolom verzija.', files: ['Arhitektura.md', 'Greške.md', 'Izdanje 0.3.md'], tool: 'Obične datoteke u gitu' },
};
