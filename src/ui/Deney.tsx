import { useEffect, useMemo, useRef, useState, type PointerEvent as PE } from 'react';
import type { FailureEvent, LabModule } from '../types';
import { deneyler } from '../deney';
import { baslangic, sinir, type D, type Deney as DD, type Egri } from '../deney/tip';
import { Kalem } from '../deney/kalem';
import { cal } from './ses';
import { Debrief, olayYap, Pencere, sayi, type LabApi } from './ortak';
import { sahneKur, type Sahne3B } from './sahne3b';

/** 1000×600 çizimi bulunduğu alana sığdırır */
export function Tuval({ ciz, anim, tikla, ad }: { ciz: (k: Kalem) => void; anim: boolean; tikla?: (x: number, y: number) => void; ad: string }) {
  const kap = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), f = useRef(ciz); f.current = ciz;
  const boya = useRef(() => {});
  useEffect(() => {
    const c = cv.current!, x = c.getContext('2d')!;
    boya.current = () => { const b = kap.current; if (!b) return; const w = Math.floor(Math.min(b.clientWidth, b.clientHeight / .6)); if (w < 20) return; const p = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * p), H = Math.round(w * .6 * p); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; c.style.width = w + 'px'; c.style.height = Math.round(w * .6) + 'px'; } x.setTransform(W / 1000, 0, 0, H / 600, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1000, 600); f.current(new Kalem(x, w / 1000)); };
    const ro = new ResizeObserver(() => boya.current()); ro.observe(kap.current!); document.fonts?.ready.then(() => boya.current());
    return () => { ro.disconnect(); boya.current = () => {}; };
  }, []);
  useEffect(() => { if (!anim) return; let id = 0, son = 0; const dn = (t: number) => { if (t - son > 32) { son = t; boya.current(); } id = requestAnimationFrame(dn); }; id = requestAnimationFrame(dn); return () => cancelAnimationFrame(id); }, [anim]);
  useEffect(() => { if (!anim) boya.current(); });
  const bas = (e: PE<HTMLCanvasElement>) => { const b = e.currentTarget.getBoundingClientRect(); tikla?.(((e.clientX - b.left) / b.width) * 1000, ((e.clientY - b.top) / b.height) * 600); };
  return <div className="tuval" ref={kap}><canvas ref={cv} role="img" aria-label={ad} onPointerDown={tikla ? bas : undefined} style={tikla ? { cursor: 'pointer' } : undefined} /></div>;
}
function UcBoyut({ d, g, o, s, tik }: { d: DD; g: D; o: D; s: any; tik: (id: string) => void }) {
  const cv = useRef<HTMLCanvasElement>(null), sh = useRef<Sahne3B | null>(null), tR = useRef(tik); tR.current = tik; const [yok, setYok] = useState(false);
  const im = JSON.stringify([g, s]);
  useEffect(() => { try { sh.current = sahneKur(cv.current!, (id) => tR.current(id), d.uzak ?? 9); } catch { setYok(true); } return () => { sh.current?.kapat(); sh.current = null; }; }, [d]);
  useEffect(() => { const x = sh.current; if (!x) return; x.kok.traverse((n: any) => { n.geometry?.dispose(); n.material?.dispose?.(); }); x.kok.clear(); d.uc!(x.kok, g, o, s); x.ciz(); }, [im, d]);
  return <>{yok && <p className="bilgi">Bu tarayıcı 3B grafiği açamıyor. Ölçümler ve düğmeler çalışır.</p>}<canvas ref={cv} className="uc-b" role="img" aria-label="3B model. Sürükleyerek döndür." /><div className="zoom"><button aria-label="Yakınlaş" onClick={() => sh.current?.yakinlas(.85)}>+</button><button aria-label="Uzaklaş" onClick={() => sh.current?.yakinlas(1.18)}>−</button></div></>;
}
const duzgun = (a: number, b: number) => { const h = (b - a) / 4 || 1, u = 10 ** Math.floor(Math.log10(h)), k = [1, 2, 2.5, 5, 10].find((x) => x * u >= h)! * u, l: number[] = []; for (let x = Math.ceil(a / k - 1e-9) * k; x <= b + k * 1e-6; x += k) l.push(+x.toPrecision(10)); return l; };
const kisa = (x: number) => (Math.abs(x) >= 1e5 ? x.toExponential(0).replace('e+', '·10^') : x.toLocaleString('tr-TR', { maximumFractionDigits: Math.abs(x) < 1 ? 3 : Math.abs(x) < 10 ? 2 : 0 }));
function EgriG({ e, g, s, o }: { e: Egri; g: D; s: any; o: D }) {
  const kap = useRef<HTMLElement>(null), [w, setW] = useState(480), [im, setIm] = useState<number | null>(null), H = 136, sol = 58, ust = 10, alt = 40;
  useEffect(() => { const r = new ResizeObserver((x) => setW(Math.max(220, x[0].contentRect.width))); r.observe(kap.current!); return () => r.disconnect(); }, []);
  const im0 = JSON.stringify([g, s]), [a, b] = useMemo(() => [e.d(g, s, o).filter((p) => p.every(Number.isFinite)), e.d2?.(g, s, o).filter((p) => p.every(Number.isFinite))], [e, im0]);
  const n = e.n?.(g, s, o), hep = [...a, ...(b ?? []), ...(n ? [n] : [])]; if (!hep.length) return <figure className="egri" ref={kap as any} />;
  const X = hep.map((p) => p[0]), Y = hep.map((p) => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(0, ...Y), y1 = Math.max(...Y) || 1, dx = x1 - x0 || 1, dy = (y1 - y0) * 1.06 || 1;
  const px = (x: number) => sol + ((x - x0) / dx) * (w - sol - 14), py = (y: number) => ust + (1 - (y - y0) / dy) * (H - ust - alt), yol = (l: [number, number][]) => 'M' + l.map((p) => `${px(p[0]).toFixed(1)} ${py(p[1]).toFixed(1)}`).join('L');
  const yk = im === null ? null : a.reduce((m, p) => (Math.abs(p[0] - im) < Math.abs(m[0] - im) ? p : m));
  return <figure className="egri" ref={kap as any}><figcaption><b>{e.y}{e.b ? ` (${e.b})` : ''}</b>{e.ad && <span className="gosterge"><i className="s1" />{e.ad[0]}<i className="s2" />{e.ad[1]}</span>}<output>{yk ? `${kisa(yk[0])} için ${sayi(yk[1], e.ond ?? 1)}` : n ? `Şimdi ${sayi(n[1], e.ond ?? 1)}` : ''}</output></figcaption>
    <svg width={w} height={H} role="img" aria-label={`${e.x} ile ${e.y} grafiği`} onPointerMove={(ev) => { const r = ev.currentTarget.getBoundingClientRect(); setIm(x0 + ((ev.clientX - r.left - sol) / (w - sol - 14)) * dx); }} onPointerLeave={() => setIm(null)}>
      {duzgun(y0, y1).map((y) => <g key={y}><line className="taban" x1={sol} x2={w - 14} y1={py(y)} y2={py(y)} /><text className="eksen" x={sol - 6} y={py(y) + 4} textAnchor="end">{kisa(y)}</text></g>)}
      {duzgun(x0, x1).map((x) => <text key={x} className="eksen" x={px(x)} y={H - alt + 16} textAnchor="middle">{kisa(x)}</text>)}
      <text className="eksen" x={(sol + w) / 2} y={H - 5} textAnchor="middle">{e.x}</text>
      <path className="seri" d={yol(a)} />{b && b.length > 0 && <path className="seri iki-s" d={yol(b)} />}
      {yk && <><line className="imlec" x1={px(yk[0])} x2={px(yk[0])} y1={ust} y2={H - alt} /><circle className="nokta" cx={px(yk[0])} cy={py(yk[1])} r={5} /></>}
      {n && <circle className="nokta simdi" cx={px(n[0])} cy={py(n[1])} r={7} />}</svg></figure>;
}
const coz = (s: string) => { const x = parseFloat(s.trim().replace(/\s/g, '').replace(',', '.')); return Number.isFinite(x) ? x : null; };
const ond = (a: number) => (Number.isInteger(a) ? 0 : Math.min(3, String(a).split('.')[1]?.length ?? 1));

export function Deney({ m, api }: { m: LabModule; api: LabApi }) {
  const d = deneyler.get(m.id)!, son = d.gorev.length - 1;
  const [i, setI] = useState(0), gr = d.gorev[i];
  const [g, setG] = useState<D>(() => ({ ...baslangic(d), ...d.gorev[0].kur?.g })), [s, setS] = useState<any>(() => (d.gorev[0].kur?.s ?? d.ilk)?.());
  const o = useMemo(() => d.hesap(g, s), [d, g, s]);
  const [mesaj, setMesaj] = useState<{ t: string; ok: boolean } | null>(null), [gecti, setGecti] = useState(false), [cv, setCv] = useState(''), [ip, setIp] = useState(false), [yanlis, setYanlis] = useState(0);
  const [olay, setOlay] = useState<FailureEvent | null>(null), [oku, setOku] = useState(false);
  const durgun = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const [dur, setDur] = useState(durgun), sa = useRef({ t: 0, son: performance.now(), dur: durgun });
  const saat = () => { const z = sa.current, n = performance.now(); if (!z.dur) z.t += (n - z.son) / 1000; z.son = n; return z.t; };
  const duraklat = () => { saat(); sa.current.dur = !sa.current.dur; setDur(sa.current.dur); };
  const zm = useRef<Record<string, number>>({}), akt = useRef(new Set<string>()), t0 = useRef(performance.now()), son0 = useRef({ g, o }); son0.current = { g, o };
  const t_s = () => Math.round((performance.now() - t0.current) / 100) / 10;
  const kare = () => api.telemetri({ t_s: t_s(), durum: 'calisiyor', kanallar: Object.fromEntries(d.olcum.map(([k]) => [k, son0.current.o[k] ?? 0])), girdiler: son0.current.g });
  const gunluk = (id: string, metin: () => string) => { clearTimeout(zm.current[id]); zm.current[id] = window.setTimeout(() => { api.kayit('degisken', metin()); kare(); }, 400); };
  useEffect(() => () => Object.values(zm.current).forEach(clearTimeout), []);
  const deger = (p: DD['p'][number], v: number) => (p.secenekler ? p.secenekler[v] : `${sayi(v, ond(p.adim))}${p.birim ? ' ' + p.birim : ''}`);
  const degis = (id: string, v: number) => { setG((x) => ({ ...x, [id]: v })); if (!gecti) setMesaj(null); const p = d.p.find((x) => x.id === id)!; gunluk(id, () => `${p.ad}: ${deger(p, son0.current.g[id])}`); };
  const durum = (y: any, ad: string) => { setS(y); if (!gecti) setMesaj(null); gunluk('durum', () => ad); };
  useEffect(() => { const yeni = new Set<string>(); for (const u of d.uyari ?? []) if (u.kosul(o, g, s)) { yeni.add(u.kod); if (!akt.current.has(u.kod)) { const e = olayYap(u.kod, u.ad, u.siddet ?? 'uyari', u.neden, u.mek, u.sira, t_s()); api.olay(e); setOlay(e); } } if (!yeni.size && !oku) setOlay(null); akt.current = yeni; }, [o]);
  const gizli = new Set(gr.kur?.gizli ?? []), kilit = new Set([...(gr.kur?.kilit ?? []), ...gizli]), gizle = new Set(gr.gizle ?? []);
  const metin = (k: DD['olcum'][number]) => { const v = o[k[0]]; return Array.isArray(k[2]) ? k[2][sinir(Math.round(v), 0, k[2].length - 1)] : `${Number.isFinite(v) ? sayi(v, k[3] ?? 1) : '–'}${k[2] ? (k[2].startsWith(':') || k[2].startsWith('/') ? ' ' : ' ') + k[2] : ''}`; };
  useEffect(() => { api.anlik(`Görev ${i + 1}/${son + 1}: ${gr.m} Ayarlar: ${d.p.filter((p) => !gizli.has(p.id)).map((p) => `${p.ad} ${deger(p, g[p.id])}`).join(', ')}. Ölçümler: ${d.olcum.filter((k) => !gizle.has(k[0])).map((k) => `${k[1]} ${metin(k)}`).join(', ')}`); }, [o, i]);
  const kontrol = () => {
    let ok: boolean, n = '';
    if (gr.cevap) { const x = coz(cv); if (x === null) { setMesaj({ t: 'Cevabını sayı olarak yaz.', ok: false }); return; } ok = Math.abs(x - gr.cevap.v(o, g, s)) <= gr.cevap.tol + 1e-9; n = `${cv} ${gr.cevap.b}`; } else ok = gr.ok!(o, g, s);
    kare();
    if (!ok) { api.kayit('adim_yanlis', `Görev ${i + 1} henüz sağlanmadı${n ? `: ${n}` : ''}`); setYanlis(yanlis + 1); setMesaj({ t: gr.cevap ? 'Bu değer tutmuyor. Ölçümü yeniden oku.' : 'Koşul henüz sağlanmadı. Ölçümlere bak.', ok: false }); return; }
    api.kayit('adim_dogru', `Görev ${i + 1} tamamlandı${n ? `: ${n}` : ''}`); if (i >= son - 1) api.basari(); setGecti(true); setMesaj({ t: i === son ? 'Doğrulama tamam. Aynı bilgiyi yeni koşulda gösterdin.' : 'Doğru.', ok: true });
  };
  const ileri = () => { const y = d.gorev[i + 1]; setI(i + 1); setG((x) => ({ ...x, ...y.kur?.g })); if (y.kur?.s) setS(y.kur.s()); setGecti(false); setMesaj(null); setCv(''); setIp(false); setYanlis(0); api.kayit('tekrar', `Görev ${i + 2} başladı`); };
  const parca = (p: DD['p'][number]) => { if (p.id === 'h' && !p.birim && !p.secenekler && kilit.has('h')) return null; const kl = kilit.has(p.id);
    if (gizli.has(p.id)) return <p key={p.id} className="gizli-p"><b>{p.ad}</b><span>?</span></p>;
    if (p.secenekler) return p.secenekler.length > 5 ? <label key={p.id} className="alan">{p.ad}<select id={'d-' + p.id} disabled={kl} value={g[p.id]} onChange={(e) => degis(p.id, +e.target.value)}>{p.secenekler.map((x, j) => <option key={x} value={j}>{x}</option>)}</select></label>
      : <fieldset key={p.id} className="ikili" disabled={kl}><legend>{p.ad}{kl && <small> kilitli</small>}</legend>{p.secenekler.map((x, j) => <button key={x} data-p={`${p.id}-${j}`} aria-pressed={g[p.id] === j} onClick={() => degis(p.id, j)}>{x}</button>)}</fieldset>;
    return <label key={p.id} className="surgu-alan"><span>{p.ad}{kl && <small> kilitli</small>}<output>{deger(p, g[p.id])}</output></span><input id={'d-' + p.id} type="range" min={p.min} max={p.max} step={p.adim} disabled={kl} value={g[p.id]} aria-valuetext={deger(p, g[p.id])} onChange={(e) => degis(p.id, +e.target.value)} /></label>; };
  return <div className={'atolye deney' + (d.egri ? ' egrili' : '')}>
    <section className={'sahne acik' + (d.anim && !d.egri ? ' anim-ust' : '')}>{d.uc ? <UcBoyut d={d} g={g} o={o} s={s} tik={(id) => { if (d.ucTik) durum(d.ucTik(id, s), 'Modelden seçim'); }} /> : <Tuval ad={`${m.ad} simülasyonu`} anim={!!d.anim && !dur} ciz={(k) => d.ciz!({ k, g, o, s, t: saat() })} tikla={d.tikla && ((x, y) => { const y2 = d.tikla!(x, y, s, g); if (y2 !== s) durum(y2, 'Sahnede işaretleme'); })} />}
      {d.anim && <button className="dur-d" aria-pressed={dur} onClick={duraklat}>{dur ? 'Sürdür' : 'Duraklat'}</button>}
      {olay && <div className="olay-serit" role="alert"><b>{olay.ad}</b><button onClick={() => { setOku(true); api.kayit('debrief_okundu', olay.kod); }}>Nedenini oku</button></div>}</section>
    {d.egri && <EgriG e={d.egri} g={g} s={s} o={o} />}
    <section className="kumanda">
      <div className="gorev-k"><p className="gorev-no">Görev {i + 1} / {son + 1}{i === son && ', doğrulama'}</p><p className="soru-b" id="gorev">{gr.m}</p>
        {gr.cevap && !gecti && <label className="alan cevap">Cevabın ({gr.cevap.b})<input id="cevap" inputMode="decimal" autoComplete="off" value={cv} onChange={(e) => setCv(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && kontrol()} /></label>}
        {(ip || yanlis > 1) && !gecti && <p className="kosul"><b>İpucu:</b> {gr.ip}</p>}
        {mesaj && <p className={mesaj.ok ? 'dogru' : 'yanlis'} role="status">{mesaj.t}</p>}
        <div className="satir">{!gecti ? <><button className="ana" onClick={kontrol}>Kontrol et</button>{!ip && <button onClick={() => { setIp(true); api.kayit('ipucu', `Görev ${i + 1}`); }}>İpucu</button>}</> : i < son ? <button className="ana" onClick={ileri}>Sonraki görev</button> : <button className="ana" onClick={api.bitir}>Rapora geç</button>}</div></div>
      <dl className="olcumler">{d.olcum.filter((k) => !gizle.has(k[0])).map((k) => <div key={k[0]}><dt>{k[1]}</dt><dd data-o={k[0]}>{metin(k)}</dd></div>)}</dl>
      {d.yazi && <label className="alan">{d.yazi.ad}<textarea id="yazi" className="kod" rows={d.yazi.satir} spellCheck={false} value={s?.yazi ?? ''} onChange={(e) => durum({ ...s, yazi: e.target.value }, 'Program düzenlendi')} /></label>}
      <div className="degiskenler">{d.p.map(parca)}</div>
      {(d.dugme || d.ses) && <div className="parca-l">{d.dugme?.map((x) => <button key={x.ad} onClick={() => durum(x.f(s, g, saat()), x.ad)}>{x.ad}</button>)}{d.ses && <button onClick={() => cal(d.ses!(g, o, s))}>Sesi çal</button>}</div>}
    </section>
    {oku && olay && <Pencere baslik={olay.ad} kapat={() => setOku(false)}><Debrief olay={olay} /><button className="ana" onClick={() => setOku(false)}>Okudum, devam et</button></Pencere>}
  </div>;
}
