// Turkish text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order; plus the other strings of <FolderIdeas /> (`ui`).
// Drafted by Claude; informal "sen" (bare imperatives); terms from octapse-translations glossary/tr.md and
// src/i18n/GLOSSARY.md. Card text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
import type { FolderGroup } from '../../data/folders';
import type { FolderText, FoldersUi } from '../strings/folders';

export const ui: Omit<FoldersUi, 'groups' | 'cards'> = {
  legend: 'Örnek klasörleri göster',
  all: 'Tümü ({n})',
  gridLabel: 'Örnek klasörler',
  filesLabel: '{name} içindeki örnek dosyalar',
  getLabel: 'Örnek klasör “{name}”: .zip dosyasını indir', // begins with the visible text (axe: label-content-name-mismatch)
  get: 'Örnek klasör',
  kindNote: 'Not (.md)',
  kindSketch: 'Çizim',
  kindAttachment: 'Ek',
  samplesSimple: 'Her kartın, gerçek notlarla dolu hazır bir örnek klasörü var. Arşivi çıkar, Octapse ile aç ve kendine göre düzenle.',
  samplesExpertHtml: 'Her örnek klasör Octapse sözdizimini kullanır: <code>@due</code>, <code>@pri</code> ve <code>@recur</code> içeren görevler, <code>#status/</code> sütunlu pano notları, matematik ve <code>.ink.svg</code> çizimleri. Ekleri sen eklersin.',
  getAll: 'Tüm örnekleri indir: {n} klasör (.zip)',
};

export const groups: Record<FolderGroup, string> = {
  life: 'Ev ve günlük yaşam',
  study: 'Okul ve öğretim',
  work: 'İş ve ticaret',
  creative: 'Yaratıcı işler',
  technical: 'Bilim ve teknik',
};

