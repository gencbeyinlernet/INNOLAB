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
| Eğik düzlem ve sürtünme (`fiz-egik`) | Ortaokul, Lise, MTAL; 7, 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Eğik atış (`fiz-atis`) | Lise, MTAL; 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Sarkaç ve enerji dönüşümü (`fiz-sarkac`) | Ortaokul, Lise, MTAL; 7, 10, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Ses dalgası ve sonar (`fen-ses`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Merceklerde görüntü (`fiz-mercek`) | Ortaokul, Lise, MTAL; 7, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Işıkta girişim (`fiz-girisim`) | Lise, MTAL; 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Jeneratör ve indüksiyon (`fiz-induksiyon`) | Ortaokul, Lise, MTAL; 8, 11, 12 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Fotoelektrik olay (`fiz-fotoelektrik`) | Lise, MTAL; 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Radyoaktif yarı ömür ve zırhlama (`fiz-yariomur`) | Lise, MTAL; 12 | Yüksek | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Ay’ın evreleri ve tutulmalar (`ast-tutulma`) | Ortaokul, Lise, MTAL; 5, 6, 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Gezegen yörüngeleri (`ast-kepler`) | Ortaokul, Lise, MTAL; 6, 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Yıldızların yaşamı ve kara delik (`ast-yildiz`) | Ortaokul, Lise, MTAL; 7, 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Galaksiler ve genişleyen evren (`ast-galaksi`) | Lise, MTAL; 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Atom kurma (`kim-atom`) | Ortaokul, Lise, MTAL; 7, 8, 9 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Molekül geometrisi (3B) (`kim-molekul`) | Ortaokul, Lise, MTAL; 7, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Tepkime denkleştirme (`kim-denklem`) | Ortaokul, Lise, MTAL; 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Gaz yasaları (`kim-gaz`) | Lise, MTAL; 9, 10 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Çözelti hazırlama (`kim-cozelti`) | Ortaokul, Lise, MTAL; 7, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Asit-baz titrasyonu (`kim-titrasyon`) | Ortaokul, Lise, MTAL; 8, 11, 12 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Kimyasal denge (`kim-denge`) | Lise, MTAL; 11, 12 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Organik molekül kurma (`kim-organik`) | Lise, MTAL; 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| DNA’dan proteine (`biy-protein`) | Ortaokul, Lise, MTAL; 8, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Mitoz ve mayoz (`biy-bolunme`) | Ortaokul, Lise, MTAL; 8, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Genetik çaprazlama (`biy-genetik`) | Ortaokul, Lise, MTAL; 8, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Doğal seçilim (`biy-secilim`) | Ortaokul, Lise, MTAL; 8, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Ekosistem: av ve avcı (`biy-ekosistem`) | Ortaokul, Lise, MTAL; 5, 8, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Fotosentez hızı (`biy-fotosentez`) | Ortaokul, Lise, MTAL; 8, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Kalp ve dolaşım (`biy-kalp`) | Ortaokul, Lise, MTAL; 7, 9, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| İnsan anatomisi (3B) (`sag-anatomi`) | Ortaokul, Lise, MTAL; 6, 7, 9, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 6 görev, sonuncusu doğrulama |
| Fonksiyon grafikleri (`mat-fonksiyon`) | Ortaokul, Lise, MTAL; 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Limit ve türev (`mat-turev`) | Lise, MTAL; 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| İntegral: eğri altındaki alan (`mat-integral`) | Lise, MTAL; 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Olasılık: zar deneyi (`mat-olasilik`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Geometrik cisimler (3B) (`mat-cisim`) | Ortaokul, Lise, MTAL; 7, 8, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Geometrik dönüşümler (`mat-donusum`) | Ortaokul, Lise, MTAL; 7, 8, 9 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Ortalama, ortanca ve yayılım (`mat-istatistik`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Uzamsal görünüşler (`geo-gorunus`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| IP adresi ve yönlendirme (`bil-ag`) | Ortaokul, Lise, MTAL; 5, 6, 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Sıralama algoritmaları (`bil-siralama`) | Ortaokul, Lise, MTAL; 6, 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Yığın ve kuyruk (`bil-yigin`) | Lise, MTAL; 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Mantık kapıları ve toplayıcı (`bil-kapi`) | Lise, MTAL; 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Yapay zekâ nasıl öğrenir? (`bil-ogrenme`) | Ortaokul, Lise, MTAL; 5, 6, 9, 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Mevsimler ve gündüz süresi (`cog-mevsim`) | Ortaokul, Lise, MTAL; 5, 8, 9, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Bulut, yağış ve dağ etkisi (`cog-hava`) | Ortaokul, Lise, MTAL; 8, 9, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Deprem merkez üssünü bulma (`cog-deprem`) | Ortaokul, Lise, MTAL; 8, 9, 10 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Levha hareketleri (`cog-levha`) | Ortaokul, Lise, MTAL; 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Volkan püskürmesi (`cog-volkan`) | Lise, MTAL; 9, 10 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Erozyon ve toprak koruma (`cog-erozyon`) | Ortaokul, Lise, MTAL; 5, 6, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Nüfus piramidi ve göç (`cog-nufus`) | Ortaokul, Lise, MTAL; 5, 6, 7, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Harita, ölçek ve eşyükselti (`cog-harita`) | Ortaokul, Lise, MTAL; 5, 6, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Çatalhöyük evi (3B) (`tar-catalhoyuk`) | Ortaokul, Lise, MTAL; 5, 6, 9 | Düşük | `deterministik_model`, `parametrik_hedef` | 6 görev, sonuncusu doğrulama |
| Karbon-14 ile tarihleme (`tar-karbon`) | Lise, MTAL; 9, 10, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Mantık: geçerli akıl yürütme (`fel-mantik`) | Lise, MTAL; 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Düşünce deneyi: argüman kur (`fel-dusunce`) | Lise, MTAL; 10, 11, 12 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Umre ve hac yolculuğu (`din-hac`) | Ortaokul, Lise, MTAL; 7, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Türkçe: etkili iletişim (`dil-turkce`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| İngilizce: yol tarifi ve kafe (`dil-ingilizce`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Almanca: tanışma ve fırın (`dil-almanca`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Arapça: tanışma ve çarşı (`dil-arapca`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Fransızca: tanışma ve kafe (`dil-fransizca`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Siber güvenlik: oltalama (`bil-siber`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| İngilizce: okul ve günlük düzen (`dil-en-okul`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| İngilizce: istasyon ve otel (`dil-en-yolculuk`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10, 11 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| İngilizce: doktor ve eczane (`dil-en-saglik`) | Ortaokul, Lise, MTAL; 8, 9, 10, 11 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| İngilizce: telefon ve davet (`dil-en-davet`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| İngilizce: cümle kurma (`dil-en-cumle`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `parametrik_hedef` | İki bölümü en çok birer hatayla tamamla |
| Almanca: okul ve günlük düzen (`dil-de-okul`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Almanca: istasyon ve yol tarifi (`dil-de-yolculuk`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Almanca: doktor ve eczane (`dil-de-saglik`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Almanca: telefon ve davet (`dil-de-davet`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Almanca: cümle kurma (`dil-de-cumle`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `parametrik_hedef` | İki bölümü en çok birer hatayla tamamla |
| Fransızca: okul ve günlük düzen (`dil-fr-okul`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Fransızca: istasyon ve otel (`dil-fr-yolculuk`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Fransızca: doktor ve eczane (`dil-fr-saglik`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Fransızca: telefon ve davet (`dil-fr-davet`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Fransızca: cümle kurma (`dil-fr-cumle`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `parametrik_hedef` | İki bölümü en çok birer hatayla tamamla |
| Arapça: okul ve günlük düzen (`dil-ar-okul`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Arapça: yolculuk ve yol tarifi (`dil-ar-yolculuk`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Arapça: doktor ve eczane (`dil-ar-saglik`) | Ortaokul, Lise, MTAL; 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Arapça: telefon ve davet (`dil-ar-davet`) | Ortaokul, Lise, MTAL; 8, 9, 10 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Arapça: cümle kurma (`dil-ar-cumle`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `durum_makinesi_prosedur`, `parametrik_hedef` | İki bölümü en çok birer hatayla tamamla |
| Perspektif çizimi (`san-perspektif`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Renk uyumu ve kontrast (`san-renk`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Fotoğrafta pozlama (`san-pozlama`) | Lise, MTAL; 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Seramik çarkı (3B) (`san-seramik`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Notalar ve aralıklar (`muz-nota`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Ses kaydı stüdyosu (`muz-kayit`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Nabız ve antrenman bölgesi (`spo-nabiz`) | Ortaokul, Lise, MTAL; 5, 6, 7, 8, 9, 10 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Biyomekanik: kol kaldıracı (`spo-kaldirac`) | Ortaokul, Lise, MTAL; 8, 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Köprü kirişi tasarımı (`tek-kopru`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Dişli çarklar (`tek-disli`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Ürün tasarımı: tablet standı (3B) (`tek-urun`) | Ortaokul, Lise, MTAL; 6, 7, 8, 9 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Doğrultucu ve osiloskop (`ele-dogrultucu`) | Lise, MTAL; 10, 11 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| PCB iz genişliği (`ele-pcb`) | Lise, MTAL; 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| PLC ile konveyör (`oto-plc`) | MTAL; 10, 11, 12 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Robot kolu (`oto-robot`) | Ortaokul, Lise, MTAL; 8, 9, 10, 11 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Üretim hattı dengeleme (`oto-hat`) | MTAL; 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| CNC freze: G-kod (`mak-cnc`) | MTAL; 10, 11, 12 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Kaynakta ısı girdisi (`mak-kaynak`) | MTAL; 10, 11, 12 | Yüksek | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| EKG cihazı (`biy-ekg`) | Lise, MTAL; 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Pastörizasyon (`gid-pastorizasyon`) | MTAL; 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Akıllı sera (`tar-sera`) | Lise, MTAL; 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Toprak analizi ve sulama (`tar-sulama`) | Lise, MTAL; 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Hayvan sağlığı: ısı stresi (`tar-ahir`) | MTAL; 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Temel yaşam desteği: kalp masajı (`sag-cpr`) | Ortaokul, Lise, MTAL; 8, 9, 10, 11 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Sanal hasta: ilk değerlendirme (`sag-hasta`) | MTAL; 9, 10, 11, 12 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |
| Dağıtım rotası (`loj-rota`) | Lise, MTAL; 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Gemi seyri: akıntı düzeltme (`den-seyir`) | Lise, MTAL; 10, 11, 12 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Radar ve çatışmayı önleme (`den-radar`) | MTAL; 11, 12 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Uçak nasıl havada kalır? (`hav-ucus`) | Ortaokul, Lise, MTAL; 8, 9, 10, 11 | Düşük | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| Hava trafik kontrolü (`hav-trafik`) | Lise, MTAL; 10, 11, 12 | Orta | `deterministik_model`, `parametrik_hedef` | 3 görev, sonuncusu doğrulama |
| İş güvenliği: atölyede acil durum (`isg-yangin`) | Ortaokul, Lise, MTAL; 7, 8, 9, 10, 11 | Düşük | `durum_makinesi_prosedur`, `isg_uyum` | İki durumu en çok birer hatayla tamamla |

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

## Eğik düzlem ve sürtünme

**Kazanımlar**

- FİZ.11.1.6 (Fizik): Statik ve kinetik sürtünme kuvvetlerini karşılaştırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.11.1.7 (Fizik): Sürtünme kuvvetinin matematiksel modeline ilişkin tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.11.1.5 (Fizik): Newton'ın Hareket Yasalarını serbest cisim diyagramını kullanarak yorumlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Rampa açısı | 0 – 60 | 1 | ° |
| Yüzey | Ahşap / Buz / Kauçuk | - | - |
| Kütle | 1 – 10 | 1 | kg |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| EGK-U01 | Kontrolsüz kayma | İvme ≥ 6 m/s² | Çekimin rampa bileşeni sürtünmeyi çok aşar. |

**Gerçekten farkı:** Gerçek yüzeylerde katsayı nem, toz ve basınca göre değişir.

- [VARSAYIM: Durgun/kinetik katsayılar: ahşap 0,40/0,30, buz 0,10/0,03, kauçuk 0,80/0,60.]

## Eğik atış

**Kazanımlar**

- FİZ.11.1.3 (Fizik): İki boyutta sabit ivmeli hareket ile ilgili tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.11.1.1 (Fizik): Serbest düşme hareketi yapan cisimlerin ivmesine yönelik tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| İlk hız | 5 – 40 | 0.5 | m/s |
| Atış açısı | 10 – 80 | 1 | ° |
| Gök cismi | Dünya / Ay / Mars | - | - |
| Hedefin uzaklığı | 20 – 150 | 5 | m |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hava direnci hesaba katılmadı. Gerçek atışta menzil kısalır.

## Sarkaç ve enerji dönüşümü

**Kazanımlar**

- FB.7.2.3 (Fen Bilimleri): Enerji dönüşümünden hareketle enerjinin korunduğuna yönelik tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FB.7.2.2 (Fen Bilimleri): Enerji çeşitlerinden kinetik ve potansiyel enerjiyi karşılaştırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FİZ.10.2.4 (Fizik): Mekanik enerjiyi çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| İp uzunluğu | 0.3 – 3 | 0.05 | m |
| Kütle | 0.5 – 5 | 0.5 | kg |
| Bırakma açısı | 5 – 60 | 5 | ° |
| Gök cismi | Dünya / Ay | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hava direnci yoktur; gerçek sarkaç zamanla durur.

## Ses dalgası ve sonar

**Kazanımlar**

- FB.8.4.3 (Fen Bilimleri): Sesin frekansına göre ince veya kalın olarak işitilmesine neden olan ses özellikleri ile ilgili deney yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FB.8.4.2 (Fen Bilimleri): Sesin yayılabildiği ortamlara yönelik deney yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FB.8.4.5 (Fen Bilimleri): Farklı maddeler ile etkileşimi sonucunda sesin iletilmesi, yansıması ve soğurulmasına ilişkin bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Frekans | 100 – 2000 | 5 | Hz |
| Genlik | 0 – 100 | 5 | % |
| Ortam | Hava / Deniz suyu / Çelik | - | - |
| Engelin uzaklığı | 10 – 1000 | 10 | m |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| SES-U01 | Yüksek ses | Genlik ≥ %95 | Genlik büyüdükçe taşınan enerji artar. |

**Gerçekten farkı:** Ses hızı sıcaklık ve tuzlulukla değişir; burada sabit alındı.

## Merceklerde görüntü

**Kazanımlar**

- FB.7.4.2 (Fen Bilimleri): Mercek çeşitlerine yönelik bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FİZ.11.3.10 (Fizik): Merceklerde görüntü oluşumu ile ilgili deney yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.11.3.9 (Fizik): Merceklerin özelliklerine ilişkin karşılaştırma yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Mercek | İnce kenarlı / Kalın kenarlı | - | - |
| Odak uzaklığı | 10 – 30 | 1 | cm |
| Cismin uzaklığı | 5 – 80 | 1 | cm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** İnce mercek yaklaşımı kullanıldı. Güneş ışığını mercekle toplamak yangın çıkarabilir.

## Işıkta girişim

**Kazanımlar**

- FİZ.12.3.3 (Fizik): Işıkta girişim ile ilgili deney yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.12.3.2 (Fizik): Dairesel su dalgalarında girişim olayına ilişkin tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Dalga boyu | 400 – 700 | 10 | nm |
| Yarık aralığı | 0.1 – 0.5 | 0.01 | mm |
| Perde uzaklığı | 1 – 3 | 0.1 | m |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Gerçek deneyde tek yarık kırınımı saçak parlaklığını kenarlarda azaltır. Lazere doğrudan bakılmaz.

## Jeneratör ve indüksiyon

**Kazanımlar**

- FİZ.11.2.11 (Fizik): İndüksiyon geriliminin matematiksel modeline ilişkin tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.11.2.12 (Fizik): İndüklenme sonucu oluşan alternatif (değişken) akım hakkında bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FB.8.6.8 (Fen Bilimleri): Elektrik enerjisi üretim santrallerini sınıflandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Sarım sayısı | 50 – 500 | 10 | tur |
| Manyetik alan | 0.05 – 0.5 | 0.05 | T |
| Dönme hızı | 1 – 10 | 0.5 | tur/s |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| IND-A01 | Lamba yandı | Etkin gerilim > 9 V | Güç gerilimin karesiyle artar. |

**Gerçekten farkı:** Bobin alanı 0,01 m², lamba 12 Ω kabul edildi. Gerçek jeneratörde iç direnç gerilimi düşürür.

- [VARSAYIM: Lamba 9 V üstünde yanar.]

## Fotoelektrik olay

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Fizik 12): Fotoelektrik olayda eşik enerjisi ve foton enerjisi ilişkisi

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Dalga boyu | 200 – 700 | 5 | nm |
| Işık şiddeti | 0 – 100 | 5 | % |
| Durdurma gerilimi | 0 – 4 | 0.1 | V |
| Metal | Sodyum / Çinko / Örnek X | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Morötesi ışık göze ve deriye zararlıdır; gerçek deney kapalı kutuda yapılır.

- [VARSAYIM: Akım ölçeği gösterim amaçlıdır; eşik enerjileri ders kitabı değerleridir.]

## Radyoaktif yarı ömür ve zırhlama

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Fizik 12): Radyoaktif bozunma, yarı ömür ve ışınımdan korunma

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Kaynak | Karbon-11 / Azot-13 / Örnek X | - | - |
| Geçen süre | 0 – 120 | 1 | dk |
| Uzaklık | 0.5 – 4 | 0.1 | m |
| Kurşun kalınlığı | 0 – 30 | 1 | mm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| RAD-A01 | Yüksek ışınım | Sayım ≥ 10 000/s | Doz uzaklığın karesiyle ters orantılıdır. |

**Gerçekten farkı:** Gerçek radyoaktif kaynakla yalnız lisanslı kişiler çalışır.

- [VARSAYIM: 511 keV ışınım için kurşunun yarı kalınlığı 4,8 mm alındı.]
- [VARSAYIM: Örnek X, Galyum-68 değerini kullanır.]

## Ay’ın evreleri ve tutulmalar

**Kazanımlar**

- FB.6.1.3 (Fen Bilimleri): Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FB.6.1.4 (Fen Bilimleri): Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FB.5.1.4 (Fen Bilimleri): Güneş, Dünya ve Ay’ın birbirlerine göre hareketlerini ve hacimsel büyüklüklerini temsil eden bilimsel model oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ay’ın yörüngedeki yeri | 0 – 355 | 5 | ° |
| Ay’ın yörünge düzleminden yüksekliği | -5 – 5 | 0.25 | ° |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Boyut ve uzaklıklar ölçekli değildir. Tutulma sınırları yaklaşık değerdir.

- [VARSAYIM: Tutulma eşikleri: Güneş için 1,5°, tam Ay tutulması için 0,45°.]

## Gezegen yörüngeleri

**Kazanımlar**

- AST.3.1 (Astronomi ve Uzay Bilimleri): Gök cisimlerinin hareketlerini açıklamakta kullanılan temel kavramları yorumlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2290)
- AST.2.5 (Astronomi ve Uzay Bilimleri): Güneş sisteminin özelliklerini özetleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2290)
- FB.6.1.2 (Fen Bilimleri): Güneş sistemi ile ilgili bilimsel model oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ortalama uzaklık | 0.3 – 6 | 0.01 | AB |
| Basıklık (dış merkezlik) | 0 – 0.8 | 0.01 | - |
| Yıldızın kütlesi | 0.5 – 2 | 0.1 | Güneş |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Diğer gezegenlerin çekimi hesaba katılmadı. Yörüngeler eğik bakışla çizildi.

## Yıldızların yaşamı ve kara delik

**Kazanımlar**

- FB.7.1.4 (Fen Bilimleri): Yıldızların yaşamını açıklayarak yapılandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- AST.2.6 (Astronomi ve Uzay Bilimleri): Yıldızların yaşam süreci hakkında tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2290)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Doğuş kütlesi | 0.5 – 50 | 0.5 | Güneş |
| Yaşam süreci | 0 – 100 | 1 | % |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Kütle sınırları yaklaşıktır; yıldızın bileşimi ve kütle kaybı sonucu değiştirir.

- [VARSAYIM: Kara delik kütlesi doğuş kütlesinin %30’u alındı.]

## Galaksiler ve genişleyen evren

**Kazanımlar**

- AST.4.2 (Astronomi ve Uzay Bilimleri): Evrenin genişleme hızına ilişkin hesaplamalar yaparak evrenin geleceği ile ilgili bilimsel veriye dayalı tahminde bulunabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2290)
- AST.2.2 (Astronomi ve Uzay Bilimleri): Gök adaları sınıflandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2290)
- FB.7.1.5 (Fen Bilimleri): Yıldız, galaksi ve evren kavramlarını açıklayarak yapılandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Kırmızıya kayma | 0 – 0.1 | 0.001 | z |
| Galaksi türü | Sarmal / Eliptik / Düzensiz | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Galaksi görüntüleri modeldir, fotoğraf değildir.

- [VARSAYIM: Hubble sabiti 70 km/s/Mpc alındı; ölçümler 67-74 arasındadır.]

## Atom kurma

**Kazanımlar**

- FB.7.5.2 (Fen Bilimleri): Geçmişten günümüze atom kavramı ile ilgili bilimsel bilgilerin değişebileceğini sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FB.7.5.5 (Fen Bilimleri): Periyodik tablodaki ilk 18 elementin isimlerini sembolleriyle yapılandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- KİM.9.1.5 (Kimya): Elektronların atom orbitallerine yerleşimine ilişkin tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Proton | 1 – 20 | 1 | - |
| Nötron | 0 – 28 | 1 | - |
| Elektron | 0 – 20 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Elektronlar gerçekte halka üzerinde dönmez; olasılık bulutunda bulunur. Halkalar yalnız katmanı gösterir.

## Molekül geometrisi (3B)

**Kazanımlar**

- KİM.12.2.3 (Kimya): Moleküllerin geometrisinin belirlenmesine ilişkin çıkarımda bulunabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)
- FB.7.5.3 (Fen Bilimleri): Farklı moleküllere ait bilimsel model oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Bağlı atom | 2 – 6 | 1 | - |
| Ortaklanmamış çift | 0 – 3 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Renk ve boyutlar modeldir. Bağ açıları ideal veya ölçülen yaklaşık değerlerdir.

## Tepkime denkleştirme

**Kazanımlar**

- FB.8.5.3 (Fen Bilimleri): Kimyasal tepkimelerle ilgili bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- KİM.10.1.7 (Kimya): Kimyasal tepkimelerde stokiyometrik ilişkilere yönelik tümdengelimsel akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Tepkime | Suyun oluşumu / Metanın yanması / Demirin paslanması | - | - |
| 1. girenin katsayısı | 1 – 6 | 1 | - |
| 2. girenin katsayısı | 1 – 6 | 1 | - |
| 1. ürünün katsayısı | 1 – 6 | 1 | - |
| 2. ürünün katsayısı | 1 – 6 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Denklem, tepkimenin güvenli koşullarını göstermez. Yanma deneyi yalnız öğretmenle yapılır.

## Gaz yasaları

**Kazanımlar**

- KİM.10.1.10 (Kimya): İdeal gaz denklemini tümevarımsal akıl yürütme yoluyla oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Madde miktarı | 0.5 – 3 | 0.1 | mol |
| Sıcaklık | 200 – 600 | 10 | K |
| Hacim | 5 – 50 | 0.5 | L |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| GAZ-K01 | Kap basınç sınırı | Basınç ≥ 8 bar | Basınç sıcaklıkla artar, hacimle ters orantılıdır. |

**Gerçekten farkı:** İdeal gaz modelidir. Yüksek basınçta gerçek gazlar sapar. Kapalı kap ateşte ısıtılmaz.

- [VARSAYIM: Kap sınırı 8 bar bu modele özeldir.]

## Çözelti hazırlama

**Kazanımlar**

- FB.7.5.9 (Fen Bilimleri): Çözünme hızına etki eden faktörler ile ilgili hipotez oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- [VARSAYIM: kod doğrulanmalı] (Kimya): Molar derişim hesaplama ve çözelti hazırlama

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Sofra tuzu | 0 – 120 | 0.2 | g |
| Çözelti hacmi | 100 – 1000 | 50 | mL |
| Sıcaklık | 0 – 100 | 5 | °C |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Gerçekte önce az suda çözülür, sonra balon jojede çizgiye tamamlanır.

## Asit-baz titrasyonu

**Kazanımlar**

- KİM.11.2.11 (Kimya): Kuvvetli asit ve kuvvetli baz çözeltilerinin derişimlerini titrasyon yöntemiyle belirlemeye yönelik deney yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)
- FB.8.5.7 (Fen Bilimleri): Maddelerin asitlik ve bazlık durumlarına ilişkin “pH“ değerlerini kullanarak tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- FB.8.5.6 (Fen Bilimleri): Maddelerin asit veya baz olduğunu çeşitli ayıraçlar kullanarak bilimsel gözleme dayalı tahmin edebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Asit numunesi | A / B | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Kuvvetli asit-kuvvetli baz modelidir. Gerçek titrasyon öğretmen gözetiminde yapılır.

## Kimyasal denge

**Kazanımlar**

- KİM.11.2.2 (Kimya): Tepkimelerdeki denge sürecine ilişkin bilimsel gözleme dayalı tahminde bulunabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)
- KİM.11.2.4 (Kimya): Tersinir tepkimelerin dengeye ulaşıp ulaşmadığını bilimsel veriye dayalı tahmin edebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Sıcaklık | 270 – 380 | 1 | K |
| Toplam basınç | 0.5 – 10 | 0.1 | bar |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** NO₂ zehirlidir. Bu model kapalı tüpteki dengeyi gösterir; gaz okulda üretilmez.

- [VARSAYIM: ΔH = 57,2 kJ/mol ve ΔS = 175,8 J/(mol·K) sıcaklıkla sabit alındı.]

## Organik molekül kurma

**Kazanımlar**

- KİM.12.2.10 (Kimya): Fonksiyonel gruba sahip organik bileşiklerin sistematik adlandırılma kurallarına ilişkin tümdengelimsel akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)
- KİM.12.2.1 (Kimya): Molekülleri oluşturan atomlar arasındaki sigma ve pi bağlarını açıklamak için kanıt kullanabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2255)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Karbon sayısı | 1 – 8 | 1 | - |
| İlk iki karbon arasındaki bağ | Tekli / İkili / Üçlü | - | - |
| Uç grup | Yok (H) / −OH / −COOH | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Yalnız düz zincirli adlandırma modelidir; sentez bilgisi içermez.

## DNA’dan proteine

**Kazanımlar**

- FB.8.3.2 (Fen Bilimleri): DNA’nın yapısını model üzerinde bilimsel olarak gözlemleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- BİY.12.2.2 (Biyoloji): DNA replikasyonunun bilimsel modelini oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250)
- [VARSAYIM: kod doğrulanmalı] (Biyoloji 12): Protein sentezinde yazılma ve okunma

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Gen | Gen 1 / Gen 2 | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Gerçek genler yüzlerce, binlerce harf uzunluğundadır.

## Mitoz ve mayoz

**Kazanımlar**

- BİY.12.1.3 (Biyoloji): Canlılarda hücre döngüsü ve hücre bölünmesini sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250)
- FB.8.3.3 (Fen Bilimleri): Mitoz ve mayoz kavramları arasındaki ilişkiyi karşılaştırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Bölünme | Mitoz / Mayoz | - | - |
| Evre | 0 – 7 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Dört kromozomlu örnek hücre çizilmiştir (2n = 4).

## Genetik çaprazlama

**Kazanımlar**

- BİY.12.2.5 (Biyoloji): Mendel kalıtım ilkelerinin geçerli olduğu genetik problemleri çözebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250)
- FB.8.3.5 (Fen Bilimleri): Tek karakter çaprazlamaları ile ilgili problemler çözerek sonuçlarına ilişkin bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ana bitki | AA mor / Aa mor / aa beyaz | - | - |
| Baba bitki | AA mor / Aa mor / aa beyaz | - | - |
| Yavru sayısı | 4 – 400 | 4 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Tek gen ve tam baskınlık modelidir. İnsan özelliklerinin çoğu çok genlidir.

## Doğal seçilim

**Kazanımlar**

- FB.8.3.8 (Fen Bilimleri): Canlıların yaşadıkları çevreye uyumlarına ilişkin bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- [VARSAYIM: kod doğrulanmalı] (Biyoloji): Popülasyonda gen sıklığının değişimi

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ağaç kabuğu | Açık renk / Koyu renk | - | - |
| Avcı baskısı | 0 – 0.5 | 0.05 | - |
| Başlangıçta koyu renk geni | 5 – 95 | 5 | % |
| Geçen nesil | 0 – 50 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Tek gen, sonsuz büyük topluluk modelidir; rastlantısal sürüklenme yoktur.

## Ekosistem: av ve avcı

**Kazanımlar**

- BİY.10.2.2 (Biyoloji): Komünitelerde ve popülasyonlarda görülen etkileşimleri ve değişimleri sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250)
- BİY.10.2.3 (Biyoloji): Ekosistemdeki enerji akışıyla ilgili tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Tavşan üreme hızı | 0.2 – 1.5 | 0.1 | /yıl |
| Otlağın taşıma gücü | 50 – 500 | 10 | tavşan |
| Başlangıçta tilki | 0 – 50 | 1 | - |
| Tilki ölüm oranı | 0.1 – 1 | 0.05 | /yıl |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| EKO-U01 | Avcı yok oluyor | 100 yıl sonunda tilki < 1 | Av sayısı avcıyı beslemeye yetmez. |

**Gerçekten farkı:** Gerçek ekosistemde çok sayıda tür, hastalık ve göç vardır.

- [VARSAYIM: Avlanma katsayıları örnek değerlerdir, gerçek bölge verisi değildir.]

## Fotosentez hızı

**Kazanımlar**

- FB.8.7.2 (Fen Bilimleri): Fotosentez hızını etkileyen faktörler ile ilgili hipotez oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- BİY.10.1.3 (Biyoloji): Fotosentezde kullanılan ve üretilen maddelerle ilgili deney yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250)
- FB.8.7.1 (Fen Bilimleri): Bitkilerde besin üretiminde fotosentezin önemini yapılandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Işık şiddeti | 0 – 100 | 5 | % |
| CO₂ | 100 – 1200 | 50 | ppm |
| Sıcaklık | 5 – 45 | 1 | °C |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Eğri biçimi genel bir bitkiye göredir; her türün en uygun sıcaklığı farklıdır.

- [VARSAYIM: Tüm etkenlerin doygunluk noktaları örnek değerlerdir.]

## Kalp ve dolaşım

**Kazanımlar**

- FB.7.3.3 (Fen Bilimleri): Dolaşım sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- BİY.11.2.6 (Biyoloji): Dolaşım sistemi ve homeostazi arasındaki ilişki ile ilgili bilimsel model oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2250)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Nabız | 40 – 180 | 5 | atım/dk |
| Atım hacmi | 40 – 120 | 5 | mL |
| Damar çapı | 70 – 130 | 5 | % |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| KLP-A01 | Yüksek basınç | Ortalama basınç ≥ 130 mmHg | Debi artar veya damar daralırsa basınç yükselir. |

**Gerçekten farkı:** Tanı aracı değildir. Tek direnç modelidir; gerçek dolaşım sinir ve hormonla düzenlenir.

## İnsan anatomisi (3B)

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Sağlık Hizmetleri, Anatomi ve Fizyoloji 9): Dolaşım, solunum, sindirim ve üriner sistemin yapı ve işlevlerini ayırt eder
- FB.7.3.8 (Fen Bilimleri): Boşaltım sistemini oluşturan yapı ve organları model üzerinde bilimsel olarak gözlemleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Gövde | Saydam / Gizli | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Organlar basitleştirilmiş biçimlerle gösterilir; ölçü ve konum yaklaşıktır.

## Fonksiyon grafikleri

**Kazanımlar**

- MAT.10.4.2 (Matematik): Gerçek sayılarda f(x) = x² şeklinde tanımlı karesel referans fonksiyonun nitel özellikleri ile bu fonksiyondan türetilen (g(x) = a ∙ f(x ± r) ± k (a, r, k ∈ ℝ, a ≠ 0)) karesel fonksiyonların nitel özelliklerine ilişkin matematiksel muhakeme yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)
- MAT.9.2.2 (Matematik): Gerçek sayılarda m(x) = ± |ax ± b| ± c (a, b, c ∈ℝ, a ≠ 0) şeklinde tanımlı mutlak değer fonksiyonlarının nitel özelliklerini incelemek için doğrusal fonksiyonlara bağlı analojik akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)
- MAT.10.4.3 (Matematik): Gerçek sayılarda f(x) = √x (x ≥ 0) şeklinde tanımlı karekök referans fonksiyonun nitel özellikleri ile bu fonksiyondan türetilen (g(x) = a ∙ f(x ± r) ± k (a, r, k ∈ ℝ, a ≠ 0)) karekök fonksiyonlarının nitel özelliklerine ilişkin matematiksel muhakeme yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Temel fonksiyon | x² / /x/ / √x | - | - |
| a (uzatma) | -3 – 3 | 0.5 | - |
| r (yatay öteleme) | -5 – 5 | 1 | - |
| k (dikey öteleme) | -6 – 6 | 1 | - |
| Hedef | 0 – 2 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Matematik modelidir. Ekran çizimi noktaların birleştirilmesiyle oluşur.

## Limit ve türev

**Kazanımlar**

- MAT.12.4.5 (Matematik): Bir fonksiyonun belirli bir nokta civarındaki değişim oranına ilişkin muhakeme yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)
- MAT.12.4.8 (Matematik): Bir fonksiyonun ve onun türev fonksiyonunun matematiksel temsillerine ve bunlar arasındaki ilişkilere dair çıkarımlar yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)
- MAT.12.4.2 (Matematik): Cebirsel temsili verilen bir fonksiyonun belirli bir noktadaki veya sonsuzdaki limiti hakkında muhakeme yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Fonksiyon | x² / x³/3 − x / sin x | - | - |
| x noktası | -3 – 3 | 0.1 | - |
| h (iki nokta arası) | 0.01 – 2 | 0.01 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** h gerçekte sıfır olmaz; limit bu yaklaşmanın sonucudur.

## İntegral: eğri altındaki alan

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Matematik): Riemann toplamı ile alan. Güncel lise matematik programında integral yer almaz; ek çalışma olarak verildi

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Fonksiyon | x² / sin x | - | - |
| Üst sınır | 0.5 – 3 | 0.1 | - |
| Dikdörtgen sayısı | 1 – 100 | 1 | - |
| Yükseklik alınan yer | Sol / Orta / Sağ | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Bilgisayar da çoğu integrali bu tür toplamlarla sayısal hesaplar.

## Olasılık: zar deneyi

**Kazanımlar**

- MAT.6.6.1 (Ortaokul Matematik): Bir olayın olasılığını gözleme dayalı tahmin edebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2340)
- MAT.7.7.2 (Ortaokul Matematik): Aynı deneye ait olayların eşit olasılıklı olma durumlarını değerlendirebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2340)
- MAT.9.7.1 (Matematik): Olayların olasılığını gözleme dayalı tahmin edebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)
- MAT.9.7.2 (Matematik): Olayların olasılığına ilişkin tümevarımsal akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Zar | 1 zar / 2 zarın toplamı | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Bilgisayar zarı, tohumlu sayı üretecidir; aynı deneme aynı sırayı verir.

## Geometrik cisimler (3B)

**Kazanımlar**

- MAT.8.4.1 (Ortaokul Matematik): Dik prizmalar, dikdörtgen dik piramit, dik dairesel silindir ve dik dairesel koninin yüzey açınımlarını çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2340)
- MAT.8.4.3 (Ortaokul Matematik): Dairenin alan bağıntısının oluşturulma sürecinden hareketle dik dairesel silindirin hacim bağıntısına yönelik analojik akıl yürütebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2340)
- MAT.7.4.4 (Ortaokul Matematik): Dikdörtgenler prizmasının hacim bağıntısını değerlendirebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2340)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Cisim | Dikdörtgenler prizması / Silindir / Koni / Kare piramit / Küre | - | - |
| Taban yarıçapı / yarım kenar | 1 – 6 | 0.5 | cm |
| Yükseklik | 1 – 12 | 0.5 | cm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Ekrandaki cisim perspektifli görünür; ölçüyü çizimden değil değerlerden al.

## Geometrik dönüşümler

**Kazanımlar**

- MAT.8.5.3 (Ortaokul Matematik): Öteleme ve yansıma dönüşümlerini içeren problemleri çözebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2340)
- MAT.9.4.1 (Matematik): Geometrik dönüşümlerle ilgili çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)
- MAT.8.5.2 (Ortaokul Matematik): Dik koordinat sisteminde geometrik şekillere ait noktaların apsis ve ordinatlarının öteleme dönüşümündeki değişimlerine ve eksenlere göre yansıma dönüşümündeki değişimlerine ilişkin çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2340)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Yansıma | Yok / x ekseni / y ekseni | - | - |
| Döndürme (saat yönü tersi) | 0° / 90° / 180° / 270° | - | - |
| Yatay öteleme | -8 – 8 | 1 | birim |
| Dikey öteleme | -5 – 5 | 1 | birim |
| Hedef | 0 – 2 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Aynı sonuca birden çok dönüşüm sırasıyla ulaşılabilir.

## Ortalama, ortanca ve yayılım

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Matematik): Merkezî eğilim ve yayılım ölçülerini karşılaştırma

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| 1. veri | 0 – 100 | 5 | - |
| 2. veri | 0 – 100 | 5 | - |
| 3. veri | 0 – 100 | 5 | - |
| 4. veri | 0 – 100 | 5 | - |
| 5. veri | 0 – 100 | 5 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Örnek veriler sana aittir; gerçek bir araştırma sonucu değildir.

