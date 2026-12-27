import type { StudentAttemptLog } from '../types';
/** Cihaz içi depo. Sunucu sürümünde aynı arayüz Supabase tablolarına bağlanır (supabase/migrations). */
export type Rol = 'ogrenci' | 'ogretmen' | 'yonetici';
export interface Kullanici { id: string; ad: string; rol: Rol; sinif_id: string | null; duzey: number | null; pin: string | null; favoriler: string[] }
export interface Sinif { id: string; ad: string; duzey: number; ogretmen_id: string }
export interface Gorev { id: string; sinif_id: string; modul_id: string; baslik: string; yonerge: string; son_tarih: string; senaryo_id: string | null; en_az_puan: number; ogretmen_id: string }
export interface Denetim { t: string; kim: string; ne: string }
export interface Ayar { okul: string; tema: 'acik' | 'koyu' | 'sistem'; kapali_moduller: string[]; kopru: string; kopru_acik: boolean }
export interface Veri { v: 1; kullanicilar: Kullanici[]; siniflar: Sinif[]; gorevler: Gorev[]; denemeler: StudentAttemptLog[]; denetim: Denetim[]; ayar: Ayar; aktif: string | null }

/** Kullanıcının kendi KültürSense sitesindeki asistan; anahtar o sunucuda kalır. */
export const SAGDUYU = 'https://kultursense.vercel.app/api/asistan';
const ANAHTAR = 'ai-lab-v1';
export const bos = (): Veri => ({ v: 1, kullanicilar: [], siniflar: [], gorevler: [], denemeler: [], denetim: [], ayar: { okul: '', tema: 'acik', kapali_moduller: [], kopru: SAGDUYU, kopru_acik: true }, aktif: null });
let veri = oku();
let kayitHatasi = false;
const dinle = new Set<() => void>();

function oku(): Veri {
  try { const s = localStorage.getItem(ANAHTAR); if (s) return dogrula(JSON.parse(s)); } catch { /* bozuk veya erişilemeyen depo */ }
  return bos();
}
export function dogrula(x: any): Veri {
  if (!x || x.v !== 1 || !['kullanicilar', 'siniflar', 'gorevler', 'denemeler', 'denetim'].every((k) => Array.isArray(x[k]))) throw new Error('Geçersiz INNOLAB yedeği');
  if (x.kullanicilar.some((u: any) => typeof u?.id !== 'string' || typeof u?.ad !== 'string' || !['ogrenci', 'ogretmen', 'yonetici'].includes(u?.rol))) throw new Error('Yedekte geçersiz kullanıcı kaydı var');
  return { ...bos(), ...x, ayar: { ...bos().ayar, ...x.ayar } };
}
export const al = () => veri;
export const kayitSorunu = () => kayitHatasi;
export const abone = (f: () => void) => { dinle.add(f); return () => { dinle.delete(f); }; };
export function yaz(f: (v: Veri) => Veri, denetim?: string) {
  let y = f(veri);
  if (denetim) y = { ...y, denetim: [{ t: new Date().toISOString(), kim: y.kullanicilar.find((u) => u.id === (veri.aktif ?? y.aktif))?.ad ?? 'Sistem', ne: denetim }, ...y.denetim].slice(0, 500) };
  veri = y;
  try { localStorage.setItem(ANAHTAR, JSON.stringify(veri)); kayitHatasi = false; } catch { kayitHatasi = true; }
  dinle.forEach((x) => x());
}
export const kimlik = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/** En iyi puanlı deneme */
export const enIyi = (d: StudentAttemptLog[], modul: string) => d.filter((x) => x.modul_id === modul && x.bitis).sort((a, b) => b.puan - a.puan)[0];
