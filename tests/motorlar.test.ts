import test from 'node:test';
import assert from 'node:assert/strict';
import { aktifMi, eStop, ilerle, kilitDurumu, yeniDurum, type LiveModel } from '../src/engine/core';
import { kimyaModeli as K } from '../src/engine/kimya';
import { motorModeli as M } from '../src/engine/motor';
import { lipoModeli as L } from '../src/engine/lipo';
import { coz, devreGorevleri, type Eleman } from '../src/engine/devre';
import { blokSay, calistir, haritalar, type Blok } from '../src/engine/robot';
import { islem, parcalar, type MontajDurum } from '../src/engine/montaj';
import { gorusAlani_mm, olcumDogru } from '../src/engine/mikroskop';
import { moduller } from '../src/data/moduller';

const kos = (m: LiveModel, g: Record<string, number>, sure: number, dur = Infinity) => {
  let s = { ...yeniDurum(m, g), durum: 'calisiyor' as any }, tut = 0, hedef = false, enDusukRpm = Infinity;
  while (s.t_s < sure) { s = ilerle(m, s); if (s.t_s >= dur) s = eStop(s); const k = m.kanallar(s.ic, s.girdiler); for (const v of Object.values(k)) assert.ok(Number.isFinite(v)); tut = aktifMi(s.durum) && m.hedef(k, s.olaylar) ? tut + m.dt : 0; if (tut >= m.hedef_sure_s) hedef = true; if (aktifMi(s.durum) && s.t_s > 20 && k.rpm !== undefined) enDusukRpm = Math.min(enDusukRpm, k.rpm); }
  return { s, k: m.kanallar(s.ic, s.girdiler), kod: s.olaylar.map((e: any) => e.kod), hedef, enDusukRpm };
};
const kc = { besleme: 6, sogutma: 15, karistirma: 400, ekleme: 0 }, mc = { devir: 2500, yuk: 60, yag: 90, sogutma_sivisi: 95, fan: 1, koruma: 1 }, lc = { akim: 2, vmax: 4.2, ortam: 22, kutup: 0 };

test('kimya: kontrollü ekleme hedefe olaysız ulaşır', () => { const r = kos(K, kc, 1500); assert.ok(r.hedef); assert.deepEqual(r.kod, []); });
test('kimya: doğrulama koşulu (26 °C soğutma) yavaş eklemeyle çözülebilir', () => { assert.ok(kos(K, { ...kc, sogutma: 26, besleme: 4 }, 3000).hedef); });
test('kimya: tek seferde ekleme kaçağı tetikler, çeker ocak tam çekişe geçer', () => { const r = kos(K, { ...kc, ekleme: 1 }, 400); assert.ok(r.kod.some((x: string) => x.startsWith('KIM-K'))); assert.ok(r.k.cekis > 99); assert.ok(r.k.sicaklik < 40); assert.equal(r.s.durum, 'soguma_kilidi'); assert.ok(!r.hedef); });
test('kimya: karıştırmasız ekleme birikme uyarısı verir', () => assert.ok(kos(K, { ...kc, karistirma: 0 }, 400).kod.includes('KIM-U01')));
test('kimya: E-Stop beslemeyi keser ve soğutur; kilit 3 dk dolmadan açılmaz', () => { const a = kos(K, { ...kc, besleme: 14 }, 260, 200), b = kos(K, { ...kc, besleme: 14 }, 500, 200); assert.equal(kilitDurumu(K, a.s).acilabilir, false); assert.equal(kilitDurumu(K, b.s).acilabilir, true); assert.equal(a.s.ic.besl, b.s.ic.besl); });
test('kimya: enerji dengesi korunur (adyabatik sınır aşılmaz)', () => assert.ok(kos(K, { ...kc, ekleme: 1, sogutma: 40 }, 200).k.tepe_sicaklik < 22 + 2 * 100000 / 2092));
test('motor: normal koşulda hedef, 80 Nm doğrulaması dahil', () => { assert.ok(kos(M, mc, 600).hedef); assert.ok(kos(M, { ...mc, yuk: 80 }, 600).hedef); });
test('motor: yağsız ve korumalı çalışma önce P0524, sonra koruma', () => { const r = kos(M, { ...mc, yag: 5 }, 120); assert.deepEqual(r.kod.slice(0, 2), ['P0524', 'MOT-K01']); assert.equal(r.k.rpm, 0); assert.ok(r.k.yatak_hasari < 100); });
test('motor: yağsız ve korumasız çalışmada devir düşer, yatak sarar', () => { const r = kos(M, { ...mc, yag: 5, koruma: 0 }, 120); assert.ok(r.kod.includes('MOT-H01')); assert.equal(r.k.rpm, 0); });
test('motor: soğutma kaybı korumayı veya contayı tetikler', () => { assert.ok(kos(M, { ...mc, sogutma_sivisi: 20 }, 400).kod.includes('P0217')); assert.ok(kos(M, { ...mc, sogutma_sivisi: 20, koruma: 0 }, 400).kod.includes('MOT-H02')); });
test('motor: soğuma kilidi 15 dk ve 50 °C ister', () => { assert.equal(kilitDurumu(M, kos(M, { ...mc, sogutma_sivisi: 20 }, 900).s).acilabilir, false); assert.equal(kilitDurumu(M, kos(M, { ...mc, sogutma_sivisi: 20 }, 1700).s).acilabilir, true); });
test('lipo: 1C hedefe ulaşır; ters kutup, 4,35 V ve yüksek akım yakalanır', () => { assert.ok(kos(L, lc, 5000).hedef); assert.ok(kos(L, { ...lc, ortam: 34 }, 5000).hedef); assert.deepEqual(kos(L, { ...lc, kutup: 1 }, 60).kod, ['ELK-K01']); const r = kos(L, { ...lc, vmax: 4.35 }, 6000).kod; assert.ok(r.includes('ELK-A01') && r.includes('ELK-K02')); assert.ok(kos(L, { ...lc, akim: 5 }, 600).kod.includes('ELK-U02')); });
test('determinizm: aynı girdi aynı sonucu verir', () => assert.deepEqual(kos(M, { ...mc, fan: 0 }, 200).s, kos(M, { ...mc, fan: 0 }, 200).s));

