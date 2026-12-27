/** Işık mikroskobu modeli: görüş alanı ve odak derinliği deterministiktir. */
export const ALAN_SAYISI = 18; // mm, oküler
export const objektifler = [4, 10, 40] as const;
export const gorusAlani_mm = (obj: number) => ALAN_SAYISI / obj;
const DOF: Record<number, number> = { 4: 14, 10: 6, 40: 2 };
export const bulaniklik = (obj: number, odak: number, enIyi: number) => Math.min(14, Math.max(0, Math.abs(odak - enIyi) - DOF[obj] / 2) * (obj === 40 ? 0.9 : obj === 10 ? 0.4 : 0.2));
export const tohum = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
export const preparat = (t: number) => ({ enIyi: 35 + (t % 31), hucre_um: 200 + ((t >>> 5) % 7) * 20 });
export const olcumDogru = (tahmin: number, gercek: number) => Math.abs(tahmin - gercek) / gercek <= 0.2;

export interface Organel { id: string; ad: string; islev: string; bitki: boolean; hayvan: boolean }
export const organeller: Organel[] = [
  { id: 'cekirdek', ad: 'Çekirdek', islev: 'Kalıtım bilgisini taşır ve hücreyi yönetir', bitki: true, hayvan: true },
  { id: 'mitokondri', ad: 'Mitokondri', islev: 'Oksijenli solunumla enerji (ATP) üretir', bitki: true, hayvan: true },
  { id: 'kloroplast', ad: 'Kloroplast', islev: 'Işık enerjisiyle besin üretir', bitki: true, hayvan: false },
  { id: 'koful', ad: 'Koful', islev: 'Su, besin ve atıkları depolar', bitki: true, hayvan: true },
  { id: 'golgi', ad: 'Golgi cisimciği', islev: 'Maddeleri paketler ve salgılar', bitki: true, hayvan: true },
  { id: 'er', ad: 'Endoplazmik retikulum', islev: 'Hücre içinde madde taşır', bitki: true, hayvan: true },
  { id: 'lizozom', ad: 'Lizozom', islev: 'Hücre içi sindirim yapar', bitki: false, hayvan: true },
  { id: 'zar', ad: 'Hücre zarı', islev: 'Madde giriş çıkışını denetler', bitki: true, hayvan: true },
  { id: 'duvar', ad: 'Hücre duvarı', islev: 'Hücreye sert destek ve biçim verir', bitki: true, hayvan: false },
];
