import type { SafetyRule } from '../types';
import { clamp, type LiveModel } from './core';

/**
 * Yarı kesikli ekzotermik kap. "Madde A" ve "Madde B" SOYUTTUR: gerçek bir madde çiftine,
 * orana veya tarife karşılık gelmez. Sabitler yalnızca davranışı öğretmek için seçilmiştir.
 *   r = k(T)·cA·cB·V        k(T) = k25·exp[-Ea/R·(1/T - 1/298,15)]
 *   m·cp·dT/dt = r·|ΔH| - UA·(T - Tc) - UA0·(T - Tortam)
 */
export const KIM = { V: 0.5, mcp: 2092, k25: 0.004, Ea: 70000, R: 8.314, dH: 100000, nA0: 2, nB0: 2, UA: 5, UA0: 0.4, Tort: 22, pAtm: 1.013 };
export interface KimS { T: number; nA: number; nB: number; besl: number; tepe: number; cekis: number; ptepe: number }

const buhar = (T: number) => 1.013 * Math.exp((40700 / 8.314) * (1 / 373.15 - 1 / (T + 273.15)));
/** Kapalı kap: ısınan hava + çözücü buhar basıncı (bar, mutlak) */
export const basinc = (T: number) => KIM.pAtm * ((T + 273.15) / 295.15) + buhar(T) - buhar(22);

const D = {
  sicak: { neden: 'Açığa çıkan ısı, soğutmanın uzaklaştırabildiğinden fazlaydı. Sıcaklık arttıkça tepkime de hızlanır.', mekanizma: 'Termal kaçak: sıcaklık artışı → hız sabitinin (Arrhenius) büyümesi → daha çok ısı → daha yüksek sıcaklık döngüsü.', dogru_sira: ['Besleme hızını düşür veya durdur.', 'Karıştırıcının ve soğutmanın çalıştığını doğrula.', 'Sıcaklık 45 °C altına inmeden beslemeye dönme.'] },
  kacak: { neden: 'Kap güvenli çalışma bölgesinden çıktı. Gerçek bir laboratuvarda sıçrama, buhar ve yanık riski oluşurdu.', mekanizma: 'Birikmiş B maddesi kısa sürede tepkimeye girdi; adyabatik sıcaklık artışı soğutma kapasitesini aştı.', dogru_sira: ['E-Stop: besleme kesilir.', 'Çeker ocak en yüksek çekişe geçer, camı indirilir.', 'Kap 40 °C altına inene kadar açılmaz, öğretmene haber verilir.'] },
  bas: { neden: 'Kapalı kapta sıcaklıkla birlikte basınç yükseldi. Kap ve bağlantılar zorlanır.', mekanizma: 'Isınan gazın genleşmesi ve çözücü buhar basıncının üstel artışı toplandı.', dogru_sira: ['Beslemeyi durdur, soğutmayı en yükseğe al.', 'Tahliye hattının açık olduğunu doğrula.', 'Basınç 1,10 bar altına inmeden kabı açma.'] },
  birik: { neden: 'Karıştırma zayıfken veya kap çok soğukken eklenen B tepkimeye girmeden birikti. Birikme, ertelenmiş ısı demektir.', mekanizma: 'Kütle aktarımı veya düşük sıcaklık hızı sınırladı; tepkimemiş madde potansiyel ısı olarak depolandı.', dogru_sira: ['Önce karıştırıcıyı çalıştır.', 'B maddesini azar azar ekle ve sıcaklık tepkisini izle.', 'Birikme %15 altına inmeden beslemeyi artırma.'] },
};
const r = (x: Omit<SafetyRule, 'modul_id'>): SafetyRule => ({ modul_id: 'kim-ekzotermik', ...x });
export const kimyaKurallari: SafetyRule[] = [
  r({ id: 'K-BIRIK', kanal: 'birikme', op: '>=', esik: 25, geri_donus: 15, birim: '%', sure_s: 5, siddet: 'uyari', aksiyon: 'uyar', kod: 'KIM-U01', ad: 'Tepkimemiş madde birikiyor', debrief: D.birik }),
  r({ id: 'K-T1', kanal: 'sicaklik', op: '>=', esik: 60, geri_donus: 50, birim: '°C', sure_s: 2, siddet: 'uyari', aksiyon: 'uyar', kod: 'KIM-U02', ad: 'Sıcaklık güvenli bandı aştı', debrief: D.sicak }),
  r({ id: 'K-P1', kanal: 'basinc', op: '>=', esik: 1.35, geri_donus: 1.25, birim: 'bar', sure_s: 2, siddet: 'alarm', aksiyon: 'uyar', kod: 'KIM-A01', ad: 'Kap basıncı yükseliyor', debrief: D.bas }),
  r({ id: 'K-T2', kanal: 'sicaklik', op: '>=', esik: 75, geri_donus: 40, birim: '°C', sure_s: 0, siddet: 'kritik', aksiyon: 'ceker_ocak_maks', kod: 'KIM-K01', ad: 'Ekzotermik kaçak', debrief: D.kacak }),
  r({ id: 'K-P2', kanal: 'basinc', op: '>=', esik: 1.6, geri_donus: 1.1, birim: 'bar', sure_s: 0, siddet: 'kritik', aksiyon: 'ceker_ocak_maks', kod: 'KIM-K02', ad: 'Aşırı basınç, tahliye açıldı', debrief: D.bas }),
];

