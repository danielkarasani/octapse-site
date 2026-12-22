// Turkish text of the field diagrams on /demo (src/i18n/strings/diagrams.ts), same shape as English.
// Drafted by Claude. Address: informal "sen". Decimal comma, "%" before the number, as glossary/tr.md says.
// Terms: octapse-translations glossary/tr.md first, then src/i18n/GLOSSARY.md.
import type { Diagrams } from '../strings/diagrams';

export const diagrams: Diagrams = {
  seg: 'Alan şemasını seç',
  tabs: {
    control: { label: 'Kontrol', file: 'PID-Loop.svg: kontrol sistemi şeması ve basamak yanıtı', base: 'Referans ζ = 0,35 (Mp %30,9 · ts 4,57 s)' },
    energy: { label: 'Enerji', file: 'Microgrid-Dispatch.svg: 24 saatlik PV + BESS dağıtım grafiği', base: 'PV tepe değeri 108 kW · akşam yük tepesi 95 kW' },
    mech: { label: 'Makine', file: 'Beam-SFD-BMD.svg: basit mesnetli kiriş, serbest cisim diyagramı ve eğilme momenti', base: 'Yayılı yük w = 12 kN/m · açıklık ortasında Mmax = 54,0 kN·m' },
    ind: { label: 'Endüstri', file: 'Line-Balance-VSM.svg: montaj takt süresi ve darboğaz grafiği', base: 'Hat verimi E = %72,6 · darboğaz S3 (54 s)' },
    econ: { label: 'Ekonomi', file: 'Market-BreakEven.svg: maliyet-hacim-kâr başa baş noktası', base: 'Referans başa baş noktası Q = 800 birim (96,0 k€)' },
  },
  annotations: 'Açıklamalar',
  grid: 'Izgara',
  ctrl: { aria: 'Kapalı çevrim PID kontrol blok şeması ve ikinci dereceden sistemin kesin basamak yanıtı eğrileri', controller: 'PID denetleyici', plant: 'Sistem G(s)', stepH: 'Basamak yanıtı (ωn = 2,5 rad/s)', legBase: 'ζ = 0,35 (referans)', y1: '1,0', y05: '0,5', band: '±%2 bandı', mp: 'Mp = %30,9 (tp = 1,34 s)', ts: 'ts(%2) = 4,57 s' },
  energy: { aria: 'Mikro şebekenin tek hat şeması ve 24 saatlik fotovoltaik üretim ve yük eğrileri', pv: 'PV dizisi', inverter: 'İnvertör', inverterSub: 'η = %96,4', bus: '400 V AC bara', busSub: '50 Hz · 3 faz', load: 'Tesis yükü', loadSub: 'Taban 32 · tepe 95 kW', bess: 'BESS 240 kWh · 80 kW tepe kırpma', plotH: '24 saatlik güç dağıtımı [kW]', legPv: 'PV çıkışı', legLoad: 'Yük', pvPeak: 'PV tepe değeri 108 kW', peak: 'Tepe 95 kW' },
  mech: { aria: 'Basit mesnetli kirişin yük şeması ve parabolik eğilme momenti diyagramı', span: 'Açıklık L = 6,0 m', plotH: 'Eğilme momenti M(x) [kN·m]', legUdl: 'Yalnızca yayılı yük', mmax: 'Mmax = 54,0 kN·m' },
  ind: { aria: 'Beş istasyonlu montaj hattı akışı ve istasyon çevrim sürelerinin 45 saniyelik takt süresine göre dengelenmesi', st: ['S1 Kesim', 'S2 Kaynak', 'S3 Montaj', 'S4 Kablo', 'S5 KK'], bottle: '54 s · darboğaz', demand: 'Talep: 80 birim/sa · Takt = 45 s · İş içeriği = 196 s', plotH: 'İstasyon çevrim süresi ve takt [s]', legBase: 'Referans (E = %72,6)' },
  econ: { aria: 'Toplam geliri toplam maliyetle karşılaştıran maliyet-hacim-kâr başa baş grafiği', fixed: 'Sabit maliyet F', fixedSub: '40.000 € / çeyrek', price: 'Birim fiyat P', priceSub: '120 € / birim', variable: 'Değişken maliyet V', variableSub: '70 €/b · marj 50 €/b', be: 'Başa baş Q_BE = F / (P − V) = 800 birim (96.000 € gelir)', plotH: 'Maliyet-hacim-kâr [k€]', rev: 'Gelir TR', cost: 'Maliyet TC', axQ: 'Q [b]', beAnn: 'Q_BE = 800 (96 k€)' },
};
