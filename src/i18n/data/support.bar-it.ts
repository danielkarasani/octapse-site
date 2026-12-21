// South Tyrolean (Südtirolerisch) text of /support (src/i18n/strings/support.ts), same shape as English.
// Drafted by Claude. Address: informal "du", lower case. App menu names stay English, as on screen.
// Terms and spelling: octapse-translations glossary/bar-IT.md first, then src/i18n/GLOSSARY.md.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Octapse Support',
  description: 'So stellsch du a Frage oder meldsch an Fehler.',
  kicker: 'Support',
  h1: 'Fragen und Fehlermeldungen',
  ledeSimple: 'Du kimmsch nit weiter, eppes geat nit, oder du hosch a Idee? Schreib ins. A kurze Nachricht in deine eigenen Wörter reicht.',
  ledeExpert: 'Fragen, Fehlermeldungen und Ideen sein willkommen. A Thema je Nachricht hilft ins, schneller zu antworten.',
  contact: 'Kontakt',
  howH: 'So schreibsch du ins',
  stepsHtml: [
    'Schreib an {mail}.',
    'Beschreib, wos du tuan hosch wolln und wos stattdessen passiert isch.',
    'Nenn dein Gerät, zum Beispiel „Handy mit Android 15“ oder „Laptop mit Fedora“.',
    'Füg die Octapse-Version dazu: Öffne Settings, donn About, wähl Copy version info und füg sie in deine Nachricht ein (die App isch vorerst auf Englisch).',
  ],
  contactExpertHtml: 'Schreib an {mail} und nenn dein Gerät, die Systemversion und die Octapse-Version (Settings › About › Copy version info).',
  replyTime: 'Mir antworten meistens innerhalb va a paar Tog.',
  reportH: 'A Fehlermeldung, die weiterhilft',
  report: [
    'Die Schritte bis zum Fehler, ab dem Öffnen va der App.',
    'Wos du erwartet hosch und wos stattdessen passiert isch.',
    'Ob es auch in an neuen, leeren Notizordner passiert.',
    'Bei an Absturz oder Hänger: ungefähr wann es passiert isch und wos die App grad gmocht hot.',
  ],
  privacyH: 'Deine Notizn bleibn bei dir',
  privacySimple: 'Bitte schick ins koane Notizn. Brauchn mir oane, um an Fehler zu findn, fragn mir noch genau der oanen Notiz, und du konnsch vorher olles Private draus entfernen.',
  privacyExpert: 'Bitte schick koane Notizn, außer mir frogn noch ana Notiz, um an Fehler nochzustelln.',
  beforeH: 'Bevor du schreibsch',
  beforeHtml: [
    'Die {guides} erklärn, wia du Notizn mitnimmsch und sie auf olle Geräte hosch.',
    'Die {download} hilft dir, die richtige Datei fir dein Gerät zu findn.',
    'Die {demo} zeigt, wia olles geat, gonz ohne Installation.',
  ],
  beforeExpertHtml: 'Bevor du schreibsch: Die {guides} erklärn, wia du Notizn mitnimmsch und sie auf olle Geräte hosch.',
  translateH: 'Hilf beim Übersetzn va Octapse',
  translateSimpleHtml: 'Octapse werd in weitere Sprachen übersetzt. Klingt a Wort in deiner Sprache falsch oder holprig, konnsch unter {translate} a besseres vorschlagn. Programmiern musch dafir nit.',
  translateExpertHtml: 'Die Texte va der App, a Begriffsliste je Sprache und die Stilregeln liegn in {translate} (MIT). Meld an falschen Text iber des Issue-Formular „Translation error“ oder änder <code>locales/&lt;code&gt;/</code> und öffne an Pull-Request; <code>CONTRIBUTING.md</code> erklärt, wia.',
  links: { guides: 'Anleitungen', download: 'Download-Seite', demo: 'interaktive Demo', slot: 'Kontaktadresse', translate: 'octapse-translations auf GitHub' },
};
