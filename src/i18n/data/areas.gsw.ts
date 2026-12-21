// Swiss German (Schwiizerdütsch) text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts,
// which stays the English source and holds order and demo hrefs. Drafted by Claude. Address: informal "du", wording
// without address where natural; quotes «…». Terms: octapse-translations glossary/gsw.md (its spelling binds),
// then src/i18n/GLOSSARY.md. Code, syntax and file extensions stay as in English.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Alltag',
    eyebrow: 'Privatläbe & ruhigs Plane',
    headline: 'Iichaufslischte, Reisepläne, Rezept und Tagesnotize i eim ruhige Ordner.',
    simpleDesc: 'Schriib ganz normali Lischte, häkle Sache underwägs ab und bhalt Fotos und Rezept offline uf dim eigete Handy und Computer, ohni Konto und ohni Werbig.',
    expertNote: 'Markdown-Ufgabe im Kern (- [ ] / @due), Iiträg under ## Time log i de Tagesnotiz, optionali Day Queue und automatisches Entferne vo de EXIF-Standortdate us Fotos.',
    examples: [
      { title: 'Wucheiichauf & Kommissione', desc: 'Häkle Sache uf em Handy ab; erledigti Zile bliibed ordentlich als eifache Text.', file: 'Wucheplan.md' },
      { title: 'Reise & Packlischte', desc: 'Zugzite, Charte und Offline-Fotos i eim einzige Reiseordner.', file: 'Dolomite-Wanderig.md' },
      { title: 'Rezept & Hushalt', desc: 'Verlinke Lieblingsrezept, Mängeaagabe und Erinnerige a d Renovation.', file: 'Rezept.md' },
    ],
    demoLinks: ['Alltag i de Demo uusprobiere'],
  },
  education: {
    tabLabel: 'Bildig',
    eyebrow: 'Schuel, Uni & Unterricht',
    headline: 'Vorlesigsnotize, Zämefassige und Handschrift vom Tablet diräkt nebenand.',
    simpleDesc: 'Ideal für Lärnendi und Lehrpersone: Jede Kurs überchunnt sin eigete Ordner, du skizziersch Erklärige mit em Stift und bereitisch suuberi Arbetsblätter offline vor.',
    expertNote: 'KaTeX-Mathe, erscht wänn nötig grenderet, nativi Typst-Vorschau für .typ (Beta), druckempfindlichi .ink.svg-Notizbüecher und planti FSRS-6-Lärncharte.',
    examples: [
      { title: 'Notize zu Unterricht & Seminar', desc: 'Verbind tippti Gliederige mit Zeichnige vo Hand uf em Tablet.', file: 'Vorlesigsnotize.md' },
      { title: 'Unterrichts- & Lehrpläne', desc: 'Ordne Theme vom Semester, Abgabetermin und druckbari Kurzinfos.', file: 'Kursplan.md' },
      { title: 'Prüefigsvorbereitig', desc: 'Sammle wichtigi Formle, Checklischte und ruhigi Lärnzite.', file: 'Prüefigsvorbereitig.md' },
    ],
    demoLinks: ['Lärnnotize i de Demo uusprobiere'],
  },
  literature: {
    tabLabel: 'Literatur',
    eyebrow: 'Büecher, Essays & Geisteswüsseschafte',
    headline: 'Gründlich läse, Zitat sichere, Theme verbinde und langi Entwürf ohni Ablänkig schriibe.',
    simpleDesc: 'Für Literaturwüsseschaft, Schriibendi und Läsendi: Kapitel, Zitat mit Sytezahl und Verbindige zwüsche Figure bliibed verlinkt, i dauerhaftem eifachem Text.',
    expertNote: 'Bidirektionali [[wikilinks]], unverlinkti Erwähnige wärded zu Links, Fuessnote, GFM-Tabälle, Fokusmodus und Mindmap-Gliederige us Überschrifte.',
    examples: [
      { title: 'Notize zu Büecher & Ufsätz', desc: 'Speichere gnaui Zitat, Sytezahle und eigeti Gedanke nebenand.', file: 'Läsetagebuech.md' },
      { title: 'Essays & Manuskript', desc: 'Blend im Fokusmodus d Syteleiste uus und konzentrier dich uf eis Kapitel.', file: 'Buechgliederig.md' },
      { title: 'Theme & Bibliografie', desc: 'Verlinke Autore, Motiv und Quelle, damit mer Idee eifach zruggverfolge cha.', file: 'Literaturcharte.canvas' },
    ],
    demoLinks: ['Schriibgliederig öffne', 'Mindmap-Aasicht uusprobiere'],
  },
  design: {
    tabLabel: 'Design & Kunst',
    eyebrow: 'Visuelli Chöpf, Ateliers & Wärchstätte',
    headline: 'Referänze aahefte, Layouts mit em Stift skizziere und Projektbriefings nebe dinere Kunst ufbewahre.',
    simpleDesc: 'Ordne Bilder, Farbnotize und groobi Skizze uf offene visuelle Boards aa, während Chundefeedback und Druckvorgabe ordentlich ufgschribe bliibed.',
    expertNote: 'Endlosi .ink.svg-Fläche für de Stift (Handballeerkennig, Lasso, Radiergummi), .canvas-1.0-Boards und Offline-Whiteboard als eigeti Insle.',
    examples: [
      { title: 'Visuelli Moodboards', desc: 'Skizze, Notize und Referänzrähme zäme uf eim Board.', file: 'Moodboard.canvas' },
      { title: 'Schnälli Entwürf mit em Stift', desc: 'Entwirf Kompositione oder Logos i offene SVG-Dateie, wo mer überall cha aaluege.', file: 'Entwürf.ink.svg' },
      { title: 'Usstellig- & Atelierlog', desc: 'Bhalt Materialchoschte, Rahmemass und Friste vo de Galerie im Blick.', file: 'Atelier-Briefing.md' },
    ],
    demoLinks: ['Visuelli Boards entdecke', 'Whiteboard & Stift uusprobiere'],
  },
  music: {
    tabLabel: 'Musig',
    eyebrow: 'Üebigslogs, Songtext & Songwriting',
    headline: 'Songtext, Akkordblätter, Setlists und ruhigi Üebigslogs offline ufbewahre.',
    simpleDesc: 'Schriib Strophe suuber uf, notier Tempo oder Tonart am Rand, skizzier de Ufbau vo me Song und heb Probenotize uf em Handy oder Tablet parat.',
    expertNote: 'Monospace-Blöck zum Uusrichte vo Akkordtabälle, ruhige Fokus-Timer mit Stoppuhr & Pomodoro, Zile under ## Time log und PDF-Export offline (Beta).',
    examples: [
      { title: 'Songwriting & Akkord', desc: 'Songtext, Strophefolg und Akkordwächsel bliibed uf de Bühni guet läsbar.', file: 'Song-Entwurf.md' },
      { title: 'Üebigsroutine', desc: 'Heb güebti Stück und Tempoziel fescht, ohni ufdringlichi Seriezähler.', file: 'Üebigslog.md' },
      { title: 'Setlists & Uftritt', desc: 'Reihefolg vo de Songs, Checklischte fürs Equipment und Notize zum Veranstaltigsort i eim Ordner.', file: 'Setlist.md' },
    ],
    demoLinks: ['Schriibe & Planer öffne'],
  },
  creative: {
    tabLabel: 'Kreativ & Medie',
    eyebrow: 'Inhaltsplanig, Skript & Storytelling',
    headline: 'Skript, Fotoshootings, Redaktionspläne und Social-Media-Posts i Rueh plane.',
    simpleDesc: 'Bring Idee vom erschte Funke bis zum fertige Bitrag, mit eifache Status-Boards, Shotlischte und Bildunderschrifte, wo nie i nere soziale Plattform verschwinded.',
    expertNote: 'Tag-gsteuereti #status/-Kanban-Boards, ruhigi WIP-Aazeige, Eisenhower-Matrix 2x2 für Prioritäte und .canvas-Storyboards.',
    examples: [
      { title: 'Redaktionsplan', desc: 'Verfolg Idee vom Entwurf bis zum plante Termin, mit wöchentliche Checklischte.', file: 'Inhaltsplan.md' },
      { title: 'Video- & Podcast-Skript', desc: 'Verlinke Recherchenotize, Zitmarke und Frage a Gäscht übersichtlich.', file: 'Folg-012.md' },
      { title: 'Checklischte fürs Shooting', desc: 'Liechtskizze, Notize zum Drehort und Entwürf für Bildunderschrifte a eim Ort.', file: 'Shotlischte.md' },
    ],
    demoLinks: ['Inhalt & Kanban öffne'],
  },
  business: {
    tabLabel: 'Business & Karriere',
    eyebrow: 'Arbetsnotize, Finanze & Jobplanig',
    headline: 'Sitzige, Chundevermerk, Budgets und Karrierenotize i Dateie, wo dir ghöred.',
    simpleDesc: 'Heb Ufgabe us Sitzige, Annahme fürs Quartal, Portfolio-Entwürf und d Vorbereitig uf Vorstelligsgspröch als eifache Text fescht, wo du chasch sichere und mit allne teile.',
    expertNote: 'Querverlinkti Stückchoschtemodell, Market-BreakEven.ink.svg, Hüt-Cockpit, Ufgabeaasichte als Kanban/Eisenhower und optionali WebDAV-Synchronisierig (Beta plant).',
    examples: [
      { title: 'Sitzige & Nachfasse', desc: 'Schriib Ufgabe i jedi Sitzigsnotiz und lueg si gsammlet i einere Lischte aa.', file: 'Chundenotize.md' },
      { title: 'Wirtschaft & Vermerk', desc: 'Budgets, Annahme und klari Zämefassige vo Entscheid bliibed verlinkt.', file: 'Stückchoschte.md' },
      { title: 'Karriere & Portfolios', desc: 'Pfleg mit de Zit Läbeslauf-Entwürf, Motivationsschriibe und Biispiel für Vorstelligsgspröch.', file: 'Karrierenotize.md' },
    ],
    demoLinks: ['Wirtschaft & Business uusprobiere'],
  },
  software: {
    tabLabel: 'Software & Informatik',
    eyebrow: 'Entwicklig, Architektur & Forschig',
    headline: 'RFCs, Runbooks, Architektur-Boards und Spezifikatione als Text diräkt nebe dinere Arbet.',
    simpleDesc: 'Schnälli Suech per Tastatur, suuberi Codeblöck und Diagramm-Boards i gwöhnliche Dateie, wo problemlos mit Git und jedem Editor funktioniered.',
    expertNote: 'Nativs Rust-SQLite-FTS5 über 100’000 Notize, Tastaturhiwiis mit Strg+J, atomars Speichere über temp+rename, bytegnaui Diffs und lokale Link-Graph.',
    examples: [
      { title: 'Architektur & RFCs', desc: 'Versionier technischi Entscheid als läsbars Markdown nebe Diagramm.', file: 'API-Architektur.md' },
      { title: 'Ops-Runbooks', desc: 'Checklischte zur Fehlersuech, schnäll und durchsuechbar, komplett offline.', file: 'Runbooks.md' },
      { title: 'Forschigsarbete', desc: 'Verlinke Benchmarks, Algorithme und Systemdiagramm i eim Graph.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Software & Whiteboard öffne'],
  },
  engineering: {
    tabLabel: 'Ingenieurwese',
    eyebrow: 'Energii, Maschinebau, Industrie & Regeltechnik',
    headline: 'Uslegigsblätter, Gliichige, statischi Nachwiis und offeni Vektorschaltplän a eim Ort.',
    simpleDesc: 'I voller Tüüfi für Ingenieurinne, Ingenieur und Studierendi vom Fach: Berächnige, Bauteiltabälle, Kaizen-Notize und klari Diagramm, wo au nach Jahrzähnt no läsbar sind.',
    expertNote: 'Volli Ingenieurtüüfi: KaTeX + Typst (Beta), .ink.svg-Vektordiagramm, GFM-Lasttabälle, Kanban/Eisenhower, lokale Graph und Diffs ohni Umschriibe.',
    examples: [
      { title: 'Energii & Microgrids', desc: 'Leg PV-Aalage, de Batterie-Iisatz und täglichi Lastkurve zäme uus.', file: 'Microgrid-Iisatz.ink.svg' },
      { title: 'Maschinebau & Statik', desc: 'Dokumentier Querchraft- und Momentelinie vo Träger nebe de Materialnachwiis.', file: 'Träger-SFD-BMD.ink.svg' },
      { title: 'Industrie & Regelig', desc: 'Verfolg d Taktabstimmig am Fliessband, VSM-Charte und s Iistelle vo PID-Regelchreis.', file: 'PID-Regelchreis.ink.svg' },
    ],
    demoLinks: ['Energii-Iisatz', 'Träger: SFD & BMD', 'Linieabgliich VSM', 'PID-Regelchreis'],
  },
};

export const areasUi: AreasUi = { tablist: 'Aawändigsbereich', technical: 'Technischi Notiz:', folder: 'Ordner {area}', svgCore: 'Core', svgDocs: 'Doku', svgNotes: 'Notize', texts: areas };
