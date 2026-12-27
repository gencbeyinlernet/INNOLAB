import type { KkdSecenek, LabModule, Kazanim, FailureMode, Alan } from '../types';

const k = (id: string, ad: string, gerekli: boolean, neden: string): KkdSecenek => ({ id, ad, gerekli, neden });
const f = (kod: string, ad: string, tetik: string, mekanizma: string): FailureMode => ({ kod, ad, tetik, mekanizma });
/** Kod ve metin, resmî program PDF'inden 27.12.2026'da okundu. Ders bilgi formlarında kod yoktur, kazanım sıra numarası yazılır. */
const resmi = (program: string, kod: string | null, metin: string, kaynak: string): Kazanim => ({ program, kod, metin, durum: 'resmi_dogrulandi', kaynak });
const MUF = (pid: number) => `https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=${pid}`;
const DBF = 'https://meslek.meb.gov.tr/upload/dbf10/motorluarac.rar';
const DOSYA = '[VARSAYIM: Yüklenen dosya bu dersin kazanımını içermiyor; modül proje tanımından türetildi, kazanım resmî MEB programından eklendi.]';

export const moduller: LabModule[] = [
  {
    id: 'kim-ekzotermik', surum: '1.0.0', ad: 'Ekzotermik tepkime ve termal kaçak', ozet: 'Bir maddeyi diğerine kontrollü ekle. Isıyı soğutma ile dengede tut, kaçağı erken yakala.',
    kademe: ['anadolu_lisesi', 'mtal'], siniflar: [11, 12], ders: 'Kimya', unite: 'Tepkimelerde enerji ve hız', konu: 'Tepkime ısısı ve hız ilişkisi',
    alan: 'kimya', risk_seviyesi: 'kritik_can_guvenligi', simulasyon_tipi: 'deterministik_model', olcme_modu: 'parametrik_hedef', gorunum: 'canli', sure_dk: 20,
    araclar: ['Ceketli cam kap', 'Damlatma hunisi', 'Karıştırıcı', 'Sıcaklık ve basınç sensörü', 'Çeker ocak', 'E-Stop'],
    kaynak_dosya_kalemleri: ['termokupl-sensoru', 'basinc-yastigi-sensoru', 'guvenlik-gozlugu', 'havalandirma-fani', 'yangin-sondurucu'],
    kazanimlar: [
      resmi('Kimya 11', 'KİM.11.1.1', 'Fiziksel ve kimyasal olaylardaki enerji değişimine ilişkin deney yapabilme', MUF(2255)),
      resmi('Kimya 11', 'KİM.11.1.7', 'Tepkime hızına etki eden faktörleri bilimsel sorgulayabilme', MUF(2255))],
    degiskenler: [
      { id: 'besleme', ad: 'Ekleme hızı', birim: '%/dk', min: 0, max: 40, adim: 1, varsayilan: 0 },
      { id: 'sogutma', ad: 'Soğutma suyu', birim: '°C', min: 5, max: 40, adim: 1, varsayilan: 20 },
      { id: 'karistirma', ad: 'Karıştırma', birim: 'dev/dk', min: 0, max: 600, adim: 50, varsayilan: 300 },
      { id: 'ekleme', ad: 'Ekleme biçimi', birim: '', min: 0, max: 1, adim: 1, varsayilan: 0, secenekler: ['Damla damla', 'Tek seferde'] },
    ],
    failure_modes: [f('KIM-U01', 'Madde birikmesi', 'Tepkimemiş B ≥ %25, 5 s', 'Yetersiz karıştırma veya düşük sıcaklık'), f('KIM-U02', 'Aşırı ısınma', 'T ≥ 60 °C, 2 s', 'Isı üretimi soğutmayı geçer'), f('KIM-A01', 'Basınç yükselmesi', 'P ≥ 1,35 bar, 2 s', 'Buhar basıncı ve gaz genleşmesi'), f('KIM-K01', 'Termal kaçak', 'T ≥ 75 °C', 'Arrhenius geri beslemesi'), f('KIM-K02', 'Aşırı basınç', 'P ≥ 1,60 bar', 'Kapalı kapta hızlı buharlaşma')],
    kkd: [k('gozluk', 'Kimyasal sıçrama gözlüğü', true, 'Sıçrayan sıvı gözde kalıcı hasar bırakabilir.'), k('eldiven', 'Kimyasala dayanıklı eldiven', true, 'Deri temasını önler.'), k('onluk', 'Uzun kollu önlük', true, 'Giysi ve deriyi korur.'), k('ceker', 'Çeker ocağı çalıştır, camı indir', true, 'Buharı uzaklaştırır, sıçramaya siper olur.'), k('kulaklik', 'Kulaklık ile müzik', false, 'Alarmı duymanı engeller.'), k('sandalet', 'Açık ayakkabı', false, 'Dökülen sıvı ayağa temas eder.')],
    gorevler: ['Ekleme hızını seç ve eklemeyi başlat.', 'Sıcaklığı 60 °C altında tut.', 'Dönüşümü %95 üstüne çıkar.', 'Grafikte ısı üretiminin ne zaman arttığını bul.'], hedef: 'Dönüşüm ≥ %95 ve tepe sıcaklık < 60 °C',
    hipotez: { id: 'h', soru: 'B maddesi tek seferde eklenirse sıcaklık nasıl değişir?', secenekler: ['Yavaşça artar, çünkü toplam ısı aynıdır', 'Hızla tırmanır, çünkü ısı üretimi soğutmayı geçer', 'Düşer, çünkü soğuk madde eklenmiştir'], dogru: 1, aciklama: 'Toplam ısı aynıdır fakat çok kısa sürede açığa çıkar.' },
    kavram_sorulari: [
      { id: 'q1', soru: 'Sıcaklık yükselince tepkime neden hızlanır?', secenekler: ['Etkin çarpışma sayısı arttığı için', 'Madde miktarı arttığı için', 'Aktivasyon enerjisi arttığı için'], dogru: 0, aciklama: 'Eşik enerjiyi aşan taneciklerin oranı artar.' },
      { id: 'q2', soru: 'Karıştırıcı kapalıyken eklemek neden tehlikelidir?', secenekler: ['Tepkime tamamen durduğu için', 'Tepkimemiş madde biriktiği için', 'Basınç sıfıra düştüğü için'], dogru: 1, aciklama: 'Biriken madde sonradan topluca tepkimeye girer.' },
      { id: 'q3', soru: 'Sıcaklık alarmında ilk doğru hamle hangisidir?', secenekler: ['Kabı elle uzaklaştırmak', 'Eklemeyi durdurmak', 'Kapağı açmak'], dogru: 1, aciklama: 'Isı kaynağı kesilir, soğutma sürer.' }],
    senaryolar: [{ id: 's1', ad: 'Zayıf soğutma', aciklama: 'Soğutma suyu ılık. Hedefe yine de güvenle ulaş.', degerler: { sogutma: 32 } }, { id: 's2', ad: 'Duran karıştırıcı', aciklama: 'Karıştırıcı kapalı devralındı. Arızayı bul.', degerler: { karistirma: 0, besleme: 6 } }],
    gercek_fark: 'A ve B soyut maddelerdir. Miktar, oran ve eşikler gerçek bir deneye uygulanamaz.',
    varsayimlar: [DOSYA, '[VARSAYIM: 60 / 75 °C ve 1,35 / 1,60 bar eşikleri eğitim modeline özeldir; laboratuvar güvenlik uzmanı doğrulamalı.]'],
  },
  {
    id: 'fiz-devre', surum: '1.0.0', ad: 'Elektrik devresi kurma', ozet: 'Tahtaya eleman yerleştir, akımı ölç. Seri ve paralel bağlamayı lamba sökerek sına.',
    kademe: ['ortaokul', 'anadolu_lisesi', 'mtal'], siniflar: [6, 7, 8, 9, 10], ders: 'Fen Bilimleri / Fizik', unite: 'Elektrik', konu: 'Seri ve paralel bağlama, Ohm yasası',
    alan: 'fizik', risk_seviyesi: 'orta', simulasyon_tipi: 'deterministik_model', olcme_modu: 'parametrik_hedef', gorunum: 'devre', sure_dk: 20,
    araclar: ['Pil', 'Direnç', 'Lamba', 'Anahtar', 'Ampermetre', 'Sigorta'], kaynak_dosya_kalemleri: ['multimetre', 'direnc-seti', 'breadboard-buyuk', 'lab-guc-kaynagi', 'akim-sensoru-acs712'],
    kazanimlar: [
      resmi('Fen Bilimleri 6', 'FB.6.6.2', 'Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme', MUF(2334)),
      resmi('Fizik 10', 'FİZ.10.3.3', 'Ohm Yasası ile ilgili tümevarımsal akıl yürütebilme', MUF(2254)),
      resmi('Fizik 10', 'FİZ.10.3.4', 'Dirençlerin bağlanma türüne göre eşdeğer dirence ilişkin bilimsel çıkarım yapabilme', MUF(2254)),
      resmi('Fizik 10', 'FİZ.10.3.6', 'Elektrik akımının oluşturabileceği tehlikelere karşı alınması gereken önlemlerle ilgili bilgi toplayabilme', MUF(2254))],
    degiskenler: [{ id: 'gerilim', ad: 'Pil gerilimi', birim: 'V', min: 1.5, max: 9, adim: 1.5, varsayilan: 4.5 }, { id: 'direnc', ad: 'Direnç', birim: 'Ω', min: 5, max: 100, adim: 5, varsayilan: 20 }],
    failure_modes: [f('FIZ-K01', 'Kısa devre', 'Pil akımı ≥ 5 A', 'Akım dirençsiz yolu izler, sigorta atar'), f('FIZ-A01', 'Lamba yandı', 'Lamba gücü ≥ 6 W', 'P = I²·R sınırı aşılır')],
    kkd: [k('kuru', 'Eller kuru, yüzey kuru', true, 'Islak deri vücut direncini düşürür.'), k('kapali', 'Devreyi enerjisizken kur', true, 'Kurarken kısa devre ve kıvılcım riskini önler.'), k('sigorta', 'Sigortayı kontrol et', true, 'Aşırı akımda devreyi keser.'), k('kopru', 'Sigortayı telle köprüle', false, 'Korumayı devre dışı bırakır, yangın çıkarır.'), k('priz', 'Prizden doğrudan besle', false, '230 V öldürücüdür. Yalnız pil kullanılır.')],
    gorevler: ['Anahtar ve ampermetreyle kapalı devre kur.', 'İki lambayı seri bağla.', 'İki lambayı paralel bağla.', 'Bilinmeyen direnci ölçerek bul.'], hedef: '4 görevin tamamlanması',
    hipotez: { id: 'h', soru: 'Paralel bağlı iki lambadan biri sökülürse diğeri ne olur?', secenekler: ['Söner', 'Yanmaya devam eder', 'Daha sönük yanar'], dogru: 1, aciklama: 'Her kolun kendi kapalı yolu vardır.' },
    kavram_sorulari: [
      { id: 'q1', soru: 'Gerilim sabitken direnç iki katına çıkarsa akım ne olur?', secenekler: ['İki katına çıkar', 'Yarıya iner', 'Değişmez'], dogru: 1, aciklama: 'I = V / R' },
      { id: 'q2', soru: 'Ampermetre devreye nasıl bağlanır?', secenekler: ['Seri', 'Paralel', 'Pilin iki ucuna doğrudan'], dogru: 0, aciklama: 'Ölçülecek akım ampermetrenin içinden geçmelidir.' },
      { id: 'q3', soru: 'Kısa devrede akım neden çok büyür?', secenekler: ['Gerilim arttığı için', 'Yolun direnci çok küçüldüğü için', 'Pil şarj olduğu için'], dogru: 1, aciklama: 'Akımı yalnız pilin iç direnci sınırlar.' }],
    senaryolar: [], gercek_fark: 'Yalnız 9 V ve altı modellenir. Şebeke gerilimiyle deney yapılmaz.', varsayimlar: ['[VARSAYIM: Pil iç direnci 0,3 Ω, lamba 10 Ω sabit kabul edildi.]'],
  },
  {
    id: 'biy-hucre', surum: '1.0.0', ad: 'Mikroskopta hücre inceleme', ozet: 'Preparatı odakla, hücre boyunu ölç. Sonra 3B hücrede organelleri görevlerinden tanı.',
    kademe: ['ortaokul', 'anadolu_lisesi'], siniflar: [5, 7, 9], ders: 'Fen Bilimleri / Biyoloji', unite: 'Hücre', konu: 'Bitki ve hayvan hücresi, organeller',
    alan: 'biyoloji', risk_seviyesi: 'dusuk', simulasyon_tipi: 'deterministik_model', olcme_modu: 'parametrik_hedef', gorunum: 'hucre', sure_dk: 20,
    araclar: ['Işık mikroskobu', 'Hazır preparat', '3B hücre modeli'], kaynak_dosya_kalemleri: ['usb-mikroskop', 'usb-mikroskop-kamerasi'],
    kazanimlar: [
      resmi('Fen Bilimleri 5', 'FB.5.3.1', 'Bitki ve hayvan hücrelerini temel kısımları ve özellikleri açısından karşılaştırabilme', MUF(2334)),
      resmi('Biyoloji 9', 'BİY.9.2.1', 'Hücre alt birimlerini ve bu birimlerin işlevleri arasındaki ilişkileri çözümleyebilme', MUF(2250))],
    degiskenler: [{ id: 'objektif', ad: 'Objektif', birim: '×', min: 4, max: 40, adim: 1, varsayilan: 4 }, { id: 'odak', ad: 'Odak', birim: 'µm (bağıl)', min: 0, max: 100, adim: 1, varsayilan: 10 }],
    failure_modes: [f('BIY-A01', 'Lam kırıldı', '40× objektifte kaba ayar kullanımı', 'Objektif preparata çarpar'), f('BIY-U01', 'Hatalı ölçüm', 'Hata > %20', 'Görüş alanı büyütmeye göre yeniden hesaplanmadı')],
    kkd: [k('kablo', 'Mikroskobu iki elle taşı', true, 'Düşmeyi önler.'), k('kucuk', 'En küçük objektifle başla', true, 'Preparatı bulmayı kolaylaştırır, lamı korur.'), k('lam', 'Lam kenarlarını kontrol et', true, 'Kırık cam eli keser.'), k('gunes', 'Aynayı doğrudan güneşe çevir', false, 'Göze kalıcı zarar verir.')],
    gorevler: ['4× ile netle, sonra 10×’e geç.', 'Görüş alanına sığan hücreleri say ve boyunu hesapla.', 'Organelleri görevlerinden bul.'], hedef: 'Ölçüm hatası ≤ %20 ve 6 organel sorusu',
    hipotez: { id: 'h', soru: 'Büyütme artınca görüş alanı nasıl değişir?', secenekler: ['Büyür', 'Küçülür', 'Değişmez'], dogru: 1, aciklama: 'Görüş alanı = alan sayısı / objektif büyütmesi' },
    kavram_sorulari: [
      { id: 'q1', soru: 'Hayvan hücresinde bulunmayan yapı hangisidir?', secenekler: ['Mitokondri', 'Hücre duvarı', 'Çekirdek'], dogru: 1, aciklama: 'Hücre duvarı bitki hücresindedir.' },
      { id: 'q2', soru: 'Görüş alanı 1,8 mm, yan yana 9 hücre sayıldı. Bir hücre kaç µm’dir?', secenekler: ['20', '200', '2000'], dogru: 1, aciklama: '1800 µm / 9 = 200 µm' },
      { id: 'q3', soru: '40× objektifte hangi ayar kullanılır?', secenekler: ['İnce ayar', 'Kaba ayar', 'İkisi birden'], dogru: 0, aciklama: 'Kaba ayar objektifi lama çarptırır.' }],
    senaryolar: [], gercek_fark: '3B modelde renk ve boyutlar öğretim amaçlıdır, gerçek ölçekte değildir.', varsayimlar: ['[VARSAYIM: Oküler alan sayısı 18 mm alındı.]'],
  },
  {
    id: 'oto-hararet', surum: '1.0.0', ad: 'Motor yağlama ve soğutma testi', ozet: 'Motoru dinamometrede çalıştır. Yağı ve soğutmayı boz, telemetriden arızayı teşhis et.',
    kademe: ['mtal'], siniflar: [9, 10, 11, 12], ders: 'Motorlu Araçlar Teknolojisi', unite: 'Motor bakım ve onarım', konu: 'Yağlama ve soğutma sistemleri',
    alan: 'motor_otomotiv', risk_seviyesi: 'yuksek', simulasyon_tipi: 'deterministik_model', olcme_modu: 'ariza_izolasyonu', gorunum: 'canli', sure_dk: 25,
    araclar: ['Motor test standı', 'Dinamometre', 'Yağ basınç göstergesi', 'Sıcaklık sensörü', 'LOTO kilidi ve etiketi'],
    kaynak_dosya_kalemleri: ['can-bus-modulu', 'termokupl-sensoru', 'endustriyel-basinc-transduseri', 'yangin-sondurucu'],
    kazanimlar: [
      resmi('Araç Teknolojisi Atölyesi 9, ders bilgi formu', 'Kazanım 7', 'Üretici firma kataloglarına uygun şekilde soğutma ve yağlama sistemlerinin bakım, onarım ve kontrolünü yapar.', DBF),
      resmi('Araç Teknolojisi Atölyesi 9, ders bilgi formu', 'Kazanım 1', 'İş güvenliği kurallarına uygun olarak çalışma ortamını hazırlar.', DBF)],
    degiskenler: [
      { id: 'devir', ad: 'Hedef devir', birim: 'RPM', min: 850, max: 5000, adim: 50, varsayilan: 850 },
      { id: 'yuk', ad: 'Dinamometre yükü', birim: 'Nm', min: 0, max: 100, adim: 5, varsayilan: 0 },
      { id: 'yag', ad: 'Yağ seviyesi', birim: '%', min: 0, max: 100, adim: 5, varsayilan: 90 },
      { id: 'sogutma_sivisi', ad: 'Soğutma sıvısı', birim: '%', min: 0, max: 100, adim: 5, varsayilan: 95 },
      { id: 'fan', ad: 'Radyatör fanı', birim: '', min: 0, max: 1, adim: 1, varsayilan: 1, secenekler: ['Arızalı', 'Çalışıyor'] },
      { id: 'koruma', ad: 'Motor koruması', birim: '', min: 0, max: 1, adim: 1, varsayilan: 1, secenekler: ['Kapalı', 'Açık'] },
    ],
    failure_modes: [f('P0524', 'Yağ basıncı düşük', 'P ≤ 0,8 bar ve RPM ≥ 600, 3 s', 'Süzgeç hava emer, yağ filmi kaybolur'), f('MOT-K01', 'Yatak koruması', 'Yatak ≥ 135 °C, koruma açık', 'Sınır sürtünme ısısı'), f('MOT-U01', 'Hararet uyarısı', 'T ≥ 105 °C, 3 s', 'Isı atımı üretimin altında'), f('P0217', 'Aşırı ısınma', 'T ≥ 115 °C, 2 s, koruma açık', 'Soğutma kaybı'), f('MOT-H01', 'Krank yatağı sardı', 'Hasar integrali %100', 'Yatak malzemesi yumuşar'), f('MOT-H02', 'Kapak contası yandı', 'T > 118 °C, hasar integrali %100', 'Isıl genleşme farkı')],
    kkd: [k('gozluk', 'Koruyucu gözlük', true, 'Sıvı ve parça fırlamasına karşı korur.'), k('kulak', 'Kulak koruyucu', true, 'Test standı gürültüsü işitmeye zarar verir.'), k('takoz', 'Takoz ve el freni', true, 'Motor standının hareketini önler.'), k('egzoz', 'Egzoz tahliyesini bağla', true, 'Karbonmonoksit zehirlenmesini önler.'), k('loto', 'LOTO kilidi ve etiketini hazırla', true, 'Bakım sırasında motorun çalıştırılmasını engeller.'), k('bol', 'Bol kollu iş giysisi', false, 'Dönen kayışa kapılır.'), k('sicak', 'Sıcakken radyatör kapağını aç', false, 'Basınçlı sıcak sıvı haşlar.')],
    gorevler: ['Motoru en az 50 Nm yükte çalıştır.', 'Soğutma sıvısını 82-100 °C bandına getir ve 60 s tut.', 'Yağ basıncını 1,5 bar üstünde tut.', 'Arıza olursa durdur, LOTO uygula, soğumayı bekle.'], hedef: '≥ 50 Nm yükte 82-100 °C, yağ ≥ 1,5 bar, devir sapması ≤ 100 RPM, 60 s',
    hipotez: { id: 'h', soru: 'Motor yağsız çalışırsa ilk hangi gösterge bozulur?', secenekler: ['Soğutma suyu sıcaklığı', 'Yağ basıncı', 'Akü gerilimi'], dogru: 1, aciklama: 'Basınç saniyeler içinde düşer, sıcaklık sonra artar.' },
    kavram_sorulari: [
      { id: 'q1', soru: 'Yağ filmi kaybolunca devir neden düşer?', secenekler: ['Sürtünme torku arttığı için', 'Yakıt bittiği için', 'Fan durduğu için'], dogru: 0, aciklama: 'Üretilen torkun bir bölümü sürtünmeye gider.' },
      { id: 'q2', soru: 'Hararet yapan motorda radyatör kapağı ne zaman açılır?', secenekler: ['Hemen', 'Sıvı 50 °C altına inince', 'Motor rölantideyken'], dogru: 1, aciklama: 'Sıcak sistem basınçlıdır.' },
      { id: 'q3', soru: 'LOTO neden uygulanır?', secenekler: ['Motoru hızlı soğutmak için', 'Bakımda beklenmedik çalışmayı önlemek için', 'Yağ seviyesini ölçmek için'], dogru: 1, aciklama: 'Enerji kaynağı kilitlenir ve etiketlenir.' }],
    senaryolar: [{ id: 's1', ad: 'Yağ kaçağı', aciklama: 'Motor düşük yağla devralındı. Arızayı izole et.', degerler: { yag: 10 } }, { id: 's2', ad: 'Eksik soğutma sıvısı', aciklama: 'Sıcaklık eğrisinden arızayı teşhis et.', degerler: { sogutma_sivisi: 20 } }, { id: 's3', ad: 'Fan arızası', aciklama: 'Yük altında harareti çöz.', degerler: { fan: 0, yuk: 80 } }],
    gercek_fark: 'Tek bir motoru temsil etmez. Gerçek bakımda üretici kılavuzu ve atölye öğretmeni esastır.',
    varsayimlar: [DOSYA, '[VARSAYIM: 105 / 115 °C, 0,8 bar ve 50 °C / 15 dk soğuma değerleri eğitim modeline özeldir; alan öğretmeni doğrulamalı.]'],
  },
  {
    id: 'oto-montaj', surum: '1.0.0', ad: 'Motor sökme ve takma', ozet: '11 parçayı doğru sırada, doğru aletle sök ve torkunda geri tak.',
    kademe: ['mtal'], siniflar: [9, 10, 11], ders: 'Motorlu Araçlar Teknolojisi', unite: 'Motor mekaniği', konu: 'Motor parçaları, sökme ve takma sırası',
    alan: 'motor_otomotiv', risk_seviyesi: 'yuksek', simulasyon_tipi: 'durum_makinesi_prosedur', olcme_modu: 'isg_uyum', gorunum: 'montaj', sure_dk: 30,
    araclar: ['Lokma takımı', 'Buji lokması', 'Triger gergi anahtarı', 'Tork anahtarı'], kaynak_dosya_kalemleri: ['el-aletleri-seti', 'vida-civata-seti', 'is-eldiveni', 'organizer-kutusu'],
    kazanimlar: [
      resmi('Araç Teknolojisi Atölyesi 9, ders bilgi formu', 'Kazanım 5', 'Üretici firma kataloglarına uygun şekilde sabit motor parçalarının kontrol ve değişimini yapar.', DBF),
      resmi('Araç Teknolojisi Atölyesi 9, ders bilgi formu', 'Kazanım 8', 'Üretici firma kataloglarına uygun şekilde piston-biyel ve krank mekanizmasının kontrol ve değişimini yapar.', DBF)],
    degiskenler: [{ id: 'tork', ad: 'Tork anahtarı', birim: 'Nm', min: 5, max: 100, adim: 5, varsayilan: 20 }],
    failure_modes: [f('MNT-A01', 'Yanlış sökme sırası', 'Bağlı parça sökülmeden zorlama', 'Parça çatlar'), f('MNT-A02', 'Yanlış takma sırası', 'İç parça unutulur', 'Yeniden sökme gerekir'), f('MNT-A03', 'Yanlış alet', 'Alet parça uyumsuzluğu', 'Cıvata başı yuvarlanır'), f('MNT-A04', 'Tork dışı sıkma', 'Hedef ± 5 Nm dışı', 'Gevşeme veya diş sıyırma'), f('MNT-A05', 'Eski conta', 'Contanın yeniden kullanımı', 'Sızdırmazlık kaybı')],
    kkd: [k('loto', 'Aküyü ayır, LOTO uygula', true, 'Marşın dönmesini önler.'), k('sogu', 'Motorun soğuduğunu ölç', true, 'Yanığı önler.'), k('yag', 'Yağı ve sıvıyı atık kabına boşalt', true, 'Kaymayı ve çevre kirliliğini önler.'), k('eldiven', 'İş eldiveni ve gözlük', true, 'Kesik ve sıçramaya karşı korur.'), k('yuzuk', 'Yüzük ve kolye takılı kalsın', false, 'Parçaya takılır, kısa devre yapabilir.')],
    gorevler: ['Bütün parçaları sırasıyla sök.', 'Doğru aleti seç.', 'Yeni contayla geri tak.', 'Kritik cıvataları torkunda sık.'], hedef: '11 parça sökme ve takma, en çok 3 hatalı adım',
    hipotez: { id: 'h', soru: 'Silindir kapağını sökmeden pistonu yukarıdan çıkarabilir misin?', secenekler: ['Evet, karterden itilir', 'Hayır, kapak ve conta yolu kapatır', 'Evet, bujiler sökülünce çıkar'], dogru: 1, aciklama: 'Piston bu motorda yukarıdan, kapak alındıktan sonra çıkar.' },
    kavram_sorulari: [
      { id: 'q1', soru: 'Doğrusal hareketi dönmeye çeviren parça hangisidir?', secenekler: ['Eksantrik mili', 'Krank mili', 'Su pompası'], dogru: 1, aciklama: 'Biyel aracılığıyla döner.' },
      { id: 'q2', soru: 'Kapak contası neden yenilenir?', secenekler: ['Rengi solduğu için', 'Bir kez ezildiği için', 'Hafif olduğu için'], dogru: 1, aciklama: 'Ezilen conta tekrar sızdırmaz.' },
      { id: 'q3', soru: 'Cıvata hedef torkun çok üstünde sıkılırsa ne olur?', secenekler: ['Daha güvenli olur', 'Uzar veya diş sıyırır', 'Hiçbir şey olmaz'], dogru: 1, aciklama: 'Akma sınırı aşılır.' }],
    senaryolar: [], gercek_fark: 'Tork ve sıra bu sanal motora aittir. Gerçek motorda üretici kılavuzu kullanılır.', varsayimlar: [DOSYA, '[VARSAYIM: 25 / 45 / 65 Nm tork değerleri sanal motora aittir.]'],
  },
  {
    id: 'elk-lipo', surum: '1.0.0', ad: 'LiPo batarya güvenli şarj', ozet: 'Akımı ve gerilim sınırını ayarla. Ters kutup ve aşırı şarjın telemetrisini gör.',
    kademe: ['mtal', 'anadolu_lisesi'], siniflar: [9, 10, 11, 12], ders: 'Batarya Teknolojisi / Elektrik-Elektronik', unite: 'Enerji depolama ve ölçme', konu: 'CC/CV şarj, akım ve ısı ilişkisi',
    alan: 'elektrik_elektronik', risk_seviyesi: 'yuksek', simulasyon_tipi: 'deterministik_model', olcme_modu: 'parametrik_hedef', gorunum: 'canli', sure_dk: 15,
    araclar: ['LiPo hücre', 'Dengeli şarj cihazı', 'Multimetre', 'Yangına dayanıklı çanta'], kaynak_dosya_kalemleri: ['yedek-batarya-lipo', 'lipo-charger', 'lipo-guvenlik-cantasi', 'multimetre'],
    kazanimlar: [
      resmi('Batarya Teknolojisi 11, ders bilgi formu', 'Kazanım 5', 'Üretici firma kataloglarına uygun şekilde hibrit ve elektrik araçlarda batarya yönetim sistemlerinin çalışmasını ve özelliklerini açıklar.', DBF),
      resmi('Batarya Teknolojisi 11, ders bilgi formu', 'Kazanım 7', 'Üretici firma kataloglarına uygun şekilde hibrit ve elektrik araçlarda batarya şarj yöntemlerini ve çeşitlerini açıklar.', DBF)],
    degiskenler: [
      { id: 'akim', ad: 'Şarj akımı', birim: 'A', min: 0.5, max: 6, adim: 0.5, varsayilan: 1 },
      { id: 'vmax', ad: 'Gerilim sınırı', birim: 'V', min: 4, max: 4.4, adim: 0.05, varsayilan: 4.1 },
      { id: 'ortam', ad: 'Ortam sıcaklığı', birim: '°C', min: 10, max: 40, adim: 1, varsayilan: 22 },
      { id: 'kutup', ad: 'Bağlantı', birim: '', min: 0, max: 1, adim: 1, varsayilan: 0, secenekler: ['Doğru kutup', 'Ters kutup'] }],
    failure_modes: [f('ELK-K01', 'Ters kutup', 'I ≥ 15 A', 'Gerilimler toplanır, sigorta atar'), f('ELK-A01', 'Aşırı gerilim', 'V ≥ 4,23 V, 3 s', 'Yan tepkime ısısı'), f('ELK-U02', 'Yüksek akım', 'I ≥ 3 A, 5 s', 'I²·R ısınması'), f('ELK-U01', 'Hücre ısınıyor', 'T ≥ 45 °C, 3 s', 'Isı birikimi'), f('ELK-K02', 'Aşırı sıcaklık', 'T ≥ 60 °C', 'Termal kaçak başlangıcı')],
    kkd: [k('canta', 'Yangına dayanıklı çanta kullan', true, 'Olası alevi sınırlar.'), k('gozlem', 'Şarjı gözetimsiz bırakma', true, 'Şişme ve ısınma erken fark edilir.'), k('kutup', 'Kutupları multimetreyle ölç', true, 'Ters bağlantıyı önler.'), k('sis', 'Şişmiş hücreyi kullanmayı dene', false, 'Şişme, iç hasar belirtisidir.'), k('yatak', 'Yatak üstünde şarj et', false, 'Yanıcı yüzey yangını büyütür.')],
    gorevler: ['Akımı 1C sınırında seç.', 'Gerilim sınırını doğru ayarla.', 'Uyarı almadan %95 doluluğa ulaş.'], hedef: 'Doluluk ≥ %95, tepe gerilim ≤ 4,21 V, uyarı yok',
    hipotez: { id: 'h', soru: 'Şarj akımı iki katına çıkarsa hücredeki I²·R ısısı kaç kat olur?', secenekler: ['2 kat', '4 kat', 'Değişmez'], dogru: 1, aciklama: 'Isı gücü akımın karesiyle artar.' },
    kavram_sorulari: [
      { id: 'q1', soru: '2000 mAh hücrede 1C akım kaç amperdir?', secenekler: ['0,2 A', '2 A', '20 A'], dogru: 1, aciklama: '1C = kapasite / 1 saat' },
      { id: 'q2', soru: 'CV aşamasında akım neden azalır?', secenekler: ['Hücre gerilimi sınıra yaklaştığı için', 'Kablo soğuduğu için', 'Kapasite küçüldüğü için'], dogru: 0, aciklama: 'Kaynakla hücre arasındaki gerilim farkı küçülür.' },
      { id: 'q3', soru: 'Şişmiş LiPo ne yapılır?', secenekler: ['Delinir', 'Yavaş şarj edilir', 'Kullanılmaz, atık prosedürü uygulanır'], dogru: 2, aciklama: 'İç hasar vardır, yangın riski taşır.' }],
    senaryolar: [{ id: 's1', ad: 'Yanlış profil', aciklama: 'Cihaz 4,35 V profilinde bırakılmış.', degerler: { vmax: 4.35 } }, { id: 's2', ad: 'Sıcak ortam', aciklama: 'Atölye 38 °C. Güvenli akımı bul.', degerler: { ortam: 38 } }],
    gercek_fark: 'Gerçek batarya şarjı yalnız uygun cihazla ve öğretmen gözetiminde yapılır.', varsayimlar: ['[VARSAYIM: Hücre 2000 mAh, iç direnç 0,1 Ω, ısı katsayıları temsilidir.]'],
  },
  {
    id: 'rob-kod', surum: '1.0.0', ad: 'Robot programlama', ozet: 'Bloklarla robotu hedefe götür. Programın Python karşılığını yanında gör.',
    kademe: ['ortaokul', 'anadolu_lisesi', 'mtal'], siniflar: [5, 6, 7, 8, 9], ders: 'Bilişim Teknolojileri ve Yazılım', unite: 'Algoritma ve robotik', konu: 'Döngü, koşul ve sensör',
    alan: 'robotik_mcu', risk_seviyesi: 'dusuk', simulasyon_tipi: 'deterministik_model', olcme_modu: 'ariza_izolasyonu', gorunum: 'robot', sure_dk: 25,
    araclar: ['Tekerlekli robot', 'Ultrasonik mesafe sensörü', 'Blok editörü'], kaynak_dosya_kalemleri: ['mbot2', 'line-follower-robot-kit', 'arduino-full-set', 'robot-test-alani-halisi'],
    kazanimlar: [
      resmi('Bilişim Teknolojileri ve Yazılım 5', 'BTY.5.6.2', 'Algoritma oluşturmada test edebilme-hata ayıklayabilme', MUF(2024)),
      resmi('Bilişim Teknolojileri ve Yazılım 5', 'BTY.5.6.4', 'Blok tabanlı ortamda yazılım geliştirme sürecini yönetebilme', MUF(2024))],
    degiskenler: [],
    failure_modes: [f('ROB-A01', 'Çarpma', 'Önündeki kare kapalıyken ilerleme', 'Sensör kontrolü yok'), f('ROB-K01', 'Pil bitti', '120 işlem sınırı', 'Sonsuz veya verimsiz döngü'), f('ROB-U01', 'Hedefe varmadan durma', 'Program bitti', 'Eksik adım')],
    kkd: [k('alan', 'Test alanını boşalt', true, 'Robot ayağa veya eşyaya çarpmaz.'), k('zemin', 'Robotu yerde test et', true, 'Masadan düşmesini önler.'), k('durdur', 'Durdurma düğmesinin yerini öğren', true, 'Beklenmedik harekette hemen durdurulur.'), k('sarj', 'Şarj olurken çalıştır', false, 'Kablo dolanır, batarya ısınır.')],
    gorevler: ['Koridoru döngüyle geç.', 'Merdiven desenini bul.', 'Sensörle labirenti çöz.'], hedef: '3 haritayı blok sınırı içinde çözmek',
    hipotez: { id: 'h', soru: 'Aynı hareket 6 kez gerekiyorsa en kısa program hangisidir?', secenekler: ['6 ayrı ileri bloğu', 'Tekrarla 6 içinde 1 ileri', '3 ileri, 3 dön'], dogru: 1, aciklama: 'Döngü tekrar eden deseni tek yerde tanımlar.' },
    kavram_sorulari: [
      { id: 'q1', soru: 'Robot duvara çarpıyorsa programa ne eklenmelidir?', secenekler: ['Mesafe koşulu', 'Daha uzun döngü', 'Daha büyük pil'], dogru: 0, aciklama: 'Karar sensör verisiyle verilir.' },
      { id: 'q2', soru: 'Bitiş koşulu hiç sağlanmayan döngü ne yapar?', secenekler: ['Hemen durur', 'Sonsuza dek sürer', 'Hata verip düzelir'], dogru: 1, aciklama: 'Robotta pil bitene kadar sürer.' },
      { id: 'q3', soru: 'Hata ayıklamada ilk adım hangisidir?', secenekler: ['Tüm programı silmek', 'Hatanın oluştuğu bloğu bulmak', 'Rastgele blok eklemek'], dogru: 1, aciklama: 'İzleme ile sorunlu adım bulunur.' }],
    senaryolar: [], gercek_fark: 'Gerçek robotta tekerlek kayması ve sensör gürültüsü oluşur.', varsayimlar: ['[VARSAYIM: Her kare 20 cm, pil 120 işlem kabul edildi.]'],
  },
];
export const modul = (id: string) => moduller.find((m) => m.id === id);

