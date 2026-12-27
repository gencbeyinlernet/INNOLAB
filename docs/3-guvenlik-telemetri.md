# Güvenlik ve telemetri motoru

Kural tabloları `npm run build:docs` ile koddan üretilir. Eşikler sanal modele özeldir, gerçek laboratuvar talimatı değildir.

## Akış

1. Fizik modeli sabit adımla hesaplar. Rastgele sayı ve yapay zekâ kullanılmaz.
2. Her kural eşik, bekleme süresi, ek koşul ve geri dönüş değeriyle sınanır.
3. Uyarıda durum `telemetry_spike` olur, deney sürer ve grafik kırmızı çerçeve alır.
4. Kritik olayda durum `safe_containment` olur. 5 s sonra `soguma_kilidi` başlar.
5. Öğrenci neden, mekanizma ve doğru sırayı okur. Koşullar sağlanmadan kilit açılmaz.

## Kimya: ekzotermik kaçak

| Kod | Olay | Koşul | Süre | Yeniden kurulma | Tepki |
| --- | --- | --- | --- | --- | --- |
| KIM-U01 | Tepkimemiş madde birikiyor | birikme >= 25 % | 5 s | 15 % | Uyar, çalışmaya devam et |
| KIM-U02 | Sıcaklık güvenli bandı aştı | sicaklik >= 60 °C | 2 s | 50 °C | Uyar, çalışmaya devam et |
| KIM-A01 | Kap basıncı yükseliyor | basinc >= 1.35 bar | 2 s | 1.25 bar | Uyar, çalışmaya devam et |
| KIM-K01 | Ekzotermik kaçak | sicaklik >= 75 °C | 0 s | 40 °C | E-Stop, çeker ocak %100, camı indir |
| KIM-K02 | Aşırı basınç, tahliye açıldı | basinc >= 1.6 bar | 0 s | 1.1 bar | E-Stop, çeker ocak %100, camı indir |

**Kilit:** Kap 40 °C ve 1,10 bar altına inmeli, en az 3 dk beklenmeli.

## Motor: yağsız çalışma ve soğutma kaybı

| Kod | Olay | Koşul | Süre | Yeniden kurulma | Tepki |
| --- | --- | --- | --- | --- | --- |
| P0524 | Motor yağ basıncı çok düşük | yag_basinci <= 0.8 bar ve rpm >= 600 | 3 s | 1 bar | Uyar, çalışmaya devam et |
| MOT-K01 | Yatak sıcaklığı koruması | yatak_sicakligi >= 135 °C ve koruma >= 1 | 0 s | 90 °C | Koruma durdurması |
| MOT-U01 | Hararet yükseliyor | sogutma_sicakligi >= 105 °C | 3 s | 98 °C | Uyar, çalışmaya devam et |
| P0217 | Motor aşırı ısındı, koruma durdurdu | sogutma_sicakligi >= 115 °C ve koruma >= 1 | 2 s | 90 °C | Koruma durdurması |
| MOT-H01 | Krank yatağı sardı | yatak_hasari >= 100 % | 0 s | -1 % | Hasar kaydı ve durdurma |
| MOT-H02 | Silindir kapak contası yandı | conta_hasari >= 100 % | 0 s | -1 % | Hasar kaydı ve durdurma |

**Kilit:** Motor durmalı, soğutma sıvısı 50 °C altına inmeli, en az 15 dk beklenmeli.

## LiPo batarya

| Kod | Olay | Koşul | Süre | Yeniden kurulma | Tepki |
| --- | --- | --- | --- | --- | --- |
| ELK-K01 | Ters kutup, sigorta attı | akim >= 15 A | 0 s | 0 A | E-Stop |
| ELK-A01 | Hücre gerilimi sınırı aştı | gerilim >= 4.23 V | 3 s | 4.2 V | Uyar, çalışmaya devam et |
| ELK-U02 | Şarj akımı 1,5C sınırını aştı | akim >= 3 A | 5 s | 2 A | Uyar, çalışmaya devam et |
| ELK-U01 | Hücre ısınıyor | hucre_sicakligi >= 45 °C | 3 s | 40 °C | Uyar, çalışmaya devam et |
| ELK-K02 | Aşırı sıcaklık, şarj kesildi | hucre_sicakligi >= 60 °C | 0 s | 35 °C | Koruma durdurması |

**Kilit:** Hücre 35 °C altına inmeli, en az 10 dk gözlenmeli.

## Motorda LOTO sırası

Kontağı kapat, anahtarı al, kilitle ve etiketle, marşa basarak enerjinin kesildiğini doğrula. Sıra yanlışsa adım kabul edilmez ve günlüğe yazılır.
