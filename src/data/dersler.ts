export type DersGrubu = 'ortaokul' | 'lise' | 'meslek';
/** lab: gerçek laboratuvar/atölye ihtiyacı. sim: simülasyonla desteklenen konular. Pedagojik değerlendirmedir, resmî zorunluluk değildir. */
export interface Ders { id: string; ad: string; grup: DersGrubu[]; lab: string; sim: string }
const d = (id: string, ad: string, grup: DersGrubu[], lab: string, sim: string): Ders => ({ id, ad, grup, lab, sim });
const YOK = 'Gerekmez';
export const dersler: Ders[] = [
  d('fen', 'Fen Bilimleri', ['ortaokul'], 'Fen laboratuvarı: elektrik, kuvvet, ışık, ses, madde, canlılar', 'Güneş sistemi, tutulma, hücre, atom, molekül, manyetizma, enerji, ekosistem'),
  d('fizik', 'Fizik', ['lise'], 'Fizik laboratuvarı: mekanik, elektrik, optik, dalga, ısı', 'Kuvvet, hareket, enerji, manyetizma, optik, atom, kuantum, radyoaktivite'),
  d('kimya', 'Kimya', ['lise'], 'Kimya laboratuvarı: tepkime, çözelti, asit-baz, titrasyon', 'Atom modeli, molekül, tepkime, gaz, denge, organik kimya'),
  d('biyoloji', 'Biyoloji', ['lise'], 'Biyoloji laboratuvarı: mikroskop, doku, genetik, ekoloji', 'Hücre, DNA, protein sentezi, genetik, evrimsel süreç, organ sistemleri'),
  d('matematik', 'Matematik', ['ortaokul', 'lise'], 'Genelde yok; matematik atölyesi olabilir', 'Fonksiyon, limit, türev, integral, olasılık, istatistik, dönüşüm'),
  d('geometri', 'Geometri', ['ortaokul', 'lise'], 'Genelde yok', '3B cisim, uzamsal ilişki, geometrik dönüşüm, perspektif'),
  d('astronomi', 'Astronomi ve Uzay Bilimleri', ['lise'], 'Sınırlı: teleskopla gözlem', 'Güneş sistemi, gezegen hareketi, yıldız, galaksi, kara delik'),
  d('cografya', 'Coğrafya', ['lise'], 'Sınırlı: harita ve arazi çalışması', 'İklim, hava olayları, levha, deprem, volkan, erozyon, nüfus ve göç'),
  d('sosyal', 'Sosyal Bilgiler', ['ortaokul'], YOK, 'Harita, coğrafi oluşum, nüfus, iklim, tarihî mekân'),
  d('tarih', 'Tarih', ['lise'], YOK, 'Tarihî mekân canlandırma, buluntu tarihleme'),
  d('felsefe', 'Felsefe', ['lise'], YOK, 'Mantık, argüman, düşünce deneyi (destekleyici)'),
  d('din', 'Din Kültürü ve Ahlak Bilgisi', ['ortaokul', 'lise'], YOK, 'Hac ve umre canlandırması (destekleyici)'),
  d('turkce', 'Türkçe', ['ortaokul'], YOK, 'Konuşma, dinleme ve iletişim (destekleyici)'),
  d('ingilizce', 'İngilizce', ['ortaokul', 'lise'], YOK, 'Okul, yolculuk, sağlık, davet diyalogları; cümle kurma, telaffuz'),
  d('almanca', 'Almanca', ['ortaokul', 'lise'], YOK, 'Okul, yolculuk, sağlık, davet diyalogları; cümle kurma, telaffuz'),
  d('arapca', 'Arapça', ['ortaokul', 'lise'], YOK, 'Okul, yolculuk, sağlık, davet diyalogları; cümle kurma, telaffuz'),
  d('fransizca', 'Fransızca', ['ortaokul', 'lise'], YOK, 'Okul, yolculuk, sağlık, davet diyalogları; cümle kurma, telaffuz'),
  d('bilisim', 'Bilişim Teknolojileri ve Yazılım', ['ortaokul', 'lise', 'meslek'], 'Bilgisayar laboratuvarı: kodlama, robotik, ağ', 'Algoritma, robotik, ağ, siber güvenlik, yapay zekâ'),
  d('bilgisayar', 'Bilgisayar Bilimi', ['lise'], 'Bilgisayar laboratuvarı', 'Veri yapıları, algoritma, bilgisayar mimarisi, yapay zekâ'),
  d('tekno', 'Teknoloji ve Tasarım', ['ortaokul'], 'Atölye: prototip, 3B yazıcı, el aletleri', '3B modelleme, ürün tasarımı, mekanik sistem'),
  d('gorsel', 'Görsel Sanatlar', ['ortaokul', 'lise'], 'Resim, baskı ve seramik atölyesi', 'Perspektif, renk, 3B biçimlendirme'),
  d('grafik', 'Grafik ve Fotoğraf', ['meslek'], 'Grafik, fotoğraf ve baskı atölyesi', 'Pozlama, renk, afiş, perspektif'),
  d('muzik', 'Müzik', ['ortaokul', 'lise'], 'Çalgı ve ses kayıt ortamı', 'Nota ve aralık, ses dalgası, ses kaydı'),
  d('beden', 'Beden Eğitimi ve Spor', ['ortaokul', 'lise'], 'Spor alanı ve ölçüm araçları', 'Hareket analizi, biyomekanik, nabız, performans'),
  d('elektrik', 'Elektrik-Elektronik Teknolojisi', ['meslek'], 'Devre, kart ve ölçü aleti atölyesi', 'Devre analizi, doğrultucu, PCB, batarya'),
  d('otomasyon', 'Endüstriyel Otomasyon', ['meslek'], 'PLC, sensör ve robot atölyesi', 'PLC, robot kolu, üretim hattı'),
  d('makine', 'Makine ve Tasarım Teknolojisi', ['meslek'], 'CNC, kaynak ve teknik çizim atölyesi', 'CNC, kaynak, dişli, kiriş, ürün tasarımı'),
  d('motor', 'Motorlu Araçlar Teknolojisi', ['meslek'], 'Motor ve araç bakım atölyesi', 'Yağlama, soğutma, sökme-takma, aktarma'),
  d('biyomedikal', 'Biyomedikal Cihaz Teknolojileri', ['meslek'], 'Tıbbi cihaz ölçüm ve test laboratuvarı', 'EKG, doğrultucu, kart tasarımı, yarı ömür'),
  d('saglik', 'Sağlık Hizmetleri', ['meslek'], 'Anatomi, hasta bakımı ve ilk yardım laboratuvarı', 'Anatomi, sanal hasta, kalp masajı, yaşam bulgusu'),
  d('gida', 'Gıda Teknolojisi', ['meslek'], 'Gıda analizi ve mikrobiyoloji laboratuvarı', 'Pastörizasyon, titrasyon, üretim hattı, hijyen'),
  d('tarim', 'Tarım ve Hayvancılık', ['meslek'], 'Sera, toprak ve hayvan sağlığı uygulama alanı', 'Akıllı sera, sulama, toprak analizi, hayvan refahı'),
  d('lojistik', 'Ulaştırma ve Lojistik', ['meslek'], 'Depo ve araç uygulama alanı', 'Rota, yakıt, üretim akışı, iş güvenliği'),
  d('deniz', 'Denizcilik', ['meslek'], 'Köprüüstü ve gemi uygulaması', 'Akıntı seyri, radar, çatışmayı önleme'),
  d('hava', 'Havacılık', ['meslek'], 'Uçak bakım atölyesi', 'Uçuş ilkeleri, hava trafik kontrolü'),
  d('isg', 'İş Sağlığı ve Güvenliği', ['meslek'], 'Bütün atölyelerde uygulama', 'Yangın, makine kazası, kimyasal kaçak, ilk yardım'),
];
const AD = new Map(dersler.map((x) => [x.id, x.ad]));
export const dersAdi = (id: string) => AD.get(id) ?? id;
export const grupAdi: Record<DersGrubu, string> = { ortaokul: 'Ortaokul', lise: 'Lise', meslek: 'Meslek alanları' };