## Uzamsal görünüşler

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Makine ve Tasarım, Teknik Resim 9): Parçanın görünüşlerini çıkarma

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Arka sol küp sayısı | 0 – 3 | 1 | - |
| Arka sağ küp sayısı | 0 – 3 | 1 | - |
| Ön sol küp sayısı | 0 – 3 | 1 | - |
| Ön sağ küp sayısı | 0 – 3 | 1 | - |
| Plan | 0 – 2 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Gerçek teknik resimde ölçü, ölçek ve tolerans da yazılır.

## IP adresi ve yönlendirme

**Kazanımlar**

- BTY.5.3.1 (Bilişim Teknolojileri ve Yazılım): Bilgisayar ağları ve bileşenlerini sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)
- BTY.5.3.2 (Bilişim Teknolojileri ve Yazılım): Bilgisayar ağları ve bağlanma yöntemlerini sınıflandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| 2. bilgisayar: 192.168.?.x | 0 – 5 | 1 | - |
| 2. bilgisayar: 192.168.x.? | 0 – 255 | 1 | - |
| Ağ maskesi | 24 – 30 | 1 | bit |
| Yönlendirici | Kapalı / Açık | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Gerçek ağda ARP, güvenlik duvarı ve DNS adımları da vardır.

## Sıralama algoritmaları

