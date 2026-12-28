// Yeni atölyelerin hepsini gerçek arayüzden bitirir. Kullanım: node tests/dersler.e2e.mjs [parça/toplam] [kimlik...]
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';
import { build } from 'esbuild';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const SHOT = 'tests/shots/ders'; mkdirSync(SHOT, { recursive: true });
const b = await build({ stdin: { contents: "export { kayitlar } from './src/deney'", resolveDir: '.', loader: 'ts' }, bundle: true, write: false, format: 'esm', platform: 'node' });
const { kayitlar } = await import('data:text/javascript;base64,' + Buffer.from(b.outputFiles[0].text).toString('base64'));
const [n, t] = (process.argv[2] ?? '1/1').split('/').map(Number), id = process.argv.slice(3);
const l = kayitlar.filter((x, i) => (id.length ? id.includes(x.modul.id) : i % t === n - 1));
const tara = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const TOHUM = { v: 1, kullanicilar: [{ id: 'o1', ad: 'Öğrenci Bir', rol: 'ogrenci', sinif_id: null, duzey: 9, pin: null, favoriler: [] }], siniflar: [], gorevler: [], denemeler: [], denetim: [], ayar: {}, aktif: 'o1' };
const cal = async (x) => {
  const m = x.modul, ctx = await tara.newContext({ viewport: { width: 1366, height: 768 } }), p = await ctx.newPage(), hata = []; p.setDefaultTimeout(9000);
  p.on('pageerror', (e) => hata.push(e.message)); p.on('console', (e) => e.type() === 'error' && hata.push(e.text()));
  const d = (ad) => p.getByRole('button', { name: ad, exact: true }).first();
  try {
    await p.addInitScript((v) => { if (!localStorage.getItem('ai-lab-v1')) localStorage.setItem('ai-lab-v1', JSON.stringify(v)); }, TOHUM); await p.goto(pathToFileURL('index.html').href + '#lab-' + m.id);
    for (const k of m.kkd.filter((k) => k.gerekli)) await p.locator('#kkd-' + k.id).check(); await d('Kontrol et ve kapıyı aç').click();
    await d(m.hipotez.secenekler[m.hipotez.dogru]).click(); await p.locator('#gerekce').fill('Derste gördüğüm ilişkiye dayanıyorum'); await d('Simülasyona geç').click();
    if (x.deney) { const D = x.deney; for (const [i, q] of D.gorev.entries()) {
      if (i === 0) { await p.waitForTimeout(500); await p.screenshot({ path: `${SHOT}/${m.id}.png` }); await p.waitForTimeout(100); }
      for (const [k, v] of Object.entries(q.coz.g ?? {})) { const P = D.p.find((y) => y.id === k); if (P.secenekler) { if (P.secenekler.length > 5) await p.locator('#d-' + k).selectOption(String(v)); else await p.locator(`[data-p="${k}-${v}"]`).click(); } else await p.locator('#d-' + k).evaluate((el, v) => { if (el.disabled) throw new Error('kilitli'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); }, String(v)); }
      if (q.coz.yazi !== undefined) await p.locator('#yazi').fill(q.coz.yazi);
      for (const [ad, n] of q.coz.dug ?? []) if (q.coz.ara) await d(ad).evaluate((el, [n, ara]) => new Promise((r) => { let j = 0; const t0 = performance.now(), f = () => { el.click(); if (++j >= n) return r(); setTimeout(f, t0 + j * ara - performance.now()); }; f(); }), [n, q.coz.ara]); else for (let j = 0; j < n; j++) await d(ad).click();
      for (const [a, c] of q.coz.tik ?? []) { const z = await p.locator('.tuval canvas').boundingBox(); await p.mouse.click(z.x + (a / 1000) * z.width, z.y + (c / 600) * z.height); }
      for (const u of q.coz.uc ?? []) throw new Error('uc çözümü düğme ile verilmeli: ' + u);
      if (q.cevap) { const g = await p.evaluate(() => null); void g; const o = q._v ?? q.cevap.v(...durum(D, i)); await p.locator('#cevap').fill(String(+o.toFixed(4)).replace('.', ',')); }
      await d('Kontrol et').click(); if (i === D.gorev.length - 1) await p.screenshot({ path: `${SHOT}/${m.id}-son.png` });
      await d(i < D.gorev.length - 1 ? 'Sonraki görev' : 'Rapora geç').click(); } }
    else if (x.cumle) { const sec = async (l) => { for (const s of l) await p.locator('#havuz').getByRole('button', { name: s, exact: true }).click(); }; for (const [i, r] of x.cumle.tur.entries()) for (const [j, q] of r.s.entries()) { const l = q.soz.map((y) => y[0]);
      if (!i && !j) { await sec([...l.slice(0, -1), q.fazla]); await p.screenshot({ path: `${SHOT}/${m.id}.png` }); await d('Kontrol et').click(); await p.getByText(q.neden).waitFor(); await d('Temizle').click(); }
      await sec(l); await d('Kontrol et').click(); await p.locator('#kurulan').waitFor(); if (i && j === r.s.length - 1) { await p.screenshot({ path: `${SHOT}/${m.id}-son.png` }); await d('Rapora geç').click(); } else await d(j < r.s.length - 1 ? 'Sonraki cümle' : 'Sonraki bölüme geç').click(); } }
    else { await p.waitForTimeout(400); await p.screenshot({ path: `${SHOT}/${m.id}.png` }); for (const [i, r] of x.diyalog.tur.entries()) for (const [j, a] of r.adim.entries()) { if (!i && !j) { await d(a.sec.find((y) => !y[2])[0]).click(); await p.getByText(a.sec.find((y) => !y[2])[1]).waitFor(); } await d(a.sec.find((y) => y[2])[0]).click(); if (i && j === r.adim.length - 1) { await p.screenshot({ path: `${SHOT}/${m.id}-son.png` }); await d('Rapora geç').click(); } else await d(j < r.adim.length - 1 ? 'Devam et' : 'Sonraki duruma geç').click(); } }
    for (const q of m.kavram_sorulari) await d(q.secenekler[q.dogru]).click(); await d('Raporu oluştur').click(); await p.locator('.puan').waitFor();
    const v = await p.evaluate(() => JSON.parse(localStorage.getItem('ai-lab-v1'))), a = v.denemeler.filter((y) => y.bitis); assert.equal(a.length, 1); assert.equal(a[0].sans.karar, 'dogrulanmis', JSON.stringify(a[0].sans)); assert.deepEqual(hata, []);
    return `ok ${m.id} ${a[0].puan}`;
  } catch (e) { await p.screenshot({ path: `${SHOT}/HATA-${m.id}.png` }).catch(() => {}); return `HATA ${m.id}: ${String(e.message).split('\n').slice(0, 3).join(' ')} ${hata.join(' ')}`; } finally { await ctx.close(); }
};
function durum(D, son) { let g = Object.fromEntries(D.p.map((p) => [p.id, p.varsayilan])), s = D.ilk?.(), t = 0; for (let i = 0; i <= son; i++) { const q = D.gorev[i]; g = { ...g, ...q.kur?.g, ...q.coz.g }; if (q.kur?.s) s = q.kur.s(); if (q.coz.yazi !== undefined) s = { ...s, yazi: q.coz.yazi }; for (const [ad, n] of q.coz.dug ?? []) for (let j = 0; j < n; j++) s = D.dugme.find((x) => x.ad === ad).f(s, g, (t += .5)); for (const [x, y] of q.coz.tik ?? []) s = D.tikla(x, y, s, g); } return [D.hesap(g, s), g, s]; }
const kuyruk = [...l], sonuc = []; await Promise.all(Array.from({ length: 5 }, async () => { while (kuyruk.length) sonuc.push(await cal(kuyruk.shift())); })); await tara.close();
const kotu = sonuc.filter((x) => x.startsWith('HATA')); console.log(kotu.join('\n') || 'hata yok', `\n${sonuc.length - kotu.length}/${sonuc.length} atölye arayüzden tamamlandı`); if (kotu.length) process.exit(1);