const ORTA = ['fen', 'matematik', 'geometri', 'sosyal', 'turkce', 'ingilizce', 'almanca', 'arapca', 'fransizca', 'din', 'bilisim', 'tekno', 'gorsel', 'muzik', 'beden'];
const LISE = ['fizik', 'kimya', 'biyoloji', 'matematik', 'geometri', 'astronomi', 'cografya', 'tarih', 'felsefe', 'din', 'ingilizce', 'almanca', 'arapca', 'fransizca', 'bilisim', 'bilgisayar', 'gorsel', 'muzik', 'beden'];
const MES = dersler.filter((x) => x.grup.includes('meslek')).map((x) => x.id);
/** once: o okul türünde öne çıkan dersler */
export interface Okul { id: string; ad: string; kademe: 'ortaokul' | 'lise'; dersler: string[]; once: string[]; not: string }
export const okullar: Okul[] = [
  { id: 'o', ad: 'Ortaokul', kademe: 'ortaokul', dersler: ORTA, once: ['fen', 'matematik', 'bilisim'], not: 'Fen laboratuvarı ve bilişim sınıfı' },
  { id: 'iho', ad: 'İmam hatip ortaokulu', kademe: 'ortaokul', dersler: ORTA, once: ['din', 'arapca', 'fen'], not: 'Hac ve umre, Arapça diyalog' },
  { id: 'mo', ad: 'Müzik ortaokulu', kademe: 'ortaokul', dersler: ORTA, once: ['muzik', 'fen'], not: 'Ses dalgası, nota ve kayıt' },
  { id: 'so', ad: 'Spor ortaokulu', kademe: 'ortaokul', dersler: ORTA, once: ['beden', 'fen'], not: 'Hareket analizi, vücut sistemleri' },
  { id: 'meo', ad: 'Meslek ortaokulu', kademe: 'ortaokul', dersler: [...ORTA, 'isg', 'makine'], once: ['tekno', 'isg', 'makine'], not: 'Makine kullanımı ve iş güvenliği' },
  { id: 'aoo', ad: 'Açık öğretim ortaokulu', kademe: 'ortaokul', dersler: ORTA, once: ['fen', 'matematik', 'turkce'], not: 'Laboratuvar yerine simülasyonla çalışma' },
  { id: 'fl', ad: 'Fen lisesi', kademe: 'lise', dersler: LISE, once: ['fizik', 'kimya', 'biyoloji', 'matematik', 'astronomi'], not: 'Fen laboratuvarları ve ileri konular' },
  { id: 'al', ad: 'Anadolu lisesi', kademe: 'lise', dersler: LISE, once: ['fizik', 'kimya', 'biyoloji', 'matematik'], not: 'Bütün ortak dersler' },
  { id: 'sbl', ad: 'Sosyal bilimler lisesi', kademe: 'lise', dersler: LISE, once: ['cografya', 'tarih', 'felsefe'], not: 'Coğrafya, tarih ve mantık' },
  { id: 'aihl', ad: 'Anadolu imam hatip lisesi', kademe: 'lise', dersler: LISE, once: ['din', 'arapca', 'cografya', 'fizik'], not: 'Hac ve umre, Arapça, fen' },
  { id: 'gsl', ad: 'Güzel sanatlar lisesi', kademe: 'lise', dersler: [...LISE, 'grafik'], once: ['gorsel', 'grafik', 'muzik'], not: 'Perspektif, 3B tasarım, ses kaydı' },
  { id: 'sl', ad: 'Spor lisesi', kademe: 'lise', dersler: [...LISE, 'saglik'], once: ['beden', 'saglik', 'biyoloji'], not: 'Anatomi, hareket analizi, ilk yardım' },
  { id: 'mtal', ad: 'Mesleki ve teknik Anadolu lisesi', kademe: 'lise', dersler: [...LISE, ...MES], once: MES, not: 'Alan atölyeleri ve iş güvenliği' },
  { id: 'cpal', ad: 'Çok programlı Anadolu lisesi', kademe: 'lise', dersler: [...LISE, ...MES], once: ['fizik', 'elektrik', 'saglik', 'makine'], not: 'Ortak dersler ve meslek alanları' },
  { id: 'mem', ad: 'Mesleki eğitim merkezi', kademe: 'lise', dersler: MES, once: ['isg', 'makine', 'motor', 'elektrik'], not: 'Makine kullanımı ve iş güvenliği' },
  { id: 'aol', ad: 'Açık öğretim liseleri', kademe: 'lise', dersler: [...LISE, ...MES], once: ['fizik', 'kimya', 'biyoloji', 'matematik'], not: 'Laboratuvar yerine simülasyonla çalışma' },
];
