// Bosnian (Latin) text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Note names follow the workspace preview (Sedmični-plan.md, Termodinamika-P04.md,
// Plan-knjige.md, API-arhitektura.md); diagram files keep their names. Address: informal "ti".
// Terms: the app's glossary/bs.md (rukopis, mapa uma, bijela tabla, platno, Planer).
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Svakodnevno i lično',
    label: 'Svakodnevno i lično',
    sTitle: 'Planiraj sedmicu, putovanja i obroke na jednom mjestu.',
    sDesc: 'Piši liste za kupovinu, liste za pakovanje i kratak dnevnik. Štikliraj zadatak u bilo kojoj bilješci i on se i na današnjoj listi pokaže kao gotov.',
    sModules: ['Bilješke i liste zadataka', 'Dnevni planer', 'Privatnost fotografija'],
    title: 'Organizuj sedmične planove, putovanja, recepte i dnevne evidencije vremena u običnom tekstu.',
    desc: 'Piši kontrolne liste, bilješke za kupovinu i dnevnike u običnom Markdownu. Štikliran zadatak u bilo kojoj bilješci stiže u red Danas i u dnevni ## Time log.',
    modules: ['Jezgro: bilješke i zadaci', 'Dnevni planer', 'Privatnost fotografija'],
    jumps: ['Otvori Sedmični-plan.md u pregledu'],
  },
  study: {
    tab: 'Učenje i istraživanje',
    label: 'Učenje i istraživanje',
    sTitle: 'Drži zajedno bilješke s predavanja, skice i izvore za tezu.',
    sDesc: 'Piši bilješke pored crteža napravljenog olovkom na tabletu, rasporedi izvore na tabli i pretvori poglavlje u uredan PDF, sve bez interneta.',
    sModules: ['Bilješke i formule', 'Crtanje olovkom', 'Uredni PDF-ovi (Beta)'],
    title: 'Drži zajedno jednačine s predavanja, rukom crtane skice s tableta i izvore za tezu.',
    desc: 'Piši bilješke s predavanja pored .ink.svg dijagrama osjetljivih na pritisak, mapiraj literaturu na .canvas tablama i izvozi čiste Typst PDF-ove potpuno offline.',
    modules: ['Jezgro + formule', 'Rukopis olovkom', 'Typst PDF (Beta)'],
    jumps: ['Otvori Termodinamika-P04.md'],
  },
  writing: {
    tab: 'Posao i pisanje',
    label: 'Posao, pisanje i kreativa',
    sTitle: 'Planiraj poglavlja, prati dogovore sa sastanaka i piši bez ometanja.',
    sDesc: 'Piši dugi rukopis ili kratak opis za tim, pomjeraj zadatke kroz kolone ploče i gledaj naslove poglavlja kao mapu.',
    sModules: ['Pisanje bez ometanja', 'Ploče', 'Mape uma'],
    title: 'Razradi plan poglavlja, vodi zadatke sa sastanaka i piši mirno u načinu fokusa.',
    desc: 'Piši duge rukopise ili timske opise, pomjeraj zadatke kroz Kanban kolone #status/ i provjeravaj strukturu uživo u prikazu mape uma.',
    modules: ['Način fokusa', 'Kanban ploče', 'Mape uma'],
    jumps: ['Otvori Plan-knjige.md', 'Otvori prikaz mape uma'],
  },
  dev: {
    tab: 'Softver i razvoj',
    label: 'Softver i arhitektura',
    sTitle: 'Drži planove, uputstva i dijagrame pored svog koda.',
    sDesc: 'Piši bilješke s primjerima koda, poveži srodne bilješke po imenu i skiciraj na bijeloj tabli kako se dijelovi sistema uklapaju.',
    sModules: ['Bilješke', 'Bijela tabla', 'Mapa veza'],
    title: 'Drži RFC-ove, lokalne runbookove i skice arhitekture odmah pored svog koda.',
    desc: 'Piši pregledne bilješke o arhitekturi s blokovima koda, poveži module preko [[wikilinks]] i skiciraj dijagrame sistema na offline ostrvu bijele table.',
    modules: ['Jezgro u običnom .md', 'Bijela tabla', 'Lokalni graf'],
    jumps: ['Otvori API-arhitektura.md', 'Otvori prikaz bijele table'],
  },
  energy: {
    tab: 'Inženjerstvo',
    label: 'Energetika, mašinstvo, industrija i upravljanje',
    sTitle: 'Proračuni, crteži i kontrolne liste za inženjerski projekt.',
    sDesc: 'Drži formule, tabele mjerenja i bilješke o poboljšanjima pored crteža spremljenih kao obične slikovne datoteke koje otvara svaki web preglednik.',
    sModules: ['Bilješke i formule', 'Crtanje olovkom', 'Oglasna tabla i table'],
    title: 'Objedini u jednom folderu dimenzioniranje mikromreže, opterećenja greda, balans takta i PID petlje.',
    desc: 'Čuvaj prenosne funkcije, statičke tabele i Kaizen bilješke s montažne linije pored provjerenih otvorenih .ink.svg dijagrama, čitljivih i za deset godina.',
    modules: ['Jezgro: bilješke + formule', 'Rukopis olovkom', 'Platno i Kanban'],
    jumps: ['Raspodjela energije', 'Moment grede', 'Balans linije', 'PID petlja'],
  },
  econ: {
    tab: 'Ekonomija i finansije',
    label: 'Ekonomija i finansije',
    sTitle: 'Poveži pretpostavke budžeta, modele troškova i bilješke istraživanja.',
    sDesc: 'Poveži izvore po imenu, izračunaj kad se plan počinje isplaćivati, razradi članak kao mapu i podijeli uredan izvještaj.',
    sModules: ['Povezane bilješke', 'Mape uma', 'Uredni PDF-ovi (Beta)'],
    title: 'Poveži offline kvartalne pretpostavke, modele tačke pokrića i istraživačke bilješke.',
    desc: 'Poveži izvore preko [[wikilinks]], modeliraj osjetljivost trošak–obim–dobit, razradi članke u prikazu mape uma i izvozi uredne izvještaje za klijente.',
    modules: ['Jezgro: wikilinks', 'Mape uma', 'Typst PDF (Beta)'],
    jumps: ['Otvori Market-BreakEven.ink.svg'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Primjene po oblastima',
  fileNames: { 'Weekly-Plan.md': 'Sedmični-plan.md', 'Thermodynamics-L04.md': 'Termodinamika-P04.md', 'Lecture-Sketch.ink.svg': 'Skica-s-predavanja.ink.svg', 'Book-Outline.md': 'Plan-knjige.md', 'Product-Launch.md': 'Lansiranje-proizvoda.md', 'API-Architecture.md': 'API-arhitektura.md' },
  filesH: 'Datoteke u folderu',
  toolsH: 'Korišteni alati',
  fields,
};
