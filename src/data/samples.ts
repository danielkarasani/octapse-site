// Example-folder downloads for the "Folder ideas" cards (FolderIdeas.astro, data in folders.ts).
// Each card's notes and sketches are real files in samples/<slug>/ at the repository root, written in the
// app's own formats: tasks `- [ ]`, `@due(…)`, `@pri(…)`, `@recur(…)`, board notes (`board:` in the
// frontmatter), `#status/<word>` columns, maths in `$…$`, sketches as `.ink.svg`. The build zips them
// (src/pages/[...lang]/samples/) and adds a generated "Start here.md" (German "Hier starten.md", Italian
// "Inizia da qui.md", Albanian "Filloni këtu.md", Chinese "从这里开始.md"). Notes in other languages live in samples/<lang>/<slug>/, translated
// from the English with the same structure and app syntax. Attachments a card lists (.pdf, .m4a) are not
// shipped: they would be someone's real papers, so "Start here" invites people to add their own.
// Rules: the notes follow the site's wording rules too (no banned words, no "!", dates in early 2027,
// example numbers marked as examples); check-rules.mjs §4 reads every zipped file to enforce that.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { folderGroups, folders, type FolderIdea } from './folders';
import type { ZipEntry } from './zip';
import type { Dict, Lang } from '../i18n';
import { foldersUi } from '../i18n/strings/folders';
import { tips as tips_fr, start as start_fr, cols as cols_fr } from '../i18n/data/samples.fr';
import { tips as tips_es, start as start_es, cols as cols_es } from '../i18n/data/samples.es';
import { tips as tips_pt, start as start_pt, cols as cols_pt } from '../i18n/data/samples.pt';
import { tips as tips_pl, start as start_pl, cols as cols_pl } from '../i18n/data/samples.pl';
import { tips as tips_cs, start as start_cs, cols as cols_cs } from '../i18n/data/samples.cs';
import { tips as tips_tr, start as start_tr, cols as cols_tr } from '../i18n/data/samples.tr';
import { tips as tips_ja, start as start_ja, cols as cols_ja } from '../i18n/data/samples.ja';
import { tips as tips_ru, start as start_ru, cols as cols_ru } from '../i18n/data/samples.ru';
import { tips as tips_uk, start as start_uk, cols as cols_uk } from '../i18n/data/samples.uk';
import { tips as tips_sr, start as start_sr, cols as cols_sr } from '../i18n/data/samples.sr';
import { tips as tips_hr, start as start_hr, cols as cols_hr } from '../i18n/data/samples.hr';
import { tips as tips_bs, start as start_bs, cols as cols_bs } from '../i18n/data/samples.bs';
import { tips as tips_gsw, start as start_gsw, cols as cols_gsw } from '../i18n/data/samples.gsw';
import { tips as tips_barit, start as start_barit, cols as cols_barit } from '../i18n/data/samples.bar-it';

