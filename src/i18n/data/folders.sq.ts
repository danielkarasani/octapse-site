// Albanian text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Same rules as there: card text at most 25 words,
// file extensions unchanged, `tool` shown in the fold-out "Technical details". Terms: src/i18n/GLOSSARY.md.
import type { FolderGroup } from '../../data/folders';
import type { FolderText } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: 'Shtëpia dhe jeta',
  study: 'Studime dhe mësimdhënie',
  work: 'Punë dhe biznes',
  creative: 'Krijimtari',
  technical: 'Shkencë dhe teknikë',
};

export const cards: Record<string, FolderText> = {
  // Shtëpia dhe jeta
  'home-family': { name: 'Shtëpia dhe familja', who: 'Familjet', desc: 'Lista e përbashkët e blerjeve, punët e shtëpisë, datat e shkollës dhe shënimet e garancive që nuk i gjeni kurrë.', files: ['Blerjet.md', 'Punët e shtëpisë.md', 'Datat e shkollës.md', 'Garancia e kaldajës.pdf'], tool: 'Detyra me data @due' },
  'trip-to-lisbon': { name: 'Udhëtim në Lisbonë', who: 'Udhëtarët', desc: 'Lista e bagazhit, biletat, një plan ditë pas dite dhe një skicë e itinerarit, të lexueshme offline edhe në avion.', files: ['Bagazhi.md', 'Ditë pas dite.md', 'Biletat.pdf', 'Itinerari.ink.svg'], tool: 'Bashkëngjitje offline' },
  recipes: { name: 'Receta', who: 'Kush gatuan në shtëpi', desc: 'Gatimet e preferuara, të lidhura me menunë e javës; zërat ende pa shenjë mblidhen në listën e detyrave.', files: ['Lazanja.md', 'Menuja e javës.md', 'Qilari.md'], tool: 'Lidhje dhe lidhje kthyese' },
  'health-fitness': { name: 'Shëndeti dhe fitnesi', who: 'Për këdo', desc: 'Ditari i stërvitjeve, pyetjet për mjekun dhe kujtesat për ilaçet, që mbeten në pajisjen tuaj.', files: ['Ditari i stërvitjeve.md', 'Pyetje për mjekun.md', 'Kujtesa.md'], tool: 'Shënimet e ditës' },
  money: { name: 'Paratë', who: 'Për këdo', desc: 'Një buxhet mujor, abonimet për t’i anuluar dhe dokumentet e taksave, privatisht dhe offline.', files: ['Buxheti 2027.md', 'Abonimet.md', 'Dokumentet e taksave.md'], tool: 'Tabela në tekst të thjeshtë' },
  wedding: { name: 'Dasma', who: 'Kush organizon evente', desc: 'Lista e të ftuarve, ide për vendin, një skicë e uljes në tavolina dhe një tabelë detyrash deri në ditën e madhe.', files: ['Të ftuarit.md', 'Vendet.md', 'Tavolinat.ink.svg', 'Tabela.md'], tool: 'Tabelë Kanban' },
  // Studime dhe mësimdhënie
  semester: { name: 'Semestri', who: 'Studentët', desc: 'Një shënim për çdo leksion, datat e provimeve në një listë të vetme dhe skica të shpejta të asaj që ishte në dërrasë.', files: ['Leksioni 01.md', 'Provimet.md', 'Skica e dërrasës.ink.svg'], tool: 'Kalendar me rrjet mujor' },
  thesis: { name: 'Teza', who: 'Studentë dhe studiues', desc: 'Kapituj, shënime leximi të lidhura me burimet dhe një grafik kohor që e mban afatin para syve.', files: ['Kapitulli 1.md', 'Burimet.md', 'Grafiku kohor.md'], tool: 'Eksportim në PDF' },
  'learning-spanish': { name: 'Mësoj spanjisht', who: 'Kush mëson gjuhë', desc: 'Fjalë të reja, shënime gramatike dhe një listë kontrolli për ushtrimin ditor, të gjitha të kërkueshme në një çast.', files: ['Fjalori.md', 'Gramatika.md', 'Ushtrimet.md'], tool: 'Kërkim në tërë tekstin' },
  'lesson-plans': { name: 'Planet e mësimit', who: 'Mësuesit', desc: 'Plane për çdo klasë, fletë pune në PDF dhe një listë e asaj që duhet përgatitur para së hënës.', files: ['Klasa 7B.md', 'Fletë pune.pdf', 'Përgatitja për të hënën.md'], tool: 'Planifikuesi ditor' },
  // Punë dhe biznes
  'job-search': { name: 'Kërkim pune', who: 'Kush ndërron karrierë', desc: 'Aplikimet si karta që kalojnë nga dërgimi te intervista, me shënime për çdo bisedë.', files: ['Aplikimet.md', 'Shënime intervistash.md', 'CV.pdf'], tool: 'Kolona statusi Kanban' },
  'small-shop': { name: 'Dyqan i vogël', who: 'Pronarët e dyqaneve', desc: 'Furnitorët, porositë për t’u bërë, ndryshimet e orarit dhe ide për vitrinën.', files: ['Furnitorët.md', 'Porositë.md', 'Ide për vitrinën.ink.svg'], tool: 'Detyra nga të gjitha shënimet' },
  clients: { name: 'Klientët', who: 'Profesionistë të pavarur', desc: 'Një shënim për çdo klient, procesverbalet e takimeve dhe faturat në afat, të renditura sipas asaj që ka rëndësi sot.', files: ['Klienti Rossi.md', 'Procesverbalet.md', 'Faturat.md'], tool: 'Matrica Eisenhower' },
  meetings: { name: 'Mbledhjet', who: 'Ekipe dhe drejtues', desc: 'Rendet e ditës dhe vendimet në tekst të thjeshtë; pikat për veprim bëhen detyra pa i kopjuar.', files: ['2027-01-12.md', 'Vendimet.md', 'Veprimet.md'], tool: 'Day Queue' },
  // Krijimtari
  novel: { name: 'Romani', who: 'Kush shkruan', desc: 'Kapituj, personazhe dhe një skemë e subjektit që mund ta rirendisni; modaliteti i përqendrimit fsheh gjithçka tjetër.', files: ['Kapitulli 03.md', 'Personazhet.md', 'Subjekti.md'], tool: 'Modaliteti i përqendrimit dhe skema' },
  songwriting: { name: 'Këngë', who: 'Muzikantët', desc: 'Tekste, akorde, lista këngësh për koncerte dhe regjistrime zanore të bashkëngjitura, krah për krah.', files: ['Teksti Treni i natës.md', 'Akordet.md', 'Lista e këngëve.md', 'Demo.m4a'], tool: 'Bashkëngjitje' },
  'design-portfolio': { name: 'Portofol dizajni', who: 'Dizajnerë dhe artistë', desc: 'Përshkrime projektesh, skica atmosfere të vizatuara me laps dixhital dhe komentet e çdo raundi.', files: ['Seri posterash.md', 'Moodboard.ink.svg', 'Komentet.md'], tool: 'Skica me laps dixhital' },
  'content-calendar': { name: 'Kalendari i përmbajtjes', who: 'Krijuesit e përmbajtjes', desc: 'Ide për video, skenarë dhe një plan javor publikimesh në një tabelë, nga ideja te publikimi.', files: ['Idetë.md', 'Skenari ep12.md', 'Plani i publikimeve.md'], tool: 'Kanban dhe kalendar' },
  // Shkencë dhe teknikë
  'lab-notebook': { name: 'Ditari i laboratorit', who: 'Shkencëtarët', desc: 'Eksperimente me datë, formula dhe tabela rezultatesh në skedarë që jetojnë më gjatë se çdo aplikacion.', files: ['2027-02-03.md', 'Protokolli.md', 'Rezultatet.md'], tool: 'Matematikë me KaTeX' },
  'bridge-project': { name: 'Projekti i urës', who: 'Inxhinierët', desc: 'Llogaritje ngarkesash, skica me dorë, specifikime dhe një tabelë detyrash për rishikimin e projektit.', files: ['Ngarkesat.md', 'Trau.ink.svg', 'Specifikimet.md', 'Rishikimi.md'], tool: 'Shiriti i matematikës dhe Typst' },
  'side-project': { name: 'Projekt personal', who: 'Programuesit', desc: 'Shënime arkitekture, copa kodi, një listë gabimesh dhe një listë kontrolli për publikimin, nën kontroll versionesh.', files: ['Arkitektura.md', 'Gabimet.md', 'Publikimi.md'], tool: 'Skedarë të thjeshtë në git' },
};