export const cards: Record<string, FolderText> = {
  // Ev ve günlük yaşam
  'home-family': { name: 'Ev ve aile', who: 'Haneler', desc: 'Ortak alışveriş listesi, ev işleri, okul tarihleri ve hiçbir zaman bulunamayan garanti belgeleri.', files: ['Alışveriş.md', 'Ev işleri.md', 'Okul tarihleri.md', 'Kombi garantisi.pdf'], tool: '@due bitiş tarihli görevler' },
  'trip-to-lisbon': { name: 'Lizbon gezisi', who: 'Gezginler', desc: 'Bavul listesi, biletler, gün gün bir plan ve rotanın çizimi; uçakta çevrimdışı da okunur.', files: ['Bavul listesi.md', 'Gün gün.md', 'Biletler.pdf', 'Rota.ink.svg'], tool: 'Çevrimdışı ekler' },
  recipes: { name: 'Tarifler', who: 'Evde yemek yapanlar', desc: 'Haftalık yemek planına bağlı sevilen yemekler; işaretlenmemiş öğeler görev listesinde toplanır.', files: ['Lazanya.md', 'Yemek planı.md', 'Kiler.md'], tool: 'Bağlantılar ve geri bağlantılar' },
  'health-fitness': { name: 'Sağlık ve spor', who: 'Herkes', desc: 'Antrenman günlüğü, doktora sorulacaklar ve ilaç hatırlatıcıları; hepsi kendi cihazında kalır.', files: ['Antrenman günlüğü.md', 'Doktora sorulacaklar.md', 'Hatırlatıcılar.md'], tool: 'Günlük notlar' },
  money: { name: 'Para', who: 'Herkes', desc: 'Aylık bütçe, iptal edilecek abonelikler ve vergi belgeleri; gizli ve çevrimdışı.', files: ['Bütçe 2027.md', 'Abonelikler.md', 'Vergi belgeleri.md'], tool: 'Düz metin tablolar' },
  wedding: { name: 'Düğün', who: 'Etkinlik planlayanlar', desc: 'Davetli listesi, mekân fikirleri, oturma planı çizimi ve büyük güne kadar bir görev panosu.', files: ['Davetliler.md', 'Mekânlar.md', 'Oturma planı.ink.svg', 'Pano.md'], tool: 'Kanban panosu' },
  // Okul ve öğretim
  semester: { name: 'Dönem', who: 'Öğrenciler', desc: 'Her ders için bir not, tek listede sınav tarihleri ve tahtada yazılanların hızlı çizimleri.', files: ['Ders 01.md', 'Sınavlar.md', 'Tahta çizimi.ink.svg'], tool: 'Aylık takvim görünümü' },
  thesis: { name: 'Tez', who: 'Öğrenciler ve araştırmacılar', desc: 'Bölümler, kaynaklara bağlı okuma notları ve son teslim tarihini göz önünde tutan bir zaman çizelgesi.', files: ['Bölüm 1.md', 'Kaynaklar.md', 'Zaman çizelgesi.md'], tool: 'PDF olarak dışa aktarma' },
  'learning-spanish': { name: 'İspanyolca öğrenmek', who: 'Dil öğrenenler', desc: 'Yeni kelimeler, dilbilgisi notları ve günlük alıştırma listesi; hepsi bir anda aranabilir.', files: ['Kelimeler.md', 'Dilbilgisi.md', 'Alıştırma.md'], tool: 'Tam metin arama' },
  'lesson-plans': { name: 'Ders planları', who: 'Öğretmenler', desc: 'Sınıf başına planlar, PDF çalışma kâğıtları ve pazartesiden önce hazırlanacakların listesi.', files: ['Sınıf 7B.md', 'Çalışma kâğıdı.pdf', 'Pazartesi hazırlığı.md'], tool: 'Günlük planlayıcı' },
  // İş ve ticaret
  'job-search': { name: 'İş arama', who: 'Kariyer değiştirenler', desc: 'Gönderildi aşamasından mülakata ilerleyen kartlar olarak başvurular ve her görüşme için notlar.', files: ['Başvurular.md', 'Mülakat notları.md', 'Özgeçmiş.pdf'], tool: 'Kanban durum sütunları' },
  'small-shop': { name: 'Küçük dükkân', who: 'Dükkân sahipleri', desc: 'Tedarikçiler, verilecek siparişler, açılış saati değişiklikleri ve vitrin fikirleri.', files: ['Tedarikçiler.md', 'Siparişler.md', 'Vitrin fikirleri.ink.svg'], tool: 'Notlar arası görevler' },
  clients: { name: 'Müşteriler', who: 'Serbest çalışanlar', desc: 'Her müşteri için bir not, toplantı notları ve vadesi gelen faturalar; bugün önemli olana göre sıralı.', files: ['Müşteri Rossi.md', 'Toplantı notları.md', 'Faturalar.md'], tool: 'Eisenhower matrisi' },
  meetings: { name: 'Toplantılar', who: 'Ekipler ve yöneticiler', desc: 'Düz metin gündemler ve kararlar; yapılacak işler kopyalamaya gerek kalmadan göreve dönüşür.', files: ['2027-01-12.md', 'Kararlar.md', 'Yapılacaklar.md'], tool: 'Day Queue' },
  // Yaratıcı işler
  novel: { name: 'Roman', who: 'Yazarlar', desc: 'Bölümler, karakterler ve yeniden düzenlenebilen bir olay örgüsü; odak modu geri kalan her şeyi gizler.', files: ['Bölüm 03.md', 'Karakterler.md', 'Olay örgüsü.md'], tool: 'Odak modu ve ana hat' },
  songwriting: { name: 'Şarkı yazımı', who: 'Müzisyenler', desc: 'Şarkı sözleri, akor kâğıtları, şarkı listeleri ve ses kaydı ekleri yan yana.', files: ['Gece treni sözleri.md', 'Akorlar.md', 'Şarkı listesi.md', 'Demo.m4a'], tool: 'Ekler' },
  'design-portfolio': { name: 'Tasarım portfolyosu', who: 'Tasarımcılar ve sanatçılar', desc: 'Proje anlatımları, kalemle çizilmiş ilham eskizleri ve her turun geri bildirimi.', files: ['Afiş serisi.md', 'İlham panosu.ink.svg', 'Geri bildirim.md'], tool: 'Kalemle çizimler' },
  'content-calendar': { name: 'İçerik takvimi', who: 'İçerik üreticileri', desc: 'Video fikirleri, senaryolar ve haftalık yayın planı tek bir panoda; fikirden yayına kadar.', files: ['Fikirler.md', 'Senaryo bölüm 12.md', 'Yayın planı.md'], tool: 'Kanban ve takvim' },
  // Bilim ve teknik
  'lab-notebook': { name: 'Laboratuvar defteri', who: 'Bilim insanları', desc: 'Tarihli deney kayıtları, formüller ve sonuç tabloları; her uygulamadan uzun ömürlü dosyalarda.', files: ['2027-02-03.md', 'Protokol.md', 'Sonuçlar.md'], tool: 'KaTeX ile matematik' },
  'bridge-project': { name: 'Köprü projesi', who: 'Mühendisler', desc: 'Yük hesapları, elle çizilmiş eskizler, şartname ve tasarım incelemesi için bir görev panosu.', files: ['Yükler.md', 'Kiriş.ink.svg', 'Şartname.md', 'İnceleme.md'], tool: 'Matematik araç çubuğu ve Typst' },
  'side-project': { name: 'Yan proje', who: 'Geliştiriciler', desc: 'Mimari notları, kod parçaları, hata listesi ve sürüm kontrol listesi; hepsi sürüm denetimi altında.', files: ['Mimari.md', 'Hatalar.md', 'Sürüm 0.3.md'], tool: 'Git içinde düz dosyalar' },
};
