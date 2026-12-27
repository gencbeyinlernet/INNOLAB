/** Motor sökme-takma: bağımlılık grafiği + alet ve tork denetimi. */
export interface Parca { id: string; ad: string; islev: string; alet: string; once: string[]; tork?: { hedef: number; tol: number }; conta?: boolean }
export const aletler = ['Buji lokması', 'Lokma takımı', 'Triger gergi anahtarı', 'Elle'] as const;
/** Tork değerleri bu SANAL motorun kılavuz değerleridir; gerçek motorda üretici kılavuzu geçerlidir. */
export const parcalar: Parca[] = [
  { id: 'buji', ad: 'Bujiler', islev: 'Sıkışan yakıt-hava karışımını kıvılcımla ateşler.', alet: 'Buji lokması', once: [], tork: { hedef: 25, tol: 5 } },
  { id: 'supap_kapagi', ad: 'Supap kapağı', islev: 'Eksantrik milini örter, yağın dışarı sızmasını önler.', alet: 'Lokma takımı', once: [] },
  { id: 'triger', ad: 'Triger kayışı', islev: 'Krank ile eksantrik milini eş zamanlı döndürür.', alet: 'Triger gergi anahtarı', once: [] },
  { id: 'karter', ad: 'Yağ karteri', islev: 'Motor yağını depolar.', alet: 'Lokma takımı', once: [] },
  { id: 'eksantrik', ad: 'Eksantrik mili', islev: 'Supapları doğru zamanda açıp kapatır.', alet: 'Lokma takımı', once: ['supap_kapagi', 'triger'] },
  { id: 'su_pompasi', ad: 'Su pompası', islev: 'Soğutma sıvısını blok ve radyatör arasında dolaştırır.', alet: 'Lokma takımı', once: ['triger'] },
  { id: 'silindir_kapagi', ad: 'Silindir kapağı', islev: 'Yanma odasını üstten kapatır, supapları taşır.', alet: 'Lokma takımı', once: ['eksantrik', 'buji'], tork: { hedef: 65, tol: 5 } },
  { id: 'conta', ad: 'Silindir kapak contası', islev: 'Yanma odası, yağ ve su kanalları arasında sızdırmazlık sağlar.', alet: 'Elle', once: ['silindir_kapagi'], conta: true },
  { id: 'yag_pompasi', ad: 'Yağ pompası', islev: 'Yağı basınçla yataklara gönderir.', alet: 'Lokma takımı', once: ['karter'] },
  { id: 'piston', ad: 'Piston ve biyel', islev: 'Yanma basıncını krank miline iletir.', alet: 'Lokma takımı', once: ['conta', 'karter'], tork: { hedef: 45, tol: 5 } },
  { id: 'krank', ad: 'Krank mili', islev: 'Pistonun doğrusal hareketini dönmeye çevirir.', alet: 'Lokma takımı', once: ['piston', 'yag_pompasi', 'triger'] },
];
export interface MontajDurum { sokulen: string[]; yon: 'sok' | 'tak'; /** Yalnız bu parçaya kadar sök (doğrulama görevi) */ hedef?: string }
export type MontajSonuc = { ok: true; durum: MontajDurum; bitti: boolean } | { ok: false; kod: string; neden: string };
const P = (id: string) => parcalar.find((p) => p.id === id)!;

export function islem(d: MontajDurum, id: string, alet: string, tork?: number, yeniConta?: boolean): MontajSonuc {
  const p = P(id);
  if (d.yon === 'sok') {
    if (d.sokulen.includes(id)) return { ok: false, kod: 'MNT-B00', neden: `${p.ad} zaten sökülü.` };
    const engel = p.once.filter((x) => !d.sokulen.includes(x));
    if (engel.length) return { ok: false, kod: 'MNT-A01', neden: `Önce ${engel.map((x) => P(x).ad.toLocaleLowerCase('tr')).join(' ve ')} sökülmeli. Zorlamak parçayı çatlatır.` };
  } else {
    if (!d.sokulen.includes(id)) return { ok: false, kod: 'MNT-B00', neden: `${p.ad} zaten takılı.` };
    const eksik = parcalar.filter((x) => x.once.includes(id) && d.sokulen.includes(x.id));
    if (eksik.length) return { ok: false, kod: 'MNT-A02', neden: `Önce ${eksik.map((x) => x.ad.toLocaleLowerCase('tr')).join(' ve ')} takılmalı. Aksi halde içeride kalır.` };
  }
  if (alet !== p.alet) return { ok: false, kod: 'MNT-A03', neden: `${alet} bu parça için uygun değil. Cıvata başı yuvarlanabilir.` };
  if (d.yon === 'tak' && p.conta && !yeniConta) return { ok: false, kod: 'MNT-A05', neden: 'Eski kapak contası ezilmiştir, sızdırmaz. Yeni conta kullan.' };
  if (d.yon === 'tak' && p.tork && (tork === undefined || Math.abs(tork - p.tork.hedef) > p.tork.tol))
    return { ok: false, kod: 'MNT-A04', neden: (tork ?? 0) > p.tork.hedef ? 'Tork fazla: cıvata uzar, diş sıyırır.' : 'Tork az: bağlantı gevşer, sızdırır.' };
  const sokulen = d.yon === 'sok' ? [...d.sokulen, id] : d.sokulen.filter((x) => x !== id);
  if (d.yon === 'sok' && (d.hedef ? id === d.hedef : sokulen.length === parcalar.length)) return { ok: true, durum: { ...d, sokulen, yon: 'tak' }, bitti: false };
  return { ok: true, durum: { ...d, sokulen }, bitti: d.yon === 'tak' && sokulen.length === 0 };
}
