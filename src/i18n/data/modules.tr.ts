// Turkish text of <ModulesSandbox /> on /demo (src/i18n/strings/modules.ts), same shape as English.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Ekstralarını seç',
  titleExpert: 'Çalışma alanını kur: kenar çubuğunda neyin görüneceğini aç ya da kapat',
  hintSimple: 'Bir anahtarı çevir ve aşağıdaki menünün değişmesini izle',
  hintExpert: 'Etkin menü görünümlerinin canlı güncellendiğini görmek için aşağıdaki anahtarları çevir',
  core: 'Notlar ve görevler',
  coreBadge: 'Çekirdek',
  mods: ['Günlük planlayıcı', 'Kanban ve Eisenhower', 'Kalemle el yazısı', 'Beyaz tahta', 'Zihin haritaları', 'Bağlantı grafiği'],
  previewAria: 'Etkin çalışma alanı kenar çubuğunun canlandırılmış öğeleri',
  previewLabel: 'Kenar çubuğunda görünenler:',
  notes: 'Notlar',
  tasks: 'Görevler',
  explainAria: 'Her ekstranın ne yaptığı',
  explain: [
    'bugünün görevleri bir zaman çizelgesinde, bir zamanlayıcıyla.',
    'sütunlar arasında taşıdığın kartlar hâlinde görevler ya da neyin acil, neyin önemli olduğuna göre sıralanmış görevler.',
    'tablet kalemiyle el yazısı ve çizim.',
    'kutular ve oklar çizmek için açık bir alan.',
    'bir notun başlıkları, harita olarak gösterilir.',
    'notlarının birbirine nasıl bağlandığını gösteren bir resim.',
  ],
  statusSimple: 'Şu anda yalnızca notlar ve yapılacaklar listeleri açık. Kapalı ekstralar menülerde görünmez.',
  statusExpert: 'Şu an etkin: yalnızca Notlar ve görevler. Kapalı modüller menülerde gizli kalır ve açılışta hiçbir şey yüklemez.',
  active: 'Etkin: {list}.',
  none: 'Etkin: yalnızca Notlar ve görevler.',
};
