import type { CumleS } from './tip';
import { R, type Kalem } from './kalem';

/** Görev harfi: [ad, vagon rengi, yazı rengi] */
export const GOREV: Record<string, [string, string, string]> = {
  o: ['Özne', '#1f5fbf', '#fff'], f: ['Fiil', '#b3261e', '#fff'], n: ['Nesne veya isim', '#22703c', '#fff'], y: ['Yer', '#7a3fa0', '#fff'],
  z: ['Zaman', '#0f6b78', '#fff'], s: ['Sıfat veya soru sözcüğü', '#ffd21f', '#14181d'], d: ['Yardımcı sözcük', '#4a535d', '#fff'],
};
export const siralar = (q: CumleS) => [q.soz.map((x) => x[0]), ...q.alt];
export function cumleKontrol(q: CumleS, diz: string[]): { dogru: boolean; neden: string } {
  const l = siralar(q), n = q.soz.length;
  if (l.some((s) => s.join('/') === diz.join('/'))) return { dogru: true, neden: q.kural };
  if (diz.includes(q.fazla)) return { dogru: false, neden: `"${q.fazla}" fazla. ${q.neden}` };
  if (diz.length < n) return { dogru: false, neden: `Eksik sözcük var. ${n - diz.length} sözcük daha gerekiyor.` };
  const ortak = Math.max(...l.map((s) => s.findIndex((x, i) => x !== diz[i])));
  return { dogru: false, neden: `${ortak ? `İlk ${ortak} sözcük doğru, sonrası yanlış sırada.` : 'İlk sözcük yanlış.'} ${q.kural}` };
}
/** Kesme işaretinden sonra boşluk bırakmaz; büyük harf ve noktalama ekler */
export function cumleMetni(q: CumleS, diz: string[], dil: string) {
  const m = diz.join(' ').replace(/’ /g, '’'), ar = dil.startsWith('ar'), soru = q.tr.endsWith('?');
  return m.charAt(0).toLocaleUpperCase(dil) + m.slice(1) + (soru ? (ar ? '؟' : dil.startsWith('fr') ? ' ?' : '?') : '.');
}
/** Her sözcük bir vagon; doğru cümlede tren yürür. Arapçada tren sağdan sola dizilir. */
export function trenCiz(k: Kalem, q: CumleS, diz: string[], ok: boolean, t: number, sag: boolean) {
  const yon = sag ? -1 : 1, yolc = ok ? Math.max(0, t - .4) * 90 * yon : 0, kay = (x: number, bir: number) => ((x % bir) + bir) % bir;
  k.zemin('#dcebf3'); k.daire(sag ? 140 : 860, 90, 42, R.sari); for (let i = -1; i < 4; i++) { const x = i * 400 + kay(yolc * .35, 400); k.yol([[x, 420], [x + 90, 300], [x + 190, 220], [x + 300, 310], [x + 400, 420]], '#9dbfa0', 1, '#9dbfa0'); }
  k.kutu(0, 415, 1000, 185, '#c8b48f'); for (let i = -1; i < 21; i++) k.kutu(i * 50 + kay(yolc, 50), 486, 24, 26, '#7a5a35'); k.kutu(0, 480, 1000, 9, R.gri);
  const n = q.soz.length, w = Math.min(190, 755 / n), bas = sag ? 890 : 110, sekme = ok && t > .4 ? Math.sin(t * 18) * 1.5 : 0;
  const teker = (x: number) => { k.daire(x, 468, 20, R.ink); k.daire(x, 468, 8, R.gri); };
  k.kutu(bas - 78, 356 + sekme, 156, 96, R.kir, R.ink, 10, 5); k.kutu(bas + (sag ? -72 : 16), 296 + sekme, 56, 66, R.kir, R.ink, 6, 5); k.kutu(bas + (sag ? -62 : 26), 308 + sekme, 36, 32, '#8fc4ee', R.ink, 3, 3); k.kutu(bas + (sag ? 34 : -58), 312 + sekme, 24, 46, R.ink, undefined, 3); teker(bas - 44); teker(bas + 44);
  if (ok && t > .4) for (let i = 0; i < 4; i++) k.daire(bas + yon * (-46 + i * 34), 290 - i * 26 - ((t * 40) % 26), 14 + i * 5, 'rgba(255,255,255,.75)');
  for (let i = 0; i < Math.max(n, diz.length); i++) {
    const x = bas + yon * (88 + w * (i + .5)), g = q.soz.find((s) => s[0] === diz[i])?.[1], [, r, y] = ok && g ? GOREV[g] : ['', '#fff', '#14181d'];
    k.cizgi(x - (yon * w) / 2, 446, x - (yon * w) / 2 + yon * 10, 446, R.ink, 6);
    if (diz[i] === undefined) { k.kutu(x - w / 2 + 6, 352, w - 12, 100, 'rgba(255,255,255,.4)', R.gri, 8, 3); continue; }
    k.kutu(x - w / 2 + 6, 352 + sekme, w - 12, 100, r, R.ink, 8, 5); teker(x - w / 4); teker(x + w / 4);
    const soz = diz[i], uz = soz.replace(/[\u064b-\u0652\u0670]/g, '').length; k.yaz(soz, x, 404 + sekme, Math.max(13, Math.min(34, (w - 26) / (uz * .56))), y);
  }
}
