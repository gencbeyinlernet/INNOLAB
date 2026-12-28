import test from 'node:test';
import assert from 'node:assert/strict';
import { moduller } from '../src/data/moduller';
import { dersler, okullar } from '../src/data/dersler';
import { cumleler, deneyler, diyaloglar, kayitlar } from '../src/deney';
import { cumleKontrol, cumleMetni, siralar, trenCiz } from '../src/deney/cumle';
import { baslangic, uretec, type D, type Deney } from '../src/deney/tip';
import { Kalem } from '../src/deney/kalem';

/** Sahte 2B bağlam: her sayısal girdi sonlu mu diye bakar */
const kotu: string[] = [];
const bag = () => new Proxy({} as any, { get: (h, k) => (k in h ? h[k] : k === 'createRadialGradient' || k === 'createLinearGradient' ? (...a: number[]) => { if (a.some((x) => !Number.isFinite(x))) kotu.push(`${String(k)} ${a}`); return { addColorStop: () => {} }; } : (...a: unknown[]) => { if (a.some((x) => typeof x === 'number' && !Number.isFinite(x))) kotu.push(`${String(k)}(${a})`); if (k === 'fillText' && /NaN|undefined|Infinity/.test(String(a[0]))) kotu.push(`yazı: ${a[0]}`); if (k === 'measureText') return { width: 10 }; }), set: (h, k, v) => { if (typeof v === 'string' && /NaN|undefined/.test(v)) kotu.push(`${String(k)}=${v}`); if (typeof v === 'number' && !Number.isFinite(v)) kotu.push(`${String(k)}=${v}`); h[k] = v; return true; } });
const ciz = (d: Deney, g: D, s: any, t = 1.7) => { const o = d.hesap(g, s); d.ciz?.({ k: new Kalem(bag()), g, o, s, t }); return o; };
const olcumTam = (d: Deney, g: D, o: D, s: any) => d.olcum.forEach(([k, , b]) => { assert.ok(Number.isFinite(o[k]), `${d.id}.${k}=${o[k]} ${JSON.stringify(g)} ${JSON.stringify(s)?.slice(0, 90)}`); if (Array.isArray(b)) assert.ok(b[Math.round(o[k])] !== undefined, `${d.id}.${k}: ${o[k]} etiketi yok`); });

