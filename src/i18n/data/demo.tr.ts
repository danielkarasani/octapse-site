// Turkish text of the /demo page frame (src/i18n/strings/demo.ts), same shape as English.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md. Planner → Planlayıcı.
import type { Demo } from '../strings/demo';

export const demo: Demo = {
  title: 'Etkileşimli demo | Octapse',
  description: 'Octapse çalışma alanını, 6 alan klasörünü, kenar çubuğundaki isteğe bağlı modül anahtarlarını ve yerleşik iş akışı araçlarını doğrudan tarayıcında dene.',
  kicker: 'Etkileşimli demo',
  h1: 'Octapse uygulamasını tarayıcında dene.',
  ledeSimple: 'Uygulamanın, örnek bir not klasörüyle gelen taklit bir kopyası. Gönlünce tıkla: burada yaptığın hiçbir şey kaydedilmez ve hiçbir şey kurulmaz.',
  ledeExpert: 'Gündelik, ders, yazı, yazılım, mühendislik ve finans notlarına göz at, isteğe bağlı modülleri aç ya da kapat ve altı yerleşik aracı dene. Çıkıştan önce bu önizlemelerin yerini gerçek uygulama görüntüleri alacak.',
  jumpAria: 'Demo bölümüne git',
  jump: [['Uygulama', 'Çalışma alanı'], ['Örnek klasörler', 'Alana göre'], ['Ekstralar', 'İsteğe bağlı modüller'], ['Pratik araçlar', 'İş akışı araçları']],
  wsH: 'Etkileşimli çalışma alanı önizlemesi',
  noticeHtml: 'Bu, sade anlatımlı görünüm. Dosya biçimleri, kısayollar ve belirtimler için sayfanın üstünden <strong>Uzman</strong> görünümüne geç.',
  stepsAria: 'Nasıl denenir',
  stepsHtml: [
    'Not listesinden <b>bir not seç</b>, örneğin haftalık planı ya da kitap taslağını.',
    '<b>Bir kutuyu işaretle.</b> Aynı görev hem Planlayıcı’da hem de dosyanın kendisinde güncellenir.',
    'Üstten <b>görünümü değiştir</b>: Planlayıcı bugünün listesini ve bir zamanlayıcıyı, Görseller ise çizimleri ve haritaları gösterir.',
  ],
  fields: {
    hSimple: 'Hayatının her alanı için bir klasör',
    hExpert: 'Farklı projelerin bir klasörü nasıl düzenlediğini gör',
    subSimple: 'Böyle bir klasörde neler olduğunu görmek için bir alan seç, sonra notunu yukarıdaki uygulamada aç.',
    subExpert: 'Klasöründe neyin durduğunu görmek için bir alan seç ve onu doğrudan yukarıdaki çalışma alanı önizlemesinde aç.',
  },
  modules: {
    hSimple: 'Yalnızca istediğin ekstraları aç',
    hExpert: 'İsteğe bağlı modülleri açıp kapatmayı dene',
    subSimple: 'Octapse notlar ve yapılacaklar listeleriyle başlar. Geri kalan her şey senin açtığın bir ekstradır; böylece menüler kısa kalır.',
    subExpert: 'Bir aracı etkinleştirene kadar menülerin nasıl sade kaldığını görmek için anahtarları çevir.',
  },
  tools: {
    hSimple: 'Gündelik işler için küçük araçlar',
    hExpert: '6 iş akışı aracını canlı dene',
    subSimple: 'Neyin önce geleceğine karar ver, düzgün bir PDF hazırla, güvenle yeniden adlandır, fotoğraflarını koru ve aklına geleni hızla not al.',
    subExpert: 'İkili sıralama, Typst ile PDF dışa aktarımı, planlanan PDF alıntıları, geri alınabilir toplu yeniden adlandırma, EXIF gizlilik yedekleri ve hızlı not.',
  },
  endHeadline: 'Kendi klasöründe denemeye hazır mısın?',
  endSecondary: 'Tüm özellikleri keşfet',
};
