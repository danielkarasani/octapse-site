// The console greeting (core.ts §8), one line per language; Base.astro puts the page's line on its Markdown link.
import type { Dict } from '../index';

export const greeting: Dict<string> = {
  en: 'Octapse keeps every note as a plain Markdown file. So does this page:',
  de: 'Octapse speichert jede Notiz als einfache Markdown-Datei. Diese Seite gibt es auch so:',
  it: 'Octapse salva ogni nota come semplice file Markdown. Anche questa pagina esiste così:',
  sq: 'Octapse e ruan çdo shënim si skedar të thjeshtë Markdown. Kjo faqe ekziston edhe kështu:',
  zh: 'Octapse 把每条笔记都存成普通的 Markdown 文件。这个页面也有一份：',
  fr: 'Octapse enregistre chaque note dans un simple fichier Markdown. Cette page aussi\u00a0:',
  es: 'Octapse guarda cada nota como un archivo Markdown sencillo. Esta página también:',
  pt: 'Octapse salva cada nota como um arquivo Markdown simples. Esta página também:',
  pl: 'Octapse zapisuje każdą notatkę jako zwykły plik Markdown. Ta strona też istnieje w tej postaci:',
  cs: 'Octapse ukládá každou poznámku jako obyčejný soubor Markdown. Tato stránka existuje i takto:',
  tr: 'Octapse her notu düz bir Markdown dosyası olarak saklar. Bu sayfa da öyle:',
  ja: 'Octapse はすべてのノートをプレーンな Markdown ファイルとして保存します。このページも同じです：',
  ru: 'Octapse хранит каждую заметку как обычный файл Markdown. Эта страница тоже есть в таком виде:',
  uk: 'Octapse зберігає кожну нотатку як звичайний файл Markdown. Ця сторінка теж є в такому вигляді:',
  sr: 'Octapse чува сваку белешку као обичан Markdown фајл. И ова страница постоји у том облику:',
  hr: 'Octapse sprema svaku bilješku kao običnu Markdown datoteku. I ova stranica postoji u tom obliku:',
  bs: 'Octapse sprema svaku bilješku kao običnu Markdown datoteku. I ova stranica postoji u tom obliku:',
  gsw: 'Octapse speicheret jedi Notiz als eifachi Markdown-Datei. Die Syte gits au eso:',
  'bar-it': 'Octapse speichert jede Notiz als einfache Markdown-Datei. Die Seitn gibs a aso:',
};