**Kazanımlar**

- BTY.5.6.1 (Bilişim Teknolojileri ve Yazılım): Problem çözümü için algoritmik düşünebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)
- MAT.9.5.1 (Matematik): Algoritma temelli yaklaşımlarla problem çözebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2256)
- [VARSAYIM: kod doğrulanmalı] (Bilgisayar Bilimi): Sıralama algoritmalarını verim açısından karşılaştırma

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Yöntem | Kabarcık / Eklemeli / Hızlı | - | - |
| Eleman sayısı | 10 – 60 | 5 | - |
| Başlangıç verisi | Karışık / Sıralı / Ters | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Gerçek süre bellek ve işlemciye de bağlıdır; burada karşılaştırma sayılır.

## Yığın ve kuyruk

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Bilgisayar Bilimi): Yığın ve kuyruk veri yapılarını kullanma

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Veri yapısı | Yığın (son giren ilk çıkar) / Kuyruk (ilk giren ilk çıkar) | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Bilgisayarda bu yapılar bellekte adreslerle tutulur; kutu yalnızca gösterimdir.

## Mantık kapıları ve toplayıcı

**Kazanımlar**

- BTY.5.1.5 (Bilişim Teknolojileri ve Yazılım): Bilgisayar sistemlerini çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)
- [VARSAYIM: kod doğrulanmalı] (Bilgisayar Bilimi): Mantık kapıları ile temel aritmetik birim

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| A girişi | 0 / 1 | - | - |
| B girişi | 0 / 1 | - | - |
| 1. kapı | VE / VEYA / ÖZEL VEYA / VE DEĞİL / EŞİTLİK | - | - |
| 2. kapı | VE / VEYA / ÖZEL VEYA / VE DEĞİL / EŞİTLİK | - | - |
| Hedef | 0 – 1 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Gerçek kapılarda gecikme ve gerilim sınırları vardır.

