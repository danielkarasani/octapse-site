// Turkish text of the example-folder downloads (src/data/samples.ts): the tips, the generated "Buradan başla.md"
// and the board columns of samples/tr/<slug>/. Drafted by Claude; informal "sen" (bare imperatives); terms from
// octapse-translations glossary/tr.md and src/i18n/GLOSSARY.md. [[Links]] name the notes in samples/tr/<slug>/
// (the card's `files` in folders.tr.ts) and take no suffix. App button names stay English.
import type { StartText } from '../../data/samples';

export const tips: Record<string, string[]> = {
  'home-family': ['[[Alışveriş]] notunda bir öğeyi işaretle: açık görevler listesinden hemen çıkar.', 'Kendi tarihlerini [[Okul tarihleri]] notuna ekle: herhangi bir satırın sonuna günü @due(…) içinde yaz.'],
  'trip-to-lisbon': ['[[Gün gün]] notunu telefonunda aç: çekmeyen yerde de, uçakta da çalışır.', '[[Gün gün]] notunun sonundaki rota çiziminin üzerine parmağınla ya da kalemle çiz.'],
  recipes: ['[[Yemek planı]] notundaki bağlantıyla [[Lazanya]] notuna git, sonra ona dönen geri bağlantılara bak.', '[[Kiler]] notunda bir öğenin işaretini kaldır: görev listesinde öteki açık öğelere katılır.'],
  'health-fitness': ['Bir sonraki yürüyüşünden ya da koşundan sonra [[Antrenman günlüğü]] notundaki tabloya bir satır ekle.', '[[Hatırlatıcılar]] notunu aç: tekrarlanan görevler işaretlendikten sonra kendiliğinden geri gelir.'],
  money: ['[[Bütçe 2027]] notuna kendi rakamlarını yaz: tablo düz metin olarak da okunaklı kalır.', 'Her yenileme tarihinden önce [[Abonelikler]] notuna bak.'],
  wedding: ['[[Pano]] notunu pano olarak aç: düğünle ilgili her görev, ilk sütundan son sütuna taşıyabileceğin bir karttır.', '[[Davetliler]] notuna bir davetli ekle ve cevabı için bir bitiş tarihi ver.'],
  semester: ['Her yeni ders için [[Ders 01]] notunu kopyala.', 'Her sınavdan önceki haftaları görmek için [[Sınavlar]] notunu takvim görünümünde aç.'],
  thesis: ['Yeni bir okuma notunu [[Kaynaklar]] notuna bağla ve geri bağlantılarda gör.', '[[Bölüm 1]] danışmanına gösterilmeye hazır olunca PDF olarak dışa aktar.'],
  'learning-spanish': ['[[Kelimeler]] notundan bir kelimeyi ara ve onu kullanan her notu gör.', '[[Alıştırma]] notundaki günlük görevi işaretle: yarın yeniden gelir.'],
  'lesson-plans': ['Öteki sınıfların için [[Sınıf 7B]] notunu kopyala.', '[[Pazartesi hazırlığı]] notunu pazar akşamı aç, pazartesi sabahı maddeleri tek tek işaretle.'],
  'job-search': ['[[Başvurular]] notunu pano olarak aç: {jobCols} birer sütun.', 'Bir kartı başka bir sütuna taşı: dosyada yalnızca durum etiketi değişir.'],
  'small-shop': ['[[Siparişler]] notunu aç: hediye poşetleri yüksek öncelikli.', '[[Siparişler]] notundaki vitrin çiziminin yanına kendi vitrinini çiz.'],
  clients: ['Eisenhower matrisini aç: yüksek öncelikli ve tarihi yakın görevler “Do first” alanına düşer.', 'Her yeni müşteri için [[Müşteri Rossi]] notunu kopyala.'],
  meetings: ['Bir sonraki toplantıyı, [[2027-01-12]] gibi tarihini ad olarak taşıyan yeni bir nota yaz.', 'Bütün toplantı notlarındaki yapılacak işler, hiçbir şey kopyalanmadan tek bir görev listesinde görünür.'],
  novel: ['[[Bölüm 03]] notunda odak modunu aç: geri kalan her şey silikleşir.', '[[Karakterler]] notunda Teo’nun bölümüne gitmek için [[Bölüm 03]] notundaki Teo bağlantısına tıkla.'],
  songwriting: ['Demo kaydını [[Gece treni sözleri]] notunun yanına koy ve nottan ona bağlantı ver.', 'Sahne için [[Şarkı listesi]] notunu büyük harflerle yazdır.'],
  'design-portfolio': ['[[Afiş serisi]] notundaki ilham çiziminin üzerine kalemle çiz.', 'Her geri bildirim turunu tarihiyle birlikte [[Geri bildirim]] notuna ekle.'],
  'content-calendar': ['[[Fikirler]] notunu pano olarak aç: {contentCols}, ilk ve son sütun arasındaki sütunlar.', '[[Yayın planı]] notundaki yayın tarihlerini takvimde gör.'],
  'lab-notebook': ['Her güne, [[2027-02-03]] gibi tarihini ad olarak taşıyan yeni bir notla başla.', 'Matematik modülü açıkken [[Protokol]] notundaki formül matematik olarak görünür.'],
  'bridge-project': ['Tasarım incelemesini izlemek için [[İnceleme]] notunu pano olarak aç.', '[[Yükler]] notundaki formüller matematik olarak görünür; Typst modülü açıkken Typst bloğu da işlenir.'],
  'side-project': ['Bu klasörü bir git deposuna koy: bir nottaki her değişiklik satır satır görünür.', '[[Hatalar]] notundaki her yeni hataya bir öncelik ver: @pri(high), @pri(medium) ya da @pri(low).'],
};

export const start: StartText = {
  file: 'Buradan başla.md',
  title: 'Buradan başla: {name}',
  intro: 'Bu, Octapse web sitesinden bir örnek klasör. İçindeki her dosya, her düzenleyicinin açabileceği düz metindir.',
  tryH: 'Bunları dene',
  howH: 'Nasıl kullanılır',
  how: ['İndirdiğin arşivi çıkar.', 'Bu klasörü Octapse ile aç ya da zaten kullandığın klasöre taşı.', 'İstediğin her şeyi değiştir, yeniden adlandır ya da sil. Notlar senin.'],
  goodH: 'Bilmekte yarar var',
  dates: 'Tarihler 2027 başından örnekler. Kendi tarihlerinle değiştir.',
  own: 'Kendi dosyalarını da buraya ekle, örneğin {own}. Octapse onları notların yanında tutar.',
  or: ' ya da ',
  extras: 'Panolar, takvim, çizim, matematik ve Eisenhower matrisi isteğe bağlı modüllerdir. İstediklerini ayarlardan aç (Settings; uygulama şimdilik İngilizce).',
  all: 'Octapse örnekleri',
};

export const cols: { jobCols: string; contentCols: string } = {
  jobCols: '“gönderildi”, “mülakat” ve “teklif”',
  contentCols: '“yazıldı” ve “çekildi”',
};
