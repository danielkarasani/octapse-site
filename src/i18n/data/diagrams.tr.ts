// Turkish text of the field diagrams on /demo (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Address: informal "sen". Decimal comma, "%" before the number, as glossary/tr.md says.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Alan şemasını seç',
  tabs: {
    control: { label: 'Kontrol', cmp: 'ζ = 0,70 ile karşılaştır', file: 'PID-Loop.ink.svg: kontrol sistemi şeması ve basamak yanıtı', base: 'Referans ζ = 0,35 (Mp %30,9 · ts 4,57 s)', cmpSt: 'ζ = 0,35 ile ζ = 0,70 karşılaştırılıyor (Mp %4,6 · ts 2,29 s)' },
    energy: { label: 'Enerji', cmp: 'BESS ile tepe kırpmayı karşılaştır', file: 'Microgrid-Dispatch.ink.svg: 24 saatlik PV + BESS dağıtım grafiği', base: 'PV tepe değeri 108 kW · akşam yük tepesi 95 kW', cmpSt: 'BESS net çekişi 62 kW ile sınırlar (tepe talepte −%34,7)' },
    mech: { label: 'Makine', cmp: '+P = 24 kN ile karşılaştır', file: 'Beam-SFD-BMD.ink.svg: basit mesnetli kiriş, serbest cisim diyagramı ve eğilme momenti', base: 'Yayılı yük w = 12 kN/m · açıklık ortasında Mmax = 54,0 kN·m', cmpSt: 'Birleşik yük +P = 24 kN · Mmax = 90,0 kN·m' },
    ind: { label: 'Endüstri', cmp: 'Kaizen dengelemesini karşılaştır', file: 'Line-Balance-VSM.ink.svg: montaj takt süresi ve darboğaz grafiği', base: 'Hat verimi E = %72,6 · darboğaz S3 (54 s)', cmpSt: 'Kaizen ile yeniden dengeleme: en çok 43 s < takt · E = %91,2' },
    econ: { label: 'Ekonomi', cmp: 'Değişken maliyette −%15 ile karşılaştır', file: 'Market-BreakEven.ink.svg: maliyet-hacim-kâr başa baş noktası', base: 'Referans başa baş noktası Q = 800 birim (96,0 k€)', cmpSt: 'Değişken maliyette −%15, başa baş noktasını 661 birime indirir (−%17,4)' },
  },
  annotations: 'Açıklamalar',
  grid: 'Izgara',
  ctrl: { aria: 'Kapalı çevrim PID kontrol blok şeması ve ikinci dereceden sistemin kesin basamak yanıtı eğrileri', controller: 'PID denetleyici', plant: 'Sistem G(s)', stepH: 'Basamak yanıtı (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (referans)', legCmp: 'ζ = 0,70', y1: '1,0', y05: '0,5', band: '±%2 bandı', mp: 'Mp = %30,9 (tp = 1,34 s)', ts: 'ts(%2) = 4,57 s', cmp: 'ζ = 0,70: Mp = %4,6 · ts = 2,29 s' },
  energy: { aria: 'Mikro şebekenin tek hat şeması ve 24 saatlik fotovoltaik üretim, yük ve batarya ile tepe kırpma eğrileri', pv: 'PV dizisi', inverter: 'İnvertör', inverterSub: 'η = %96,4', bus: '400 V AC bara', busSub: '50 Hz · 3 faz', load: 'Tesis yükü', loadSub: 'Taban 32 · tepe 95 kW', bess: 'BESS 240 kWh · 80 kW tepe kırpma', plotH: '24 saatlik güç dağıtımı [kW]', legPv: 'PV çıkışı', legLoad: 'Yük', legCap: 'BESS çekiş sınırı (62 kW)', pvPeak: 'PV tepe değeri 108 kW', peak: 'Tepe 95 kW', cap: 'Sınır 62 kW (−%34,7)' },
  mech: { aria: 'Basit mesnetli kirişin yük şeması ve parabolik eğilme momenti diyagramı', span: 'Açıklık L = 6,0 m', plotH: 'Eğilme momenti M(x) [kN·m]', legUdl: 'Yalnızca yayılı yük', legCmp: 'Yayılı yük + P (24 kN)', mmax: 'Mmax = 54,0 kN·m', mmaxCmp: '+P: Mmax = 90,0 kN·m' },
  ind: { aria: 'Beş istasyonlu montaj hattı akışı ve istasyon çevrim sürelerinin 45 saniyelik takt süresine göre dengelenmesi', st: ['S1 Kesim', 'S2 Kaynak', 'S3 Montaj', 'S4 Kablo', 'S5 KK'], bottle: '54 s · darboğaz', demand: 'Talep: 80 birim/sa · Takt = 45 s · İş içeriği = 196 s', plotH: 'İstasyon çevrim süresi ve takt [s]', legBase: 'Referans (E = %72,6)', legCmp: 'Kaizen (E = %91,2)', balanced: 'Dengeli: en çok 43 s < takt' },
  econ: { aria: 'Toplam geliri referans ve iyileştirilmiş toplam maliyetle karşılaştıran maliyet-hacim-kâr başa baş grafiği', fixed: 'Sabit maliyet F', fixedSub: '40.000 € / çeyrek', price: 'Birim fiyat P', priceSub: '120 € / birim', variable: 'Değişken maliyet V', variableSub: '70 €/b · marj 50 €/b', be: 'Başa baş Q_BE = F / (P − V) = 800 birim (96.000 € gelir)', plotH: 'Maliyet-hacim-kâr [k€]', rev: 'Gelir TR', cost: 'Maliyet TC', tcCmp: 'TC (−%15 V)', axQ: 'Q [b]', beAnn: 'Q_BE = 800 (96 k€)', beCmp: 'Q\'_BE = 661 (79,3 k€)' },
};
