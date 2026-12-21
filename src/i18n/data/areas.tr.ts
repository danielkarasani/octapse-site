// Turkish text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Drafted by Claude. Address: informal "sen" (bare imperatives).
// Terms: the app's glossary/tr.md and src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Gündelik',
    eyebrow: 'Kişisel yaşam ve sakin planlama',
    headline: 'Alışveriş listelerini, gezi planlarını, tarifleri ve günlük notları tek bir sakin klasörde tut.',
    simpleDesc: 'Sıradan listeler yaz, yaptıkça işaretle; fotoğrafları ve tarifleri hesap ya da reklam olmadan kendi telefonunda ve bilgisayarında çevrimdışı sakla.',
    expertNote: 'Temel Markdown görevleri (- [ ] / @due), günlük notta ## Time log altına eklenen satırlar, isteğe bağlı Day Queue ve fotoğraflarda EXIF konumunun otomatik silinmesi.',
    examples: [
      { title: 'Haftalık alışveriş ve ufak işler', desc: 'Telefonunda maddeleri işaretle; biten satırlar düz metinde derli toplu kalır.', file: 'Haftalık-Plan.md' },
      { title: 'Geziler ve bavul listeleri', desc: 'Tren saatlerini, haritaları ve çevrimdışı fotoğrafları tek bir gezi klasöründe sakla.', file: 'Dolomitler-Yürüyüşü.md' },
      { title: 'Tarifler ve ev notları', desc: 'Sevdiğin tarifleri, ölçüleri ve tadilat hatırlatıcılarını birbirine bağla.', file: 'Tarifler.md' },
    ],
    demoLinks: ['Gündelik notları demoda dene'],
  },
  education: {
    tabLabel: 'Eğitim',
    eyebrow: 'Okullar, üniversiteler ve öğretim',
    headline: 'Ders notları, okuma özetleri ve tablette el yazısı yan yana.',
    simpleDesc: 'Öğrenciler ve öğretmenler için: her dersi kendi klasöründe tut, açıklamaları kalemle çiz ve temiz ders föylerini çevrimdışı hazırla.',
    expertNote: 'Gerektiğinde işlenen KaTeX formülleri, yerel Typst .typ önizlemeleri (Beta), basınca duyarlı .ink.svg defterleri ve planlanan FSRS-6 bilgi kartları.',
    examples: [
      { title: 'Ders ve seminer notları', desc: 'Klavyeyle yazılmış ana hatları tablette elle çizilmiş diyagramlarla birleştir.', file: 'Ders-Notları.md' },
      { title: 'Ders planları ve izlenceler', desc: 'Dönem konularını, ödev tarihlerini ve yazdırılabilir föyleri düzenle.', file: 'Ders-Planı.md' },
      { title: 'Sınav tekrarı', desc: 'Temel formülleri, kontrol listelerini ve sakin çalışma oturumlarını bir araya getir.', file: 'Sınav-Hazırlığı.md' },
    ],
    demoLinks: ['Ders notlarını demoda dene'],
  },
  literature: {
    tabLabel: 'Edebiyat',
    eyebrow: 'Kitaplar, denemeler ve beşerî bilimler',
    headline: 'Derinlemesine oku, alıntıları sakla, temaları bağla ve uzun taslakları dağınıklık olmadan yaz.',
    simpleDesc: 'Edebiyat araştırmacıları, yazarlar ve okurlar için: bölümler, sayfa numaralı alıntılar ve karakterler arası ilişkiler kalıcı düz metinde birbirine bağlı kalır.',
    expertNote: 'İki yönlü [[wikilinks]], bağlanmayan anmaları bağlantıya dönüştürme, dipnotlar, GFM tabloları, odak modu ve başlıklardan oluşan zihin haritası taslakları.',
    examples: [
      { title: 'Kitap ve makale notları', desc: 'Birebir alıntıları, sayfa numaralarını ve düşüncelerini yan yana sakla.', file: 'Okuma-Günlüğü.md' },
      { title: 'Denemeler ve el yazmaları', desc: 'Tek bir bölüme yoğunlaşmak için odak modunda kenar çubuklarını gizle.', file: 'Kitap-Taslağı.md' },
      { title: 'Temalar ve kaynakçalar', desc: 'Fikirlerin izi kolayca sürülsün diye yazarları, motifleri ve kaynakları bağla.', file: 'Edebiyat-Haritası.canvas' },
    ],
    demoLinks: ['Yazı taslağını aç', 'Zihin haritası görünümünü dene'],
  },
  design: {
    tabLabel: 'Tasarım ve sanat',
    eyebrow: 'Görsel düşünenler, atölyeler ve üreticiler',
    headline: 'Referansları iğnele, sayfa düzenlerini kalemle çiz ve proje özetlerini çalışmalarının yanında tut.',
    simpleDesc: 'Görselleri, renk notlarını ve kaba çizimleri açık görsel panolara yerleştir; müşteri geri bildirimleri ve baskı ayrıntıları da düzgünce yazılı kalsın.',
    expertNote: 'Kalem için sonsuz .ink.svg tuvali (avuç içi reddi, kement, silgi), .canvas 1.0 panoları ve ayrı bir ada olarak çevrimdışı beyaz tahta.',
    examples: [
      { title: 'Görsel ilham panoları', desc: 'Çizimleri, notları ve referans karelerini tek bir panoda bir araya getir.', file: 'Moodboard.canvas' },
      { title: 'Kalemle hızlı küçük çizimler', desc: 'Kompozisyon ya da logo taslaklarını her yerde açılan açık SVG dosyalarında çiz.', file: 'Küçük-Çizimler.ink.svg' },
      { title: 'Sergi ve atölye günlüğü', desc: 'Malzeme maliyetlerini, çerçeve ölçülerini ve galeri son tarihlerini izle.', file: 'Atölye-Özeti.md' },
    ],
    demoLinks: ['Görsel panoları keşfet', 'Beyaz tahtayı ve el yazısını dene'],
  },
  music: {
    tabLabel: 'Müzik',
    eyebrow: 'Çalışma günlükleri, şarkı sözleri ve beste',
    headline: 'Şarkı sözlerini, akor kâğıtlarını, set listelerini ve sakin çalışma günlüklerini çevrimdışı sakla.',
    simpleDesc: 'Dizeleri temiz yaz, tempoyu ya da tonu kenara not et, şarkıların yapısını çiz ve prova notlarını telefonunda ya da tabletinde hazır tut.',
    expertNote: 'Akor şemaları için eş aralıklı hizalama blokları, kronometre ve Pomodoro ile sakin odak zamanlayıcısı, ## Time log satırları ve çevrimdışı PDF dışa aktarma (Beta).',
    examples: [
      { title: 'Beste ve akorlar', desc: 'Sözler, kıta sırası ve akor geçişleri sahnede okunaklı kalır.', file: 'Şarkı-Taslağı.md' },
      { title: 'Çalışma rutinleri', desc: 'Çalıştığın parçaları ve tempo hedeflerini gürültülü seri sayaçları olmadan kaydet.', file: 'Çalışma-Günlüğü.md' },
      { title: 'Set listeleri ve konserler', desc: 'Şarkı sırasını, ekipman kontrol listelerini ve mekân notlarını tek klasörde tut.', file: 'Set-Listesi.md' },
    ],
    demoLinks: ['Yazıyı ve Planlayıcı’yı aç'],
  },
  creative: {
    tabLabel: 'Yaratıcı işler ve medya',
    eyebrow: 'İçerik planlama, senaryolar ve hikâye anlatımı',
    headline: 'Senaryoları, fotoğraf çekimlerini, yayın takvimlerini ve sosyal medya gönderilerini sakince planla.',
    simpleDesc: 'Fikirleri ilk kıvılcımdan yayımlanmış işe taşı: basit durum panoları, çekim listeleri ve hiçbir sosyal platformda kaybolmayan açıklamalarla.',
    expertNote: '#status/ etiketleriyle çalışan Kanban panoları, sakin WIP göstergeleri, öncelikler için 2x2 Eisenhower matrisi ve .canvas senaryo taslakları.',
    examples: [
      { title: 'Yayın takvimi', desc: 'Fikirleri taslaktan planlanmış tarihe kadar haftalık kontrol listeleriyle izle.', file: 'İçerik-Planı.md' },
      { title: 'Video ve podcast senaryoları', desc: 'Araştırma notlarını, zaman damgalarını ve konuk sorularını düzgünce bağla.', file: 'Bölüm-012.md' },
      { title: 'Çekim kontrol listeleri', desc: 'Işık şemalarını, mekân notlarını ve açıklama taslaklarını bir arada tut.', file: 'Çekim-Listesi.md' },
    ],
    demoLinks: ['İçeriği ve Kanban’ı aç'],
  },
  business: {
    tabLabel: 'İş ve kariyer',
    eyebrow: 'İş notları, finans ve kariyer planlama',
    headline: 'Toplantıları, müşteri notlarını, bütçeleri ve kariyer notlarını sende kalan dosyalarda düzenle.',
    simpleDesc: 'Toplantı aksiyonlarını, çeyreklik varsayımları, portfolyo taslaklarını ve mülakat hazırlığını yedekleyebileceğin ve herkesle paylaşabileceğin düz metinde tut.',
    expertNote: 'Birbirine bağlı birim maliyet modelleri, Market-BreakEven.ink.svg, Bugün paneli, Kanban/Eisenhower görev görünümleri ve isteğe bağlı WebDAV eşitlemesi (Beta planlanıyor).',
    examples: [
      { title: 'Toplantılar ve takip', desc: 'Aksiyonları herhangi bir toplantı notuna yaz ve tek bir sırada gözden geçir.', file: 'Müşteri-Notları.md' },
      { title: 'Ekonomi ve özet notlar', desc: 'Bütçeleri, varsayımları ve kararların açık özetlerini birbirine bağlı tut.', file: 'Birim-Ekonomisi.md' },
      { title: 'Kariyer ve portfolyolar', desc: 'Özgeçmiş taslaklarını, ön yazıları ve mülakat hikâyelerini zaman içinde güncel tut.', file: 'Kariyer-Notları.md' },
    ],
    demoLinks: ['Ekonomi ve işi dene'],
  },
  software: {
    tabLabel: 'Yazılım ve bilgisayar bilimi',
    eyebrow: 'Geliştiriciler, mimarlar ve araştırmacılar',
    headline: 'RFC’leri, runbook’ları, mimari panolarını ve düz metin belirtimleri işinin yanında tut.',
    simpleDesc: 'Klavyeyle hızlı arama, temiz kod blokları ve diyagram panoları; hepsi Git ve her düzenleyiciyle sorunsuz çalışan sıradan dosyalarda.',
    expertNote: '100.000 not üzerinde yerel Rust SQLite FTS5, Ctrl+J klavye ipuçları, atomik temp+rename kayıtları, baytı koruyan farklar ve yerel bağlantı grafiği.',
    examples: [
      { title: 'Mimari ve RFC’ler', desc: 'Teknik kararları diyagramların yanında okunabilir Markdown olarak sürümle.', file: 'API-Mimarisi.md' },
      { title: 'Operasyon runbook’ları', desc: 'Sorun giderme kontrol listelerini tamamen çevrimdışı, hızlı ve aranabilir tut.', file: 'Runbooks.md' },
      { title: 'Araştırma makaleleri', desc: 'Kıyaslamaları, algoritmaları ve sistem diyagramlarını tek bir grafikte bağla.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Yazılımı ve beyaz tahtayı aç'],
  },
  engineering: {
    tabLabel: 'Mühendislik',
    eyebrow: 'Enerji, makine, endüstri ve kontrol',
    headline: 'Boyutlandırma föylerini, denklemleri, yapı kontrollerini ve açık vektör şemalarını bir araya getir.',
    simpleDesc: 'Mühendisler ve mühendislik öğrencileri için tam derinlikte: hesapları, bileşen tablolarını, Kaizen notlarını ve on yıllar sonra da okunabilen açık diyagramları birleştir.',
    expertNote: 'Tam mühendislik derinliği: KaTeX + Typst (Beta), .ink.svg vektör diyagramları, GFM yük tabloları, Kanban/Eisenhower, yerel grafik ve yeniden yazmayan farklar.',
    examples: [
      { title: 'Enerji ve mikro şebekeler', desc: 'Güneş PV dizilerini, batarya dağıtımını ve günlük yük eğrilerini birlikte boyutlandır.', file: 'Mikro-Şebeke-Dağıtımı.ink.svg' },
      { title: 'Makine ve yapı', desc: 'Kirişlerin kesme kuvveti ve eğilme momenti diyagramlarını malzeme kontrollerinin yanında belgele.', file: 'Kiriş-SFD-BMD.ink.svg' },
      { title: 'Endüstri ve kontrol', desc: 'Montaj hattındaki takt dengesini, VSM haritalarını ve PID ayar çevrimlerini izle.', file: 'PID-Çevrimi.ink.svg' },
    ],
    demoLinks: ['Enerji dağıtımı', 'Kiriş: SFD ve BMD', 'Hat dengeleme VSM', 'PID kontrol çevrimi'],
  },
};

export const areasUi: AreasUi = { tablist: 'Kullanım alanları', technical: 'Teknik not:', folder: '{area} klasörü', svgCore: 'Core', svgDocs: 'Belgeler', svgNotes: 'Notlar', texts: areas };