// Two things worth trying in each folder, in plain words, per language. `[[Note]]` links use that language's
// note names (the card's `files` in src/i18n/data/folders.<lang>.ts). App button names stay English: the app is.
const tips: Dict<Record<string, string[]>> = {
  en: {
    'home-family': ['Tick an item in [[Shopping]]: it leaves the list of open tasks at once.', 'Add your own dates to [[School-Dates]]: write the day inside @due(…) after any line.'],
    'trip-to-lisbon': ['Open [[Day-by-Day]] on your phone: it works with no signal, on the plane too.', 'Draw on the route sketch at the end of [[Day-by-Day]] with a finger or a pen.'],
    recipes: ['Follow the link from [[Meal-Plan]] to [[Lasagne]], then look at the links back to it.', 'Untick something in [[Pantry]]: it joins the other open items in the task list.'],
    'health-fitness': ['Add a row to the table in [[Training-Log]] after your next walk or run.', 'Open [[Reminders]]: repeating tasks come back by themselves once ticked.'],
    money: ['Fill in your own numbers in [[Budget-2027]]: the table stays readable as plain text.', 'Look at [[Subscriptions]] before each renewal date.'],
    wedding: ['Open [[Board]] as a board: every wedding task is a card you can move from To do to Done.', 'Add a guest to [[Guests]] and give the reply a due date.'],
    semester: ['Copy [[Lecture-01]] for each new lecture.', 'Open [[Exams]] in the calendar view to see the weeks before each exam.'],
    thesis: ['Link a new reading note to [[Sources]] and see it in the backlinks.', 'Export [[Chapter-1]] to PDF when it is ready for your supervisor.'],
    'learning-spanish': ['Search for a word from [[Vocabulary]] and see every note that uses it.', 'Tick the daily task in [[Practice]]: it comes back tomorrow.'],
    'lesson-plans': ['Copy [[Class-7B]] for your other classes.', 'Open [[Prep-Monday]] on Sunday evening and tick things off on Monday morning.'],
    'job-search': ['Open [[Applications]] as a board: sent, interview and offer are columns.', 'Move a card to another column: only its status tag changes in the file.'],
    'small-shop': ['Open [[Orders]]: the gift bags are marked high priority.', 'Sketch your own window display next to the one in [[Orders]].'],
    clients: ['Open the Eisenhower matrix: tasks with a high priority and a close date land in "Do first".', 'Copy [[Client-Rossi]] for each new client.'],
    meetings: ['Write the next meeting as a new note named by its date, like [[2027-01-12]].', 'Every action in every meeting note shows in one task list, with no copying.'],
    novel: ['Switch on focus mode in [[Chapter-03]]: everything else fades away.', 'Click the link to Teo in [[Chapter-03]] to jump to his part of [[Characters]].'],
    songwriting: ['Put the demo recording next to [[Lyrics-Night-Train]] and link it from the note.', 'Print [[Setlist]] in large letters for the stage.'],
    'design-portfolio': ['Draw over the mood sketch in [[Poster-Series]] with a stylus.', 'Add each round of comments to [[Feedback]] with the date.'],
    'content-calendar': ['Open [[Ideas]] as a board: scripted and filmed are columns between To do and Done.', 'See the posting dates of [[Posting-Plan]] in the calendar.'],
    'lab-notebook': ['Start each day as a new note named by its date, like [[2027-02-03]].', 'The formula in [[Protocol]] shows as maths when the maths extra is on.'],
    'bridge-project': ['Open [[Review]] as a board to follow the design review.', 'The formulas in [[Loads]] show as maths; the Typst block renders when the Typst extra is on.'],
    'side-project': ['Put this folder in a git repository: each change to a note shows line by line.', 'Give each new bug in [[Bugs]] a priority: @pri(high), @pri(medium) or @pri(low).'],
  },
  de: {
    'home-family': ['Hak einen Punkt in [[Einkaufen]] ab: Er verschwindet sofort aus der Liste der offenen Aufgaben.', 'Trag deine eigenen Termine in [[Schultermine]] ein: Schreib den Tag in @due(…) hinter eine beliebige Zeile.'],
    'trip-to-lisbon': ['Öffne [[Tag-für-Tag]] auf dem Handy: Es funktioniert ohne Empfang, auch im Flugzeug.', 'Zeichne mit dem Finger oder einem Stift auf der Routenskizze am Ende von [[Tag-für-Tag]].'],
    recipes: ['Folge dem Link von [[Essensplan]] zu [[Lasagne]] und sieh dir dann die Rückverweise an.', 'Nimm in [[Vorrat]] einen Haken weg: Der Punkt landet bei den anderen offenen Aufgaben.'],
    'health-fitness': ['Füg nach deinem nächsten Spaziergang oder Lauf eine Zeile zur Tabelle in [[Trainingstagebuch]] hinzu.', 'Öffne [[Erinnerungen]]: Wiederkehrende Aufgaben kommen nach dem Abhaken von selbst wieder.'],
    money: ['Trag deine eigenen Zahlen in [[Budget-2027]] ein: Die Tabelle bleibt als einfacher Text lesbar.', 'Wirf vor jedem Verlängerungstermin einen Blick in [[Abos]].'],
    wedding: ['Öffne [[Board]] als Board: Jede Hochzeitsaufgabe ist eine Karte, die du von der ersten bis zur letzten Spalte schiebst.', 'Füg in [[Gäste]] einen Gast hinzu und gib der Antwort ein Fälligkeitsdatum.'],
    semester: ['Kopiere [[Vorlesung-01]] für jede neue Vorlesung.', 'Öffne [[Prüfungen]] in der Kalenderansicht, um die Wochen vor jeder Prüfung zu sehen.'],
    thesis: ['Verlinke eine neue Lesenotiz mit [[Quellen]] und sieh sie in den Rückverweisen.', 'Exportiere [[Kapitel-1]] als PDF, sobald es für deine Betreuung bereit ist.'],
    'learning-spanish': ['Such nach einem Wort aus [[Vokabeln]] und sieh jede Notiz, die es verwendet.', 'Hak die tägliche Aufgabe in [[Übung]] ab: Morgen ist sie wieder da.'],
    'lesson-plans': ['Kopiere [[Klasse-7B]] für deine anderen Klassen.', 'Öffne [[Vorbereitung-Montag]] am Sonntagabend und hak am Montagmorgen ab.'],
    'job-search': ['Öffne [[Bewerbungen]] als Board: {jobCols} sind Spalten.', 'Schieb eine Karte in eine andere Spalte: In der Datei ändert sich nur ihr Status-Tag.'],
    'small-shop': ['Öffne [[Bestellungen]]: Die Geschenktüten haben hohe Priorität.', 'Skizziere dein eigenes Schaufenster neben dem in [[Bestellungen]].'],
    clients: ['Öffne die Eisenhower-Matrix: Aufgaben mit hoher Priorität und nahem Datum landen in „Do first“.', 'Kopiere [[Kunde-Rossi]] für jeden neuen Kunden.'],
    meetings: ['Schreib die nächste Besprechung als neue Notiz, benannt nach ihrem Datum, wie [[2027-01-12]].', 'Jeder offene Punkt aus jeder Besprechungsnotiz steht in einer Aufgabenliste, ganz ohne Kopieren.'],
    novel: ['Schalte in [[Kapitel-03]] den Fokusmodus ein: Alles andere tritt zurück.', 'Klick in [[Kapitel-03]] auf den Link zu Teo, um zu seinem Teil in [[Figuren]] zu springen.'],
    songwriting: ['Leg die Demo-Aufnahme neben [[Text-Nachtzug]] und verlinke sie aus der Notiz.', 'Druck [[Setlist]] in großer Schrift für die Bühne aus.'],
    'design-portfolio': ['Zeichne mit einem Stift über die Mood-Skizze in [[Plakatserie]].', 'Trag jede Feedbackrunde mit Datum in [[Feedback]] ein.'],
    'content-calendar': ['Öffne [[Ideen]] als Board: {contentCols} sind Spalten zwischen der ersten und der letzten.', 'Sieh die Veröffentlichungstermine aus [[Veröffentlichungsplan]] im Kalender.'],
    'lab-notebook': ['Beginne jeden Tag mit einer neuen Notiz, benannt nach dem Datum, wie [[2027-02-03]].', 'Die Formel in [[Protokoll]] erscheint als Mathe, wenn das Mathe-Modul an ist.'],
    'bridge-project': ['Öffne [[Prüfung]] als Board, um die Entwurfsprüfung zu verfolgen.', 'Die Formeln in [[Lasten]] erscheinen als Mathe; der Typst-Block wird dargestellt, wenn das Typst-Modul an ist.'],
    'side-project': ['Leg diesen Ordner in ein Git-Repository: Jede Änderung an einer Notiz ist Zeile für Zeile zu sehen.', 'Gib jedem neuen Fehler in [[Fehler]] eine Priorität: @pri(high), @pri(medium) oder @pri(low).'],
  },
  it: {
    'home-family': ['Spunta una voce in [[Spesa]]: esce subito dall’elenco delle attività aperte.', 'Aggiungi le tue date in [[Date scuola]]: scrivi il giorno dentro @due(…) dopo una riga qualsiasi.'],
    'trip-to-lisbon': ['Apri [[Giorno per giorno]] sul telefono: funziona senza campo, anche in aereo.', 'Disegna con un dito o una penna sullo schizzo del percorso alla fine di [[Giorno per giorno]].'],
    recipes: ['Segui il link da [[Menù settimanale]] a [[Lasagne]], poi guarda i backlink.', 'Togli la spunta a una voce in [[Dispensa]]: si unisce alle altre attività aperte.'],
    'health-fitness': ['Aggiungi una riga alla tabella in [[Diario allenamenti]] dopo la prossima camminata o corsa.', 'Apri [[Promemoria]]: le attività ricorrenti tornano da sole dopo la spunta.'],
    money: ['Inserisci i tuoi numeri in [[Budget 2027]]: la tabella resta leggibile come testo semplice.', 'Guarda [[Abbonamenti]] prima di ogni rinnovo.'],
    wedding: ['Apri [[Bacheca]] come bacheca: ogni attività del matrimonio è una scheda da spostare dalla prima all’ultima colonna.', 'Aggiungi un invitato in [[Invitati]] e dai una scadenza alla risposta.'],
    semester: ['Copia [[Lezione 01]] per ogni nuova lezione.', 'Apri [[Esami]] nella vista calendario per vedere le settimane prima di ogni esame.'],
    thesis: ['Collega una nuova nota di lettura a [[Fonti]] e vedila nei backlink.', 'Esporta [[Capitolo 1]] in PDF quando è pronto per il relatore.'],
    'learning-spanish': ['Cerca una parola di [[Vocaboli]] e vedi ogni nota che la usa.', 'Spunta l’attività quotidiana in [[Esercizio]]: domani torna.'],
    'lesson-plans': ['Copia [[Classe 7B]] per le altre classi.', 'Apri [[Preparare lunedì]] la domenica sera e spunta le cose il lunedì mattina.'],
    'job-search': ['Apri [[Candidature]] come bacheca: {jobCols} sono colonne.', 'Sposta una scheda in un’altra colonna: nel file cambia solo il suo tag di stato.'],
    'small-shop': ['Apri [[Ordini]]: i sacchetti regalo hanno priorità alta.', 'Disegna la tua vetrina accanto a quella in [[Ordini]].'],
    clients: ['Apri la matrice di Eisenhower: le attività con priorità alta e una data vicina finiscono in “Do first”.', 'Copia [[Cliente Rossi]] per ogni nuovo cliente.'],
    meetings: ['Scrivi la prossima riunione come nuova nota con la sua data come nome, per esempio [[2027-01-12]].', 'Ogni azione di ogni nota di riunione compare in un unico elenco di attività, senza copiare nulla.'],
    novel: ['Attiva la modalità focus in [[Capitolo 03]]: tutto il resto si attenua.', 'Clicca il link a Teo in [[Capitolo 03]] per saltare alla sua parte in [[Personaggi]].'],
    songwriting: ['Metti la registrazione demo accanto a [[Testo Treno di notte]] e collegala dalla nota.', 'Stampa [[Scaletta]] a caratteri grandi per il palco.'],
    'design-portfolio': ['Disegna con il pennino sopra lo schizzo d’atmosfera in [[Serie di poster]].', 'Aggiungi ogni giro di commenti in [[Commenti]] con la data.'],
    'content-calendar': ['Apri [[Idee]] come bacheca: {contentCols} sono colonne tra la prima e l’ultima.', 'Guarda le date di pubblicazione di [[Piano pubblicazioni]] nel calendario.'],
    'lab-notebook': ['Inizia ogni giorno con una nuova nota con la data come nome, per esempio [[2027-02-03]].', 'La formula in [[Protocollo]] appare come formula matematica quando il modulo di matematica è attivo.'],
    'bridge-project': ['Apri [[Revisione]] come bacheca per seguire la revisione del progetto.', 'Le formule in [[Carichi]] appaiono come formule matematiche; il blocco Typst viene reso quando il modulo Typst è attivo.'],
    'side-project': ['Metti questa cartella in un repository git: ogni modifica a una nota si vede riga per riga.', 'Dai una priorità a ogni nuovo bug in [[Bug]]: @pri(high), @pri(medium) o @pri(low).'],
  },
  sq: {
    'home-family': ['Vini shenjë te një zë në [[Blerjet]]: ai del menjëherë nga lista e detyrave të hapura.', 'Shtoni datat tuaja te [[Datat e shkollës]]: shkruani ditën brenda @due(…) pas çdo rreshti.'],
    'trip-to-lisbon': ['Hapni [[Ditë pas dite]] në telefon: punon pa sinjal, edhe në avion.', 'Vizatoni me gisht ose me laps mbi skicën e itinerarit në fund të [[Ditë pas dite]].'],
    recipes: ['Ndiqni lidhjen nga [[Menuja e javës]] te [[Lazanja]], pastaj shikoni lidhjet kthyese.', 'Hiqni shenjën nga një zë te [[Qilari]]: ai u bashkohet zërave të tjerë të hapur në listën e detyrave.'],
    'health-fitness': ['Shtoni një rresht në tabelën te [[Ditari i stërvitjeve]] pas ecjes ose vrapimit të ardhshëm.', 'Hapni [[Kujtesa]]: detyrat që përsëriten kthehen vetë pasi u vini shenjë.'],
    money: ['Plotësoni numrat tuaj te [[Buxheti 2027]]: tabela mbetet e lexueshme si tekst i thjeshtë.', 'Shikoni [[Abonimet]] para çdo date rinovimi.'],
    wedding: ['Hapni [[Tabela]] si tabelë: çdo detyrë e dasmës është një kartë që e zhvendosni nga kolona e parë te e fundit.', 'Shtoni një të ftuar te [[Të ftuarit]] dhe vendosini përgjigjes një afat.'],
    semester: ['Kopjoni [[Leksioni 01]] për çdo leksion të ri.', 'Hapni [[Provimet]] në pamjen e kalendarit për të parë javët para çdo provimi.'],
    thesis: ['Lidhni një shënim të ri leximi me [[Burimet]] dhe shikojeni te lidhjet kthyese.', 'Eksportoni [[Kapitulli 1]] në PDF kur të jetë gati për udhëheqësin.'],
    'learning-spanish': ['Kërkoni një fjalë nga [[Fjalori]] dhe shikoni çdo shënim që e përdor.', 'Vini shenjë te detyra ditore në [[Ushtrimet]]: nesër kthehet sërish.'],
    'lesson-plans': ['Kopjoni [[Klasa 7B]] për klasat e tjera.', 'Hapni [[Përgatitja për të hënën]] të dielën në mbrëmje dhe vini shenjë të hënën në mëngjes.'],
    'job-search': ['Hapni [[Aplikimet]] si tabelë: {jobCols} janë kolona.', 'Zhvendoseni një kartë në një kolonë tjetër: në skedar ndryshon vetëm etiketa e saj e statusit.'],
    'small-shop': ['Hapni [[Porositë]]: qeset e dhuratave kanë përparësi të lartë.', 'Skiconi vitrinën tuaj pranë asaj te [[Porositë]].'],
    clients: ['Hapni matricën Eisenhower: detyrat me përparësi të lartë dhe datë të afërt bien te „Do first“.', 'Kopjoni [[Klienti Rossi]] për çdo klient të ri.'],
    meetings: ['Shkruani mbledhjen e ardhshme si shënim të ri me datën si emër, si [[2027-01-12]].', 'Çdo veprim nga çdo shënim mbledhjeje shfaqet në një listë të vetme detyrash, pa kopjuar asgjë.'],
    novel: ['Aktivizoni modalitetin e përqendrimit te [[Kapitulli 03]]: gjithçka tjetër zbehet.', 'Klikoni lidhjen për Teon te [[Kapitulli 03]] për të kaluar te pjesa e tij në [[Personazhet]].'],
    songwriting: ['Vendoseni regjistrimin demo pranë [[Teksti Treni i natës]] dhe lidheni nga shënimi.', 'Printoni [[Lista e këngëve]] me shkronja të mëdha për skenën.'],
    'design-portfolio': ['Vizatoni me laps dixhital mbi skicën e atmosferës te [[Seri posterash]].', 'Shtoni çdo raund komentesh te [[Komentet]] me datën.'],
    'content-calendar': ['Hapni [[Idetë]] si tabelë: {contentCols} janë kolona midis së parës dhe së fundit.', 'Shikoni datat e publikimit nga [[Plani i publikimeve]] në kalendar.'],
    'lab-notebook': ['Nisni çdo ditë me një shënim të ri me datën si emër, si [[2027-02-03]].', 'Formula te [[Protokolli]] shfaqet si matematikë kur moduli i matematikës është aktiv.'],
    'bridge-project': ['Hapni [[Rishikimi]] si tabelë për të ndjekur rishikimin e projektit.', 'Formulat te [[Ngarkesat]] shfaqen si matematikë; blloku Typst shfaqet kur moduli Typst është aktiv.'],
    'side-project': ['Vendoseni këtë dosje në një repozitor git: çdo ndryshim në një shënim shihet rresht për rresht.', 'Jepini çdo gabimi të ri te [[Gabimet]] një përparësi: @pri(high), @pri(medium) ose @pri(low).'],
  },
  zh: {
    'home-family': ['在 [[购物清单]] 中勾选一项：它会立刻离开未完成任务的列表。', '把你自己的日期加到 [[学校日程]]：在任意一行后面，把日期写进 @due(…)。'],
    'trip-to-lisbon': ['在手机上打开 [[每日行程]]：没有信号也能用，在飞机上也一样。', '用手指或笔在 [[每日行程]] 末尾的路线草图上画画。'],
    recipes: ['从 [[每周菜单]] 点链接到 [[千层面]]，再看看指回来的反向链接。', '在 [[食材库存]] 中取消勾选一项：它会和其他未完成的项一起出现在任务列表里。'],
    'health-fitness': ['下次散步或跑步后，在 [[训练记录]] 的表格里加一行。', '打开 [[提醒]]：重复的任务勾选后会自己再出现。'],
    money: ['在 [[2027 年预算]] 中填入你自己的数字：表格作为纯文本也一样好读。', '每次续费日期前看一眼 [[订阅服务]]。'],
    wedding: ['把 [[看板]] 作为看板打开：每项婚礼任务都是一张卡片，可以从第一列移到最后一列。', '在 [[宾客]] 中添加一位宾客，给回复设一个截止日期。'],
    semester: ['每节新课都复制一份 [[第 01 讲]]。', '在日历视图中打开 [[考试]]，看看每场考试前的几周。'],
    thesis: ['把一条新的阅读笔记链接到 [[参考文献]]，然后在反向链接中看到它。', '[[第 1 章]] 可以交给导师时，把它导出为 PDF。'],
    'learning-spanish': ['搜索 [[词汇]] 中的一个词，看看所有用到它的笔记。', '勾选 [[练习]] 中的每日任务：明天它会再出现。'],
    'lesson-plans': ['为其他班级复制一份 [[7B 班]]。', '周日晚上打开 [[周一备课]]，周一早上逐项勾选。'],
    'job-search': ['把 [[求职申请]] 作为看板打开：{jobCols}都是列。', '把一张卡片移到另一列：文件里只有它的状态标签会改变。'],
    'small-shop': ['打开 [[订货]]：礼品袋标为高优先级。', '在 [[订货]] 里那张橱窗草图旁边，画出你自己的橱窗陈列。'],
    clients: ['打开四象限：优先级高、日期临近的任务会落在“Do first”里。', '每来一个新客户，就复制一份 [[罗西面包店]]。'],
    meetings: ['把下次会议写成一条新笔记，用日期命名，比如 [[2027-01-12]]。', '每条会议笔记里的每个行动项都会出现在同一个任务列表里，不用复制。'],
    novel: ['在 [[第 03 章]] 中打开专注模式：其他一切都会淡去。', '点击 [[第 03 章]] 中指向特奥的链接，跳到 [[人物]] 里关于他的部分。'],
    songwriting: ['把小样录音放在 [[夜车歌词]] 旁边，并在笔记里链接它。', '把 [[演出曲目]] 用大字打印出来，带上舞台。'],
    'design-portfolio': ['用手写笔在 [[海报系列]] 中的氛围草图上作画。', '把每一轮意见连同日期加到 [[反馈]] 里。'],
    'content-calendar': ['把 [[选题]] 作为看板打开：{contentCols}是第一列和最后一列之间的列。', '在日历中查看 [[发布计划]] 里的发布日期。'],
    'lab-notebook': ['每天新建一条用日期命名的笔记，比如 [[2027-02-03]]。', '打开数学模块后，[[实验方案]] 中的公式会显示为数学公式。'],
    'bridge-project': ['把 [[评审]] 作为看板打开，跟进设计评审。', '[[荷载]] 中的公式会显示为数学公式；打开 Typst 模块后，Typst 代码块也会渲染出来。'],
    'side-project': ['把这个文件夹放进 git 仓库：对笔记的每处改动都能逐行看到。', '给 [[Bug 清单]] 中的每个新 Bug 设一个优先级：@pri(high)、@pri(medium) 或 @pri(low)。'],
  },
  fr: tips_fr,
  es: tips_es,
  pt: tips_pt,
  pl: tips_pl,
  cs: tips_cs,
  tr: tips_tr,
  ja: tips_ja,
  ru: tips_ru,
  uk: tips_uk,
  sr: tips_sr,
  hr: tips_hr,
  bs: tips_bs,
  gsw: tips_gsw,
  'bar-it': tips_barit,
};

