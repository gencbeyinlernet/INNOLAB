import { useEffect, useRef, useState } from 'react';
import { sayi } from './ortak';
export interface Kanal { id: string; ad: string; birim: string; min: number; max: number; ondalik?: number; esikler?: { v: number; ad: string; kritik?: boolean }[]; bant?: [number, number] }
/** Tek seri, tek eksen. Eşikler etiketli kesikli çizgi; dokununca/üzerine gelince değer okunur. */
export function Grafik({ k, t, y, zaman }: { k: Kanal; t: number[]; y: number[]; zaman: (s: number) => string }) {
  const kutu = useRef<HTMLDivElement>(null);
  const [b, setB] = useState({ w: 300, h: 110 });
  const [im, setIm] = useState<number | null>(null);
  useEffect(() => { const o = new ResizeObserver(([e]) => setB({ w: Math.max(120, e.contentRect.width), h: Math.max(64, e.contentRect.height) })); o.observe(kutu.current!); return () => o.disconnect(); }, []);
  const son = y[y.length - 1] ?? 0;
  const ust = Math.max(k.max, ...y), alt = Math.min(k.min, ...y);
  const T = Math.max(t[t.length - 1] ?? 1, 1);
  const L = 40, X = (v: number) => L + (v / T) * (b.w - L - 6), Y = (v: number) => b.h - 18 - ((v - alt) / (ust - alt || 1)) * (b.h - 26);
  const d = y.map((v, i) => `${i ? 'L' : 'M'}${X(t[i]).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
  const i = im === null || !t.length ? null : t.reduce((en, v, j) => (Math.abs(v - im) < Math.abs(t[en] - im) ? j : en), 0);
  const asim = k.esikler?.filter((e) => (e.v >= (k.max + k.min) / 2 ? son >= e.v : son <= e.v)).pop();
  const oku = (e: React.PointerEvent) => { const r = e.currentTarget.getBoundingClientRect(); setIm(((e.clientX - r.left - L) / (b.w - L - 6)) * T); };
  return <figure className={'grafik' + (asim ? (asim.kritik ? ' kritik' : ' uyari') : '')}>
    <figcaption><span>{k.ad}</span><strong>{sayi(son, k.ondalik ?? 0)} <small>{k.birim}</small></strong>{asim && <em>{asim.ad}</em>}</figcaption>
    <div ref={kutu}><svg width={b.w} height={b.h} role="img" aria-label={`${k.ad}: ${sayi(son, k.ondalik ?? 0)} ${k.birim}`} onPointerMove={oku} onPointerDown={oku} onPointerLeave={() => setIm(null)}>
      {k.bant && <rect className="bant" x={L} width={b.w - L - 6} y={Y(k.bant[1])} height={Y(k.bant[0]) - Y(k.bant[1])} />}
      {[alt, ust].map((v) => <text key={v} className="eksen" x={L - 5} y={Y(v) + 4} textAnchor="end">{sayi(v, ust - alt < 10 ? 1 : 0)}</text>)}
      <line className="taban" x1={L} x2={b.w - 6} y1={Y(alt)} y2={Y(alt)} />
      {k.esikler?.filter((e) => e.v < ust && e.v > alt).map((e) => <g key={e.v}><line className="esik" x1={L} x2={b.w - 6} y1={Y(e.v)} y2={Y(e.v)} /><text className="eksen" x={L - 5} y={Y(e.v) + 4} textAnchor="end">{sayi(e.v, k.ondalik ?? 0)}</text></g>)}
      <path className="seri" d={d} />
      <text className="eksen" x={b.w - 6} y={b.h - 3} textAnchor="end">{zaman(T)}</text>
      {i !== null && <g><line className="imlec" x1={X(t[i])} x2={X(t[i])} y1={4} y2={b.h - 18} /><circle className="nokta" cx={X(t[i])} cy={Y(y[i])} r={4} /><text className="ipucu" x={Math.min(X(t[i]) + 7, b.w - 96)} y={14}>{sayi(y[i], k.ondalik ?? 0)} {k.birim}, {zaman(t[i])}</text></g>}
    </svg></div></figure>;
}