## Yapay zekâ nasıl öğrenir?

**Kazanımlar**

- BTY.6.5.3 (Bilişim Teknolojileri ve Yazılım): Yapay zekâ araç ve teknolojileri ile model geliştirebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)
- BTY.5.1.4 (Bilişim Teknolojileri ve Yazılım): Yapay zekâ ile ilgili temel kavramları ve özellikleri sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)
- YZU.1.1.1 (Yapay Zekâ Uygulamaları): Yapay zekâya ilişkin temel kavramları sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2353)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Öğrenme hızı | 0.05 – 3 | 0.05 | - |
| Eğitim adımı | 0 – 100 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| YZ-U01 | Model ıraksadı | Ortalama kare hata > 20 | Öğrenme hızı çok büyük olunca her adım hatayı artırır. |

**Gerçekten farkı:** Tek sayılı küçük modeldir. Büyük modellerde milyarlarca sayı aynı ilkeyle ayarlanır.

## Mevsimler ve gündüz süresi

**Kazanımlar**

- FB.8.1.1 (Fen Bilimleri): Dünya’nın Güneş etrafındaki hareketi ve eksen eğikliğinin sonuçları ile ilgili bilimsel çıkarım yapabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- AST.3.3 (Astronomi ve Uzay Bilimleri): Yer’in eksen eğikliği ve Güneş etrafındaki dolanımı nedeniyle Güneş’in yıllık görünür hareketine bağlı olarak, Güneş’in doğma ve batma noktalarının yıl boyunca değişimini ve izlediği yörüngeyi bilimsel gözlemlere dayalı olarak tahmin edebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2290)
- FB.8.1.2 (Fen Bilimleri): İklim ve hava olaylarını karşılaştırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Yılın günü | 1 – 365 | 1 | - |
| Enlem (kuzey +) | -90 – 90 | 1 | ° |
| Eksen eğikliği | 0 – 40 | 0.5 | ° |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Atmosferdeki kırılma hesaba katılmadı; gerçek gündüz birkaç dakika uzundur.

