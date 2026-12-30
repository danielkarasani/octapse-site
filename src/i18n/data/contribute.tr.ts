// Turkish text of the Contribute page (src/i18n/strings/contribute.ts), same shape as English.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md.
import type { Contribute } from '../strings/contribute';

export const contribute: Contribute = {
  title: 'Octapse uygulamasını geliştirmeye yardım et',
  description: 'Bir hata bildir, bir fikir öner, çeviriye yardım et ya da kendi alanın için bir örnek klasör paylaş.',
  kicker: 'Katkıda bulun',
  h1: 'Octapse uygulamasını geliştirmeye yardım et',
  ledeSimple: 'Kod yazman gerekmez. Açık bir hata bildirimi, kendi dilinde daha uygun bir kelime ya da alanın için bir klasör fikri, hepsi işe yarar.',
  ledeExpert: 'Uygulamanın kodu şimdilik kapalı; bu yüzden yardım, GitHub kayıtları, çeviriler ve örnek klasörler üzerinden olur.',
  listLabel: 'Yardım etmenin yolları',
  cards: {
    report: {
      h: 'Bir hata bildir ya da fikrini paylaş',
      simpleHtml: 'Çalışmayan bir şey mi buldun, ya da Octapse bir şeyi de yapabilsin mi istiyorsun? GitHub’da: {issue}. GitHub hesabın yoksa şu adrese yaz: {mail}.',
      expertHtml: '{issue}: her kayıtta tek bir hata ya da fikir; adımlar, beklediğin, olan, cihazın ve Octapse sürümüyle birlikte. Önce şunlara bak: {issues}. GitHub hesabı olmadan: {mail}.',
    },
    translate: {
      h: 'Çeviriye yardım et',
      simpleHtml: 'Site {count} dilde sunuluyor. Daha uygun bir kelime öner ya da yeni bir dile başlamaya yardım et: {translate}.',
      expertHtml: 'Uygulamanın metinleri ve her dil için bir terim listesi şurada: {translate} (MIT). Değişiklikleri pull request olarak öner; yeni diller deponun şablonuyla başlar.',
    },
    folders: {
      h: 'Bir klasör fikri paylaş',
      simpleHtml: 'Octapse uygulamasını kendi alanında nasıl kullanacağını göster: bir klasörde birkaç kısa not, tıpkı şunlar gibi: {folders}. İyi fikirler onlara katılabilir.',
      expertHtml: 'Senin yazdığın, içinde özel hiçbir şey olmayan, sade <code>.md</code> dosyalarından oluşan küçük bir klasör. Onu yeni bir kayda <code>.zip</code> olarak ekle. Üslup için bkz. {folders}.',
    },
    test: {
      h: 'Test sürümlerini dene',
      simpleHtml: 'Bir test sürümü kur ({download}) ve neyin bozulduğunu bize söyle. Test sürümlerinde hâlâ pürüzler olabilir; bu yüzden not klasörünün bir kopyasını sakla.',
      expertHtml: 'Test sürümleri şurada: {download}. Gerilemeleri Ayarlar › Octapse hakkında › Copy version info ile alınan sürüm bilgisiyle bildir. Klasörünün bir yedeğini tut.',
    },
    word: {
      h: 'Birine anlat',
      simpleHtml: 'Notları birçok uygulamaya dağılmış birini tanıyor musun? Ona bu sitenin bağlantısını gönder.',
      expertHtml: 'Kendi sayfandan, notlarından ya da listenden verilen bir bağlantı, başkalarının Octapse uygulamasını bulmasına yardım eder. Sitede paylaşım düğmesi yok; böylece seni hiçbir şey izlemez.',
    },
  },
  links: { issue: 'Bir kayıt aç', issues: 'açık kayıtlar', slot: 'proje e-posta adresimiz (yakında)', support: 'Yardım sayfası', translate: 'çeviri deposu', folders: 'örnek klasörler', download: 'İndirme sayfası' },
  endHeadline: 'Yardımın için teşekkürler.',
  endSecondary: 'Demoyu dene',
};
