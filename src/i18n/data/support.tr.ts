// Turkish text of /support (src/i18n/strings/support.ts), same shape as English.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md. App menu names stay English.
import type { Support } from '../strings/support';

export const support: Support = {
  title: 'Yardım | Octapse',
  description: 'Nasıl soru sorulur ya da hata bildirilir.',
  kicker: 'Yardım',
  h1: 'Sorular ve hata bildirimleri',
  ledeSimple: 'Takıldın mı, çalışmayan bir şey mi buldun ya da bir fikrin mi var? Bize yaz. Kendi sözcüklerinle kısa bir mesaj yeterli.',
  ledeExpert: 'Sorular, hata bildirimleri ve fikirler memnuniyetle karşılanır. Mesaj başına tek bir konu, daha hızlı yanıt vermemize yardım eder.',
  contact: 'İletişim',
  howH: 'Bize nasıl yazılır',
  stepsHtml: [
    'Şu adrese yaz: {mail}.',
    'Ne yapmak istediğini ve onun yerine ne olduğunu anlat.',
    'Hangi cihazı kullandığını ekle, örneğin “Android 15’li telefon” ya da “Fedora yüklü dizüstü”.',
    'Octapse sürümünü ekle: önce “Ayarlar”, ardından “Octapse hakkında” menüsünü aç, sonra “Copy version info” seçeneğini seç ve sonucu mesajına yapıştır.',
  ],
  contactExpertHtml: 'Şu adrese yaz: {mail}; cihazını, sistem sürümünü ve Octapse sürümünü ekle (Ayarlar › Octapse hakkında › Copy version info).',
  replyTime: 'Genellikle birkaç gün içinde yanıt veririz.',
  reportH: 'İşe yarayan bir hata bildirimi',
  report: [
    'Uygulamayı açmaktan başlayarak hataya götüren adımlar.',
    'Ne beklediğin ve onun yerine ne olduğu.',
    'Aynı şeyin yeni, boş bir not klasöründe de olup olmadığı.',
    'Çökme ya da donma için: yaklaşık ne zaman olduğu ve uygulamanın o sırada ne yaptığı.',
  ],
  privacyH: 'Notların sende kalır',
  privacySimple: 'Lütfen notlarını gönderme. Bir hatayı bulmak için birine ihtiyacımız olursa yalnızca o notu isteriz; sen de önce içinden özel olan her şeyi çıkarabilirsin.',
  privacyExpert: 'Bir hatayı yeniden oluşturmak için belirli bir notu istemediğimiz sürece lütfen notlarını gönderme.',
  beforeH: 'Yazmadan önce',
  beforeHtml: [
    '{guides}, notlarını nasıl taşıyacağını ve her cihazda nasıl tutacağını anlatır.',
    '{download}, cihazın için doğru dosyayı seçmene yardım eder.',
    '{demo}, kurulacak bir şey olmadan işlerin nasıl yürüdüğünü gösterir.',
  ],
  beforeExpertHtml: 'Yazmadan önce: {guides}, notları nasıl taşıyacağını ve her cihazda nasıl tutacağını anlatır.',
  translateH: 'Octapse çevirisine yardım et',
  translateSimpleHtml: 'Octapse daha fazla dile çevriliyor. Kendi dilinde bir kelime yanlış ya da kulağa tuhaf geliyorsa daha uygun birini şurada önerebilirsin: {translate}. Programlama bilgisi gerekmez.',
  translateExpertHtml: 'Uygulamanın metinleri, her dil için bir terim listesi ve üslup kuralları şurada: {translate} (MIT). Yanlış bir metni “Translation error” kayıt formuyla bildir ya da <code>locales/&lt;code&gt;/</code> içinde değişiklik yapıp bir pull request aç; nasıl yapılacağını <code>CONTRIBUTING.md</code> anlatır.',
  links: { guides: 'Kılavuzlar', download: 'İndirme sayfası', demo: 'Etkileşimli demo', slot: 'iletişim adresi', translate: 'GitHub’daki octapse-translations' },
};
