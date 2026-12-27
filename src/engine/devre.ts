/** Doğru akım devre çözücü: düğüm gerilimleri yöntemi (Kirchhoff akım yasası + Ohm yasası). */
export type ElemanTip = 'tel' | 'pil' | 'direnc' | 'lamba' | 'anahtar' | 'ampermetre' | 'bilinmeyen';
export interface Eleman { id: string; a: number; b: number; tip: ElemanTip; deger: number; kapali?: boolean }
export interface Cozum { V: number[]; I: Record<string, number>; pilAkimi: number }
export const R_TEL = 0.005, R_PIL = 0.3, SIGORTA_A = 5, LAMBA_MAKS_W = 6;

export function direnc(e: Eleman): number {
  switch (e.tip) {
    case 'tel': case 'ampermetre': return R_TEL;
    case 'pil': return R_PIL;
    case 'anahtar': return e.kapali ? R_TEL : Infinity;
    default: return e.deger;
  }
}
export function coz(el: Eleman[], dugum: number): Cozum {
  const n = dugum;
  const G = Array.from({ length: n }, () => new Float64Array(n + 1));
  for (let i = 0; i < n; i++) G[i][i] += 1e-9; // yüzen düğümleri tanımlı tutar
  for (const e of el) {
    const R = direnc(e);
    if (!isFinite(R)) continue;
    const g = 1 / R;
    G[e.a][e.a] += g; G[e.b][e.b] += g; G[e.a][e.b] -= g; G[e.b][e.a] -= g;
    if (e.tip === 'pil') { G[e.a][n] -= e.deger * g; G[e.b][n] += e.deger * g; } // b ucu artı kutup
  }
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(G[r][c]) > Math.abs(G[p][c])) p = r;
    [G[c], G[p]] = [G[p], G[c]];
    for (let r = c + 1; r < n; r++) {
      const f = G[r][c] / G[c][c];
      if (f) for (let k = c; k <= n; k++) G[r][k] -= f * G[c][k];
    }
  }
  const V = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = G[r][n];
    for (let k = r + 1; k < n; k++) s -= G[r][k] * V[k];
    V[r] = s / G[r][r];
  }
  const I: Record<string, number> = {};
  let pil = 0;
  for (const e of el) {
    const R = direnc(e);
    const emf = e.tip === 'pil' ? e.deger : 0;
    I[e.id] = isFinite(R) ? (V[e.a] - V[e.b] + emf) / R : 0;
    if (Math.abs(I[e.id]) < 1e-6) I[e.id] = 0;
    if (e.tip === 'pil') pil = Math.max(pil, Math.abs(I[e.id]));
  }
  return { V, I, pilAkimi: pil };
}

const yanik = (c: Cozum, id: string) => Math.abs(c.I[id]) > 0.1;
const cikar = (el: Eleman[], id: string) => el.filter((e) => e.id !== id);
export interface DevreGorev { id: string; ad: string; aciklama: string; kontrol(el: Eleman[], n: number): boolean }
export const devreGorevleri: DevreGorev[] = [
  { id: 'g1', ad: 'Kapalı devre', aciklama: 'Pil, anahtar, ampermetre ve lambayla devre kur. Anahtar lambayı açıp kapatmalı.',
    kontrol(el, n) {
      const c = coz(el, n), L = el.find((e) => e.tip === 'lamba' && yanik(c, e.id));
      const A = el.find((e) => e.tip === 'ampermetre'), S = el.find((e) => e.tip === 'anahtar' && e.kapali);
      if (!L || !A || !S || Math.abs(Math.abs(c.I[A.id]) - Math.abs(c.I[L.id])) > 0.02) return false;
      return !yanik(coz(el.map((e) => (e === S ? { ...e, kapali: false } : e)), n), L.id);
    } },
  { id: 'g2', ad: 'Seri bağlama', aciklama: 'İki lambayı seri bağla. Biri sökülünce diğeri de sönmeli.',
    kontrol(el, n) {
      const c = coz(el, n), L = el.filter((e) => e.tip === 'lamba' && yanik(c, e.id));
      return L.length === 2 && L.every((x) => !yanik(coz(cikar(el, x.id), n), L.find((y) => y !== x)!.id));
    } },
  { id: 'g3', ad: 'Paralel bağlama', aciklama: 'İki lambayı paralel bağla. Biri sökülünce diğeri yanmaya devam etmeli.',
    kontrol(el, n) {
      const c = coz(el, n), L = el.filter((e) => e.tip === 'lamba' && yanik(c, e.id));
      return L.length === 2 && L.every((x) => yanik(coz(cikar(el, x.id), n), L.find((y) => y !== x)!.id));
    } },
];
