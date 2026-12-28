// Italian strings of /whats-new (English and the field notes: src/i18n/strings/whatsnew.ts).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Novità | Octapse',
  description: 'Cosa è cambiato in ogni versione di Octapse, in parole semplici.',
  kicker: 'Novità',
  h1: 'Cosa è cambiato, versione per versione.',
  ledeSimple: 'Ogni versione di Octapse in poche frasi semplici, dalla più recente. Passa a Esperto in alto per i dettagli.',
  ledeExpert: 'Note di rilascio per versione, dalla più recente. Le versioni di prova sono pre-release per chi fa i test; la prima versione pubblica è v0.1.1.',
  listLabel: 'Versioni',
  feed: "Puoi seguire le nuove versioni in qualsiasi lettore di feed con l'{link}.",
  feedLink: 'indirizzo del feed',
  test: 'Versione di prova',
  entries: {
    'v0.1.1': {
      s: [
        'La prima versione pubblica: per Linux, Android, Windows e Mac.',
        'Novità dall\'ultima versione di prova: note bloccate, cronologia delle versioni, calendario e promemoria, disegni e mappe mentali.',
        'Non tutti i dispositivi sono stati provati. Se qualcosa non va, scrivici.',
      ],
      e: [
        'Prima versione pubblica: app Android firmata con la chiave di rilascio, .deb, .rpm e .AppImage per Linux, un programma di installazione per Windows, un\'app per Mac con chip Apple e Intel.',
        'Note bloccate, cronologia delle versioni, backup da ripristinare, canvas, disegni, mappe mentali, calendario, pianificatore, promemoria, grafici e più formati di esportazione.',
        'Verificata con test automatici e su macchine di prova, non ancora su un telefono vero, su un PC Windows vero o al primo avvio su un Mac privato.',
        'Su Mac mancano ancora: promemoria, registrazione audio, il blocco dell\'app e l\'apertura di una nota dal Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'La ricerca trova una parola qualunque siano accenti o maiuscole: «cafe» trova «Café», in molte lingue e alfabeti.',
        'Una data che non è una data vera riceve un piccolo segno invece di finire nella tua lista Oggi.',
        'Il salvataggio conserva i tag e i commenti che il file manager ha aggiunto a un file.',
      ],
      e: [
        'Un’unica regola di normalizzazione per ricerca, Cambio rapido, suggerimenti [[ e ricerca nella nota: accenti, maiuscole e minuscole e varianti delle lettere in tutte le scritture.',
        'Le parole vengono trovate anche dentro frasi in cinese, giapponese, thai, lao, khmer e birmano; due lettere avviano una ricerca per prefisso.',
        'Una rinomina o un’eliminazione interrotta da un crash offre il suo Annulla alla successiva apertura della cartella.',
        'Una data @due(…) non valida è segnata come «not a date» ed esclusa da Oggi e In programma.',
        'Le cartelle di rete vengono rilette quando la finestra riceve il focus; gli attributi estesi dei file sopravvivono al salvataggio.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Una barra di formattazione anche sui computer: grassetto, titoli, elenchi, tabelle, immagini e altro, ognuno con la sua scorciatoia da tastiera.',
        'Una tastiera matematica scrive le formule per te, con lettere greche, frecce e simboli divisi in schede.',
        'I riquadri colorati e le evidenziazioni appaiono come li hai scritti.',
      ],
      e: [
        'Barra di formattazione su desktop con un menu Insert; scorciatoie come Ctrl+B, Ctrl+K, Ctrl+1–6 e Alt+F10 per entrare nella barra.',
        'Riga matematica (∑ o Alt+=): sei schede che inseriscono modelli $…$; Tab salta al prossimo spazio vuoto.',
        'Vengono visualizzati callout con icona e freccia per comprimerli, %%comments%%, ==highlights== e blocchi $$ che attraversano righe vuote.',
        'I fine riga (LF, CRLF o misti) restano esattamente com’erano quando si modifica una nota.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Trascina le schede nell’ordine che preferisci.',
        'Più facile da leggere e da usare senza mouse: testo più scuro, un contorno di focus ben visibile, righe più alte con il testo di sistema grande.',
        'Gli screen reader dicono il nome di ogni pulsante e annunciano subito i problemi.',
      ],
      e: [
        'Riordino delle schede trascinando, con pressione prolungata o con Ctrl+Shift+PageUp/PageDown.',
        'Telefoni: «Open a note by name», «All commands» e ricerca limitata a una cartella.',
        'Cambio rapido e suggerimenti [[ trovano anche gli alias di una nota.',
        'Revisione dell’accessibilità: contrasto, uso completo da tastiera con focus visibile, righe scalabili, nomi e regioni live per gli screen reader.',
        'Una libreria per gli indirizzi web aggiornata dopo un avviso di sicurezza.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Aggiungere immagini funziona su Android.',
        'Le foto richiedono molta meno memoria.',
        'Qualsiasi file può entrare in una nota, e toccandolo si apre nell’app giusta.',
      ],
      e: [
        'Corregge l’importazione delle immagini su Android (m2.12 rifiutava il file).',
        'Le immagini sono mostrate da una copia grande quanto lo schermo nella cache dell’app; il file originale non viene mai modificato.',
        '![[name.png]] trova un’immagine in qualsiasi cartella; gli altri file appaiono come chip con nome e dimensione e si aprono nell’app di sistema. Programmi e script non vengono mai aperti.',
        'Gli script e i link javascript: nelle note sono mostrati come testo e non vengono mai eseguiti.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Immagini nelle note: incolla, trascina o scegli una foto e appare subito.',
        'Il puntino accanto a una nota ti dice se è stata salvata, e se no, perché.',
        'Si avvia più in fretta quando la cartella contiene molte note.',
      ],
      e: [
        'Incolla, trascina o il selettore di foto copiano il file senza modifiche in una cartella degli allegati e scrivono un link Markdown.',
        'Le immagini esistenti, da link immagine Markdown e ![[…]], vengono mostrate; gli indirizzi web non vengono mai caricati.',
        'Il puntino dello stato di salvataggio si spiega con un tocco o tenendolo premuto.',
        'Avvio più rapido su una cartella già indicizzata.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'La ricerca mostra ogni risultato con la sua riga e apre la nota proprio su quella parola.',
        'Cerca in una nota con Ctrl+F, o dal menu ⋯ sui telefoni.',
        'Su tablet e computer, due note affiancate.',
      ],
      e: [
        'Una riga per risultato, con i conteggi; una riga apre la nota con il risultato selezionato; tornando indietro resti al tuo punto.',
        'La ricerca nella nota ignora accenti e maiuscole, evidenzia ogni risultato e li conta, con ↑/↓.',
        'Riquadri divisi affiancati o uno sopra l’altro (Ctrl+Alt+\\ e Ctrl+Alt+-), ripristinati dopo un riavvio.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Vedi a quali note collega una nota, non solo quali note la collegano.',
        'Una riga con una data compare in In programma e in Oggi, anche senza casella.',
        'L’aiuto spiega ogni parte dell’app.',
      ],
      e: [
        'Link in uscita accanto ai backlink, ciascuno una volta con il suo conteggio; i link a note che non esistono ancora vengono per ultimi.',
        'Le righe con data senza casella appaiono in In programma prima del loro giorno e in Oggi quel giorno.',
        'La ricerca può espandere ogni riga corrispondente di una nota, passo dopo passo.',
        'L’aiuto copre la schermata iniziale, le note, le attività e le date, la nota del giorno e Settings.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Le note appaiono formattate mentre scrivi; la riga su cui sei mostra il testo semplice.',
        'Le formule sono disegnate come vera matematica.',
        'Schede su tablet e computer, e le note aperte tornano dopo un riavvio.',
      ],
      e: [
        'Anteprima dal vivo: titoli, grassetto, link e codice senza i loro segni; caselle da toccare; la riga del cursore mostra il Markdown.',
        '$…$ è reso con KaTeX, caricato solo quando una nota contiene matematica; sorgente Markdown per nota con Ctrl+E.',
        'Barra delle schede (Ctrl+Tab, Ctrl+W), ripristinata dopo un riavvio; titoli dal frontmatter nell’elenco delle note.',
        'Backlink, Attività e Settings mostrano lo stato dell’indice; da Settings si può ricostruirlo.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Nota del giorno: un tocco apre la pagina di oggi e la crea la prima volta.',
        'Scegli quando inizia la tua giornata, per le serate lunghe.',
      ],
      e: [
        'Nota del giorno dal pulsante del calendario, con Ctrl+D o dal riquadro comandi; cartella, formato del nome e modello in Settings; non sovrascrive mai una nota.',
        '«Day starts at» (00:00–06:00) per Oggi, i pulsanti delle date e la nota del giorno.',
        'Il testo dell’intestazione non viene mai tagliato, e sui tablet i pulsanti mantengono tutta la loro area di tocco.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Una scheda Attività con le liste Oggi e In programma; spunta le attività direttamente lì.',
        'Una nuova icona dell’app.',
        'Più leggera e più rapida, anche nelle note molto lunghe.',
      ],
      e: [
        'Oggi (in scadenza o scadute) e In programma; spuntare cambia solo il carattere della casella (anche Ctrl+L nell’editor).',
        'Nuova icona dell’app da un disegno vettoriale, nitida a ogni dimensione.',
        'Codice dell’editor più piccolo, meno eventi dell’indice, meno memoria sulle cartelle grandi, digitazione veloce in paragrafi molto lunghi.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Nuovi colori caldi, e in Settings scegli tema, colore d’accento e dimensione del testo.',
        'La ricerca mostra quante volte una parola compare in ogni nota.',
      ],
      e: [
        'Settings: tema, colore d’accento, dimensione del testo.',
        'La ricerca mostra il numero di risultati per nota e le righe corrispondenti; l’aiuto mostra lo schema dell’argomento in cui ti trovi.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['I pulsanti mostrano il loro nome quando ci passi sopra o li tieni premuti.'],
      e: [
        'Tooltip al passaggio del mouse, con il focus da tastiera (con la scorciatoia) e con pressione prolungata, senza attivare il pulsante.',
        'La barra degli strumenti touch agisce quando il dito si solleva.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Rinomina una nota e ogni link verso di lei la segue; le note eliminate finiscono in una cartella cestino. Entrambe le cose si possono annullare.',
        'Aiuto dentro l’app.',
      ],
      e: [
        'Rinomina con aggiornamento dei link ed eliminazione in .trash/, entrambe con Annulla; menu con pressione prolungata, clic destro o ⋯.',
        'Aiuto nell’app (? e F1); i backlink si spiegano da soli e si aprono alla riga.',
        'm2.4.1: la riga degli argomenti dell’aiuto non è più schiacciata sui telefoni.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Scrivi [[ per collegare un’altra nota e segui un link con un tocco.',
        'Una barra in basso sui telefoni e l’icona dell’app su ogni piattaforma.',
      ],
      e: [
        'Suggerimenti di link con [[, stile dei link e apertura del link.',
        'Navigazione in basso sui telefoni; barra degli strumenti per elenchi, matematica, la data di oggi e le scadenze.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Arrivano la ricerca, i link tra le note e i tag.',
        'L’app si adatta a telefoni, tablet e computer.',
      ],
      e: [
        'Indice e navigazione: ricerca, backlink, tag, Cambio rapido e Riquadro comandi.',
        'Tre classi di dimensione del layout, barra laterale nascondibile, barra di modifica touch; la nuova scansione mostra il suo avanzamento.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['Il primissimo test: apri una cartella, vedi le tue note, scrivi, e ogni modifica si salva da sola.'],
      e: ['Primo blocco: aprire una cartella, elencare, modificare, salvare in automatico e gestire i conflitti.'],
    },
  },
  endHeadline: 'Guarda cosa sa già fare Octapse oggi.',
  endSecondary: 'Prova la demo interattiva',
};
