// Turkish text of /privacy and /legal (src/i18n/strings/legal.ts), same shape as English.
// Drafted by Claude, not checked by a lawyer; the Italian text is meant to become binding.
// Address: informal "sen", as glossary/tr.md says. Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md.
import type { LegalText, PrivacyText } from '../strings/legal';

const csp = '<code>Content-Security-Policy: default-src \'self\'</code>, <code>form-action \'none\'</code>';

export const privacy: PrivacyText = {
  title: 'Gizlilik | Octapse',
  description: 'Octapse uygulamasının ve web sitesinin verilerle ne yaptığı.',
  kicker: 'Gizlilik',
  h1: 'Gizlilik',
  ledeSimple: 'Verilerine ne olduğu, önce sade sözcüklerle. Tam metin aşağıda.',
  ledeExpert: 'Uygulamanın ve bu web sitesinin politikası; ardından web sitesinin bunu nasıl uyguladığı.',
  aria: 'Gizlilik politikası',
  draft: 'Taslak: bu metin henüz bir avukat tarafından incelenmedi. Bağlayıcı olan İtalyanca sürüm olacak.',
  shortH: 'Kısaca',
  shortLabels: { notes: 'Notların sende kalır.', sync: 'Eşitleme senin seçimin.', site: 'Bu web sitesi hiçbir şey saklamaz.', host: 'Ziyaretini bir şirket görür.', ask: 'Sorabilirsin.' },
  short: {
    notes: 'Notların, telefonunda ya da bilgisayarında seçtiğin klasördeki dosyalardır. Uygulamanın hesabı yoktur ve bize hiçbir şey göndermez.',
    sync: 'Uygulama notlarını yalnızca eşitlemeyi açarsan gönderir, o zaman da yalnızca girdiğin sunucuya.',
    site: 'Çerez yok, izleme yok, cihazına hiçbir şey kaydedilmez. Koyu mod ve Basit ya da Uzman seçimi yalnızca bu sekme açık kaldıkça hatırlanır.',
    host: 'Bu sayfaları Cloudflare sunar; bu yüzden her web barındırıcısı gibi internet adresini görür.',
    ask: 'Hakkında hangi verileri tuttuğumuzu öğrenmek ya da bunları düzelttirmek veya sildirmek için bize yaz.',
  },
  shortNote: 'Bu özet aşağıdaki metni okumana yardım eder; geçerli olan tam metindir.',
  fullH: 'Tam metin',
  appH: 'Bölüm 1: Octapse uygulaması',
  app: 'Octapse kişisel veri toplamaz, iletmez ya da paylaşmaz. Hesap, analiz, reklam ya da çökme raporlaması yoktur. Notların seçtiğin klasörde kalır; Octapse yalnızca orada, bir de kendi yerel önbelleğinde ve ayarlarında okur ve yazar.',
  appFolder: 'Android’de notların uygulamanın özel depolamasında ya da seçtiğin bir klasörde durur. Seçtiğin bir klasör için Android “Tüm dosyalara erişim” iznini ister; Octapse yalnızca o klasörde okur ve yazar.',
  appSync: 'İnternet izni yalnızca eşitleme modülü tarafından, sen onu açtığında ve yalnızca notları girdiğin sunucuya göndermek için kullanılır.',
  siteH: 'Bölüm 2: Bu web sitesi',
  donateHtml: '{donate} üzerinden bağış yapmayı seçersen ödeme burada değil, seçtiğin hizmetin sitesinde ({services}) gerçekleşir. O hizmet, orada girdiklerini, örneğin adını, e-posta adresini, tutarı ve varsa mesajını yayıncıya iletir; yayıncı bunları yalnızca yasanın gerektirdiği şekilde ödeme kayıtlarını tutmak için kullanır. Her hizmetin sitesinde o hizmetin kendi gizlilik politikası geçerlidir.',
  siteHtml: 'Bu site çerez kullanmaz, cihazına hiçbir şey kaydetmez ve başka sitelerden hiçbir şey yüklemez. Cloudflare, sayfaları sunmak ve saldırılara karşı korumak için IP adresini işler (meşru menfaat, GDPR md. 6(1)(f)); saklama süresi: {retention}. ABD’ye aktarımlar AB-ABD Veri Gizliliği Çerçevesi’ne dayanır.',
  bothH: 'Her iki bölüm',
  controllerHtml: 'Veri sorumlusu: {controller}, {contact}.',
  rights: 'Verilerine erişim, bunların düzeltilmesi ya da silinmesi için başvurabilir ve işlenmelerine itiraz edebilirsin. Ayrıca Garante per la protezione dei dati personali’ye şikâyette bulunabilirsin.',
  techH: 'Teknik ayrıntılar',
  techHtml: [
    `Her sayfa ${csp} ve <code>frame-ancestors 'none'</code> ile gönderilir: tarayıcı betikleri, stilleri, yazı tiplerini, resimleri ve çerçeveleri yalnızca bu siteden yükler.`,
    '<code>Referrer-Policy: no-referrer</code>; <code>Permissions-Policy</code> kamerayı, mikrofonu ve konumu kapatır.',
    'Tema ve Basit/Uzman seçimi sekmenin <code>window.name</code> değerinde durur: çerez yok, <code>localStorage</code> ya da <code>sessionStorage</code> yok, diske hiçbir şey yazılmaz, sekme kapanınca silinir.',
    'Herhangi bir sayfa başka bir sunucudan dosya yüklerse derleme başarısız olur (<code>scripts/check-budget.mjs</code>); sitede analiz ya da izleme betiği yoktur.',
    'Örnek klasörler, siteyle birlikte oluşturulan ve siteden sunulan zip dosyalarıdır; birini indirmek sıradan bir sayfa isteğidir.',
  ],
  changed: 'Son değişiklik:',
  slots: { retention: 'saklama süresi', publisher: 'yayıncı', contact: 'iletişim adresi', date: 'tarih' },
  donateLink: 'Bağış sayfası',
};

export const legal: LegalText = {
  title: 'Yasal bilgiler | Octapse',
  description: 'Yayıncı bilgileri.',
  kicker: 'Yasal bilgiler',
  h1: 'Yasal bilgiler',
  ledeSimple: 'Her web sitesi, onu kimin yönettiğini belirtmek zorundadır. Octapse için bilgiler bunlar.',
  ledeExpert: 'İtalyan yasasının gerektirdiği yayıncı bilgileri (D.Lgs. 70/2003, md. 7).',
  aria: 'Yayıncı',
  draft: 'Taslak: bu metin henüz bir avukat tarafından incelenmedi. Bağlayıcı olan İtalyanca sürüm (Note legali) olacak.',
  labels: { publisher: 'Yayıncı', address: 'Adres', mail: 'E-posta' },
  slots: { publisher: 'yayıncı', address: 'kayıtlı adres', contact: 'iletişim adresi' },
  simpleHtml: 'Uygulamayla ilgili bir sorun mu var, ya da çalışmayan bir şey mi? Bize nasıl ulaşacağın şurada: {support}. Verilerine ne olduğu şurada: {privacy}.',
  expertHtml: 'Veri koruma: {privacy}. Sorular ve hata bildirimleri: {support}.',
  links: { privacy: 'gizlilik sayfası', privacyPolicy: 'gizlilik politikası', support: 'destek', supportPage: 'destek sayfası' },
};
