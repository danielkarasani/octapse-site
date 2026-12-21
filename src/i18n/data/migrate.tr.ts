// Turkish text of /migrate (src/i18n/strings/migrate.ts), same shape as English; summaries keyed by app slug.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first (vault → not klasörü), then src/i18n/GLOSSARY.md.
import type { Migrate } from '../strings/migrate';

export const migrate: Migrate = {
  title: 'Octapse uygulamasına geç | Notlarını getir',
  description: 'Var olan bir Markdown not klasörünü olduğu gibi aç ya da başka bir uygulamadan Markdown dışa aktarımlarını getir.',
  kicker: 'Geçiş',
  h1: 'Klasörünü getir. Dosyaların sende kalsın.',
  ledeSimple: 'Octapse, seçtiğin bir klasördeki sıradan dosyaları okur. Notların zaten dosyaysa o klasörü açman yeterli. Başka bir uygulamanın içindeyseler önce onların bir kopyasını kaydet.',
  ledeExpert: 'Octapse, seçtiğin bir klasördeki sade Markdown dosyalarıyla çalışır. İçine aktarılacak bir şey yoktur: onu notlarına ya da başka bir uygulamadan alınmış bir dışa aktarıma yönlendir.',
  pathsH: 'Başlamanın iki yolu',
  option: 'Seçenek {n}',
  oneSimpleH: 'Notların zaten dosya',
  oneExpertH: 'Zaten Markdown dosyaların var',
  oneSimple: 'Octapse ilk kez açıldığında o klasörü seç. Octapse sen düzenleyene kadar her dosyayı olduğu gibi bırakır; sonra da yalnızca senin yazdığını değiştirir.',
  oneExpert: 'Klasörü karşılama ekranında seç. Octapse sen bir dosyayı düzenleyene kadar hiçbir dosyayı değiştirmez; sonra da yalnızca senin değiştirdiğini.',
  twoSimpleH: 'Notların başka bir uygulamanın içinde',
  twoExpertH: 'Notların başka bir uygulamada',
  twoSimple: 'Çoğu not uygulaması notlarının bir kopyasını kaydedebilir (buna çoğu zaman “dışa aktar” denir). Markdown’ı seç, kopyayı boş bir klasöre kaydet, sonra o klasörü Octapse ile aç. Bağlantılar ve resimler, diğer uygulama onları kopyaya ne kadar katıyorsa o kadar gelir.',
  twoExpert: 'Onları boş bir klasöre Markdown olarak dışa aktar, sonra o klasörü aç. Klasörler klasör olarak kalır; bağlantılar ve ekler, dışa aktarımın onları koruduğu yerde çalışmaya devam eder.',
  knowH: 'Bilmekte fayda var',
  knowHtml: [
    'Bir kopya kaydetmek diğer uygulamada hiçbir şeyi değiştirmez. Oradaki notların olduğu gibi kalır.',
    'Adı <code>.md</code> ile biten dosyalar Markdown’dır: biraz biçimlendirme içeren sıradan metin, örneğin bir başlığın önündeki <code>#</code>.',
    'Kopya bir <code>.zip</code> dosyası olarak gelirse önce onu aç, sonra içindeki klasörü aç.',
    'Önce bir göz atmak mı istiyorsun? Hazır bir klasörle başla: {folders}.',
  ],
  folders: 'örnek klasörler',
  appsH: 'Başka bir uygulamadan geliyorsan',
  appsSub: 'Her biri güncel sürümle denenmiş kısa kılavuzlar.',
  readGuide: 'Kılavuzu oku →',
  summaries: {
    obsidian: 'Not klasörünü olduğu gibi aç.',
    logseq: 'Dosya tabanlı bir grafiği doğrudan aç.',
    joplin: 'Markdown olarak dışa aktar, sonra klasörü aç.',
    upnote: 'Markdown olarak dışa aktar, sonra klasörü aç.',
    bear: 'Notları eklerle birlikte Markdown olarak dışa aktar.',
    'apple-notes': 'Markdown olarak dışa aktar ya da metni yapıştır.',
  },
  trademark: 'Adı geçen her ürün, sahibinin ticari markasıdır. Octapse bunların hiçbiriyle bağlantılı değildir.',
  endHeadline: 'Kendi not klasöründe denemeye hazır mısın?',
  endSecondary: 'Tüm özellikleri keşfet',
};
