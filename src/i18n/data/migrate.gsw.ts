// Swiss German (Schwiizerdütsch) text of /migrate (src/i18n/strings/migrate.ts), same shape as English; summaries
// keyed by app slug (English: src/data/apps.ts). Drafted by Claude. Address: informal "du".
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Umstiige uf Octapse | Bring dini Notize mit',
  description: 'Öffne en bestehende Markdown-Notizordner so, wie er isch, oder bring Markdown-Exports us ere andere App mit.',
  kicker: 'Umstiige',
  h1: 'Bring din Ordner mit. Bhalt dini Dateie.',
  ledeSimple: 'Octapse liest gwöhnlichi Dateie in emne Ordner, wo du wählsch. Wänn dini Notize scho Dateie sind, öffne eifach dä Ordner. Wänn si i ere andere App sind, speicher zerscht e Kopie dervo.',
  ledeExpert: 'Octapse schafft mit eifache Markdown-Dateie in emne Ordner, wo du wählsch. Es git nüt, wo mer müesst drii importiere: Zeig Octapse dini Notize oder en Export us ere andere App.',
  pathsH: 'Zwei Wäg ine',
  option: 'Option {n}',
  oneSimpleH: 'Dini Notize sind scho Dateie',
  oneExpertH: 'Du häsch scho Markdown-Dateie',
  oneSimple: 'Wähl dä Ordner, wänn Octapse s erscht Mal startet. Octapse laht jedi Datei, wie si isch, bis du si bearbeitisch, und änderet dänn nur das, wo du tippt häsch.',
  oneExpert: 'Wähl de Ordner uf em Willkomme-Bildschirm. Octapse änderet kei Datei, bis du eini bearbeitisch, und dänn nur das, wo du gänderet häsch.',
  twoSimpleH: 'Dini Notize sind i ere andere App',
  twoExpertH: 'Dini Notize ligged i ere andere App',
  twoSimple: 'Di meiste Notiz-Apps chönd e Kopie vo dine Notize speichere (oft heisst das «Export»). Wähl Markdown, speicher d Kopie in en leere Ordner und öffne dä Ordner dänn i Octapse. Links und Bilder chömed so wiit mit, wie di ander App si i d Kopie packt.',
  twoExpert: 'Exportier si als Markdown in en leere Ordner und öffne dänn dä Ordner. Ordner bliibed Ordner; Links und Aahäng funktioniered wiiter, wo de Export si bhaltet.',
  knowH: 'Guet z wüsse',
  knowHtml: [
    'Wänn du e Kopie speicherisch, änderet sich i de andere App nüt. Dini Notize det bliibed, wie si sind.',
    'Dateie, wo ihre Name mit <code>.md</code> uufhört, sind Markdown: gwöhnliche Text mit chli Formatierig, zum Biispiel <code>#</code> vor ere Überschrift.',
    'Wänn d Kopie als <code>.zip</code>-Datei chunnt, pack si zerscht uus und öffne dänn de Ordner drin.',
    'Wotsch dich zerscht chli umluege? Fang mit eim vo de {folders} aa.',
  ],
  folders: 'Biispielordner',
  appsH: 'Vo ere andere App umstiige',
  appsSub: 'Churzi Aleitige, jedi mit em aktuelle Release prüeft.',
  readGuide: 'Aleitig läse →',
  summaries: {
    obsidian: 'Öffne din Obsidian-Notizordner so, wie er isch.',
    logseq: 'Öffne en dateibasierte Graph diräkt.',
    joplin: 'Exportier als Markdown und öffne dänn de Ordner.',
    upnote: 'Exportier als Markdown und öffne dänn de Ordner.',
    bear: 'Exportier d Notize als Markdown mit Aahäng.',
    'apple-notes': 'Exportier als Markdown oder füeg de Text ii.',
  },
  trademark: 'Jedes gnännte Produkt isch e Marke vo sim Inhaber. Octapse het mit keim vo ihne öppis z tue.',
  endHeadline: 'Parat, zum es mit dim eigete Notizordner uuszprobiere?',
  endSecondary: 'Alli Funktione aaluege',
};
