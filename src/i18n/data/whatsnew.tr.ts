// Turkish strings of /tr/whats-new (English and the field notes: src/i18n/strings/whatsnew.ts). Drafted by Claude.
// Address: informal "sen" (bare imperatives); quotes “…”; key labels stay English as on Turkish keyboards.
// Terms: the app's glossary/tr.md (Bugün, Yaklaşan, Ayarlar, geri bağlantılar, günlük not, komut paleti, hızlı geçiş).
import type { WhatsNew } from '../strings/whatsnew';

export const whatsNew: WhatsNew = {
  title: 'Yenilikler | Octapse',
  description: 'Octapse sürümlerinde neyin değiştiği, sade bir dille.',
  kicker: 'Yenilikler',
  h1: 'Sürüm sürüm neler değişti.',
  ledeSimple: 'Her Octapse sürümü birkaç sade cümleyle, en yenisi en üstte. Ayrıntılar için en üstten Uzman görünümüne geç.',
  ledeExpert: 'Sürüm başına sürüm notları, en yenisi en üstte. Test sürümleri test edenler için ön sürümlerdir; ilk herkese açık sürüm: v0.1.1.',
  listLabel: 'Sürümler',
  feed: 'Yeni sürümleri herhangi bir akış okuyucusunda izle: {link}.',
  feedLink: 'akış adresi',
  test: 'Test sürümü',
  entries: {
    'v0.1.1': {
      s: [
        'Herkese açık ilk sürüm: Linux, Android, Windows ve Mac için.',
        'Son test sürümünden bu yana yeni: kilitli notlar, sürüm geçmişi, takvim ve hatırlatıcılar, çizimler ve zihin haritaları.',
        'Henüz her cihazda denenmedi. Bir sorun görürsen lütfen bize yaz.',
      ],
      e: [
        'Herkese açık ilk sürüm: yayın anahtarıyla imzalı Android uygulaması, Linux için .deb, .rpm ve .AppImage, Windows için kurulum programı, Apple çip ve Intel için Mac uygulaması.',
        'Kilitli notlar, sürüm geçmişi, geri yüklenebilen yedekler, çizimler, zihin haritaları, takvim, planlayıcı, hatırlatıcılar, grafikler ve daha çok dışa aktarma biçimi.',
        'Otomatik testlerle ve test makinelerinde denetlendi; gerçek bir telefonda, gerçek bir Windows bilgisayarda veya özel bir Mac’teki ilk açılışta henüz denenmedi.',
        'Mac’te henüz yok: hatırlatıcılar, ses kaydı, uygulama kilidi ve Finder’dan not açma.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Arama bir sözcüğü aksanından ya da büyük harflerinden bağımsız bulur: “cafe” araması “Café” sözcüğünü de bulur; birçok dilde ve alfabede.',
        'Gerçekte olmayan bir tarih, “Bugün” listene düşmek yerine küçük bir işaret alır.',
        'Kaydetme, dosya yöneticinin bir dosyaya eklediği etiketleri ve yorumları korur.',
      ],
      e: [
        'Arama, hızlı açma, [[ önerileri ve notta bul için tek bir katlama kuralı: yazı sistemleri genelinde aksanlar, büyük/küçük harf ve harf varyantları.',
        'Sözcükler Çince, Japonca, Tayca, Laoca, Khmerce ve Birmanca cümlelerin içinde de bulunur; iki harf önek aramasını başlatır.',
        'Bir çökme yüzünden yarım kalan yeniden adlandırma ya da silme, klasör bir sonraki açılışında geri alınmayı önerir.',
        'Geçersiz bir @due(…) tarihi “not a date” (tarih değil) olarak işaretlenir ve Bugün ile Yaklaşan listelerine alınmaz.',
        'Ağ klasörleri pencere odak aldığında yeniden taranır; genişletilmiş dosya öznitelikleri kaydetmeden sonra da korunur.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'Bilgisayarlarda da biçimlendirme araç çubuğu: kalın, başlıklar, listeler, tablolar, resimler ve dahası; her birinin bir klavye kısayolu var.',
        'Bir matematik klavyesi formülleri senin yerine yazar; Yunan harfleri, oklar ve simgeler sekmelerde.',
        'Renkli not kutuları ve vurgular, yazdığın gibi görünür.',
      ],
      e: [
        '“Insert” menülü masaüstü biçimlendirme araç çubuğu; Ctrl+B, Ctrl+K, Ctrl+1–6 gibi kısayollar ve araç çubuğuna geçmek için Alt+F10.',
        'Matematik satırı (∑ ya da Alt+=): $…$ şablonları ekleyen altı sekme; Tab bir sonraki boşluğa atlar.',
        'Simgeli ve katlama oklu vurgu kutuları, %%comments%%, ==highlights== ve boş satırlara yayılan $$ blokları işlenir.',
        'Bir not düzenlendiğinde satır sonları (LF, CRLF ya da karışık) tam olarak olduğu gibi kalır.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Sekmeleri sürükleyerek istediğin sıraya koy.',
        'Okuması ve faresiz kullanması daha kolay: daha koyu metin, belirgin bir odak çerçevesi, büyük sistem yazısında daha yüksek satırlar.',
        'Ekran okuyucular her düğmenin adını söyler ve sorunları hemen duyurur.',
      ],
      e: [
        'Sekmeler sürükleyerek, uzun basarak ya da Ctrl+Shift+PageUp/PageDown ile yeniden sıralanır.',
        'Telefonlar: “Open a note by name”, “All commands” (uygulama şimdilik İngilizce) ve tek bir klasörle sınırlı arama.',
        'Hızlı açma ve [[ önerileri bir notun takma adlarıyla da eşleşir.',
        'Erişilebilirlik geçişi: kontrast, görünür odakla tam klavye kullanımı, ölçeklenen satırlar, ekran okuyucular için adlar ve canlı bölgeler.',
        'Web adresleri için kullanılan bir kitaplık, bir güvenlik bildiriminin ardından güncellendi.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Resim eklemek Android’de çalışıyor.',
        'Fotoğraflar çok daha az bellek kullanıyor.',
        'Bir nota her tür dosya eklenebilir; dosyaya dokununca doğru uygulamada açılır.',
      ],
      e: [
        'Android’de resim içe aktarma düzeltildi (m2.12 dosyayı reddediyordu).',
        'Resimler uygulama önbelleğindeki ekran boyutlu bir kopyadan gösterilir; asıl dosya hiç değişmez.',
        '![[name.png]] bir resmi her klasörde bulur; diğer dosyalar adı ve boyutuyla küçük kartlar olarak görünür ve sistem uygulamasında açılır. Programlar ve betikler asla açılmaz.',
        'Notlardaki betikler ve javascript: bağlantıları metin olarak gösterilir, asla çalıştırılmaz.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Notlarda resimler: bir fotoğrafı yapıştır, bırak ya da seç; hemen görünür.',
        'Notun yanındaki küçük nokta, kaydedilip kaydedilmediğini ve kaydedilmediyse nedenini söyler.',
        'Klasörde çok sayıda not varken daha hızlı açılır.',
      ],
      e: [
        'Yapıştırma, bırakma ya da fotoğraf seçici dosyayı değiştirmeden bir ekler klasörüne kopyalar ve bir Markdown bağlantısı yazar.',
        'Var olan resimler Markdown resim bağlantılarından ve ![[…]] ile gösterilir; web adresleri asla yüklenmez.',
        'Kayıt durumu noktası, dokununca ya da basılı tutunca kendini açıklar.',
        'Zaten dizinlenmiş bir klasörde daha hızlı açılış.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Arama her eşleşmeyi satırıyla gösterir ve notu tam o sözcükte açar.',
        'Bir notta Ctrl+F ile ya da telefonlarda ⋯ menüsünden bul.',
        'Tabletlerde ve bilgisayarlarda iki not yan yana.',
      ],
      e: [
        'Sayılarıyla birlikte eşleşme başına bir satır; bir satır notu eşleşme seçili olarak açar; geri dönünce yerin korunur.',
        'Notta bul aksanları ve büyük harfleri yok sayar, her eşleşmeyi işaretler ve sayar; ↑/↓ ile.',
        'Bölmeler yan yana ya da alt alta bölünür (Ctrl+Alt+\\ ve Ctrl+Alt+-) ve yeniden başlatmadan sonra geri gelir.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'Bir notun yalnızca hangi notlardan bağlantı aldığını değil, hangi notlara bağlantı verdiğini de gör.',
        'Tarih içeren bir satır, işaret kutusu olmasa da Yaklaşan ve Bugün altında görünür.',
        'Yardım uygulamanın her bölümünü açıklar.',
      ],
      e: [
        'Geri bağlantıların yanında giden bağlantılar, her biri bir kez ve sayısıyla; henüz var olmayan notlara giden bağlantılar en sonda.',
        'İşaret kutusu olmayan tarihli satırlar, günlerinden önce Yaklaşan listesinde, o gün Bugün listesinde görünür.',
        'Arama bir notun eşleşen her satırını adım adım açabilir.',
        'Yardım başlangıç ekranını, notları, görevleri ve tarihleri, bugünün notunu ve Ayarlar’ı kapsar.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Notlar sen yazarken biçimlenmiş görünür; üzerinde bulunduğun satır düz metni gösterir.',
        'Formüller gerçek matematik olarak çizilir.',
        'Tabletlerde ve bilgisayarlarda sekmeler; açık notların yeniden başlatmadan sonra geri gelir.',
      ],
      e: [
        'Canlı önizleme: işaretleri olmadan başlıklar, kalın yazı, bağlantılar ve kod; dokunulabilir işaret kutuları; imlecin bulunduğu satır Markdown gösterir.',
        '$…$ KaTeX ile işlenir; KaTeX yalnızca bir not matematik içerdiğinde yüklenir; not başına Markdown kaynağı Ctrl+E ile.',
        'Sekme çubuğu (Ctrl+Tab, Ctrl+W), yeniden başlatmadan sonra geri yüklenir; not listesinde frontmatter başlıkları.',
        'Geri bağlantılar, Görevler ve Ayarlar dizin durumunu gösterir; Ayarlar dizini yeniden oluşturabilir.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        'Bugünün notu: tek dokunuş bugünün sayfasını açar, ilk seferde de oluşturur.',
        'Geç saatler için günün ne zaman başladığını seç.',
      ],
      e: [
        'Takvim düğmesinden, Ctrl+D ile ya da komut paletinden günlük not; klasör, ad biçimi ve şablon Ayarlar’da; bir notun üzerine asla yazmaz.',
        '“Day starts at” (günün başladığı saat, 00:00–06:00): Bugün, tarih düğmeleri ve günlük not için.',
        'Başlık metni asla kesilmez ve düğmeler tabletlerde tam dokunma boyutlarını korur.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'Bugün ve Yaklaşan listeleriyle bir Görevler sekmesi; görevleri orada işaretle.',
        'Yeni bir uygulama simgesi.',
        'Çok uzun notlarda bile daha hafif ve daha hızlı.',
      ],
      e: [
        'Bugün (bitiş tarihi gelmiş ya da geçmiş) ve Yaklaşan; işaretlemek yalnızca işaret kutusu karakterini değiştirir (düzenleyicide Ctrl+L ile de).',
        'Vektör çizimden yeni uygulama simgesi, her boyutta keskin.',
        'Daha küçük düzenleyici kodu, daha az dizin olayı, büyük klasörlerde daha az bellek, çok uzun paragraflarda hızlı yazma.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Sıcak yeni renkler; tema, vurgu rengi ve yazı boyutu için Ayarlar.',
        'Arama bir sözcüğün her notta kaç kez geçtiğini gösterir.',
      ],
      e: [
        'Ayarlar: tema, vurgu rengi, yazı boyutu.',
        'Arama not başına eşleşme sayılarını ve eşleşen satırları gösterir; yardım, bulunduğun konunun ana hatlarını çıkarır.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Düğmeler, üzerlerine geldiğinde ya da basılı tuttuğunda adlarını gösterir.'],
      e: [
        'Üzerine gelince ve klavye odağında (kısayoluyla birlikte) ve uzun basınca, düğmeye basmadan araç ipuçları.',
        'Dokunmatik araç çubuğu parmak kalkınca çalışır.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Bir notu yeniden adlandır, ona giden her bağlantı da güncellensin; silinen notlar bir çöp kutusu klasörüne gider. İkisi de geri alınabilir.',
        'Uygulamanın içinde yardım.',
      ],
      e: [
        'Bağlantı güncellemeli yeniden adlandırma ve .trash/ klasörüne silme, ikisi de geri alınabilir; menü uzun basarak, sağ tıklayarak ya da ⋯ ile.',
        'Uygulama içi yardım (? ve F1); geri bağlantılar kendini açıklar ve ilgili satırda açılır.',
        'm2.4.1: yardım konu satırı telefonlarda artık sıkışmıyor.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Başka bir nota bağlantı vermek için [[ yaz ve bir bağlantıyı tek dokunuşla izle.',
        'Telefonlarda alt çubuk ve her platformda uygulama simgesi.',
      ],
      e: [
        '[[ bağlantı önerileri, bağlantı biçimi ve bağlantıyı izleme.',
        'Telefonda alt gezinme; listeler, matematik, bugünün tarihi ve bitiş tarihleri için araç çubuğu.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Arama, notlar arası bağlantılar ve etiketler geldi.',
        'Uygulama telefonlara, tabletlere ve bilgisayarlara uyum sağlar.',
      ],
      e: [
        'Dizin ve gezinme: arama, geri bağlantılar, etiketler, hızlı geçiş ve komut paleti.',
        'Üç yerleşim boyutu sınıfı, gizlenebilir kenar çubuğu, dokunmatik düzenleme araç çubuğu; yeniden tarama ilerlemesini gösterir.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['İlk test: bir klasör aç, notlarını gör, yaz; her değişiklik kendiliğinden kaydedilir.'],
      e: ['İlk dilim: klasör açma, listeleme, düzenleme, otomatik kaydetme ve çakışma yönetimi.'],
    },
  },
  endHeadline: 'Bugün neler yapabildiğini gör.',
  endSecondary: 'Etkileşimli demoyu dene',
};
