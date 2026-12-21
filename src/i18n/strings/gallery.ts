// Strings of <ScreenshotGallery /> in every language (src/i18n/index.ts): the three placeholder frames
// (desktop, tablet, phone), the status note and its links. `statusHtml` may hold <strong>; it is rendered with set:html.
import type { Dict } from '../index';
import { gallery as gallery_fr } from '../data/gallery.fr';
import { gallery as gallery_es } from '../data/gallery.es';
import { gallery as gallery_pt } from '../data/gallery.pt';
import { gallery as gallery_pl } from '../data/gallery.pl';
import { gallery as gallery_cs } from '../data/gallery.cs';
import { gallery as gallery_tr } from '../data/gallery.tr';
import { gallery as gallery_ja } from '../data/gallery.ja';
import { gallery as gallery_ru } from '../data/gallery.ru';
import { gallery as gallery_uk } from '../data/gallery.uk';
import { gallery as gallery_sr } from '../data/gallery.sr';
import { gallery as gallery_hr } from '../data/gallery.hr';
import { gallery as gallery_bs } from '../data/gallery.bs';
import { gallery as gallery_gsw } from '../data/gallery.gsw';
import { gallery as gallery_barit } from '../data/gallery.bar-it';

export type Slot = { aria: string; badge: string; note: string; title: string; caption: string };

export type Gallery = {
  region: string;
  desktop: Slot;
  tablet: Slot;
  phone: Slot;
  statusHtml: string;
  roadmap: string;
  features: string;
  migrate: string;
};

