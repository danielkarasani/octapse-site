// Swiss German (Schwiizerdütsch) text of the Guides page (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: informal "du", wording without address where natural.
// Terms: octapse-translations glossary/gsw.md first (its spelling binds), then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Aleitige für Octapse',
  description: 'Heb di gliche Notize uf em Handy, em Tablet und em Computer. Bruuch d Dateie, wo du scho häsch, oder speicher e Kopie vo dine Notize us ere andere App und öffne si.',
  kicker: 'Aleitige',
  h1: 'Aleitige',
  ledeSimple: 'Churzi Syte, wo dich Schritt für Schritt dur ei Sach füehred. Jedi passt zu dem Octapse, wo du chasch abelade. Drum chunnt e Aleitig erscht, wänn de Teil, wo si erklärt, parat isch.',
  ledeExpert: 'Churzi, praktischi Syte. Jedi beschriibt Octapse so, wie s im aktuelle Release isch.',
  allH: 'Alli Aleitige',
  migrate: { h: 'Vo ere andere App umstiige', simple: 'Bruuch d Dateie, wo du scho häsch, oder speicher e Kopie vo dine Notize us ere andere App und öffne si.', expert: 'Öffne din Notizordner so, wie er isch, oder bring en Markdown-Export mit.' },
  compare: { h: 'Octapse näbe andere Notiz-Apps', text: 'Wo {n} anderi Notiz-Apps dini Notize uufbewahred, wie si synchronisiered und was si exportiered, mit ere Quelle zu jedere Uussag. Uf Änglisch.' },
  read: 'Läse →',
  devices: { h: 'Dini Notize uf jedem Gerät', simple: 'Heb di gliche Notize uf em Handy, em Tablet und em Computer.', expert: 'Heb ei Notizordner uf em Handy, em Tablet und em Computer.' },
  devIntro: 'Dini Notize sind normali Dateie. Drum cha si jedi App überträge, wo en Ordner uf zwei Grät gliich haltet. Octapse bruucht defür kes Konto.',
  devSteps: ['Leg dini Notize uf em Handy in en Ordner, wo du uuswählsch, nöd i de privat App-Spiicher. Dä gsehnd anderi Apps nöd.', 'Installier uf beidne Grät e App, wo Ordner synchronisiert, und gib de Notizordner drin frei.', 'Fang mit em Grät aa, wo d Notize scho druff sind. Uf em andere bliibt de Ordner läär, bis d Synchronisierig fertig isch.', 'Mach de Ordner uf beidne Grät in Octapse uuf. Uf em Handy suecht Octapse nach Änderige, wänn du zur App zruggchunsch oder de Notizordner aktualisiersch.'],
  devClash: 'Wänn du di gliich Notiz gliichziitig uf beidne Grät änderisch, bhalted di meischte Sync-Apps beidi Versione als zwei Dateie. Mach beidi uuf, übernimm, was du bhalte wotsch, und lösch dänn di überflüssig.',
  devExpertHtml: 'Laa d Sync-App <code>*.octapse-tmp</code> und <code>*.octapse-move</code> uuslaa, di churzläbige Dateie bim Speichere. De Suechindex liit nie im Ordner.',
  newH: 'Neu bi Octapse?',
  newHtml: [
    'Lueg zerscht, wie s sich aafühlt: D {demo} lauft im Browser, ohni dass du öppis muesch installiere.',
    'Fang mit öppisem aa, wo scho funktioniert: Lad eine vo de {folders} abe und öffne en.',
    'Parat zum Installiere? D {download} hilft dir, di richtig Datei für dis Gerät z wähle.',
  ],
  links: { demo: 'interaktivi Demo', folders: 'Biispielordner', download: 'Download-Syte' },
  endHeadline: 'Wotsch Octapse grad jetzt uusprobiere?',
  endSecondary: 'Interaktivi Demo öffne',
};
