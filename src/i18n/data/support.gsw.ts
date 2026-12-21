// Swiss German (Schwiizerdütsch) text of /support (src/i18n/strings/support.ts), same shape as English.
// Drafted by Claude. Address: informal "du", wording without address where natural.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Support für Octapse',
  description: 'Wie du e Frag stellsch oder en Fehler meldsch.',
  kicker: 'Support',
  h1: 'Frage und Fehlerbericht',
  ledeSimple: 'Du chunnsch nöd wiiter, öppis lauft nöd, oder du häsch e Idee? Schriib eus. E churzi Nachricht i dine eigete Wort längt.',
  ledeExpert: 'Frage, Fehlerbericht und Idee sind willkomme. Es Thema je Nachricht hilft eus, schnäller z antworte.',
  contact: 'Kontakt',
  howH: 'So schriibsch eus',
  stepsHtml: [
    'Schriib a {mail}.',
    'Säg, was du hättsch wele mache und was stattdesse passiert isch.',
    'Schriib dezue, weles Gerät du bruuchsch, zum Biispiel «Handy mit Android 15» oder «Laptop mit Fedora».',
    'Füeg d Octapse-Version dezue: Öffne Settings, dänn About, wähl Copy version info und füeg s i dini Nachricht ii (d App isch vorerscht uf Änglisch).',
  ],
  contactExpertHtml: 'Schriib a {mail} und gib dis Gerät, sini Systemversion und d Octapse-Version aa (Settings › About › Copy version info).',
  replyTime: 'Mir antworted meistens innerhalb vo es paar Täg.',
  reportH: 'En Fehlerbericht, wo hilft',
  report: [
    'D Schritt, wo zum Fehler füehred, vom Öffne vo de App aa.',
    'Was du erwartet häsch und was stattdesse passiert isch.',
    'Öb s au in emne neue, leere Notizordner passiert.',
    'Bi emne Absturz oder wänn d App hanget: ungefähr wänn s passiert isch und was d App grad gmacht het.',
  ],
  privacyH: 'Dini Notize bliibed bi dir',
  privacySimple: 'Bitte schick eus kei Notize. Wänn mir eini bruuched, zum en Fehler z finde, frööged mir nach genau dere Notiz, und du chasch vorher alles Private druus entferne.',
  privacyExpert: 'Bitte schick eus kei Notize, usser mir frööged nach ere Notiz, zum en Fehler nachzstelle.',
  beforeH: 'Bevor du schriibsch',
  beforeHtml: [
    'D {guides} erkläred, wie du Notize mitbringsch und si uf jedem Gerät häsch.',
    'D {download} hilft dir, di richtig Datei für dis Gerät z wähle.',
    'D {demo} zeigt, wie alles funktioniert, ohni dass du öppis muesch installiere.',
  ],
  beforeExpertHtml: 'Bevor du schriibsch: D {guides} erkläred, wie du Notize mitbringsch und si uf jedem Gerät häsch.',
  translateH: 'Hilf, Octapse z übersetze',
  translateSimpleHtml: 'Octapse wird i meh Sprache übersetzt. Wänn es Wort i dinere Sprach falsch oder holprig tönt, chasch uf {translate} es bessers vorschlah. Programmiere muesch nöd.',
  translateExpertHtml: 'D Text vo de App, e Begriffsliste je Sprach und d Stilregle sind i {translate} (MIT). Meld en falsche Text mit em Issue-Formular «Translation error», oder änder <code>locales/&lt;code&gt;/</code> und mach en Pull Request uf; <code>CONTRIBUTING.md</code> erklärt, wie s gaht.',
  links: { guides: 'Aleitige', download: 'Download-Syte', demo: 'interaktivi Demo', slot: 'Kontaktadrässe', translate: 'octapse-translations uf GitHub' },
};
