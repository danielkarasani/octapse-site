// Croatian text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Note names follow the workspace preview (Tjedni-plan.md, Termodinamika-P04.md,
// Nacrt-knjige.md, API-arhitektura.md); diagram files keep their names. Address: informal "ti".
// Terms: the app's glossary/hr.md (rukopis, mentalna mapa, bijela ploča, platno).
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Svakodnevica i osobno',
    label: 'Svakodnevica i osobno',
    sTitle: 'Planiraj tjedan, putovanja i obroke na jednom mjestu.',
    sDesc: 'Piši popise za kupnju, popise za pakiranje i kratak dnevnik. Označi zadatak u bilo kojoj bilješci i on se i na tvojem današnjem popisu prikaže kao obavljen.',
    sModules: ['Bilješke i popisi zadataka', 'Dnevni planer', 'Privatnost fotografija'],
    title: 'Organiziraj tjedne planove, putovanja, recepte i dnevne evidencije vremena u običnom tekstu.',
    desc: 'Piši kontrolne popise, bilješke za kupnju i dnevnike u običnom Markdownu. Označi zadatak u bilo kojoj bilješci i on se usklađuje s tvojim redom Danas i dnevnim ## Time log.',
    modules: ['Jezgra: bilješke i zadaci', 'Dnevni planer', 'Privatnost fotografija'],
    jumps: ['Otvori Tjedni-plan.md u pregledu'],
  },
  study: {
    tab: 'Učenje i istraživanje',
    label: 'Učenje i istraživanje',
    sTitle: 'Drži zajedno bilješke s predavanja, skice i izvore za diplomski rad.',
    sDesc: 'Tipkaj bilješke uz crtež napravljen olovkom na tabletu, rasporedi izvore na ploči i pretvori poglavlje u uredan PDF, sve bez interneta.',
    sModules: ['Bilješke i matematika', 'Crtanje olovkom', 'Uredni PDF-ovi (Beta)'],
    title: 'Drži zajedno jednadžbe s predavanja, rukopisne skice s tableta i izvore za diplomski rad.',
    desc: 'Tipkaj bilješke s predavanja uz .ink.svg dijagrame osjetljive na pritisak, mapiraj literaturu na .canvas pločama i izvozi čiste Typst PDF-ove potpuno offline.',
    modules: ['Jezgra + matematika', 'Rukopis olovkom', 'Typst PDF (Beta)'],
    jumps: ['Otvori Termodinamika-P04.md'],
  },
  writing: {
    tab: 'Posao i pisanje',
    label: 'Posao, pisanje i kreativa',
    sTitle: 'Planiraj poglavlja, prati dogovore sa sastanaka i piši bez ometanja.',
    sDesc: 'Piši dugi rukopis ili sažetak za tim, pomiči zadatke po stupcima ploče i pogledaj naslove poglavlja kao mapu.',
    sModules: ['Pisanje bez ometanja', 'Ploče', 'Mentalne mape'],
    title: 'Složi nacrte poglavlja, vodi zadatke sa sastanaka i piši mirno u načinu fokusa.',
    desc: 'Piši duge rukopise ili timske sažetke, pomiči zadatke kroz Kanban stupce #status/ i provjeravaj strukturu uživo u prikazu mentalne mape.',
    modules: ['Način fokusa', 'Kanban ploče', 'Mentalne mape'],
    jumps: ['Otvori Nacrt-knjige.md', 'Otvori prikaz mentalne mape'],
  },
  dev: {
    tab: 'Softver i razvoj',
    label: 'Softver i arhitektura',
    sTitle: 'Drži planove, upute i dijagrame uz svoj kod.',
    sDesc: 'Piši bilješke s primjerima koda, poveži srodne bilješke po imenu i na bijeloj ploči skiciraj kako se dijelovi sustava uklapaju.',
    sModules: ['Bilješke', 'Bijela ploča', 'Karta poveznica'],
    title: 'Drži RFC-ove, lokalne runbookove i skice arhitekture odmah uz svoj kod.',
    desc: 'Piši pregledne bilješke o arhitekturi s blokovima koda, poveži module s [[wikilinks]] i skiciraj dijagrame sustava na offline otoku bijele ploče.',
    modules: ['Jezgra u običnom .md', 'Bijela ploča', 'Lokalni graf'],
    jumps: ['Otvori API-arhitektura.md', 'Otvori prikaz bijele ploče'],
  },
  energy: {
    tab: 'Inženjerstvo',
    label: 'Energetika, strojarstvo, industrija i automatika',
    sTitle: 'Izračuni, crteži i kontrolni popisi za inženjerski projekt.',
    sDesc: 'Drži formule, tablice mjerenja i bilješke o poboljšanjima uz svoje crteže, spremljene kao obične slikovne datoteke koje se otvaraju u svakom web-pregledniku.',
    sModules: ['Bilješke i matematika', 'Crtanje olovkom', 'Oglasna ploča i ploče'],
    title: 'Objedini u jednoj mapi dimenzioniranje mikromreže, opterećenja greda, uravnoteženje takta i PID petlje.',
    desc: 'Spremaj prijenosne funkcije, statičke tablice i Kaizen bilješke s montažne linije uz provjerene, otvorene .ink.svg dijagrame čitljive i za deset godina.',
    modules: ['Jezgra: bilješke + matematika', 'Rukopis olovkom', 'Platno i Kanban'],
    jumps: ['Dispečiranje energije', 'Moment grede', 'Uravnoteženje linije', 'PID petlja'],
  },
  econ: {
    tab: 'Ekonomija i financije',
    label: 'Ekonomija i financije',
    sTitle: 'Poveži pretpostavke proračuna, modele troškova i bilješke istraživanja.',
    sDesc: 'Poveži izvore po imenu, izračunaj kada se plan počinje isplaćivati, složi nacrt članka kao mapu i podijeli uredno izvješće.',
    sModules: ['Povezane bilješke', 'Mentalne mape', 'Uredni PDF-ovi (Beta)'],
    title: 'Poveži offline tromjesečne pretpostavke, modele točke pokrića i istraživačke bilješke.',
    desc: 'Međusobno poveži izvore s [[wikilinks]], modeliraj osjetljivost trošak–obujam–dobit, složi nacrte članaka u prikazu mentalne mape i izvezi uredna izvješća za klijente.',
    modules: ['Jezgra: wikilinks', 'Mentalne mape', 'Typst PDF (Beta)'],
    jumps: ['Otvori Market-BreakEven.ink.svg'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Primjene po područjima',
  fileNames: { 'Weekly-Plan.md': 'Tjedni-plan.md', 'Thermodynamics-L04.md': 'Termodinamika-P04.md', 'Lecture-Sketch.ink.svg': 'Skica-s-predavanja.ink.svg', 'Book-Outline.md': 'Nacrt-knjige.md', 'Product-Launch.md': 'Lansiranje-proizvoda.md', 'API-Architecture.md': 'API-arhitektura.md' },
  filesH: 'Datoteke u mapi',
  toolsH: 'Korišteni alati',
  fields,
};
