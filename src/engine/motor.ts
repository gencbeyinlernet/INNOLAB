import type { SafetyRule } from '../types';
import { clamp, type LiveModel } from './core';

/**
 * 1,6 L sınıfı buji ateşlemeli motorun eğitim modeli (dinamometrede).
 *   J·dω/dt = T_yanma - T_sürtünme - T_yük
 *   C·dTs/dt = Q_yanma + Q_sürtünme - UA(termostat, fan, sıvı)·(Ts - Tort)
 * Koruma kapalıyken hasar integrali büyür; koruma açıkken ECU motoru önce durdurur.
 */
export const MOT = { J: 0.18, C: 42000, Tort: 22, Tmax: 160, rolanti: 850 };
export interface MotS { rpm: number; Ts: number; Ty: number; Tb: number; yatak: number; conta: number; gaz: number }

const tork = (rpm: number) => MOT.Tmax * clamp(1 - Math.pow((rpm - 3800) / 5600, 2), 0.25, 1) * (rpm < 300 ? 0.6 : 1);
export const yagBasinci = (rpm: number, Ty: number, yag: number) => {
  const sev = clamp((yag - 12) / 38, 0, 1); // %12 altında süzgeç hava emer, %50 üstünde tam basınç
  const vis = clamp(1.25 - (Ty - 60) / 160, 0.45, 1.4);
  return clamp((rpm / 1000) * 1.35 * vis, 0, 5) * sev;
};
const film = (p: number, rpm: number) => (rpm < 100 ? 1 : clamp(p / Math.max(0.5, (rpm / 1000) * 0.6), 0, 1));

const D = {
  yag: { neden: 'Yatak yüzeylerini ayıran yağ filmi kayboldu. Metal metale sürtünen yataklar saniyeler içinde ısınır.', mekanizma: 'Hidrodinamik yağlama → sınır sürtünme. Sürtünme torku arttı; motor aynı devir için daha çok gaz istedi, gücü yetmeyince devir düşer.', dogru_sira: ['Motoru hemen durdur, yeniden çalıştırma.', 'Kontağı kapat, anahtarı al, kilitle ve etiketle (LOTO).', 'Soğumasını bekle, yağ seviyesini ölç, kaçağı bul, sonra tamamla.'] },
  hararet: { neden: 'Üretilen ısı radyatörden atılamadı. Sıcak sistem basınçlıdır; kapağı açmak ağır haşlanmaya yol açar.', mekanizma: 'Eksik sıvı veya duran fan ısı aktarım katsayısını (UA) düşürdü, sıcaklık eğrisi termostat bandını aştı.', dogru_sira: ['Yükü ve devri düşür, motoru durdur.', 'LOTO uygula, radyatör kapağına dokunma.', 'Soğutma sıvısı 50 °C altına inince seviyeyi ve fanı kontrol et.'] },
  yatak: { neden: 'Motor yağsız çalışmaya devam ettiği için krank yatağı sardı. Bu onarım motorun tamamen sökülmesini gerektirir.', mekanizma: 'Yatak malzemesi yüksek sıcaklıkta yumuşadı ve mile yapıştı; krank dönemez hale geldi.', dogru_sira: ['Marşa tekrar basma.', 'LOTO uygula, soğumayı bekle.', 'Karteri sök, yatak ve mil ölçümü yap, arızalı parçayı raporla.'] },
  conta: { neden: 'Aşırı ısınan silindir kapağı eğildi ve conta sızdırmazlığını kaybetti. Soğutma sıvısı yanma odasına geçebilir.', mekanizma: 'Kapak ile blok arasındaki ısıl genleşme farkı conta sıkma kuvvetini düşürdü.', dogru_sira: ['Motoru durdur, LOTO uygula.', 'Soğuyunca kompresyon ve sızdırmazlık testi yap.', 'Kapak düzlüğünü ölç, contayı değiştir, üreticinin sıkma sırasını uygula.'] },
};
const r = (x: Omit<SafetyRule, 'modul_id'>): SafetyRule => ({ modul_id: 'oto-hararet', ...x });
const DONUYOR = { kanal: 'rpm', op: '>=' as const, esik: 600 };
const KORUMA = { kanal: 'koruma', op: '>=' as const, esik: 1 };
export const motorKurallari: SafetyRule[] = [
  r({ id: 'M-YAG1', kanal: 'yag_basinci', op: '<=', esik: 0.8, geri_donus: 1, birim: 'bar', sure_s: 3, siddet: 'alarm', aksiyon: 'uyar', kod: 'P0524', ad: 'Motor yağ basıncı çok düşük', kosul: DONUYOR, debrief: D.yag }),
  r({ id: 'M-YAG2', kanal: 'yatak_sicakligi', op: '>=', esik: 135, geri_donus: 90, birim: '°C', sure_s: 0, siddet: 'kritik', aksiyon: 'koruma_durdurma', kod: 'MOT-K01', ad: 'Yatak sıcaklığı koruması', kosul: KORUMA, debrief: D.yag }),
  r({ id: 'M-T1', kanal: 'sogutma_sicakligi', op: '>=', esik: 105, geri_donus: 98, birim: '°C', sure_s: 3, siddet: 'uyari', aksiyon: 'uyar', kod: 'MOT-U01', ad: 'Hararet yükseliyor', debrief: D.hararet }),
  r({ id: 'M-T2', kanal: 'sogutma_sicakligi', op: '>=', esik: 115, geri_donus: 90, birim: '°C', sure_s: 2, siddet: 'kritik', aksiyon: 'koruma_durdurma', kod: 'P0217', ad: 'Motor aşırı ısındı, koruma durdurdu', kosul: KORUMA, debrief: D.hararet }),
  r({ id: 'M-H1', kanal: 'yatak_hasari', op: '>=', esik: 100, geri_donus: -1, birim: '%', sure_s: 0, siddet: 'kritik', aksiyon: 'hasar_kaydi', kod: 'MOT-H01', ad: 'Krank yatağı sardı', debrief: D.yatak }),
  r({ id: 'M-H2', kanal: 'conta_hasari', op: '>=', esik: 100, geri_donus: -1, birim: '%', sure_s: 0, siddet: 'kritik', aksiyon: 'hasar_kaydi', kod: 'MOT-H02', ad: 'Silindir kapak contası yandı', debrief: D.conta }),
];