## Bulut, yağış ve dağ etkisi

**Kazanımlar**

- FB.8.1.2 (Fen Bilimleri): İklim ve hava olaylarını karşılaştırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- COĞ.9.3.3 (Coğrafya): Türkiye ve dünyadaki farklı iklim türlerine sahip yerlerin iklim verilerini kullanarak tablo, grafik, şekil ve/veya diyagram hazırlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Hava sıcaklığı | 0 – 40 | 1 | °C |
| Bağıl nem | 10 – 100 | 1 | % |
| Dağ yüksekliği | 0 – 3500 | 100 | m |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hava tahmini aracı değildir. Güncel uyarılar için Meteoroloji Genel Müdürlüğü izlenir.

- [VARSAYIM: Kuru soğuma 9,8 °C/km, nemli soğuma 6 °C/km sabit alındı.]

## Deprem merkez üssünü bulma

**Kazanımlar**

- FİZ.10.4.6 (Fizik): Rezonans ve depreme ilişkin kavramlar üzerinden depremi sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- FİZ.10.4.7 (Fizik): Depremle ilgili bilimsel model oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2254)
- COĞ.9.6.1 (Coğrafya): Tehlike, risk ve afet kavramlarını çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| 1. istasyon uzaklığı | 10 – 400 | 5 | km |
| 2. istasyon uzaklığı | 10 – 400 | 5 | km |
| 3. istasyon uzaklığı | 10 – 400 | 5 | km |
| Hedef | 0 – 2 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Örnek haritadır, gerçek bir deprem değildir. Gerçek hesapta derinlik ve değişken hızlar kullanılır.

- [VARSAYIM: P 6,0 km/s ve S 3,5 km/s sabit alındı.]

## Levha hareketleri

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Coğrafya 10): Levha hareketleri ile yer şekilleri arasındaki ilişki
- COĞ.9.6.1 (Coğrafya): Tehlike, risk ve afet kavramlarını çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Levha sınırı | Uzaklaşan / Okyanus-kıta yakınlaşan / Kıta-kıta yakınlaşan / Yanal kayan | - | - |
| Hız | 1 – 15 | 0.5 | cm/yıl |
| Geçen süre | 0 – 50 | 1 | milyon yıl |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Milyonlarca yıl saniyelere sıkıştırıldı. Yükselme hızları örnek değerlerdir.

- [VARSAYIM: Dağ yüksekliği, yer değiştirmeyle basit orantılı alındı; aşınma yoktur.]

## Volkan püskürmesi

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Coğrafya 10): Magma özellikleri ile volkanik yer şekilleri arasındaki ilişki
- COĞ.9.6.1 (Coğrafya): Tehlike, risk ve afet kavramlarını çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Silika | 45 – 75 | 1 | % |
| Çözünmüş gaz | 0 – 6 | 0.5 | % |
| Magma sıcaklığı | 700 – 1250 | 10 | °C |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| VLK-K01 | Piroklastik akıntı tehlikesi | Patlayıcılık ≥ 75 | Koyu magma gazı hapseder; basınç birden boşalır. |

**Gerçekten farkı:** Eğilim gösteren basit modeldir; gerçek püskürme tahmini için kullanılamaz.

- [VARSAYIM: Akmazlık ve patlayıcılık formülleri eğitim amaçlı yaklaşımdır.]

## Erozyon ve toprak koruma

**Kazanımlar**

- COĞ.10.3.2 (Coğrafya): Yeryüzü şekillerinin oluşumunda etkili olan aşınma ve çözünme süreçleri ile iklim ve kayaç özellikleri arasındaki ilişkileri yapılandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)
- COĞ.10.6.3 (Coğrafya): Mekânın özelliklerine göre afetlerden korunma uygulamalarına karar verebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)
- SB.5.2.3 (Sosyal Bilgiler): Yaşadığı ilde meydana gelebilecek afetlerin etkilerini azaltmaya yönelik farkındalık etkinliği fikrini eyleme dönüştürebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2347)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Eğim | 0 – 40 | 1 | % |
| Yıllık yağış | 200 – 2000 | 50 | mm |
| Bitki örtüsü | 0 – 100 | 5 | % |
| Önlem | Yok / Eşyükseltiye dik sürüm / Teras | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| ERZ-A01 | Ağır toprak kaybı | Kayıp ≥ 100 t/ha yıl | Çıplak ve dik yamaçta yüzey akışı hızlanır. |

**Gerçekten farkı:** Evrensel toprak kaybı denklemi yapısında örnek katsayılar kullanıldı; gerçek arazi için ölçüm gerekir.

- [VARSAYIM: Yağış, toprak ve önlem katsayıları örnek değerlerdir.]

## Nüfus piramidi ve göç

**Kazanımlar**

- COĞ.9.4.3 (Coğrafya): Türkiye ve farklı ülkelerin nüfus piramitlerinden yararlanarak demografik dönüşüm sürecini yorumlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)
- COĞ.9.4.2 (Coğrafya): Dünya ve Türkiye’deki nüfusun dağılışı ve hareketlerini etkileyen faktörler hakkında haritalar üzerinden çıkarımda bulunabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Kadın başına çocuk | 0.8 – 6 | 0.1 | - |
| Yaşam süresi | 50 – 85 | 1 | yıl |
| Net göç | -20 – 20 | 1 | ‰/yıl |
| Geçen süre | 0 – 50 | 5 | yıl |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Örnek bir toplumdur; Türkiye verisi değildir. Güncel veri için TÜİK’e bak.

- [VARSAYIM: Başlangıç yaş dağılımı ve hayatta kalma eğrisi örnek değerlerdir.]

## Harita, ölçek ve eşyükselti

**Kazanımlar**

- COĞ.10.2.2 (Coğrafya): Mekânsal bilgi teknolojilerini kullanarak altlık haritalar üzerinde mekânsal veriler oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)
- SB.4.2.1 (Sosyal Bilgiler): Konum ve yön bulmada haritaları okuyabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2347)
- SB.6.2.1 (Sosyal Bilgiler): Ülkemizin, kıtaların ve okyanusların konum özelliklerini algılayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2347)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ölçek | 1/25 000 / 1/50 000 / 1/100 000 | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hayalî bir arazidir. Kuş uçuşu uzaklık ölçülür; yol daha uzundur.

## Çatalhöyük evi (3B)

**Kazanımlar**

- TAR.9.2.1 (Tarih): Tarım Devrimi’nin Eski Çağ medeniyetlerindeki yerleşmeye ve ekonomik faaliyetlere etkisini değerlendirebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2271)
- SB.5.3.2 (Sosyal Bilgiler): Anadolu’da ilk yerleşimleri kuran toplumların sosyal hayatlarına yönelik bakış açısı geliştirebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2347)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Çatı | Kaldır / Göster | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Kazı bulgularına dayanan temsilî canlandırmadır; belirli bir evin birebir kopyası değildir.

- [VARSAYIM: Oda düzeni ve ölçüler tipik ev anlatımlarından sadeleştirildi.]

## Karbon-14 ile tarihleme

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Tarih 9): Tarih araştırmalarında yararlanılan bilim dalları ve tarihleme yöntemleri

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Buluntu | Mağara ocağı kömürü / Tahıl tanesi / Ahşap kiriş / Keten kumaş | - | - |
| Yaş tahmini | 0 – 20000 | 50 | yıl |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Gerçek sonuçlar ağaç halkalarıyla kalibre edilir ve hata payıyla verilir.

- [VARSAYIM: Buluntular ve oranları örnektir, belirli bir kazıya ait değildir.]

## Mantık: geçerli akıl yürütme

**Kazanımlar**

- FEL.10.2.2 (Felsefe): Mantığın temel kavramlarını ve argümantasyon sürecini yorumlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2253)
- MAN.3.4 (Mantık): Çıkarımların geçerliliğini doğruluk değeri tablosu ile denetleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2172)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| 2. öncül | p / q / p değil / q değil | - | - |
| Sonuç | p / q / p değil / q değil | - | - |
| p: Yağmur yağıyor | Yanlış / Doğru | - | - |
| q: Yer ıslak | Yanlış / Doğru | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Günlük dildeki "ise" her zaman mantıktaki koşullu önermeyle aynı değildir.

## Düşünce deneyi: argüman kur

**Kazanımlar**

- FEL.10.2.2 (Felsefe): Mantığın temel kavramlarını ve argümantasyon sürecini yorumlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2253)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Ahlaki soruların tek doğru cevabı yoktur. Burada görüşün değil, akıl yürütmenin biçimi değerlendirilir.

## Umre ve hac yolculuğu

**Kazanımlar**

- DKAB.7.2.1 (Din Kültürü ve Ahlak Bilgisi): Hac ve umre ibadetlerini çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2150)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| İbadet | Umre / Hac | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Öğretim amaçlı sembolik haritadır; ibadetin yerine geçmez. Ayrıntılar için Diyanet kaynaklarına ve öğretmenine başvur.

- [VARSAYIM: Hac sırası, temettu haccındaki temel duraklarla sadeleştirildi. Mezhep ve hac türüne göre ayrıntı değişebilir.]

## Türkçe: etkili iletişim

**Kazanımlar**

- T.K.1 (Türkçe): Konuşma sürecini yönetebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2352)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## İngilizce: yol tarifi ve kafe

**Kazanımlar**

- ENG.9.1.S1 (İngilizce): Students can prepare themselves to speak meaningfully, fluently, and efficiently (konuşma becerisi) [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)
- ENG.9.1.P1 (İngilizce): Students can select and use target phonological aspects such as pronunciation and intonation (telaffuz becerisi) [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Almanca: tanışma ve fırın

**Kazanımlar**

- DE.5.1.SP3.3 (Almanca (5-8)): Die Schüler können kurze Aussagen und einfache Dialoge situationsgerecht organisieren und gelernte Redemittel in neuen Kommunikationssituationen anwenden. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)
- DE.8.3.SP3.3 (Almanca (5-8)): Die Schüler können ihren mündlichen Beitrag zum Thema Rund ums Kochen sinnvoll strukturieren und relevante Inhalte auswählen. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Arapça: tanışma ve çarşı

**Kazanımlar**

- ARP.5.1.5.3 (Arapça (ortaokul, İHO)): Selamlaşma, tanışma ve vedalaşmayla ilgili konuşmalarında taklit ederek sözlü içerik oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)
- ARP.7.2.5.3 (Arapça (ortaokul, İHO)): Alışverişle ilgili konuşmalarında taklit ederek sözlü içerik oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Fransızca: tanışma ve kafe

