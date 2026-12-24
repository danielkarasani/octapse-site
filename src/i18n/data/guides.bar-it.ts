// South Tyrolean (Südtirolerisch) text of /guides (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: informal "du", lower case.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Octapse-Anleitungen',
  description: 'Hob die gleichen Notizn auf Handy, Tablet und Computer. Nutz die Dateien, die du schun hosch, oder speicher a Kopie va deine Notizn aus ana anderen App und öffne sie.',
  kicker: 'Anleitungen',
  h1: 'Anleitungen',
  ledeSimple: 'Kurze Seiten, die dich durch a Soch noch der anderen führn. Jede passt zu dem Octapse, des du herunterladn konnsch. A Anleitung kimmp also erst, wenn der Teil fertig isch, den sie erklärt.',
  ledeExpert: 'Kurze, praktische Seiten. Jede beschreibt Octapse so, wia es in der aktuellen Version isch.',
  allH: 'Olle Anleitungen',
  migrate: { h: 'Umstieg va ana anderen App', simple: 'Nutz die Dateien, die du schun hosch, oder speicher a Kopie va deine Notizn aus ana anderen App und öffne sie.', expert: 'Öffne deinen Notizordner, wia er isch, oder bring an Markdown-Export mit.' },
  compare: { h: 'Octapse nebn ondere Notiz-Apps', text: 'Wo {n} ondere Notiz-Apps deine Notizen aufbewohrn, wia sie synchronisiern und wos sie exportiern, mit a Quelle zu jeder Aussog. Af Englisch.' },
  read: 'Lesn →',
  devices: { h: 'Deine Notizn auf jedem Gerät', simple: 'Hob die gleichen Notizn auf Handy, Tablet und Computer.', expert: 'Führ an einzigen Notizordner auf Handy, Tablet und Computer.' },
  devIntro: 'Deine Notizn sein normale Dateien. Drum konn sie a jede App übertrogn, de an Ordner af zwoa Geräte gleich holtet. Octapse braucht defir koa Konto.',
  devSteps: ['Leg deine Notizn af’n Handy in an Ordner, den du aussuachsch, nit in privatn App-Speicher. Den sechn ondere Apps nit.', 'Installier af boade Geräte a App, de Ordner synchronisiert, und gib in Notizordner drin frei.', 'Fong mitn Gerät un, wo die Notizn schun sein. Af’n ondern bleibt der Ordner laar, bis die Synchronisierung fertig isch.', 'Mochn Ordner af boade Geräte in Octapse au. Af’n Handy suacht Octapse noch Änderungen, wenn du zur App zruggkimmsch oder in Notizordner aktualisiersch.'],
  devClash: 'Wenn du de gleiche Notiz gleichzeitig af boade Geräte änderschs, kholtn die meischtn Sync-Apps boade Versionen als zwoa Dateien. Moch boade au, übernimm, wos du kholtn willsch, und lösch nor die überflüssige.',
  devExpertHtml: 'Loss die Sync-App <code>*.octapse-tmp</code> und <code>*.octapse-move</code> auslossn, die kurzlebign Dateien ban Speichern. Der Suachindex isch nia in Ordner.',
  newH: 'Neu bei Octapse?',
  newHtml: [
    'Schau dir zerst an, wia es sich anfühlt: Die {demo} lauft in deinem Browser, gonz ohne Installation.',
    'Fong mit eppes on, des schun geat: Lad an va die {folders} herunter und öffne ihn.',
    'Bereit zum Installiern? Die {download} hilft dir, die richtige Datei fir dein Gerät zu wähln.',
  ],
  links: { demo: 'interaktive Demo', folders: 'Beispielordner', download: 'Download-Seite' },
  endHeadline: 'Willsch du Octapse glei ausprobiern?',
  endSecondary: 'Interaktive Demo öffnen',
};
