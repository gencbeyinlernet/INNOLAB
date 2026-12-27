import type { LabModule, StudentAttemptLog, PuanKalemi } from '../types';

/** Puan ve şans/sahte başarı indeksi. Tamamen kural tabanlıdır, YZ kullanılmaz. */
export const HIZLI_DEGISIM_MS = 1500;
export function degerlendir(m: LabModule, a: StudentAttemptLog): StudentAttemptLog {
  const say = (e: string) => a.hamleler.filter((h) => h.eylem === e).length;
  const kkdYanlis = say('kkd_yanlis'), adimYanlis = say('adim_yanlis'), ipucu = say('ipucu');
  const benzersiz = (s: string) => new Set(a.olaylar.filter((o) => o.siddet === s).map((o) => o.kural_id)).size;
  const kritik = benzersiz('kritik'), alarm = benzersiz('alarm') + benzersiz('uyari');
  const okunan = say('debrief_okundu');
  const kl: PuanKalemi[] = [];
  const ek = (olcut: string, tavan: number, oran: number, gerekce: string) => kl.push({ olcut, tavan, puan: Math.round(tavan * Math.max(0, Math.min(1, oran))), gerekce });
  ek('İSG ve KKD', 20, 1 - kkdYanlis * 0.25, kkdYanlis ? `${kkdYanlis} hatalı KKD kararı` : 'İlk denemede doğru');
  ek('İşlem sırası', 15, 1 - adimYanlis * 0.2, adimYanlis ? `${adimYanlis} hatalı adım` : 'Hatalı adım yok');
  ek('Hedefe ulaşma', 25, a.hedef_basarildi ? 1 : 0, a.hedef_basarildi ? 'Ölçülebilir hedef sağlandı' : 'Hedef sağlanmadı');
  // Hata yapmak değil, hatayı incelemeden geçmek puan kaybettirir.
  const olay = kritik + alarm;
  ek('Hata tespiti ve müdahale', 15, olay === 0 ? 1 : 0.4 + 0.6 * Math.min(1, okunan / olay) - kritik * 0.15, olay ? `${olay} olay türü, ${okunan} inceleme` : 'Olay oluşmadı');
  ek('Hipotez', 10, (a.hipotez?.dogru ? 0.6 : 0.2) + ((a.hipotez?.gerekce.trim().length ?? 0) >= 15 ? 0.4 : 0), a.hipotez?.dogru ? 'Tahmin sonuçla uyumlu' : 'Tahmin sonuçla uyuşmadı');
  ek('Süreci açıklama', 15, a.kavram.toplam ? a.kavram.dogru / a.kavram.toplam : 0, `${a.kavram.dogru}/${a.kavram.toplam} kavram sorusu`);

  const nedenler: string[] = [];
  let idx = 0;
  const p = (n: number, s: string) => { idx += n; nedenler.push(`${s} (+${n})`); };
  if (!a.hipotez?.dogru) p(20, 'Hipotez sonuçla çelişiyor');
  if (a.kavram.toplam && a.kavram.dogru / a.kavram.toplam < 0.67) p(30, 'Kavram sorularında açıklama yetersiz');
  if (a.basarili_tekrar < 2) p(20, 'Başarı ikinci kez gösterilmedi');
  const d = a.hamleler.filter((h) => h.eylem === 'degisken' || h.eylem === 'adim_yanlis');
  const hizli = d.filter((h, i) => i > 0 && h.t_ms - d[i - 1].t_ms < HIZLI_DEGISIM_MS).length;
  if (d.length >= 6 && hizli / (d.length - 1) >= 0.4) p(20, 'Gözlemden hızlı ardışık deneme');
  if (olay > 0 && okunan < olay) p(10, 'Olay açıklaması okunmadan geçildi');
  if (ipucu >= 3) p(10, 'Yoğun ipucu kullanımı');
  const indeks = Math.min(100, idx);
  const karar = !a.hedef_basarildi ? 'basarisiz' : indeks >= 50 ? 'sans_suphesi' : a.basarili_tekrar < 2 ? 'tekrar_gerekli' : 'dogrulanmis';

  const telafi: string[] = [];
  if (kkdYanlis) telafi.push('İSG kapısını tekrar et: her KKD seçiminin nedenini oku.');
  if (kritik) telafi.push(`"${a.olaylar.find((o) => o.siddet === 'kritik')!.ad}" olayının açıklamasını oku ve aynı senaryoyu güvenli ayarlarla yinele.`);
  if (a.kavram.dogru < a.kavram.toplam) telafi.push(`"${m.konu}" konusunu yinele, sonra kavram sorularını yeniden çöz.`);
  if (a.hedef_basarildi && a.basarili_tekrar < 2) telafi.push('Farklı başlangıç değerleriyle aynı hedefe bir kez daha ulaş.');
  if (!a.hedef_basarildi) telafi.push('Tek seferde tek değişken değiştir ve grafiğin tepkisini bekle.');
  if (!telafi.length) telafi.push('Bir üst zorluk senaryosuna geç.');
  return { ...a, puan: kl.reduce((t, k) => t + k.puan, 0), puan_kalemleri: kl, sans: { indeks, karar, nedenler }, telafi };
}