**Kazanımlar**

- A1.1 Thème 2 (Fransızca): L’éducation: Répondre à des questions personnelles. Utiliser des expressions élémentaires de salutations et de congé. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=341)
- A1.1 Thème 7 (Fransızca): La communication: Commander un repas. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=341)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Siber güvenlik: oltalama

**Kazanımlar**

- BTY.6.4.3 (Bilişim Teknolojileri ve Yazılım): Siber ortamda güvenlik önlemlerini yönetebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Mesajlar kurgudur. Gerçek durumda ailene ve öğretmenine söyle; ihbarweb.org.tr üzerinden bildirim yapılabilir.

## İngilizce: okul ve günlük düzen

**Kazanımlar**

- ENG.9.2.S3 (İngilizce): Students can produce meaningful and accurate spoken content related to the current theme on 'classroom life with classmates, friendships, daily and study routines, habits, and activities' [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)
- ENG.9.1.P1 (İngilizce): Students can select and use target phonological aspects such as pronunciation and intonation (telaffuz becerisi) [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## İngilizce: istasyon ve otel

**Kazanımlar**

- ENG.7.5.S3 (İngilizce): Students can produce meaningful and accurate spoken content related to the current theme on 'life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities' [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1903)
- ENG.9.1.P1 (İngilizce): Students can select and use target phonological aspects such as pronunciation and intonation (telaffuz becerisi) [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## İngilizce: doktor ve eczane

**Kazanımlar**

- ENG.10.3.S3 (İngilizce): Students can produce meaningful and accurate spoken content related to the current theme on 'personal life and well-being with body parts, human illnesses and diseases; human nature and human well-being today and in the future; fashion and personal fashion preferences' [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)
- ENG.9.1.P1 (İngilizce): Students can select and use target phonological aspects such as pronunciation and intonation (telaffuz becerisi) [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir dil alıştırmasıdır, sağlık önerisi değildir. Gerçek şikâyette bir yetişkine ve sağlık kuruluşuna başvur.

## İngilizce: telefon ve davet

**Kazanımlar**

- ENG.7.1.S3 (İngilizce): Students can produce meaningful and accurate spoken content related to the current theme on 'school life and education with extra-curricular activities at school; competitions and celebrations at school; national days and celebrations' [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1903)
- ENG.9.1.P1 (İngilizce): Students can select and use target phonological aspects such as pronunciation and intonation (telaffuz becerisi) [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## İngilizce: cümle kurma

**Kazanımlar**

- ENG.9.2.G1 (İngilizce): Students can select and use target grammatical language items efficiently, effectively, and accurately, based on the current content about 'classroom life with classmates, friendships, daily and study routines, habits, and activities' [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1906)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Almanca: okul ve günlük düzen

**Kazanımlar**

- DE.5.5.SP3.3 (Almanca (5-8)): Die Schüler können über ihren Stundenplan und Schulalltag sprechen, einfache Dialoge führen und ihre mündliche Leistung reflektieren. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)
- DE.6.2.SP3.3 (Almanca (5-8)): Die Schüler können strukturiert über ihren Tagesablauf berichten. Sie können mit Mitschülern ihren Tagesablauf austauschen und reflektieren ihre mündliche Ausdrucksfähigkeit. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Almanca: istasyon ve yol tarifi

**Kazanımlar**

- DE.7.6.SP3.3 (Almanca (5-8)): Die Schüler können Inhalte zu den Themen Reiseziele und Reisevorbereitungen sinnvoll organisieren und in einfachen Sprechsituationen klar und situationsgerecht anwenden. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)
- DE.6.5.SP3.3 (Almanca (5-8)): Die Schüler können klar und verständlich über Wegbeschreibungen, Orte und Geschäfte in ihrer Umgebung sprechen und können passende Redemittel anwenden. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Almanca: doktor ve eczane

**Kazanımlar**

- DE.7.4.SP3.3 (Almanca (5-8)): Die Schüler können Inhalte zum Thema Körper und Gesundheit sinnvoll organisieren und in einfachen Sprechsituationen anwenden. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir dil alıştırmasıdır, sağlık önerisi değildir. Gerçek şikâyette bir yetişkine ve sağlık kuruluşuna başvur.

## Almanca: telefon ve davet

**Kazanımlar**

- DE.8.2.SP3.3 (Almanca (5-8)): Die Schüler können Inhalte zum Thema besondere Tage und Traditionen in Türkiye sinnvoll organisieren und in kurzen Sprechsituationen korrekt und zusammenhängend ausdrücken. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)
- DE.8.4.SP3.3 (Almanca (5-8)): Die Schüler können ihren mündlichen Beitrag zum Thema Medien und Kommunikation sinnvoll strukturieren und relevante Inhalte auswählen. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Almanca: cümle kurma

**Kazanımlar**

- DE.5.5.G1.1 (Almanca (5-8)): Die Schüler können grundlegende grammatische Strukturen im Zusammenhang mit dem Schulalltag erkennen und sie können diese in einfachen Sätzen korrekt anwenden. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)
- DE.6.2.G1.1 (Almanca (5-8)): Die Schüler können zielgerichtet die grammatischen Strukturen erkennen und verwenden, um den Tagesablauf sprachlich korrekt und situationsangemessen zu beschreiben. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2023)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Fransızca: okul ve günlük düzen

**Kazanımlar**

- A1.1 Thème 2 (Fransızca): L’éducation: Répondre à des questions personnelles. Utiliser des expressions élémentaires de salutations et de congé. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=341)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Fransızca: istasyon ve otel

**Kazanımlar**

- A1.1 Thème 6 (Fransızca): Les rêves et les plans: Se débrouiller avec les nombres, les quantités, l’argent et l’heure. Demander et indiquer le prix. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=341)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Fransızca: doktor ve eczane

**Kazanımlar**

- A1.1 Thème 5 (Fransızca): Le sport: Instructions / indications (santé : Qu’est-ce que tu as ? J’ai mal …) [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=341)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir dil alıştırmasıdır, sağlık önerisi değildir. Gerçek şikâyette bir yetişkine ve sağlık kuruluşuna başvur.

## Fransızca: telefon ve davet

**Kazanımlar**

- A1.1 Thème 4 (Fransızca): La jeunesse: Dire / demander l’heure. Faire une conversation au téléphone. Accepter et refuser une proposition. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=341)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Fransızca: cümle kurma

**Kazanımlar**

- A1.1 Thème 3 (Fransızca): Les métiers: Utiliser la négation. [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=341)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

## Arapça: okul ve günlük düzen

**Kazanımlar**

- ARP.6.2.5.3 (Arapça (ortaokul, İHO)): Okul, okulun bölümleri ve okulda bulunan eşyalarla ilgili konuşmalarında taklit ederek sözlü içerik oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)
- ARP.8.1.5.3 (Arapça (ortaokul, İHO)): Günlük etkinliklerle ilgili konuşmalarında taklit ederek sözlü içerik oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

- [VARSAYIM: Konuşmalarda eril hitap biçimi kullanıldı; kadına hitapta ekler değişir.]

## Arapça: yolculuk ve yol tarifi

**Kazanımlar**

- ARP.7.3.5.3 (Arapça (ortaokul, İHO)): Ulaşımla ilgili konuşmalarında taklit ederek sözlü içerik oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

- [VARSAYIM: Konuşmalarda eril hitap biçimi kullanıldı; kadına hitapta ekler değişir.]

## Arapça: doktor ve eczane

**Kazanımlar**

- ARP.8.2.5.3 (Arapça (ortaokul, İHO)): Sağlık ve sporla ilgili konuşmalarında taklit ederek sözlü içerik oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir dil alıştırmasıdır, sağlık önerisi değildir. Gerçek şikâyette bir yetişkine ve sağlık kuruluşuna başvur.

- [VARSAYIM: Konuşmalarda eril hitap biçimi kullanıldı; kadına hitapta ekler değişir.]

## Arapça: telefon ve davet

**Kazanımlar**

- ARP.8.3.5.3 (Arapça (ortaokul, İHO)): İletişimle ilgili konuşmalarında taklit ederek sözlü içerik oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

- [VARSAYIM: Konuşmalarda eril hitap biçimi kullanıldı; kadına hitapta ekler değişir.]

## Arapça: cümle kurma

**Kazanımlar**

- ARP.5.1.2.1 (Arapça (ortaokul, İHO)): Selamlaşma, tanışma ve vedalaşmayla ilgili dinlediği/izlediği içerikteki hedef dil yapılarını kullanabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)
- ARP.5.2.2.1 (Arapça (ortaokul, İHO)): Sınıf eşyaları ve eğitim araçlarıyla ilgili dinlediği/izlediği içerikteki hedef dil yapılarını kullanabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2027)

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hazır seçenekli bir alıştırmadır. Gerçek konuşmada söz akışı değişir; arkadaşınla canlı da dene.

- [VARSAYIM: Konuşmalarda eril hitap biçimi kullanıldı; kadına hitapta ekler değişir.]

## Perspektif çizimi

**Kazanımlar**

- GS.9.2.3 (Görsel Sanatlar): Üç boyutlu geometrik nesnelerin perspektif çizimini tasarlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2003)
- GS.9.2.4 (Görsel Sanatlar): Üç boyutlu geometrik nesnelerin perspektif çizimini oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2003)
- GS.10.2.1 (Görsel Sanatlar): İç mekânların perspektif çizimini oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2003)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Kaçış noktası | Tek / İki | - | - |
| Göz yüksekliği | 0.2 – 12 | 0.2 | m |
| Binaya uzaklık | 6 – 40 | 1 | m |
| Bakış yönü | -30 – 30 | 1 | ° |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Kamera perspektifi hesaplanır. Elle çizimde cetvel ve gözlem gerekir.

## Renk uyumu ve kontrast

**Kazanımlar**

- GS.9.2.5 (Görsel Sanatlar): Renk armonileri ile sanatsal ürün oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2003)
- [VARSAYIM: kod doğrulanmalı] (Grafik ve Fotoğraf): Afiş tasarımında renk ve okunurluk

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Zemin rengi | 0 – 355 | 5 | ° |
| Zemin açıklığı | 5 – 95 | 5 | % |
| Yazı rengi | 0 – 355 | 5 | ° |
| Yazı açıklığı | 5 – 95 | 5 | % |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Ekran rengi ile baskı rengi farklı görünür; baskıdan önce prova alınır.