export const gallery: Dict<Gallery> = {
  en: {
    region: 'App screenshots',
    desktop: {
      aria: 'Placeholder frame for a real Linux desktop screenshot of Octapse',
      badge: 'Desktop screenshot slot',
      note: 'Linux (Fedora KDE) · Light & dark',
      title: 'Desktop · Linux',
      caption: 'File tree, calm note editor, tasks, and optional panels once the final UI ships.',
    },
    tablet: {
      aria: 'Placeholder frame for a real Android tablet screenshot showing notes and stylus ink',
      badge: 'Tablet photo slot',
      note: 'Android tablet · Notes & stylus ink',
      title: 'Tablet · Android & Stylus',
      caption: 'Side-by-side notes, reading view, and pressure-sensitive ink notebooks.',
    },
    phone: {
      aria: 'Placeholder frame for a real Android phone screenshot of Octapse',
      badge: 'Phone slot',
      note: 'Android · Quick notes',
      title: 'Phone · Android',
      caption: 'One-thumb capture, Today checklists, and calm offline reading.',
    },
    statusHtml: '<strong>Design in progress:</strong> the app is still gaining features and its final look is being refined. Real screenshots from Linux and Android will replace these frames.',
    roadmap: 'View roadmap',
    features: 'Explore features',
    migrate: 'Switch your folder',
  },
  de: {
    region: 'Bildschirmfotos der App',
    desktop: {
      aria: 'Platzhalter für ein echtes Bildschirmfoto von Octapse auf einem Linux-Desktop',
      badge: 'Platz für ein Desktop-Bildschirmfoto',
      note: 'Linux (Fedora KDE) · Hell & dunkel',
      title: 'Desktop · Linux',
      caption: 'Dateibaum, ruhiger Notizeditor, Aufgaben und optionale Seitenleisten, sobald die endgültige Oberfläche erscheint.',
    },
    tablet: {
      aria: 'Platzhalter für ein echtes Bildschirmfoto von einem Android-Tablet mit Notizen und Stiftzeichnungen',
      badge: 'Platz für ein Tablet-Foto',
      note: 'Android-Tablet · Notizen & Stift',
      title: 'Tablet · Android & Stift',
      caption: 'Notizen nebeneinander, Leseansicht und druckempfindliche Notizbücher für den Stift.',
    },
    phone: {
      aria: 'Platzhalter für ein echtes Bildschirmfoto von Octapse auf einem Android-Handy',
      badge: 'Platz für ein Handy-Bild',
      note: 'Android · Schnellerfassung',
      title: 'Handy · Android',
      caption: 'Notieren mit einem Daumen, Checklisten in Heute und ruhiges Lesen offline.',
    },
    statusHtml: '<strong>Design in Arbeit:</strong> Die App bekommt noch neue Funktionen, und ihr endgültiges Aussehen wird noch verfeinert. Echte Bildschirmfotos von Linux und Android ersetzen dann diese Rahmen.',
    roadmap: 'Roadmap ansehen',
    features: 'Funktionen entdecken',
    migrate: 'Mit deinem Ordner umsteigen',
  },
  it: {
    region: 'Schermate dell’app',
    desktop: {
      aria: 'Riquadro segnaposto per una vera schermata di Octapse su un desktop Linux',
      badge: 'Spazio per la schermata desktop',
      note: 'Linux (Fedora KDE) · Chiaro e scuro',
      title: 'Desktop · Linux',
      caption: 'Albero dei file, editor di note tranquillo, attività e pannelli facoltativi, quando uscirà l’interfaccia definitiva.',
    },
    tablet: {
      aria: 'Riquadro segnaposto per una vera schermata su tablet Android con note e tratti a penna',
      badge: 'Spazio per la foto del tablet',
      note: 'Tablet Android · Note e penna',
      title: 'Tablet · Android e penna',
      caption: 'Note affiancate, vista di lettura e quaderni a penna sensibili alla pressione.',
    },
    phone: {
      aria: 'Riquadro segnaposto per una vera schermata di Octapse su un telefono Android',
      badge: 'Spazio per il telefono',
      note: 'Android · Cattura rapida',
      title: 'Telefono · Android',
      caption: 'Annotazioni con un pollice, checklist in Oggi e lettura offline tranquilla.',
    },
    statusHtml: '<strong>Design in corso:</strong> l’app riceve ancora nuove funzioni e il suo aspetto finale è in via di rifinitura. Schermate vere da Linux e Android sostituiranno questi riquadri.',
    roadmap: 'Vedi la roadmap',
    features: 'Scopri le funzioni',
    migrate: 'Porta qui la tua cartella',
  },
  sq: {
    region: 'Pamje ekrani të aplikacionit',
    desktop: {
      aria: 'Kornizë vendmbajtëse për një pamje të vërtetë ekrani të Octapse në një desktop Linux',
      badge: 'Vend për pamjen e ekranit në desktop',
      note: 'Linux (Fedora KDE) · E çelët dhe e errët',
      title: 'Desktop · Linux',
      caption: 'Pema e skedarëve, redaktues i qetë shënimesh, detyra dhe panele opsionale, kur të dalë ndërfaqja përfundimtare.',
    },
    tablet: {
      aria: 'Kornizë vendmbajtëse për një pamje të vërtetë ekrani në një tablet Android me shënime dhe shkrim me dorë',
      badge: 'Vend për foton e tabletit',
      note: 'Tablet Android · Shënime dhe shkrim me dorë',
      title: 'Tablet · Android dhe stilus',
      caption: 'Shënime krah për krah, pamja e leximit dhe fletore për stilusin, të ndjeshme ndaj presionit.',
    },
    phone: {
      aria: 'Kornizë vendmbajtëse për një pamje të vërtetë ekrani të Octapse në një telefon Android',
      badge: 'Vend për telefonin',
      note: 'Android · Shënime të shpejta',
      title: 'Telefon · Android',
      caption: 'Shënim i shpejtë me një gisht, lista kontrolli në Sot dhe lexim i qetë offline.',
    },
    statusHtml: '<strong>Dizajni në punë e sipër:</strong> aplikacioni po merr ende veçori të reja dhe pamja e tij përfundimtare po përsoset. Pamje të vërteta ekrani nga Linux dhe Android do t’i zëvendësojnë këto korniza.',
    roadmap: 'Shihni planin',
    features: 'Zbuloni veçoritë',
    migrate: 'Sillni dosjen tuaj',
  },
  zh: {
    region: '应用截图',
    desktop: {
      aria: 'Octapse 在 Linux 桌面上的真实截图的占位框',
      badge: '桌面截图位置',
      note: 'Linux（Fedora KDE）· 浅色和深色',
      title: '桌面 · Linux',
      caption: '最终界面推出后，这里会显示文件树、安静的笔记编辑器、任务和可选面板。',
    },
    tablet: {
      aria: 'Android 平板真实截图的占位框，显示笔记和手写笔书写',
      badge: '平板照片位置',
      note: 'Android 平板 · 笔记和手写笔书写',
      title: '平板 · Android 与手写笔',
      caption: '并排的笔记、阅读视图，以及支持压感的手写笔记本。',
    },
    phone: {
      aria: 'Octapse 在 Android 手机上的真实截图的占位框',
      badge: '手机截图位置',
      note: 'Android · 快速笔记',
      title: '手机 · Android',
      caption: '单手速记、今天的清单，以及安静的离线阅读。',
    },
    statusHtml: '<strong>设计进行中：</strong>应用仍在增加功能，最终外观也还在打磨。之后会用 Linux 和 Android 上的真实截图替换这些框。',
    roadmap: '查看路线图',
    features: '了解功能',
    migrate: '迁移你的文件夹',
  },
  fr: gallery_fr,
  es: gallery_es,
  pt: gallery_pt,
  pl: gallery_pl,
  cs: gallery_cs,
  tr: gallery_tr,
  ja: gallery_ja,
  ru: gallery_ru,
  uk: gallery_uk,
  sr: gallery_sr,
  hr: gallery_hr,
  bs: gallery_bs,
  gsw: gallery_gsw,
  'bar-it': gallery_barit,
};
