// Turkish text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Note names follow the workspace preview (Haftalık-Plan.md, Termodinamik-D04.md, Kitap-Taslağı.md,
// API-Mimarisi.md); diagram files keep their names. Address: informal "sen" (bare imperatives).
// Terms: the app's glossary/tr.md (el yazısı, zihin haritası, beyaz tahta, tuval).
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Gündelik ve kişisel',
    label: 'Gündelik ve kişisel',
    sTitle: 'Haftanı, gezilerini ve yemeklerini tek yerde planla.',
    sDesc: 'Alışveriş listeleri, bavul listeleri ve kısa bir günlük yaz. Herhangi bir notta bir görevi işaretle; bugünkü listende de tamamlanmış görünür.',
    sModules: ['Notlar ve yapılacaklar listeleri', 'Gün planlayıcı', 'Fotoğraf gizliliği'],
    title: 'Haftalık planları, gezileri, tarifleri ve günlük zaman kayıtlarını düz metinde düzenle.',
    desc: 'Kontrol listelerini, alışveriş notlarını ve günlükleri düz Markdown ile yaz. Herhangi bir notta bir görevi işaretle; Bugün sırasına ve günün ## Time log bölümüne de yansır.',
    modules: ['Çekirdek: notlar ve görevler', 'Gün planlayıcı', 'Fotoğraf gizliliği'],
    jumps: ['Haftalık-Plan.md dosyasını önizlemede aç'],
  },
  study: {
    tab: 'Ders ve araştırma',
    label: 'Ders ve araştırma',
    sTitle: 'Ders notlarını, çizimleri ve tez kaynaklarını bir arada tut.',
    sDesc: 'Notlarını tablet kalemiyle yapılmış bir çizimin yanına yaz, kaynaklarını bir panoya diz ve bir bölümü düzenli bir PDF’e dönüştür; hepsi internetsiz.',
    sModules: ['Notlar ve matematik', 'Kalemle çizim', 'Düzenli PDF’ler (Beta)'],
    title: 'Ders denklemlerini, tablette el yazısı çizimleri ve tez kaynaklarını bir arada tut.',
    desc: 'Ders notlarını basınca duyarlı .ink.svg diyagramlarının yanına yaz, literatürü .canvas panolarında haritala ve tamamen çevrimdışı temiz Typst PDF’leri dışa aktar.',
    modules: ['Çekirdek + matematik', 'Kalemle el yazısı', 'Typst PDF (Beta)'],
    jumps: ['Termodinamik-D04.md dosyasını aç'],
  },
  writing: {
    tab: 'İş ve yazı',
    label: 'İş, yazı ve yaratıcılık',
    sTitle: 'Bölümleri planla, toplantıların ardını takip et ve dikkatin dağılmadan yaz.',
    sDesc: 'Uzun bir el yazması ya da ekip özeti yaz, aksiyonları sütunlu bir panoda ilerlet ve bölüm başlıklarını bir harita olarak gör.',
    sModules: ['Dikkat dağıtmadan yazma', 'Panolar', 'Zihin haritaları'],
    title: 'Bölümleri ana hatlarıyla çıkar, toplantı aksiyonlarını yönet ve sakin odak modunda yaz.',
    desc: 'Uzun el yazmaları ya da ekip özetleri hazırla, aksiyonları #status/ Kanban sütunları arasında taşı ve yapıyı zihin haritası görünümünde canlı incele.',
    modules: ['Odak modu', 'Kanban panoları', 'Zihin haritaları'],
    jumps: ['Kitap-Taslağı.md dosyasını aç', 'Zihin haritası görünümünü aç'],
  },
  dev: {
    tab: 'Yazılım ve geliştirme',
    label: 'Yazılım ve mimari',
    sTitle: 'Planları, nasıl yapılır notlarını ve diyagramları kodunun yanında tut.',
    sDesc: 'Kod örnekleriyle notlar yaz, ilgili notları adlarıyla birbirine bağla ve bir sistemin parçalarının nasıl birleştiğini beyaz tahtada çiz.',
    sModules: ['Notlar', 'Beyaz tahta', 'Bağlantı haritası'],
    title: 'RFC’leri, yerel runbook’ları ve mimari çizimlerini kodunun hemen yanında tut.',
    desc: 'Kod bloklarıyla temiz mimari notları yaz, modülleri [[wikilinks]] ile bağla ve sistem diyagramlarını çevrimdışı beyaz tahta adasında çiz.',
    modules: ['Düz .md çekirdeği', 'Beyaz tahta', 'Yerel grafik'],
    jumps: ['API-Mimarisi.md dosyasını aç', 'Beyaz tahta görünümünü aç'],
  },
  energy: {
    tab: 'Mühendislik',
    label: 'Enerji, makine, endüstri ve kontrol',
    sTitle: 'Bir mühendislik projesi için hesaplar, çizimler ve kontrol listeleri.',
    sDesc: 'Formülleri, ölçüm tablolarını ve iyileştirme notlarını çizimlerinin yanında tut; çizimler her web tarayıcısında açılan sıradan resim dosyaları olarak kaydedilir.',
    sModules: ['Notlar ve matematik', 'Kalemle çizim', 'Mantar pano ve panolar'],
    title: 'Mikro şebeke boyutlandırmayı, kiriş yüklerini, takt dengesini ve PID çevrimlerini tek klasörde birleştir.',
    desc: 'Transfer fonksiyonlarını, yapı tablolarını ve montaj hattı Kaizen notlarını, on yıl sonra da okunabilecek doğrulanmış açık .ink.svg diyagramlarının yanında sakla.',
    modules: ['Çekirdek: notlar + matematik', 'Kalemle el yazısı', 'Tuval ve Kanban'],
    jumps: ['Enerji dağıtımı', 'Kiriş momenti', 'Hat dengeleme', 'PID çevrimi'],
  },
  econ: {
    tab: 'Ekonomi ve finans',
    label: 'Ekonomi ve finans',
    sTitle: 'Bütçe varsayımlarını, maliyet modellerini ve araştırma notlarını birbirine bağla.',
    sDesc: 'Kaynaklarını adlarıyla bağla, bir planın kendini ne zaman ödemeye başladığını hesapla, bir makalenin ana hatlarını harita olarak çıkar ve temiz bir rapor paylaş.',
    sModules: ['Bağlantılı notlar', 'Zihin haritaları', 'Düzenli PDF’ler (Beta)'],
    title: 'Çeyreklik varsayımları, başabaş modellerini ve araştırma notlarını çevrimdışı bağla.',
    desc: 'Kaynakları [[wikilinks]] ile çapraz bağla, maliyet-hacim-kâr duyarlılığını modelle, makalelerin ana hatlarını zihin haritası görünümünde çıkar ve temiz müşteri raporlarını dışa aktar.',
    modules: ['Çekirdek: wikilinks', 'Zihin haritaları', 'Typst PDF (Beta)'],
    jumps: ['Market-BreakEven.ink.svg dosyasını aç'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Alana göre kullanım örnekleri',
  fileNames: { 'Weekly-Plan.md': 'Haftalık-Plan.md', 'Thermodynamics-L04.md': 'Termodinamik-D04.md', 'Lecture-Sketch.ink.svg': 'Ders-Çizimi.ink.svg', 'Book-Outline.md': 'Kitap-Taslağı.md', 'Product-Launch.md': 'Ürün-Lansmanı.md', 'API-Architecture.md': 'API-Mimarisi.md' },
  filesH: 'Klasördeki dosyalar',
  toolsH: 'Kullanılan araçlar',
  fields,
};
