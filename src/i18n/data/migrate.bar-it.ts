// South Tyrolean (Südtirolerisch) text of /migrate (src/i18n/strings/migrate.ts), same shape as English; summaries keyed by app slug.
// Drafted by Claude. Address: informal "du", lower case.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Umsteign auf Octapse | Nimm deine Notizn mit',
  description: 'Öffne an Markdown-Notizordner, den du schun hosch, so wia er isch, oder bring Markdown-Exporte aus ana anderen App mit.',
  kicker: 'Umsteign',
  h1: 'Bring deinen Ordner mit. Bhalt deine Dateien.',
  ledeSimple: 'Octapse liest gewöhnliche Dateien in an Ordner, den du selber wählsch. Sein deine Notizn schun Dateien, donn öffne einfach den Ordner. Steckn sie in ana anderen App, speicher zerst a Kopie davon.',
  ledeExpert: 'Octapse arbeitet mit einfachen Markdown-Dateien in an Ordner, den du selber wählsch. Importiert werd nix: Zeig Octapse deine Notizn oder an Export aus ana anderen App.',
  pathsH: 'Zwoa Wege zu Octapse',
  option: 'Option {n}',
  oneSimpleH: 'Deine Notizn sein schun Dateien',
  oneExpertH: 'Du hosch schun Markdown-Dateien',
  oneSimple: 'Wähl den Ordner, wenn Octapse es erste Mal startet. Octapse losst jede Datei, wia sie isch, bis du sie bearbeitsch, und ändert donn nur, wos du gtippt hosch.',
  oneExpert: 'Wähl den Ordner im Startbildschirm (Welcome). Octapse ändert koa Datei, bis du oane bearbeitsch, und donn nur, wos du gändert hosch.',
  twoSimpleH: 'Deine Notizn steckn in ana anderen App',
  twoExpertH: 'Deine Notizn sein in ana anderen App',
  twoSimple: 'Die meisten Notiz-Apps kennen a Kopie va deine Notizn speichern (oft „Export“ gnennt). Wähl Markdown, speicher die Kopie in an leeren Ordner und öffne donn den Ordner in Octapse. Links und Bilder kemmen mit, soweit die andere App sie in die Kopie aufnimmt.',
  twoExpert: 'Exportier sie als Markdown in an leeren Ordner und öffne donn den Ordner. Ordner bleibn Ordner; Links und Anhänge gehn weiter, soweit der Export sie erhaltet.',
  knowH: 'Guat zu wissn',
  knowHtml: [
    'A Kopie zu speichern ändert nix in der anderen App. Deine Notizn do bleibn, wia sie sein.',
    'Dateien, deren Nomen auf <code>.md</code> endet, sein Markdown: gewöhnlicher Text mit a bissl Formatierung, etwa <code>#</code> vor ana Überschrift.',
    'Kimmp die Kopie als <code>.zip</code>-Datei, entpack sie zerst und öffne donn den Ordner drin.',
    'Willsch dich zerst umschaun? Fong mit an va die {folders} on.',
  ],
  folders: 'Beispielordner',
  appsH: 'Umstieg va ana anderen App',
  appsSub: 'Kurze Anleitungen, jede mit der aktuellen Version gprüft.',
  readGuide: 'Anleitung lesn →',
  summaries: {
    obsidian: 'Öffne deinen Notizordner so, wia er isch.',
    logseq: 'Öffne an dateibasierten Graphen direkt.',
    joplin: 'Exportier als Markdown und öffne donn den Ordner.',
    upnote: 'Exportier als Markdown und öffne donn den Ordner.',
    bear: 'Exportier Notizn als Markdown mit Anhängen.',
    'apple-notes': 'Exportier als Markdown oder füg den Text ein.',
  },
  trademark: 'Jedes gnennte Produkt isch a Marke va seinem Inhaber. Octapse hot mit koan va ihnen eppes zu tuan.',
  endHeadline: 'Bereit, es mit deinem eigenen Notizordner auszuprobiern?',
  endSecondary: 'Olle Funktionen entdeckn',
};
