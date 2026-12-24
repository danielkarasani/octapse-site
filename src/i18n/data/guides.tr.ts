// Turkish text of /guides (src/i18n/strings/guides.ts), same shape as English.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first (vault → not klasörü, inbox → gelen kutusu), then src/i18n/GLOSSARY.md.
import type { Guides } from '../strings/guides';

export const guides: Guides = {
  title: 'Octapse kılavuzları',
  description: 'Aynı notlar telefonunda, tabletinde ve bilgisayarında olsun. Elindeki dosyaları kullan ya da notlarının bir kopyasını başka bir uygulamadan kaydedip aç.',
  kicker: 'Kılavuzlar',
  h1: 'Kılavuzlar',
  ledeSimple: 'Seni her seferinde tek bir konuda adım adım götüren kısa sayfalar. Her biri indirebileceğin Octapse sürümüne uyar; bu yüzden bir kılavuz, anlattığı bölüm hazır olunca çıkar.',
  ledeExpert: 'Kısa, uygulamaya dönük sayfalar. Her biri Octapse uygulamasını güncel sürümdeki hâliyle anlatır.',
  allH: 'Tüm kılavuzlar',
  migrate: { h: 'Başka bir uygulamadan geliyorsan', simple: 'Elindeki dosyaları kullan ya da notlarının bir kopyasını başka bir uygulamadan kaydedip aç.', expert: 'Not klasörünü olduğu gibi aç ya da bir Markdown dışa aktarımı getir.' },
  compare: { h: 'Octapse ve diğer not uygulamaları', text: 'Diğer {n} not uygulaması notlarını nerede tutar, nasıl eşitler ve neleri dışa aktarır; her bilginin kaynağı var. İngilizce.' },
  read: 'Oku →',
  devices: { h: 'Notların her cihazda', simple: 'Aynı notlar telefonunda, tabletinde ve bilgisayarında olsun.', expert: 'Tek bir not klasörünü telefonunda, tabletinde ve bilgisayarında tut.' },
  devIntro: 'Notların sıradan dosyalardır; bir klasörü iki cihazda aynı tutan her uygulama onları taşıyabilir. Octapse bunun için hesap istemez.',
  devSteps: ['Telefonda notlarını uygulamanın özel depolama alanında değil, kendi seçtiğin bir klasörde tut. Diğer uygulamalar özel alanı göremez.', 'İki cihaza da klasör eşitleyen bir uygulama kur ve not klasörünü onunla paylaş.', 'Notların zaten bulunduğu cihazla başla. Diğerinde eşitleme bitene kadar klasörü boş bırak.', 'Klasörü iki cihazda da Octapse ile aç. Telefonda Octapse, uygulamaya döndüğünde ya da not klasörünü yenilediğinde değişiklikleri arar.'],
  devClash: 'Aynı notu iki cihazda aynı anda değiştirirsen çoğu eşitleme uygulaması iki sürümü de ayrı dosyalar olarak saklar. İkisini de aç, kalmasını istediklerini kopyala, sonra fazla olanı sil.',
  devExpertHtml: 'Eşitleme uygulaması <code>*.octapse-tmp</code> ve <code>*.octapse-move</code> dosyalarını, yani kaydederken yazılan geçici dosyaları atlasın. Arama dizini hiçbir zaman klasörde durmaz.',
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