export const kimyaModeli: LiveModel<KimS> = {
  modul_id: 'kim-ekzotermik', dt: 0.5, kurallar: kimyaKurallari,
  baslat: () => ({ T: KIM.Tort, nA: KIM.nA0, nB: 0, besl: 0, tepe: KIM.Tort, cekis: 40, ptepe: basinc(KIM.Tort) }),
  adim(s, g, dt, aktif) {
    const karis = aktif ? g.karistirma / 600 : 0.5; // E-Stop: karıştırıcı orta devirde, ısı dağılımı sürer
    const mix = 0.05 + 0.95 * clamp(karis, 0, 1);
    let ek = 0;
    if (aktif && s.besl < 1) ek = g.ekleme === 1 ? 1 - s.besl : Math.min((g.besleme / 100 / 60) * dt, 1 - s.besl);
    const nB0 = s.nB + ek * KIM.nB0;
    const TK = s.T + 273.15;
    const k = KIM.k25 * Math.exp((-KIM.Ea / KIM.R) * (1 / TK - 1 / 298.15)) * mix;
    // E-Stop'ta sanal bastırıcı sıvı tepkimeyi seyreltir: hız 1/20'ye iner
    const hiz = k * (s.nA / KIM.V) * (nB0 / KIM.V) * KIM.V * (aktif ? 1 : 0.05);
    const d = Math.min(hiz * dt, s.nA, nB0);
    const UA = aktif ? KIM.UA * (0.3 + 0.7 * mix) : KIM.UA * 5;
    const Tc = aktif ? g.sogutma : 5;
    const q = d * KIM.dH - (UA * (s.T - Tc) + KIM.UA0 * (s.T - KIM.Tort)) * dt;
    const T = s.T + q / KIM.mcp;
    return { T, nA: s.nA - d, nB: nB0 - d, besl: s.besl + ek, tepe: Math.max(s.tepe, T), ptepe: Math.max(s.ptepe, basinc(T)), cekis: s.cekis + ((aktif ? 40 : 100) - s.cekis) * Math.min(1, dt / 2) };
  },
  kanallar: (s) => ({ sicaklik: s.T, basinc: basinc(s.T), donusum: (1 - s.nA / KIM.nA0) * 100, birikme: (s.nB / KIM.nB0) * 100, besleme_top: s.besl * 100, cekis: s.cekis, tepe_sicaklik: s.tepe }),
  hedef: (k, o) => k.donusum >= 95 && k.tepe_sicaklik < 60 && !o.some((e) => e.siddet === 'kritik'),
  hedef_sure_s: 10,
  kilit: { aciklama: 'Kap 40 °C ve 1,10 bar altına inmeli, en az 3 dk beklenmeli', en_az_s: 180, saglandi: (k) => k.sicaklik <= 40 && k.basinc <= 1.1 },
};