// The rest of "Start here.md", per language. {name} = folder name, {desc} = card text, {own} = attachments to add.
export type StartText = { file: string; title: string; intro: string; tryH: string; howH: string; how: string[]; goodH: string; dates: string; own: string; or: string; extras: string; all: string };
const start: Dict<StartText> = {
  en: {
    file: 'Start here.md',
    title: 'Start here: {name}',
    intro: 'This is an example folder from the Octapse website. Every file in it is plain text that any editor can open.',
    tryH: 'Try this',
    howH: 'How to use it',
    how: ['Unzip the download.', 'In Octapse, open this folder, or move it into the folder you already use.', 'Change, rename or delete anything. The notes are yours.'],
    goodH: 'Good to know',
    dates: 'The dates are examples set in early 2027. Change them to your own.',
    own: 'Add your own files here too, such as {own}. Octapse keeps them next to the notes.',
    or: ' or ',
    extras: 'Boards, the calendar, sketching, maths and the Eisenhower matrix are optional extras. Switch on the ones you want in the settings.',
    all: 'Octapse examples',
  },
  de: {
    file: 'Hier starten.md',
    title: 'Hier starten: {name}',
    intro: 'Das ist ein Beispielordner von der Octapse-Website. Jede Datei darin ist einfacher Text, den jeder Editor öffnen kann.',
    tryH: 'Probier das aus',
    howH: 'So nutzt du ihn',
    how: ['Entpacke den Download.', 'Öffne diesen Ordner in Octapse oder verschieb ihn in den Ordner, den du schon nutzt.', 'Ändere, benenne um oder lösche, was du willst. Die Notizen gehören dir.'],
    goodH: 'Gut zu wissen',
    dates: 'Die Daten sind Beispiele aus dem Frühjahr 2027. Ersetze sie durch deine eigenen.',
    own: 'Leg auch deine eigenen Dateien hierher, etwa {own}. Octapse bewahrt sie neben den Notizen auf.',
    or: ' oder ',
    extras: 'Boards, Kalender, Skizzen, Mathe und die Eisenhower-Matrix sind Module, die du nach Wunsch einschaltest. Das geht in den Einstellungen (Settings; die App ist vorerst auf Englisch).',
    all: 'Octapse-Beispiele',
  },
  it: {
    file: 'Inizia da qui.md',
    title: 'Inizia da qui: {name}',
    intro: 'Questa è una cartella di esempio dal sito di Octapse. Ogni file è testo semplice che qualsiasi editor può aprire.',
    tryH: 'Prova questo',
    howH: 'Come usarla',
    how: ['Decomprimi il download.', 'In Octapse apri questa cartella, oppure spostala nella cartella che usi già.', 'Cambia, rinomina o cancella quello che vuoi. Le note sono tue.'],
    goodH: 'Buono a sapersi',
    dates: 'Le date sono esempi dell’inizio del 2027. Sostituiscile con le tue.',
    own: 'Aggiungi qui anche i tuoi file, per esempio {own}. Octapse li tiene accanto alle note.',
    or: ' o ',
    extras: 'Bacheche, calendario, schizzi, matematica e matrice di Eisenhower sono moduli facoltativi. Attiva quelli che vuoi nelle impostazioni (Settings; per ora l’app è in inglese).',
    all: 'Esempi Octapse',
  },
  sq: {
    file: 'Filloni këtu.md',
    title: 'Filloni këtu: {name}',
    intro: 'Kjo është një dosje shembull nga faqja e Octapse. Çdo skedar në të është tekst i thjeshtë që mund ta hapë çdo editor.',
    tryH: 'Provoni këtë',
    howH: 'Si ta përdorni',
    how: ['Shpaketoni shkarkimin.', 'Në Octapse, hapni këtë dosje, ose zhvendoseni në dosjen që përdorni tashmë.', 'Ndryshoni, riemërtoni ose fshini çfarë të doni. Shënimet janë tuajat.'],
    goodH: 'Mirë ta dini',
    dates: 'Datat janë shembuj nga fillimi i vitit 2027. Zëvendësojini me datat tuaja.',
    own: 'Shtoni këtu edhe skedarët tuaj, si {own}. Octapse i mban pranë shënimeve.',
    or: ' ose ',
    extras: 'Tabelat, kalendari, skicat, matematika dhe matrica Eisenhower janë module opsionale. Aktivizoni ato që doni te cilësimet (Settings; aplikacioni për momentin është në anglisht).',
    all: 'Shembuj Octapse',
  },
  zh: {
    file: '从这里开始.md',
    title: '从这里开始：{name}',
    intro: '这是 Octapse 网站上的一个示例文件夹。里面的每个文件都是纯文本，任何编辑器都能打开。',
    tryH: '试试这些',
    howH: '怎么使用',
    how: ['解压下载的文件。', '在 Octapse 中打开这个文件夹，或者把它移到你已经在用的文件夹里。', '随意修改、重命名或删除。笔记归你所有。'],
    goodH: '小提示',
    dates: '这些日期是设在 2027 年初的示例，换成你自己的就好。',
    own: '你也可以把自己的文件放进来，比如 {own}。Octapse 会把它们和笔记放在一起。',
    or: ' 或 ',
    extras: '看板、日历、草图、数学公式和四象限都是可选模块。在设置中打开你需要的那些（Settings；应用目前为英文）。',
    all: 'Octapse 示例',
  },
  fr: start_fr,
  es: start_es,
  pt: start_pt,
  pl: start_pl,
  cs: start_cs,
  tr: start_tr,
  ja: start_ja,
  ru: start_ru,
  uk: start_uk,
  sr: start_sr,
  hr: start_hr,
  bs: start_bs,
  gsw: start_gsw,
  'bar-it': start_barit,
};

