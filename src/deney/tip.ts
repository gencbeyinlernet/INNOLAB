import type { Alan, Degisken, FailureMode, Kademe, Kazanim, LabModule, RiskSeviyesi, Soru } from '../types';
import { kkdSeti, type KkdSeti } from './kkd';
import type { Kalem } from './kalem';
import { kazanimBul } from '../data/kazanim';
import { dersAdi } from '../data/dersler';
import type { Group } from 'three';

/** Parametre ve ölçüm sözlüğü */
export type D = Record<string, number>;
export interface Cz { k: Kalem; g: D; o: D; s: any; t: number }
export interface Gorev {
  m: string; ip: string;
  /** Koşul görevi: ölçümler hedefi sağlıyor mu */
  ok?: (o: D, g: D, s: any) => boolean;
  /** Sayısal cevap görevi: öğrenci ölçüp hesaplar */
  cevap?: { b: string; v: (o: D, g: D, s: any) => number; tol: number };
  /** Göreve başlarken kurulan koşul. gizli: değeri "?" gösterilen parametre */
  kur?: { g?: D; s?: () => any; kilit?: string[]; gizli?: string[] };
  /** Bu görevde gösterilmeyen ölçümler */
  gizle?: string[];
  /** Testlerin arayüzden uyguladığı çözüm */
  coz: { g?: D; dug?: [string, number][]; tik?: [number, number][]; yazi?: string; uc?: string[]; ara?: number };
}
export interface Uyari { kod: string; ad: string; siddet?: 'uyari' | 'alarm' | 'kritik'; tetik: string; kosul: (o: D, g: D, s: any) => boolean; neden: string; mek: string; sira: string[] }
export interface Egri { x: string; y: string; b?: string; ond?: number; d: (g: D, s: any, o: D) => [number, number][]; n?: (g: D, s: any, o: D) => [number, number]; d2?: (g: D, s: any, o: D) => [number, number][]; ad?: [string, string] }
export interface Deney {
  id: string; p: Degisken[];
  hesap: (g: D, s: any) => D;
  /** [kanal, ad, birim ya da değer adları, ondalık] */
  olcum: [string, string, string | string[], number?][];
  ciz?: (z: Cz) => void; anim?: boolean;
  /** 3B sahne: her değişiklikte yeniden kurulur */
  uc?: (kok: Group, g: D, o: D, s: any) => void; ucTik?: (id: string, s: any) => any; uzak?: number;
  egri?: Egri; gorev: Gorev[]; uyari?: Uyari[];
  ilk?: () => any; dugme?: { ad: string; f: (s: any, g: D, t: number) => any }[]; tikla?: (x: number, y: number, s: any, g: D) => any;
  yazi?: { ad: string; satir: number };
  ses?: (g: D, o: D, s: any) => { hz: number[]; ardil?: boolean; kazanc?: number; kirp?: number };
}
/** [cümle, geri bildirim, doğru mu] */
export type Secim = [string, string, boolean?];
export interface Adim { kim: string; de: string; cev?: string; sec: Secim[] }
export interface Diyalog { id: string; dil: string; ortam: string; simge: (z: { k: Kalem; i: number; n: number; t: number; tamam: boolean }) => void; tur: { ad: string; adim: Adim[] }[] }

/** soz: [sözcük, görev]; görev: o özne, f fiil, n nesne, y yer, z zaman, s sıfat veya soru, d öbür */
export interface CumleS { tr: string; soz: [string, string][]; fazla: string; neden: string; kural: string; alt: string[][] }
export interface Cumle { id: string; dil: string; dizilis: string; tur: { ad: string; s: CumleS[] }[] }