## Fotoğrafta pozlama

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Grafik ve Fotoğraf, Temel Fotoğraf 9): Doğru pozlama için diyafram, enstantane ve ISO ayarı

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ortam | Güneşli (EV 15) / Bulutlu (EV 12) / Spor salonu (EV 8) | - | - |
| Diyafram | f/2,8 / f/4 / f/5,6 / f/8 / f/11 / f/16 | - | - |
| Enstantane | 1/30 / 1/60 / 1/125 / 1/250 / 1/500 / 1/1000 | - | - |
| ISO | 100 / 200 / 400 / 800 / 1600 / 3200 | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Benzetimde koşucu 4 m/s hızda ve sabit uzaklıktadır. Gerçek kamerada ışık ölçer kullanılır.

- [VARSAYIM: Alan derinliği, 50 mm mercek ve yakın çekim için yaklaşık alındı.]

## Seramik çarkı (3B)

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Görsel Sanatlar): Seramik çamuruyla üç boyutlu biçimlendirme

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Taban yarıçapı | 3 – 10 | 0.5 | cm |
| Karın yarıçapı | 3 – 14 | 0.5 | cm |
| Ağız yarıçapı | 1.5 – 12 | 0.5 | cm |
| Yükseklik | 8 – 35 | 1 | cm |
| Et kalınlığı | 3 – 20 | 1 | mm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Çekme oranı çamura göre %8-14 değişir. Gerçek fırını yalnız yetişkin kullanır.

- [VARSAYIM: Toplam çekme %12 alındı.]

## Notalar ve aralıklar

**Kazanımlar**

- MÜZ.9.1.4 (Müzik): Müzikte tonal yapıyı çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2025)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| 1. nota | Do / Do♯ / Re / Re♯ / Mi / Fa / Fa♯ / Sol / Sol♯ / La / La♯ / Si / Do | - | - |
| 2. nota | Do / Do♯ / Re / Re♯ / Mi / Fa / Fa♯ / Sol / Sol♯ / La / La♯ / Si / Do | - | - |
| Çalış | Birlikte / Arka arkaya | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Eşit düzenli piyano perdesi kullanılır. Türk müziğinde bu perdelerin arasında koma sesleri de vardır.

## Ses kaydı stüdyosu

**Kazanımlar**

- BTY.6.2.5 (Bilişim Teknolojileri ve Yazılım): Ses düzenleme programlarından yararlanabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2024)
- [VARSAYIM: kod doğrulanmalı] (Müzik): Ses kayıt ve düzenleme araçlarını kullanma

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ses kaynağı | Fısıltı / Konuşma / Davul | - | - |
| Mikrofon uzaklığı | 5 – 200 | 5 | cm |
| Kazanç | 0 – 60 | 1 | dB |
| Örnekleme hızı | 4 – 48 | 1 | kHz |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| SES-U01 | Sayısal kırpılma | Tepe düzeyi > 0 dBFS | Sayısal ortamda 0 dBFS üstü değer kaydedilemez. |

**Gerçekten farkı:** Gerçek mikrofonun duyarlılığı ve odanın yankısı değişir. Kişilerin sesini izinsiz kaydetme.

- [VARSAYIM: 0 dB kazançta 118 dB ses basıncı 0 dBFS kabul edildi; oda gürültüsü 28 dB.]

## Nabız ve antrenman bölgesi

**Kazanımlar**

- BES.5.1.4 (Beden Eğitimi ve Spor): Fiziksel uygunluk kavramını açıklayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1946)
- BES.6.1.2 (Beden Eğitimi ve Spor): Fiziksel uygunluk ve zindelik arasındaki ilişkiyi çözümleyebilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1946)
- BES.9.1.2 (Beden Eğitimi ve Spor): Fiziksel uygunluk bileşenlerinden gücü sağlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1955)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Yaş | 10 – 60 | 1 | yıl |
| Dinlenme nabzı | 45 – 95 | 1 | atım/dk |
| Koşu hızı | 0 – 18 | 0.5 | km/sa |
| Süre | 5 – 60 | 5 | dk |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| SPR-A01 | Aşırı yoğunluk | Yoğunluk ≥ %95 | Kaslara oksijen yetişmez, laktat birikir. |

**Gerçekten farkı:** Ortalama kişi modelidir; sağlık sorunu olan öğrenci hekim onayıyla çalışır.

- [VARSAYIM: En yüksek nabız 208 − 0,7 × yaş; oksijen kapasitesi 45 mL/kg/dk ve kütle 55 kg alındı.]

## Biyomekanik: kol kaldıracı

**Kazanımlar**

- FB.8.2.1 (Fen Bilimleri): Basit makineleri sınıflandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- BES.9.1.2 (Beden Eğitimi ve Spor): Fiziksel uygunluk bileşenlerinden gücü sağlayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=1955)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ağırlık | 0 – 30 | 1 | kg |
| Dirsek açısı | 20 – 160 | 5 | ° |
| Ön kol boyu | 20 – 40 | 1 | cm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Yalnız pazı kası hesaplanır; gerçekte birkaç kas birlikte çalışır.

- [VARSAYIM: Kas bağlantısı 4 cm, ön kol kütlesi 1,5 kg alındı.]

## Köprü kirişi tasarımı

**Kazanımlar**

- TT.7.4.1 (Teknoloji ve Tasarım): Tasarım problemini çözmek için ürün oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2230)
- TT.8.5.1 (Teknoloji ve Tasarım): Mühendislik ve tasarım arasındaki ilişkiyi sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2230)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Malzeme | Çam / Alüminyum / Çelik | - | - |
| Açıklık | 2 – 12 | 0.5 | m |
| Kiriş genişliği | 5 – 50 | 1 | cm |
| Kiriş yüksekliği | 5 – 60 | 1 | cm |
| Ortadaki yük | 100 – 5000 | 100 | kg |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| KPR-K01 | Kiriş kırılması | Güvenlik katsayısı < 1 | Gerilme malzemenin dayanımını aşar. |

**Gerçekten farkı:** Basit mesnetli dolu kiriş hesabıdır. Gerçek köprüyü inşaat mühendisi tasarlar.

- [VARSAYIM: Malzeme dayanımları tipik değerlerdir.]

## Dişli çarklar

**Kazanımlar**

- FB.8.2.1 (Fen Bilimleri): Basit makineleri sınıflandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2334)
- TT.8.5.1 (Teknoloji ve Tasarım): Mühendislik ve tasarım arasındaki ilişkiyi sorgulayabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2230)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Döndüren dişli | 8 – 48 | 2 | diş |
| Döndürülen dişli | 8 – 48 | 2 | diş |
| Ara dişli | Yok / Var | - | - |
| Motor hızı | 10 – 300 | 10 | dev/dk |
| Motor torku | 1 – 20 | 1 | N·m |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Dönen dişliye el uzatılmaz. Animasyon, gözle izlenebilsin diye dört kat yavaştır.

- [VARSAYIM: Verim %96 alındı.]

## Ürün tasarımı: tablet standı (3B)

**Kazanımlar**

- TT.8.4.3 (Teknoloji ve Tasarım): Ergonomik bir ürün oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2230)
- TT.8.5.4 (Teknoloji ve Tasarım): Tasarım ürünü oluşturabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2230)
- DS.1.6.1 (Dijital Tasarım): Dijital tasarım sürecinde üç boyutlu modelleme araçlarından yararlanabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2332)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Genişlik | 40 – 200 | 5 | mm |
| Taban derinliği | 30 – 160 | 5 | mm |
| Sırt yüksekliği | 40 – 200 | 5 | mm |
| Yatıklık açısı | 45 – 85 | 1 | ° |
| Kalınlık | 2 – 8 | 0.5 | mm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Hesap yaklaşık kütle ve süre verir; gerçek değer dilimleme programından alınır.

- [VARSAYIM: Tablet 480 g, doluluk etkisi %55, yazdırma hızı 11 cm³/saat alındı.]

## Doğrultucu ve osiloskop

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Elektrik-Elektronik Teknolojisi): Doğrultma ve filtre devrelerini kurup osiloskopla ölçme

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Doğrultucu | Yarım dalga / Köprü (tam dalga) | - | - |
| Trafo çıkışı | 5 – 24 | 1 | V AC |
| Kondansatör | 0 – 4700 | 100 | µF |
| Yük direnci | 10 – 500 | 10 | Ω |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** İdeal diyot düşümü 0,7 V alındı. Şebeke gerilimi öldürücüdür; gerçek devre yalıtılmış düşük gerilimle ve öğretmenle kurulur.

## PCB iz genişliği

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Elektrik-Elektronik Teknolojisi): Baskı devre çiziminde iz genişliği belirleme

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Akım | 0.1 – 10 | 0.1 | A |
| İz genişliği | 0.1 – 8 | 0.1 | mm |
| Bakır kalınlığı | 35 µm / 70 µm | - | - |
| İz uzunluğu | 10 – 200 | 5 | mm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| PCB-A01 | İz aşırı ısındı | İz sıcaklığı ≥ 130 °C | Dar kesit yüksek direnç yapar; ısı akımın karesiyle artar. |

**Gerçekten farkı:** IPC-2221 dış katman yaklaşımı kullanılır. Üretimde kart üreticisinin kuralları geçerlidir.

## PLC ile konveyör

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Endüstriyel Otomasyon Teknolojileri): PLC ile mühürlemeli başlat-durdur ve zamanlayıcılı konveyör programı

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Mühürleme kontağı | Yok / Var | - | - |
| Durdur kontağı | Bağlı değil / Normalde kapalı | - | - |
| Sensörde bekleme | Yok / Var | - | - |
| Dolum zamanlayıcısı | 0.5 – 8 | 0.5 | s |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| PLC-K01 | Durdurulamayan bant | Mühürleme var, durdur bağlı değil | Mühür kontağı motoru sürekli enerjili tutar. |

**Gerçekten farkı:** 24 saniyelik örnek giriş senaryosu her taramada 0,1 s hesaplanır. Gerçek hatta risk değerlendirmesi zorunludur.

## Robot kolu

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Endüstriyel Otomasyon Teknolojileri): Robot kolunda eklem ve doğrusal hareket programlama

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Omuz açısı | 0 – 180 | 1 | ° |
| Dirsek açısı | -150 – 150 | 1 | ° |
| Parça | 0 – 2 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| RBT-K01 | Masaya çarpma | Tutucu veya dirsek masa altında | Hedef açı çalışma sınırının dışına çıkar. |

**Gerçekten farkı:** İki eklemli düzlem robotudur; sanayi robotlarında genelde altı eksen vardır.

## Üretim hattı dengeleme

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Endüstriyel Otomasyon Teknolojileri): Üretim hattında çevrim süresi ve darboğaz analizi

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Kesim istasyonu | 1 – 5 | 1 | çalışan |
| Kaynak istasyonu | 1 – 5 | 1 | çalışan |
| Paketleme istasyonu | 1 – 5 | 1 | çalışan |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Süreler sabit alındı. Gerçekte arıza, fire ve yorgunluk payı eklenir.

- [VARSAYIM: İstasyon süreleri örnek değerlerdir.]