// Status words the translated board notes use as columns (keep in step with samples/<lang>/<slug>/).
const cols: Dict<{ jobCols: string; contentCols: string }> = {
  en: { jobCols: '', contentCols: '' },
  de: { jobCols: '„verschickt“, „interview“ und „angebot“', contentCols: '„geschrieben“ und „gedreht“' },
  it: { jobCols: '«inviata», «colloquio» e «offerta»', contentCols: '«scritto» e «girato»' },
  sq: { jobCols: '„dërguar“, „intervista“ dhe „oferta“', contentCols: '„shkruar“ dhe „xhiruar“' },
  zh: { jobCols: '“已投递”、“面试”和“录用”', contentCols: '“已写稿”和“已拍摄”' },
  fr: cols_fr,
  es: cols_es,
  pt: cols_pt,
  pl: cols_pl,
  cs: cols_cs,
  tr: cols_tr,
  ja: cols_ja,
  ru: cols_ru,
  uk: cols_uk,
  sr: cols_sr,
  hr: cols_hr,
  bs: cols_bs,
  gsw: cols_gsw,
  'bar-it': cols_barit,
};

/** A card in a language: name, desc and file names from that language (English: src/data/folders.ts). */
const cardIn = (f: FolderIdea, lang: Lang) => ({ ...f, ...(lang === 'en' ? {} : foldersUi[lang].cards[f.slug]) });

