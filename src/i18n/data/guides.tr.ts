// Turkish text of /guides (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first (vault → not klasörü, inbox → gelen kutusu), then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Octapse kılavuzları',
  description: 'Notlarını her cihazda tut, tek adımda not al ya da başka bir uygulamadan notlarını getir.',
  kicker: 'Kılavuzlar',
  h1: 'Kılavuzlar',
  ledeSimple: 'Seni her seferinde tek bir konuda adım adım götüren kısa sayfalar. Her biri indirebileceğin Octapse sürümüne uyar; bu yüzden bir kılavuz, anlattığı bölüm hazır olunca çıkar.',
  ledeExpert: 'Kısa, uygulamaya dönük sayfalar. Her biri Octapse uygulamasını güncel sürümdeki hâliyle anlatır.',
  allH: 'Tüm kılavuzlar',
  migrate: { h: 'Başka bir uygulamadan geliyorsan', simple: 'Elindeki dosyaları kullan ya da notlarının bir kopyasını başka bir uygulamadan kaydedip aç.', expert: 'Not klasörünü olduğu gibi aç ya da bir Markdown dışa aktarımı getir.' },
  read: 'Oku →',
  devices: { h: 'Notların her cihazda', simple: 'Aynı notlar telefonunda, tabletinde ve bilgisayarında olsun.', expert: 'Tek bir not klasörünü telefonunda, tabletinde ve bilgisayarında tut.' },
  capture: { h: 'Hızlı not', simple: 'Bir düşünceyi tek adımda yaz. Daha sonra düzenlemek için tek bir nota, gelen kutuna gider.', expert: 'Bir düşünceyi tek adımda gelen kutusu notuna yaz.' },
  laterSimple: 'Anlattığı sürümle birlikte gelir.',
  laterExpert: 'Anlattığı sürümle birlikte yayımlanır.',
  newH: 'Octapse ile yeni mi tanışıyorsun?',
  newHtml: [
    'Önce nasıl bir his verdiğine bak: {demo} tarayıcında çalışır, kurulacak bir şey yok.',
    'Zaten işleyen bir şeyle başla: şunlardan birini indirip aç: {folders}.',
    'Kurmaya hazır mısın? {download} cihazın için doğru dosyayı seçmene yardım eder.',
  ],
  links: { demo: 'etkileşimli demo', folders: 'örnek klasörler', download: 'İndirme sayfası' },
  endHeadline: 'Octapse uygulamasını hemen denemek ister misin?',
  endSecondary: 'Etkileşimli demoyu aç',
};
