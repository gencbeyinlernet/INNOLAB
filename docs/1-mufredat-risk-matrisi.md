# Müfredat ve risk matrisi

Bu dosya `npm run build:docs` ile `src/data/moduller.ts` verisinden üretilir.

[VARSAYIM: Yüklenen atolye.zip bir müfredat değil, donanım kataloğudur. Modüller proje tanımından, kazanımlar resmî MEB programlarından alındı.]

| Modül | Kademe ve sınıf | Risk | Simülasyon | Hedef |
| --- | --- | --- | --- | --- |
| Ekzotermik tepkime ve termal kaçak (`kim-ekzotermik`) | Lise, MTAL; 11, 12 | Kritik, can güvenliği | `deterministik_model`, `parametrik_hedef` | Dönüşüm ≥ %95 ve tepe sıcaklık < 60 °C |
| Elektrik devresi kurma (`fiz-devre`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 10 | Orta | `deterministik_model`, `parametrik_hedef` | 4 görevin tamamlanması |
| Mikroskopta hücre inceleme (`biy-hucre`) | Ortaokul, Lise; 5, 7, 9 | Düşük | `deterministik_model`, `parametrik_hedef` | Ölçüm hatası ≤ %20 ve 6 organel sorusu |
| Motor yağlama ve soğutma testi (`oto-hararet`) | MTAL; 9, 10, 11, 12 | Yüksek | `deterministik_model`, `ariza_izolasyonu` | ≥ 50 Nm yükte 82-100 °C, yağ ≥ 1,5 bar, devir sapması ≤ 100 RPM, 60 s |
| Motor sökme ve takma (`oto-montaj`) | MTAL; 9, 10, 11 | Yüksek | `durum_makinesi_prosedur`, `isg_uyum` | 11 parça sökme ve takma, en çok 3 hatalı adım |
| LiPo batarya güvenli şarj (`elk-lipo`) | MTAL, Lise; 9, 10, 11, 12 | Yüksek | `deterministik_model`, `parametrik_hedef` | Doluluk ≥ %95, tepe gerilim ≤ 4,21 V, uyarı yok |
| Robot programlama (`rob-kod`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `deterministik_model`, `ariza_izolasyonu` | 3 haritayı blok sınırı içinde çözmek |

## Ekzotermik tepkime ve termal kaçak

**Kazanımlar**

- KİM.11.1.1 (Kimya 11): Fiziksel ve kimyasal olaylardaki enerji değişimine ilişkin deney yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)
- KİM.11.1.7 (Kimya 11): Tepkime hızına etki eden faktörleri bilimsel sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ekleme hızı | 0 – 40 | 1 | %/dk |
| Soğutma suyu | 5 – 40 | 1 | °C |
| Karıştırma | 0 – 600 | 50 | dev/dk |
| Ekleme biçimi | Damla damla / Tek seferde | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| KIM-U01 | Madde birikmesi | Tepkimemiş B ≥ %25, 5 s | Yetersiz karıştırma veya düşük sıcaklık |
| KIM-U02 | Aşırı ısınma | T ≥ 60 °C, 2 s | Isı üretimi soğutmayı geçer |
| KIM-A01 | Basınç yükselmesi | P ≥ 1,35 bar, 2 s | Buhar basıncı ve gaz genleşmesi |
| KIM-K01 | Termal kaçak | T ≥ 75 °C | Arrhenius geri beslemesi |
| KIM-K02 | Aşırı basınç | P ≥ 1,60 bar | Kapalı kapta hızlı buharlaşma |

**Gerçekten farkı:** A ve B soyut maddelerdir. Miktar, oran ve eşikler gerçek bir deneye uygulanamaz.

- [VARSAYIM: Yüklenen dosya bu dersin kazanımını içermiyor; modül proje tanımından türetildi, kazanım resmî MEB programından eklendi.]
- [VARSAYIM: 60 / 75 °C ve 1,35 / 1,60 bar eşikleri eğitim modeline özeldir; laboratuvar güvenlik uzmanı doğrulamalı.]

## Elektrik devresi kurma

**Kazanımlar**

- FB.6.6.2 (Fen Bilimleri 6): Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FİZ.10.3.3 (Fizik 10): Ohm Yasası ile ilgili tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.10.3.4 (Fizik 10): Dirençlerin bağlanma türüne göre eşdeğer dirence ilişkin bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.10.3.6 (Fizik 10): Elektrik akımının oluşturabileceği tehlikelere karşı alınması gereken önlemlerle ilgili bilgi toplayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Pil gerilimi | 1.5 – 9 | 1.5 | V |
| Direnç | 5 – 100 | 5 | Ω |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| FIZ-K01 | Kısa devre | Pil akımı ≥ 5 A | Akım dirençsiz yolu izler, sigorta atar |
| FIZ-A01 | Lamba yandı | Lamba gücü ≥ 6 W | P = I²·R sınırı aşılır |

**Gerçekten farkı:** Yalnız 9 V ve altı modellenir. Şebeke gerilimiyle deney yapılmaz.

- [VARSAYIM: Pil iç direnci 0,3 Ω, lamba 10 Ω sabit kabul edildi.]

## Mikroskopta hücre inceleme

**Kazanımlar**

- FB.5.3.1 (Fen Bilimleri 5): Bitki ve hayvan hücrelerini temel kısımları ve özellikleri açısından karşılaştırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- BİY.9.2.1 (Biyoloji 9): Hücre alt birimlerini ve bu birimlerin işlevleri arasındaki ilişkileri çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Objektif | 4 – 40 | 1 | × |
| Odak | 0 – 100 | 1 | µm (bağıl) |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| BIY-A01 | Lam kırıldı | 40× objektifte kaba ayar kullanımı | Objektif preparata çarpar |
| BIY-U01 | Hatalı ölçüm | Hata > %20 | Görüş alanı büyütmeye göre yeniden hesaplanmadı |

**Gerçekten farkı:** 3B modelde renk ve boyutlar öğretim amaçlıdır, gerçek ölçekte değildir.

- [VARSAYIM: Oküler alan sayısı 18 mm alındı.]

## Motor yağlama ve soğutma testi

**Kazanımlar**

- Kazanım 7 (Araç Teknolojisi Atölyesi 9, ders bilgi formu): Üretici firma kataloglarına uygun şekilde soğutma ve yağlama sistemlerinin bakım, onarım ve kontrolünü yapar. [Kaynak](https://meslek.meb.gov.tr/upload/dbf10/motorluarac.rar)
- Kazanım 1 (Araç Teknolojisi Atölyesi 9, ders bilgi formu): İş güvenliği kurallarına uygun olarak çalışma ortamını hazırlar. [Kaynak](https://meslek.meb.gov.tr/upload/dbf10/motorluarac.rar)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Hedef devir | 850 – 5000 | 50 | RPM |
| Dinamometre yükü | 0 – 100 | 5 | Nm |
| Yağ seviyesi | 0 – 100 | 5 | % |
| Soğutma sıvısı | 0 – 100 | 5 | % |
| Radyatör fanı | Arızalı / Çalışıyor | - | - |
| Motor koruması | Kapalı / Açık | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| P0524 | Yağ basıncı düşük | P ≤ 0,8 bar ve RPM ≥ 600, 3 s | Süzgeç hava emer, yağ filmi kaybolur |
| MOT-K01 | Yatak koruması | Yatak ≥ 135 °C, koruma açık | Sınır sürtünme ısısı |
| MOT-U01 | Hararet uyarısı | T ≥ 105 °C, 3 s | Isı atımı üretimin altında |
| P0217 | Aşırı ısınma | T ≥ 115 °C, 2 s, koruma açık | Soğutma kaybı |
| MOT-H01 | Krank yatağı sardı | Hasar integrali %100 | Yatak malzemesi yumuşar |
| MOT-H02 | Kapak contası yandı | T > 118 °C, hasar integrali %100 | Isıl genleşme farkı |

**Gerçekten farkı:** Tek bir motoru temsil etmez. Gerçek bakımda üretici kılavuzu ve atölye öğretmeni esastır.

- [VARSAYIM: Yüklenen dosya bu dersin kazanımını içermiyor; modül proje tanımından türetildi, kazanım resmî MEB programından eklendi.]
- [VARSAYIM: 105 / 115 °C, 0,8 bar ve 50 °C / 15 dk soğuma değerleri eğitim modeline özeldir; alan öğretmeni doğrulamalı.]

## Motor sökme ve takma

**Kazanımlar**

- Kazanım 5 (Araç Teknolojisi Atölyesi 9, ders bilgi formu): Üretici firma kataloglarına uygun şekilde sabit motor parçalarının kontrol ve değişimini yapar. [Kaynak](https://meslek.meb.gov.tr/upload/dbf10/motorluarac.rar)
- Kazanım 8 (Araç Teknolojisi Atölyesi 9, ders bilgi formu): Üretici firma kataloglarına uygun şekilde piston-biyel ve krank mekanizmasının kontrol ve değişimini yapar. [Kaynak](https://meslek.meb.gov.tr/upload/dbf10/motorluarac.rar)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Tork anahtarı | 5 – 100 | 5 | Nm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| MNT-A01 | Yanlış sökme sırası | Bağlı parça sökülmeden zorlama | Parça çatlar |
| MNT-A02 | Yanlış takma sırası | İç parça unutulur | Yeniden sökme gerekir |
| MNT-A03 | Yanlış alet | Alet parça uyumsuzluğu | Cıvata başı yuvarlanır |
| MNT-A04 | Tork dışı sıkma | Hedef ± 5 Nm dışı | Gevşeme veya diş sıyırma |
| MNT-A05 | Eski conta | Contanın yeniden kullanımı | Sızdırmazlık kaybı |

**Gerçekten farkı:** Tork ve sıra bu sanal motora aittir. Gerçek motorda üretici kılavuzu kullanılır.

- [VARSAYIM: Yüklenen dosya bu dersin kazanımını içermiyor; modül proje tanımından türetildi, kazanım resmî MEB programından eklendi.]
- [VARSAYIM: 25 / 45 / 65 Nm tork değerleri sanal motora aittir.]

## LiPo batarya güvenli şarj

**Kazanımlar**

- Kazanım 5 (Batarya Teknolojisi 11, ders bilgi formu): Üretici firma kataloglarına uygun şekilde hibrit ve elektrik araçlarda batarya yönetim sistemlerinin çalışmasını ve özelliklerini açıklar. [Kaynak](https://meslek.meb.gov.tr/upload/dbf10/motorluarac.rar)
- Kazanım 7 (Batarya Teknolojisi 11, ders bilgi formu): Üretici firma kataloglarına uygun şekilde hibrit ve elektrik araçlarda batarya şarj yöntemlerini ve çeşitlerini açıklar. [Kaynak](https://meslek.meb.gov.tr/upload/dbf10/motorluarac.rar)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Şarj akımı | 0.5 – 6 | 0.5 | A |
| Gerilim sınırı | 4 – 4.4 | 0.05 | V |
| Ortam sıcaklığı | 10 – 40 | 1 | °C |
| Bağlantı | Doğru kutup / Ters kutup | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| ELK-K01 | Ters kutup | I ≥ 15 A | Gerilimler toplanır, sigorta atar |
| ELK-A01 | Aşırı gerilim | V ≥ 4,23 V, 3 s | Yan tepkime ısısı |
| ELK-U02 | Yüksek akım | I ≥ 3 A, 5 s | I²·R ısınması |
| ELK-U01 | Hücre ısınıyor | T ≥ 45 °C, 3 s | Isı birikimi |
| ELK-K02 | Aşırı sıcaklık | T ≥ 60 °C | Termal kaçak başlangıcı |

**Gerçekten farkı:** Gerçek batarya şarjı yalnız uygun cihazla ve öğretmen gözetiminde yapılır.

- [VARSAYIM: Hücre 2000 mAh, iç direnç 0,1 Ω, ısı katsayıları temsilidir.]

## Robot programlama

**Kazanımlar**

- BTY.5.6.2 (Bilişim Teknolojileri ve Yazılım 5): Algoritma oluşturmada test edebilme-hata ayıklayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)
- BTY.5.6.4 (Bilişim Teknolojileri ve Yazılım 5): Blok tabanlı ortamda yazılım geliştirme sürecini yönetebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| ROB-A01 | Çarpma | Önündeki kare kapalıyken ilerleme | Sensör kontrolü yok |
| ROB-K01 | Pil bitti | 120 işlem sınırı | Sonsuz veya verimsiz döngü |
| ROB-U01 | Hedefe varmadan durma | Program bitti | Eksik adım |

**Gerçekten farkı:** Gerçek robotta tekerlek kayması ve sensör gürültüsü oluşur.

- [VARSAYIM: Her kare 20 cm, pil 120 işlem kabul edildi.]