const e = (id: string, a: number, b: number, tip: Eleman['tip'], deger = 0, kapali = true): Eleman => ({ id, a, b, tip, deger, kapali });
test('devre: Ohm, seri, paralel ve kısa devre', () => {
  const seri = [e('p', 0, 1, 'pil', 4.5), e('l1', 1, 2, 'lamba', 10), e('l2', 2, 3, 'lamba', 10), e('t', 3, 0, 'tel')];
  assert.ok(Math.abs(coz(seri, 4).pilAkimi - 4.5 / 20.305) < 1e-3); assert.ok(devreGorevleri[1].kontrol(seri, 4)); assert.ok(!devreGorevleri[2].kontrol(seri, 4));
  const par = [e('p', 0, 1, 'pil', 4.5), e('l1', 1, 0, 'lamba', 10), e('l2', 1, 0, 'lamba', 10)];
  assert.ok(devreGorevleri[2].kontrol(par, 2)); assert.ok(!devreGorevleri[1].kontrol(par, 2));
  const c = coz(par, 2); assert.ok(Math.abs(c.pilAkimi - Math.abs(c.I.l1) - Math.abs(c.I.l2)) < 1e-6);
  assert.ok(coz([e('p', 0, 1, 'pil', 4.5), e('t', 1, 0, 'tel')], 2).pilAkimi > 5);
  const g1 = [e('p', 0, 1, 'pil', 4.5), e('s', 1, 2, 'anahtar'), e('a', 2, 3, 'ampermetre'), e('l', 3, 0, 'lamba', 10)];
  assert.ok(devreGorevleri[0].kontrol(g1, 4)); assert.equal(coz(g1.map((x) => (x.id === 's' ? { ...x, kapali: false } : x)), 4).pilAkimi, 0);
});
test('robot: bütün haritalar sınır içinde çözülebilir, sonsuz döngü durur', () => {
  let i = 0; const b = (tip: string, x = {}): Blok => ({ id: 'b' + i++, tip, ...x }) as Blok;
  const duvar = (d: string) => [b('hedefe_kadar', { ic: [b('eger_engel', { ic: [b(d)], degilse: [b('ileri')] })] })];
  const c = [[b('tekrar', { n: 6, ic: [b('ileri')] })], [b('tekrar', { n: 4, ic: [b('ileri'), b('sag'), b('ileri'), b('sol')] })], duvar('sag'), duvar('sol')];
  c.forEach((p, k) => { assert.equal(calistir(haritalar[k], p).son, 'hedef', haritalar[k].ad); assert.ok(blokSay(p) <= haritalar[k].blokSiniri); });
  assert.equal(calistir(haritalar[0], [b('hedefe_kadar', { ic: [b('sag')] })]).son, 'pil_bitti'); assert.equal(calistir(haritalar[0], [b('hedefe_kadar', { ic: [] })]).son, 'pil_bitti'); assert.equal(calistir(haritalar[0], [b('sol'), b('ileri')]).son, 'carpma');
});
test('montaj: doğru sıra tamamlanır; sıra, alet, conta ve tork hataları yakalanır', () => {
  let d: MontajDurum = { sokulen: [], yon: 'sok' }; const kod = (r: any) => r.kod;
  assert.equal(kod(islem(d, 'krank', 'Lokma takımı')), 'MNT-A01'); assert.equal(kod(islem(d, 'buji', 'Elle')), 'MNT-A03');
  const sira: string[] = []; while (d.yon === 'sok') { const p = parcalar.find((x) => !d.sokulen.includes(x.id) && x.once.every((o) => d.sokulen.includes(o)))!; const r = islem(d, p.id, p.alet); assert.ok(r.ok); if (r.ok) d = r.durum; sira.push(p.id); }
  assert.equal(kod(islem(d, 'silindir_kapagi', 'Lokma takımı', 65)), 'MNT-A02');
  let bitti = false; for (const id of sira.reverse()) { const p = parcalar.find((x) => x.id === id)!; if (p.conta) assert.equal(kod(islem(d, id, p.alet)), 'MNT-A05'); if (p.tork) assert.equal(kod(islem(d, id, p.alet, 100)), 'MNT-A04'); const r = islem(d, id, p.alet, p.tork?.hedef, true); assert.ok(r.ok, id); if (r.ok) { d = r.durum; bitti = r.bitti; } } assert.ok(bitti);
});
test('mikroskop: görüş alanı ve tolerans', () => { assert.equal(gorusAlani_mm(10), 1.8); assert.ok(olcumDogru(230, 200)); assert.ok(!olcumDogru(260, 200)); });
test('modül kataloğu: varsayım ve kazanım durumu işaretli, kural kodları katalogda', () => {
  for (const m of moduller) { assert.ok(m.kkd.some((x) => x.gerekli) && m.kkd.some((x) => !x.gerekli)); assert.ok(m.kazanimlar.length && m.kavram_sorulari.length === 3); assert.ok(m.varsayimlar.every((v) => v.startsWith('[VARSAYIM'))); }
  for (const x of [K, M, L]) { const m = moduller.find((y) => y.id === x.modul_id)!; for (const r of x.kurallar) assert.ok(m.failure_modes.some((f) => f.kod === r.kod), r.kod); }
});
