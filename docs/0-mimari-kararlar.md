# Mimari ve kararlar

| Konu | Karar | Neden |
| --- | --- | --- |
| Yayın | Tek `index.html`, internetsiz de açılır | GitHub Pages ve akıllı tahta için kurulum gerekmez |
| Arayüz | React 18, TypeScript, Three.js, esbuild | 3B motor ve hücre, tip güvenliği, 1,1 MB çıktı |
| Hesap | `src/engine` içinde sabit adımlı saf fonksiyonlar | Aynı girdi hep aynı sonucu verir, test edilebilir |
| Yapay zekâ | Yalnız ipucu ve yorum üretir | Sayı, puan ve alarm kararı yapay zekâya bırakılmaz |
| Kayıt | Tarayıcının `localStorage` alanı | Pages sunucu çalıştırmaz |
| Sunucu | `supabase/migrations` içinde Postgres şeması ve satır düzeyi yetki | Çok cihazlı kullanıma hazır, 25 yetki testi var |

## Akış

İSG kapısı → Hipotez → Simülasyon → Kavram soruları ve rapor

## Yapay zekâ sırası

1. Sağduyu sunucusu (`kultursense.vercel.app/api/asistan`). Yönetici kapatabilir veya değiştirebilir.
2. Sayfa claude.ai içinde açıksa Claude.
3. İkisi de yoksa kural tabanlı yerel koç.

Sunucuya yalnız soru, sohbetin son mesajları, modül bilgisi ve telemetri özeti gider. Ad, sınıf ve okul gitmez. Tehlikeli tarif soruları sunucuya hiç gönderilmez.

## Bugünkü sınırlar

- Kayıtlar cihazda kalır. Öğretmen başka cihazdaki öğrenciyi göremez; yönetici panelindeki yedek ile taşınır.
- PIN yalnız ekran kilididir. Gerçek yetkilendirme, Supabase bağlanınca sunucuda çalışır. Arayüz henüz Supabase'e bağlı değildir.
- Puanı tarayıcı hesaplar. Karne notunda kullanılmamalıdır.
