import type { SafetyRule } from '../types';
import { clamp, type LiveModel } from './core';

/** Tek hücreli 2000 mAh LiPo şarj modeli (CC/CV). Isınma: I²R + aşırı gerilimde yan tepkime ısısı. */
export const LIP = { Q: 2, R: 0.1, C: 45, hA: 0.11 };
export interface LipS { soc: number; T: number; I: number; V: number; vtepe: number }
export const ocv = (soc: number) => 3.3 + 0.55 * soc + 0.35 * Math.pow(soc, 3) + (soc < 0.08 ? (soc - 0.08) * 4 : 0);

const D = {
  isi: { neden: 'Hücre, güvenli şarj sıcaklığının üstüne çıktı. Isınan LiPo şişer ve yangın riski taşır.', mekanizma: 'Akımın karesiyle artan I²·R ısısı, hücrenin dışarı atabildiği ısıyı geçti.', dogru_sira: ['Şarj akımını 1C (2,0 A) veya altına indir.', 'Şarjı yangına dayanıklı çanta içinde ve gözetimle yap.', 'Hücre soğumadan yeniden şarj etme.'] },
  volt: { neden: 'Hücre gerilimi 4,20 V üst sınırını geçti. Aşırı şarj kalıcı hasar ve termal kaçak başlatır.', mekanizma: 'Yanlış ayarlanan CV sınırı, elektrolitte ısı üreten yan tepkimeleri başlattı.', dogru_sira: ['Şarj cihazında LiPo profilini ve 4,20 V/hücre sınırını seç.', 'Hücre sayısını iki kez doğrula.', 'Aşırı şarj olmuş hücreyi kullanma, atık prosedürünü uygula.'] },
  ters: { neden: 'Artı ve eksi uçlar ters bağlandı. Koruma sigortası akımı kesti.', mekanizma: 'Kaynak ve hücre gerilimi toplandı; yalnız iç direncin sınırladığı çok yüksek akım oluştu.', dogru_sira: ['Bağlamadan önce multimetreyle kutupları ölç.', 'Kırmızı uç artıya, siyah uç eksiye.', 'Enerjiyi en son ver, ilk önce kes.'] },
};
const r = (x: Omit<SafetyRule, 'modul_id'>): SafetyRule => ({ modul_id: 'elk-lipo', ...x });
export const lipoKurallari: SafetyRule[] = [
  r({ id: 'L-TERS', kanal: 'akim', op: '>=', esik: 15, geri_donus: 0, birim: 'A', sure_s: 0, siddet: 'kritik', aksiyon: 'e_stop', kod: 'ELK-K01', ad: 'Ters kutup, sigorta attı', debrief: D.ters }),
  r({ id: 'L-V', kanal: 'gerilim', op: '>=', esik: 4.23, geri_donus: 4.2, birim: 'V', sure_s: 3, siddet: 'alarm', aksiyon: 'uyar', kod: 'ELK-A01', ad: 'Hücre gerilimi sınırı aştı', debrief: D.volt }),
  r({ id: 'L-C', kanal: 'akim', op: '>=', esik: 3, geri_donus: 2, birim: 'A', sure_s: 5, siddet: 'uyari', aksiyon: 'uyar', kod: 'ELK-U02', ad: 'Şarj akımı 1,5C sınırını aştı', debrief: D.isi }),
  r({ id: 'L-T1', kanal: 'hucre_sicakligi', op: '>=', esik: 45, geri_donus: 40, birim: '°C', sure_s: 3, siddet: 'uyari', aksiyon: 'uyar', kod: 'ELK-U01', ad: 'Hücre ısınıyor', debrief: D.isi }),
  r({ id: 'L-T2', kanal: 'hucre_sicakligi', op: '>=', esik: 60, geri_donus: 35, birim: '°C', sure_s: 0, siddet: 'kritik', aksiyon: 'koruma_durdurma', kod: 'ELK-K02', ad: 'Aşırı sıcaklık, şarj kesildi', debrief: D.isi }),
];
export const lipoModeli: LiveModel<LipS> = {
  modul_id: 'elk-lipo', dt: 1, kurallar: lipoKurallari,
  baslat: (g) => ({ soc: 0.2, T: g.ortam ?? 22, I: 0, V: ocv(0.2), vtepe: ocv(0.2) }),
  adim(s, g, dt, aktif) {
    const e = ocv(s.soc);
    let I = 0;
    if (aktif) I = g.kutup === 1 ? (4.2 + e) / (LIP.R + 0.15) : clamp(Math.min(g.akim, (g.vmax - e) / LIP.R), 0, g.akim);
    const V = g.kutup === 1 && aktif ? e - I * LIP.R : e + I * LIP.R;
    const yan = Math.max(0, V - 4.22) * 18 * Math.exp(clamp((s.T - 40) / 18, -2, 3));
    const T = s.T + ((I * I * LIP.R + yan - LIP.hA * (s.T - g.ortam) * (aktif ? 1 : 2)) / LIP.C) * dt * (g.kutup === 1 ? 0.2 : 1);
    const soc = clamp(s.soc + (g.kutup === 1 ? 0 : (I * dt) / 3600 / LIP.Q), 0, 1.15);
    return { soc, T, I, V, vtepe: Math.max(s.vtepe, V) };
  },
  kanallar: (s) => ({ hucre_sicakligi: s.T, gerilim: s.V, akim: s.I, doluluk: s.soc * 100, tepe_gerilim: s.vtepe }),
  hedef: (k, o) => k.doluluk >= 95 && k.tepe_gerilim <= 4.21 && !o.length,
  hedef_sure_s: 10,
  kilit: { aciklama: 'Hücre 35 °C altına inmeli, en az 10 dk gözlenmeli', en_az_s: 600, saglandi: (k) => k.hucre_sicakligi <= Math.max(35, 0) },
};
