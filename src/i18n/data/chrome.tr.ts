// Turkish text of the parts every page shares (src/i18n/strings/chrome.ts), same shape as English.
// Drafted by Claude. Address: informal "sen", imperatives and impersonal forms where they read naturally.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md.
import type { Chrome } from '../strings/chrome';

export const chrome: Chrome = {
  home: 'Octapse, ana sayfa',
  mainNav: 'Ana menü',
  footNav: 'Alt bilgi',
  nav: { '/features': 'Özellikler', '/demo': 'Demo', '/download': 'İndir', '/migrate': 'Geçiş', '/roadmap': 'Yol haritası' },
  foot: {
    '/features': 'Özellikler', '/demo': 'Etkileşimli demo', '/download': 'İndir', '/migrate': 'Geçiş', '/roadmap': 'Yol haritası', '/whats-new': 'Yenilikler', '/guides': 'Kılavuzlar', '/support': 'Destek', '/contribute': 'Katkıda bulun', '/privacy': 'Gizlilik', '/legal': 'Yasal bilgiler',
  },
  depth: 'Anlatım düzeyi',
  simple: 'Basit',
  expert: 'Uzman',
  toDark: 'Koyu temaya geç',
  toLight: 'Açık temaya geç',
  language: 'Dil',
  langList: 'Dil',
  donate: 'Bağış yap',
  noTrack: 'Bu site çerez ve izleme kullanmaz.',
  helpTranslate: 'Octapse çevirisine yardım et',
  fixTranslation: 'Bu çeviride bir hata mı var? GitHub’da bize bildir',
  draftNote: 'Bu çeviri henüz anadili Türkçe olan biri tarafından kontrol edilmedi.',
  and: 've',
  download: 'İndir',
  downloadPlanned: 'Planlanan indirmeler',
  downloadFor: '{os} için indir',
  tryDemo: 'Canlı demoyu dene',
  tryInteractive: 'Etkileşimli demoyu dene',
  allDownloads: 'Tüm indirmeler',
  noAccount: 'Hesap gerekmez, çevrimdışı çalışır',
  available: 'Kullanılabildiği sistemler:',
  comingTo: 'Geliyor:',
  endHeadline: 'Notların kendi klasöründe, hep senin kalacak biçimde.',
  rail: 'Temel güvenceler',
  railFiles: 'Sana ait sade dosyalar',
  railOffline: 'Çevrimdışı çalışır',
  railNoAccount: 'Hesap yok, izleme yok',
  notes: ['Hafta planı.md', 'Lizbon gezisi', 'Tez.md', 'Tarifler', 'Müşteriler.md', 'Ders planları', 'Laboratuvar defteri', 'Roman taslağı'],
  hintSimple: 'Basit görünüm. Teknik ayrıntılar için sayfanın üstünden Uzman görünümüne geç.',
  hintExpert: 'Uzman görünümü: belirtimler, PKM, Kanban, Eisenhower ve bayt düzeyinde dosya ayrıntıları. Sade bir anlatım için sayfanın üstünden Basit görünümüne geç.',
};