const kept = (file: string) => file.endsWith('.md') || file.endsWith('.ink.svg');

function startHere(f: FolderIdea, lang: Lang): string {
  const c = cardIn(f, lang);
  const s = start[lang];
  const own = c.files.filter((file) => !kept(file));
  const fill = (t: string) => t.replace('{jobCols}', cols[lang].jobCols).replace('{contentCols}', cols[lang].contentCols);
  return [
    `# ${s.title.replace('{name}', c.name)}`,
    '',
    c.desc,
    '',
    s.intro,
    '',
    `## ${s.tryH}`,
    ...tips[lang][f.slug].map((t) => `- ${fill(t)}`),
    '',
    `## ${s.howH}`,
    ...s.how.map((t, i) => `${i + 1}. ${t}`),
    '',
    `## ${s.goodH}`,
    `- ${s.dates}`,
    ...(own.length ? [`- ${s.own.replace('{own}', own.join(s.or))}`] : []),
    `- ${s.extras}`,
    '',
  ].join('\n');
}

// The files of one example folder in a language, under `prefix` (its name, or "<all>/<group>/<name>" in the full
// set). English notes live in samples/<slug>/, other languages in samples/<lang>/<slug>/, under the file names
// the card lists in that language. Fails the build when a listed note or sketch is missing, or a folder holds
// one no card lists, or a [[link]] in a note leads to no note of the folder.
export function sampleEntries(f: FolderIdea, lang: Lang = 'en', prefix = cardIn(f, lang).name): ZipEntry[] {
  const c = cardIn(f, lang);
  const dir = join(process.cwd(), 'samples', ...(lang === 'en' ? [] : [lang]), f.slug);
  const want = c.files.filter(kept).sort();
  const have = readdirSync(dir).sort();
  if (want.join('|') !== have.join('|')) throw new Error(`${dir}: card lists [${want}], folder holds [${have}]`);
  if (!tips[lang][f.slug]) throw new Error(`samples/${f.slug}: no ${lang} tips in src/data/samples.ts`);
  const files = want.map((file) => ({ file, data: readFileSync(join(dir, file)) }));
  const names = new Set(want.map((file) => file.replace(/\.md$/, '')));
  for (const { file, data } of files.filter((x) => x.file.endsWith('.md'))) {
    for (const m of data.toString('utf8').matchAll(/\[\[([^\]|#]+)/g)) {
      if (!names.has(m[1])) throw new Error(`${dir}/${file}: [[${m[1]}]] leads to no note in the folder`);
    }
  }
  return [
    { path: `${prefix}/${start[lang].file}`, data: Buffer.from(startHere(f, lang), 'utf8') },
    ...c.files.filter(kept).map((file) => ({ path: `${prefix}/${file}`, data: files.find((x) => x.file === file)!.data })),
  ];
}

// Every example in one download, one subfolder per group.
export const allEntries = (lang: Lang = 'en'): ZipEntry[] =>
  folders.flatMap((f) => {
    const group = lang === 'en' ? folderGroups.find((g) => g.id === f.group)!.label : foldersUi[lang].groups[f.group]!;
    return sampleEntries(f, lang, `${start[lang].all}/${group}/${cardIn(f, lang).name}`);
  });