## CNC freze: G-kod

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Makine ve Tasarım, CNC 10): CNC freze tezgâhında program yazar, benzetim yapar

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| İş resmi | 0 – 2 | 1 | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| CNC-K01 | Program durduruldu | Ayrıştırıcı hatalı satır buldu | Kesici, hızlı ilerlemede veya dönmeden parçaya girer. |

**Gerçekten farkı:** G0, G1, G17, G21, G54, G90, M3, M5, M30 desteklenir. Gerçek tezgâhta önce boşta deneme yapılır.

## Kaynakta ısı girdisi

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Makine ve Tasarım, Kaynak): Kaynak parametrelerini malzeme kalınlığına göre ayarlama

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Akım | 60 – 300 | 5 | A |
| Gerilim | 14 – 32 | 0.5 | V |
| İlerleme hızı | 100 – 800 | 10 | mm/dk |
| Sac kalınlığı | 2 – 10 | 1 | mm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| KYN-A01 | Sac deliniyor | Nüfuziyet kalınlığın %95’ini aşar | Birim boya düşen ısı fazladır. |

**Gerçekten farkı:** Nüfuziyet formülü öğretim amaçlı yaklaşımdır. Gerçek kaynakta onaylı kaynak şartnamesi (WPS) kullanılır.

- [VARSAYIM: Verim 0,8; nüfuziyet katsayısı örnek değerdir.]

## EKG cihazı

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Biyomedikal Cihaz Teknolojileri, Biyo Sinyal İzleme 11): EKG cihazının bağlantısını, ayarını ve arıza kontrolünü yapar

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Kayıt | Hasta A / Hasta B / Hasta C | - | - |
| Kâğıt hızı | 25 mm/s / 50 mm/s | - | - |
| Kazanç | 5 mm/mV / 10 mm/mV / 20 mm/mV | - | - |
| 50 Hz filtresi | Kapalı / Açık | - | - |
| Elektrot teması | Kuru / Jelli | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Yapay üretilmiş eğitim izidir; tanı için kullanılamaz.

- [VARSAYIM: Dalga biçimi ve parazit düzeyleri örnek değerlerdir.]

## Pastörizasyon

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Gıda Teknolojisi, Gıda Muhafaza 10): Isıl işlemle muhafaza yapar
- [VARSAYIM: kod doğrulanmalı] (Gıda Teknolojisi, Gıda Mikrobiyolojisi 9): Mikrobiyal gelişmeyi etkileyen etkenler

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Sıcaklık | 50 – 95 | 1 | °C |
| Süre | 1 – 600 | 1 | s |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| GDA-A01 | Tehlikeli sıcaklık bölgesi | Sıcaklık < 60 °C ve azalma < 1 log | Düşük sıcaklıkta mikroplar ölmez. |

**Gerçekten farkı:** Örnek D ve z değerleriyle öğretim modelidir. Üretimde mevzuat ve HACCP planı geçerlidir.

- [VARSAYIM: D₇₂ = 3 s, z = 7 °C; vitamin için D₇₂ = 1500 s, z = 30 °C alındı.]

## Akıllı sera

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Tarım Teknolojileri): Serada sıcaklık, nem ve havalandırmayı düzenleme

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Dış sıcaklık | -5 – 40 | 1 | °C |
| Güneş ışınımı | 0 – 1000 | 50 | W/m² |
| Havalandırma açıklığı | 0 – 100 | 5 | % |
| Isıtma | 0 – 200 | 10 | W/m² |
| Sisleme | 0 – 100 | 5 | % |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| SRA-A01 | Sıcak stresi | Sıcaklık ≥ 42 °C | Giren güneş enerjisi dışarı atılamaz. |

**Gerçekten farkı:** Tek bölmeli ısı dengesi modelidir; gerçek serada sıcaklık her noktada aynı değildir.

- [VARSAYIM: Isı geçiş ve nem katsayıları örnek değerlerdir.]

## Toprak analizi ve sulama

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Tarım Teknolojileri): Toprak analizi yorumlama ve sulama suyu hesabı
- COĞ.10.3.2 (Coğrafya): Yeryüzü şekillerinin oluşumunda etkili olan aşınma ve çözünme süreçleri ile iklim ve kayaç özellikleri arasındaki ilişkileri yapılandırabilme [Kaynak](https://mufredat.meb.gov.tr/ProgramDetay.aspx?PID=2251)

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Kum | 5 – 90 | 5 | % |
| Kil | 5 – 60 | 5 | % |
| Ölçülen toprak nemi | 5 – 45 | 1 | % |
| Kök derinliği | 20 – 120 | 10 | cm |
| Verilen su | 0 – 150 | 1 | mm |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Rawls yaklaşık denklemleri (organik madde %2) kullanılır. Gerçek sulamada laboratuvar analizi gerekir.

## Hayvan sağlığı: ısı stresi

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Hayvan Yetiştiriciliği ve Sağlığı): Barınak iklimini düzenleme ve ısı stresini tanıma

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Ahır sıcaklığı | 5 – 42 | 1 | °C |
| Bağıl nem | 20 – 95 | 5 | % |
| Hava hızı | 0 – 4 | 0.5 | m/s |
| Duş ve gölge | Yok / Var | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| HYV-K01 | Ağır ısı stresi | İndeks ≥ 90 | Nemli ve sıcak havada vücut ısısı atılamaz. |

**Gerçekten farkı:** Süt kaybı ve fan etkisi yaklaşık değerlerdir. Tanı ve tedavi veteriner hekime aittir.

- [VARSAYIM: Fan ve duş etkisi eş değer sıcaklık düşüşü olarak alındı.]

## Temel yaşam desteği: kalp masajı

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Sağlık Hizmetleri, İlk Yardım Uygulamaları 10): Temel yaşam desteği uygular

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Bası derinliği | 2 – 8 | 0.5 | cm |
| Göğsün geri yükselmesi | Eksik / Tam | - | - |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Sertifikalı ilk yardım eğitiminin yerine geçmez. Gerçek kişide deneme yapılmaz; manken kullanılır.

- [VARSAYIM: Etkinlik yüzdesi öğretim amaçlı bir puandır.]

## Sanal hasta: ilk değerlendirme

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Sağlık Hizmetleri, Temel Mesleki Uygulamalar 9): Yaşam bulgularını değerlendirir, hastayla iletişim kurar

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Kurgu hastadır. Tanı ve tedavi kararı hekime, uygulama yetkili personele aittir.

## Dağıtım rotası

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Ulaştırma Hizmetleri, Lojistik Hesaplamalar 11): Taşıma mesafesi, yakıt ve maliyet hesabı yapar

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Dağıtım bölgesi | Merkez / Sahil | - | - |
| Ortalama hız | 20 – 70 | 5 | km/sa |
| Araç yükü | 1 – 10 | 0.5 | ton |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Kuş uçuşu uzaklık kullanılır; gerçekte trafik, tek yön ve teslim saati de hesaba katılır.

- [VARSAYIM: Yakıt: 14 L/100 km + ton başına 1,4 L alındı.]

## Gemi seyri: akıntı düzeltme

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Denizcilik, Seyir ve Elektronik Seyir 11): Akıntı seyri hesaplamalarını yapar

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Pruva | 0 – 359 | 1 | ° |
| Gemi hızı | 4 – 20 | 0.5 | knot |
| Akıntının gittiği yön | 0 – 355 | 5 | ° |
| Akıntı hızı | 0 – 6 | 0.5 | knot |
| İstenen rota | 0 – 355 | 5 | ° |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Rüzgâr ve dalga etkisi yoktur. Gerçek seyirde resmî harita ve vardiya düzeni kullanılır.

## Radar ve çatışmayı önleme

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Denizcilik, Seyir ve Elektronik Seyir 11): Radar ve ARPA cihazını kullanır

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Kendi rotamız | 0 – 359 | 1 | ° |
| Hedef kerterizi | 0 – 359 | 1 | ° |
| Hedef mesafesi | 2 – 12 | 0.5 | mil |
| Hedef rotası | 0 – 359 | 1 | ° |
| Hedef hızı | 2 – 20 | 1 | knot |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| RDR-K01 | Çatışma tehlikesi | CPA < 0,5 mil ve süre < 20 dk | Kerteriz değişmeden mesafe azalıyor. |

**Gerçekten farkı:** Hedefin rotası sabit kabul edilir. Gerçek kararı vardiya zabiti COLREG kurallarına göre verir.

## Uçak nasıl havada kalır?

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Uçak Bakım, Uçuş Teorisi): Kaldırma, sürükleme ve perdövitesi açıklama

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| Hava hızı | 60 – 300 | 5 | km/sa |
| Hücum açısı | -4 – 22 | 0.5 | ° |
| Flap | 0 – 30 | 10 | ° |
| Uçak kütlesi | 700 – 1200 | 50 | kg |
| İrtifa | 0 – 4000 | 250 | m |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| UCS-A01 | Perdövites | Hücum açısı kritik açıyı aşar | Hava akımı kanat üstünden kopar. |

**Gerçekten farkı:** Küçük bir eğitim uçağına benzer değerlerle kurulan modeldir; pilotaj eğitimi yerine geçmez.

- [VARSAYIM: Kanat alanı 16,2 m²; kaldırma eğrisi tipik değerlerle çizildi.]

## Hava trafik kontrolü

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Uçak Bakım ve Havacılık): Hava trafik hizmetlerinde ayırma kuralları

**Değişkenler**

| Değişken | Aralık | Adım | Birim |
| --- | --- | --- | --- |
| TK101 dönüşü (sağa +) | -40 – 40 | 1 | ° |
| TK101 seviyesi | 300 – 360 | 10 | x100 ft |
| PC202 hızı | 300 – 480 | 5 | knot |
| PC202 seviyesi | 300 – 360 | 10 | x100 ft |

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |
| ATC-K01 | Ayırma ihlali | Mesafe < 3 mil ve dikey < 1000 ft | Aynı seviyedeki yollar aynı anda kesişir. |

**Gerçekten farkı:** Düz çizgide, sabit hızda uçuş kabul edilir. Gerçek kontrolörlük lisans gerektirir.

## İş güvenliği: atölyede acil durum

**Kazanımlar**

- [VARSAYIM: kod doğrulanmalı] (Ortak alan, İş Sağlığı ve Güvenliği): Acil durumda doğru müdahale sırasını uygular
- [VARSAYIM: kod doğrulanmalı] (Teknoloji ve Tasarım): Atölyede güvenli çalışma

**Değişkenler**

Öğrencinin yazdığı blok programı.

**Arıza türleri**

| Kod | Arıza | Tetik | Mekanizma |
| --- | --- | --- | --- |

**Gerçekten farkı:** Bilgilendirme amaçlıdır. Yangın ve ilk yardımda resmî eğitim gerekir; acil durumda 112 aranır.