export const alanAdi: Record<Alan, string> = { kimya: 'Kimya', fizik: 'Fizik', biyoloji: 'Biyoloji', motor_otomotiv: 'Motor ve otomotiv', elektrik_elektronik: 'Elektrik-elektronik', robotik_mcu: 'Robotik ve kodlama', yazilim_ag: 'Yazılım ve ağ', isg_ortak: 'İSG' };
export const riskAdi = { dusuk: 'Düşük risk', orta: 'Orta risk', yuksek: 'Yüksek risk', kritik_can_guvenligi: 'Can güvenliği' } as const;
export const kademeAdi = { ortaokul: 'Ortaokul', anadolu_lisesi: 'Lise', mtal: 'Meslek lisesi' } as const;

/** Yol haritası: henüz simülasyonu olmayan atölyeler. Arayüzde "planlandı" diye gösterilir, açılmaz. */
export const planlanan: { ad: string; konular: string[] }[] = [
  { ad: 'Makine ve üretim', konular: ['Teknik resim', 'Torna', 'Freze', 'CNC', 'Kaynak', 'Dişliler'] },
  { ad: 'İnşaat ve mimarlık', konular: ['Betonarme', 'Kolon ve kiriş', 'Çatı', '3B bina', 'Yapı statiği'] },
  { ad: 'Matematik', konular: ['Fonksiyon grafikleri', '3B geometri', 'Olasılık', 'Veri analizi'] },
  { ad: 'Coğrafya ve yer bilimleri', konular: ['Deprem', 'Volkanizma', 'İklim', 'Erozyon', 'Harita ve ölçek'] },
  { ad: 'Görsel sanatlar', konular: ['Perspektif', 'Renk teorisi', '3B modelleme', 'Animasyon'] },
  { ad: 'Diğer meslek atölyeleri', konular: ['Gastronomi', 'Tekstil', 'Mobilya', 'Tarım', 'Sağlık', 'Güzellik', 'Turizm'] },
];