type SoruK = [soru: string, dogru: string, y1: string, y2: string, aciklama: string];
interface Ortak {
  id: string; ad: string; ozet: string; dersler: string[]; alan: Alan; sinif: number[]; konu: string; kaz: (string | [string, string])[];
  kkd: KkdSeti; hip: SoruK; soru: SoruK[]; fark: string; varsay?: string[]; risk?: RiskSeviyesi; sure?: number; arac?: string[]; mtal?: boolean;
}
export const S = (id: string, ad: string, birim: string, min: number, max: number, adim: number, varsayilan: number): Degisken => ({ id, ad, birim, min, max, adim, varsayilan });
export const Sc = (id: string, ad: string, secenekler: string[], varsayilan = 0): Degisken => ({ id, ad, birim: '', min: 0, max: secenekler.length - 1, adim: 1, varsayilan, secenekler });
export const cir = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
/** Doğru şık her zaman aynı yerde durmasın diye sabit karıştırma */
const soruYap = (mid: string, id: string, [soru, d, a, b, aciklama]: SoruK): Soru => { const r = cir(mid + id + soru) % 3, y = [a, b]; y.splice(r, 0, d); return { id, soru, secenekler: y, dogru: r, aciklama }; };
const kademeler = (o: Ortak): Kademe[] => [...(o.sinif.some((x) => x < 9) ? ['ortaokul' as const] : []), ...(o.sinif.some((x) => x > 8) && !o.mtal ? ['anadolu_lisesi' as const] : []), ...(o.sinif.some((x) => x > 8) ? ['mtal' as const] : [])];
function modulYap(o: Ortak, ek: Pick<LabModule, 'gorunum' | 'degiskenler' | 'failure_modes' | 'gorevler' | 'hedef' | 'simulasyon_tipi' | 'olcme_modu'>): LabModule {
  const kazanimlar: Kazanim[] = o.kaz.map((x) => (typeof x === 'string' ? kazanimBul(x) : { program: x[0], kod: null, metin: x[1], durum: 'dogrulanmali' }));
  return { id: o.id, surum: '1.0.0', ad: o.ad, ozet: o.ozet, kademe: kademeler(o), siniflar: o.sinif, ders: dersAdi(o.dersler[0]), dersler: o.dersler, unite: o.konu, konu: o.konu, alan: o.alan, risk_seviyesi: o.risk ?? 'dusuk', sure_dk: o.sure ?? 15, araclar: o.arac ?? [], kaynak_dosya_kalemleri: [], kazanimlar, kkd: kkdSeti(o.kkd), hipotez: soruYap(o.id, 'h', o.hip), kavram_sorulari: o.soru.map((q, i) => soruYap(o.id, 'q' + (i + 1), q)), senaryolar: [], gercek_fark: o.fark, varsayimlar: (o.varsay ?? []).map((v) => `[VARSAYIM: ${v}]`), ...ek };
}
export type Kayit = { modul: LabModule; deney?: Deney; diyalog?: Diyalog; cumle?: Cumle };
export const dn = (o: Ortak & Omit<Deney, 'id'>): Kayit => ({
  deney: o,
  modul: modulYap(o, { gorunum: 'deney', degiskenler: o.p, failure_modes: (o.uyari ?? []).map((u): FailureMode => ({ kod: u.kod, ad: u.ad, tetik: u.tetik, mekanizma: u.mek })), gorevler: o.gorev.map((x) => x.m), hedef: `${o.gorev.length} görev, sonuncusu doğrulama`, simulasyon_tipi: 'deterministik_model', olcme_modu: 'parametrik_hedef' }),
});
export const dy = (o: Ortak & Omit<Diyalog, 'id'>): Kayit => ({
  diyalog: o,
  modul: modulYap(o, { gorunum: 'diyalog', degiskenler: [], failure_modes: [], gorevler: o.tur.map((x, i) => `${i ? 'Doğrulama: ' : ''}${x.ad}`), hedef: 'İki durumu en çok birer hatayla tamamla', simulasyon_tipi: 'durum_makinesi_prosedur', olcme_modu: 'isg_uyum' }),
});
export const cm = (o: Ortak & Omit<Cumle, 'id'>): Kayit => ({
  cumle: o,
  modul: modulYap(o, { gorunum: 'cumle', degiskenler: [], failure_modes: [], gorevler: o.tur.map((x, i) => `${i ? 'Doğrulama: ' : ''}${x.ad}`), hedef: 'İki bölümü en çok birer hatayla tamamla', simulasyon_tipi: 'durum_makinesi_prosedur', olcme_modu: 'parametrik_hedef' }),
});
/** Bir parametreyi baştan sona tarayıp eğri noktalarını üretir */
export const tara = (d: () => Pick<Deney, 'p' | 'hesap'>, pid: string, kanal: string, n = 80) => (g: D, s: any): [number, number][] => { const p = d().p.find((x) => x.id === pid)!; return Array.from({ length: n + 1 }, (_, i) => { const x = p.min + ((p.max - p.min) * i) / n; return [x, d().hesap({ ...g, [pid]: x }, s)[kanal]]; }); };
export const baslangic = (d: Deney): D => Object.fromEntries(d.p.map((x) => [x.id, x.varsayilan]));
/** Tohumlu üreteç: aynı deneme her zaman aynı sonucu verir */
export const uretec = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const sinir = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const yakin = (a: number, b: number, t: number) => Math.abs(a - b) <= t + 1e-9;