test('her derste en az bir çalışan atölye var; kimlikler tek', () => {
  assert.equal(new Set(moduller.map((m) => m.id)).size, moduller.length);
  const say: Record<string, number> = {}; for (const m of moduller) for (const x of m.dersler) { assert.ok(dersler.some((d) => d.id === x), `${m.id}: ders yok ${x}`); say[x] = (say[x] ?? 0) + 1; }
  for (const d of dersler) assert.ok(say[d.id], `${d.ad}: atölye yok`);
  for (const x of ['fizik', 'kimya', 'biyoloji', 'matematik', 'fen']) assert.ok(say[x] >= 8, `${x}: ${say[x]}`);
  for (const o of okullar) for (const x of [...o.dersler, ...o.once]) assert.ok(dersler.some((d) => d.id === x), `${o.ad}: ${x}`);
  for (const o of okullar) for (const x of o.once) assert.ok(o.dersler.includes(x), `${o.ad}: ${x} listede yok`);
  assert.equal(kayitlar.length, deneyler.size + diyaloglar.size + cumleler.size);
});
test('sorular: üç farklı şık, doğru cevap geçerli', () => { for (const { modul: m } of kayitlar) for (const q of [m.hipotez, ...m.kavram_sorulari]) { assert.equal(new Set(q.secenekler).size, 3, `${m.id}: ${q.soru}`); assert.ok(q.dogru >= 0 && q.dogru < 3); } });
for (const [id, d] of deneyler) test(`${id}: ölçüm ve çizim bütün aralıkta sonlu, görevler çözülür`, () => {
  kotu.length = 0; const r = uretec(7), adim = (p: Deney['p'][number], u: number) => +Math.min(p.max, p.min + Math.round((u * (p.max - p.min)) / p.adim) * p.adim).toFixed(6);
  for (const p of d.p) { assert.ok(p.varsayilan >= p.min && p.varsayilan <= p.max, `${id}.${p.id} varsayılan`); assert.ok(Math.abs((p.varsayilan - p.min) / p.adim - Math.round((p.varsayilan - p.min) / p.adim)) < 1e-6, `${id}.${p.id} varsayılan adıma oturmuyor`); }
  const s0 = d.ilk?.();
  for (let n = 0; n < 220; n++) { const g = Object.fromEntries(d.p.map((p) => [p.id, adim(p, n < 2 ? n : n < 60 && r() < .5 ? Math.round(r()) : r())])); const o = ciz(d, g, s0, n * .9); olcumTam(d, g, o, s0); d.egri?.d(g, s0, o).forEach((q) => assert.ok(q.every(Number.isFinite), `${id} eğri ${JSON.stringify(g)}`)); d.uyari?.forEach((u) => u.kosul(o, g, s0)); if (d.ses) assert.ok(d.ses(g, o, s0).hz.every(Number.isFinite)); }
  assert.deepEqual([...new Set(kotu)].slice(0, 4), [], `${id} çizim`);
  let g: D = baslangic(d), s = s0, t = 0;
  assert.ok(d.gorev.length >= 3, `${id}: en az 3 görev`);
  d.gorev.forEach((q, i) => {
    g = { ...g, ...q.kur?.g }; if (q.kur?.s) s = q.kur.s(); let o = ciz(d, g, s);
    for (const [k, v] of Object.entries(q.kur?.g ?? {})) { const p = d.p.find((x) => x.id === k); assert.ok(p, `${id} görev ${i + 1}: ${k} yok`); assert.ok(v >= p.min && v <= p.max, `${id}: ${k}=${v} aralık dışı`); }
    if (q.ok) assert.ok(!q.ok(o, g, s), `${id} görev ${i + 1} başta zaten sağlanıyor`);
    const kl = new Set([...(q.kur?.kilit ?? []), ...(q.kur?.gizli ?? [])]);
    for (const [k, v] of Object.entries(q.coz.g ?? {})) { const p = d.p.find((x) => x.id === k); assert.ok(p, `${id} çözüm: ${k} yok`); assert.ok(!kl.has(k), `${id} görev ${i + 1}: çözüm kilitli ${k} kullanıyor`); assert.ok(v >= p.min && v <= p.max && Math.abs((v - p.min) / p.adim - Math.round((v - p.min) / p.adim)) < 1e-6, `${id} görev ${i + 1}: ${k}=${v} kaydırıcıda seçilemez`); g = { ...g, [k]: v }; }
    if (q.coz.yazi !== undefined) s = { ...s, yazi: q.coz.yazi };
    for (const [ad, n] of q.coz.dug ?? []) { const b = d.dugme?.find((x) => x.ad === ad); assert.ok(b, `${id}: düğme yok ${ad}`); for (let j = 0; j < n; j++) { t += (q.coz.ara ?? 100) / 1000; s = b.f(s, g, t); } }
    for (const [x, y] of q.coz.tik ?? []) s = d.tikla!(x, y, s, g); for (const u of q.coz.uc ?? []) s = d.ucTik!(u, s);
    o = ciz(d, g, s, t + .1); olcumTam(d, g, o, s);
    if (q.ok) assert.ok(q.ok(o, g, s), `${id} görev ${i + 1} çözülmüyor: ${JSON.stringify(o)} ${JSON.stringify(g)}`);
    else { assert.ok(q.cevap, `${id} görev ${i + 1}: ne koşul ne cevap`); assert.ok(Number.isFinite(q.cevap.v(o, g, s)), `${id} görev ${i + 1} cevabı`); }
  });
  assert.deepEqual([...new Set(kotu)].slice(0, 4), [], `${id} çizim (görev)`);
});
test('diyaloglar: iki durum, her adımda tek doğru, geri bildirim dolu', () => { for (const [id, d] of diyaloglar) { kotu.length = 0; assert.equal(d.tur.length, 2, id); for (const t of d.tur) { assert.ok(t.adim.length >= 4, id); for (const a of t.adim) { assert.equal(a.sec.filter((x) => x[2]).length, 1, `${id}: ${a.de}`); assert.equal(new Set(a.sec.map((x) => x[0])).size, 3, id); assert.ok(a.sec.every((x) => x[1])); } } d.simge({ k: new Kalem(bag()), i: 1, n: 4, t: 1.3, tamam: true }); assert.deepEqual(kotu, [], id); } });

test('cümle kurma: yalnız tanımlı sıralar kabul edilir, fazla ve eksik sözcük yakalanır', () => { assert.equal(cumleler.size, 4); for (const [id, c] of cumleler) { assert.equal(c.tur.length, 2, id); assert.ok(c.tur.flatMap((t) => t.s).length >= 7, id); for (const t of c.tur) for (const q of t.s) {
  const ana = q.soz.map((x) => x[0]), l = siralar(q); assert.equal(new Set([...ana, q.fazla]).size, ana.length + 1, `${id}: ${q.tr}`); assert.ok(q.soz.every((x) => 'ofnyzsd'.includes(x[1])) && q.kural && q.neden, q.tr);
  for (const s of l) { assert.deepEqual([...s].sort(), [...ana].sort(), `${id}: ${q.tr}`); assert.equal(cumleKontrol(q, s).dogru, true); }
  const ters = [...ana].reverse(); if (!l.some((s) => s.join() === ters.join())) assert.match(cumleKontrol(q, ters).neden, /sıra|İlk sözcük/);
  assert.match(cumleKontrol(q, ana.slice(0, -1)).neden, /Eksik/); assert.ok(cumleKontrol(q, [...ana.slice(0, -1), q.fazla]).neden.includes(q.fazla)); assert.equal(cumleKontrol(q, [...ana, q.fazla]).dogru, false);
  kotu.length = 0; for (const s of [[], ana, [...ana, q.fazla]]) trenCiz(new Kalem(bag()), q, s, s === ana, 2, id === 'dil-ar-cumle'); assert.deepEqual(kotu, [], id);
} } const f = cumleler.get('dil-fr-cumle')!; assert.equal(cumleMetni(f.tur[0].s[1], f.tur[0].s[1].soz.map((x) => x[0]), 'fr-FR'), 'Je n’aime pas le café.'); });
test('her yabancı dilde altı atölye var ve kazanımları resmî', () => { for (const x of ['ingilizce', 'almanca', 'arapca', 'fransizca']) { const l = kayitlar.filter((k) => k.modul.dersler?.includes(x)); assert.ok(l.length >= 6, x); for (const k of l) for (const z of k.modul.kazanimlar) assert.equal(z.durum, 'resmi_dogrulandi', k.modul.id); } });
