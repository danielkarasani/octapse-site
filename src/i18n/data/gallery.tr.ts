// Turkish text of the screenshot gallery (src/i18n/strings/gallery.ts), same shape as English.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md.
import type { Gallery } from '../strings/gallery';

export const gallery: Gallery = {
  region: 'Uygulama ekran görüntüleri',
  desktop: {
    aria: 'Octapse uygulamasının gerçek bir Linux masaüstü ekran görüntüsü için yer tutucu çerçeve',
    badge: 'Masaüstü ekran görüntüsü yeri',
    note: 'Linux (Fedora KDE) · Açık ve koyu',
    title: 'Masaüstü · Linux',
    caption: 'Son arayüz çıktığında dosya ağacı, sakin not düzenleyici, görevler ve isteğe bağlı paneller.',
  },
  tablet: {
    aria: 'Notları ve kalemle el yazısını gösteren gerçek bir Android tablet ekran görüntüsü için yer tutucu çerçeve',
    badge: 'Tablet fotoğrafı yeri',
    note: 'Android tablet · Notlar ve kalemle el yazısı',
    title: 'Tablet · Android ve kalem',
    caption: 'Yan yana notlar, okuma görünümü ve basınca duyarlı el yazısı defterleri.',
  },
  phone: {
    aria: 'Octapse uygulamasının gerçek bir Android telefon ekran görüntüsü için yer tutucu çerçeve',
    badge: 'Telefon yeri',
    note: 'Android · Hızlı notlar',
    title: 'Telefon · Android',
    caption: 'Tek başparmakla hızlı not, Bugün kontrol listeleri ve sakin, çevrimdışı okuma.',
  },
  statusHtml: '<strong>Tasarım sürüyor:</strong> uygulama hâlâ yeni özellikler kazanıyor ve son görünümü inceltiliyor. Bu çerçevelerin yerini Linux ve Android’den gerçek ekran görüntüleri alacak.',
  roadmap: 'Yol haritasını gör',
  features: 'Özellikleri keşfet',
  migrate: 'Klasörünü taşı',
};