export const motorModeli: LiveModel<MotS> = {
  modul_id: 'oto-hararet', dt: 0.05, kurallar: motorKurallari,
  baslat: () => ({ rpm: MOT.rolanti, Ts: MOT.Tort, Ty: MOT.Tort, Tb: MOT.Tort, yatak: 0, conta: 0, gaz: 0.1 }),
  adim(s, g, dt, aktif) {
    const p = yagBasinci(s.rpm, s.Ty, g.yag);
    const f = film(p, s.rpm);
    const w = (s.rpm * Math.PI) / 30;
    // Sürtünme: soğuk yağ ve film kaybı artırır
    const surt = s.rpm < 1 ? 0 : (9 + 0.0022 * s.rpm) * (1 + clamp((60 - s.Ty) / 80, 0, 0.6)) + (1 - f) * (22 + 0.45 * clamp(s.Tb - 100, 0, 200));
    const yuk = aktif ? g.yuk * clamp(s.rpm / 1200, 0, 1) : 0;
    // ECU: ileri besleme + oransal hız denetimi, %100 gazla sınırlı
    const ist = aktif ? clamp((yuk + surt) / tork(s.rpm) + (g.devir - s.rpm) * 0.0012, 0, 1) : 0;
    const gaz = s.gaz + (ist - s.gaz) * Math.min(1, dt / 0.15);
    const guc = 1 - 0.35 * clamp(s.conta / 100, 0, 1);
    const Ty_ = aktif ? gaz * tork(s.rpm) * guc : 0;
    const sardi = s.yatak >= 100;
    let rpm = s.rpm + (((Ty_ - surt - yuk) / MOT.J) * dt * 30) / Math.PI;
    if (!aktif && rpm < 60) rpm = 0;
    if (sardi) rpm = Math.max(0, s.rpm - 6000 * dt);
    rpm = clamp(rpm, 0, 6500);

    const Pmek = Ty_ * w;
    const Qyan = Pmek * 0.95 + (aktif ? 1500 : 0);
    const Qsurt = surt * w;
    const siv = clamp((g.sogutma_sivisi - 15) / 55, 0, 1);
    const ter = clamp((s.Ts - 82) / 10, 0, 1);
    const akis = clamp(s.rpm / 2000, 0.05, 1);
    const fan = aktif && g.fan === 1 && s.Ts > 90 ? 1 : 0.22;
    const UA = (aktif ? 18 : 45) + 520 * siv * ter * akis * fan;
    const Ts = s.Ts + ((Qyan + 0.5 * Qsurt - UA * (s.Ts - MOT.Tort)) / MOT.C) * dt;
    const Tyag = s.Ty + ((0.5 * Qsurt * 0.6 + 120 * (s.Ts + 6 - s.Ty)) / 9000) * dt;
    // Yatak: film varsa yağ sıcaklığını izler, film yoksa sürtünme ısısı yatakta kalır
    const Tb = s.Tb + (((1 - f) * Qsurt * 0.12 - (25 * f + 3) * (s.Tb - s.Ty)) / 320) * dt;
    const yatak = clamp(s.yatak + (Tb > 140 ? ((Tb - 140) / 20) * 12 * dt : 0), 0, 100);
    const conta = clamp(s.conta + (Ts > 118 ? ((Ts - 118) / 10) * 4 * dt : 0), 0, 100);
    return { rpm, Ts, Ty: Tyag, Tb, yatak, conta, gaz };
  },
  kanallar: (s, g) => ({ rpm: s.rpm, sogutma_sicakligi: s.Ts, yag_basinci: yagBasinci(s.rpm, s.Ty, g.yag), yag_sicakligi: s.Ty, yatak_sicakligi: s.Tb, gaz: s.gaz * 100, yatak_hasari: s.yatak, conta_hasari: s.conta, koruma: g.koruma, devir_sapmasi: s.rpm - g.devir, yuk: g.yuk }),
  hedef: (k, o) => k.sogutma_sicakligi >= 82 && k.sogutma_sicakligi <= 100 && k.yag_basinci >= 1.5 && Math.abs(k.devir_sapmasi) <= 100 && k.yuk >= 50 && !o.some((e) => e.siddet === 'kritik'),
  hedef_sure_s: 60,
  kilit: { aciklama: 'Motor durmalı, soğutma sıvısı 50 °C altına inmeli, en az 15 dk beklenmeli', en_az_s: 900, saglandi: (k) => k.rpm === 0 && k.sogutma_sicakligi <= 50 },
};
