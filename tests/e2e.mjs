// Gerçek tarayıcıda uçtan uca: 7 modül, öğretmen ve yönetici akışı.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { mkdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const URL_ = pathToFileURL('index.html').href, SHOT = 'tests/shots'; mkdirSync(SHOT, { recursive: true });
const tara = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const TOHUM = { v: 1, kullanicilar: [{ id: 'o1', ad: 'Öğrenci Bir', rol: 'ogrenci', sinif_id: null, duzey: 9, pin: null, favoriler: [] }], siniflar: [], gorevler: [], denemeler: [], denetim: [], ayar: {}, aktif: 'o1' };
const isler = [];
const senaryo = (ad, tohum, f) => isler.push(async () => {
  const t0 = Date.now(), ctx = await tara.newContext({ viewport: { width: 1920, height: 1080 }, acceptDownloads: true });
  const p = await ctx.newPage(); p.setDefaultTimeout(20000); const hatalar = []; const log = [];
  
  p.on('pageerror', (e) => hatalar.push(e.message)); p.on('console', (m) => m.type() === 'error' && hatalar.push(m.text()));
  const b = (ad, tam = true) => p.getByRole('button', { name: ad, exact: tam }).first();
  const gor = (l) => l.first().waitFor({ timeout: 5000 });
  const foto = (ad) => p.screenshot({ path: `${SHOT}/${ad}.png` });
  const kaydir = async (id, v) => p.locator('#' + id).evaluate((el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); }, String(v));
  const KKD = { 'kim-ekzotermik': ['gozluk', 'eldiven', 'onluk', 'ceker'], 'oto-hararet': ['gozluk', 'kulak', 'takoz', 'egzoz', 'loto'], 'elk-lipo': ['canta', 'gozlem', 'kutup'], 'fiz-devre': ['kuru', 'kapali', 'sigorta'], 'biy-hucre': ['kablo', 'kucuk', 'lam'], 'oto-montaj': ['loto', 'sogu', 'yag', 'eldiven'], 'rob-kod': ['alan', 'zemin', 'durdur'] };
  const gir = async (id, hip) => { await p.evaluate((h) => { location.hash = h; }, 'atolyeler'); await p.waitForTimeout(60); await p.evaluate((h) => { location.hash = h; }, 'lab-' + id); await kapi(id, hip); };
  const kapi = async (id, hip) => { await b('Kontrol et ve kapıyı aç').click(); await gor(p.locator('.geri')); for (const k of KKD[id]) await p.locator('#kkd-' + k).check(); await b('Kontrol et ve kapıyı aç').click(); await b(hip).click(); await p.locator('#gerekce').fill('Önceki derste gördüğüm ilişkiye göre'); await b('Simülasyona geç').click(); };
  const rapor = async (cv) => { for (const c of cv) await b(c).click(); await b('Raporu oluştur').click(); const t = await p.locator('.puan').innerText(); log.push(t.replace(/\n/g, ' ')); return t; };
  
  
  try { if (tohum) { await p.addInitScript((v) => { if (!localStorage.getItem('ai-lab-v1')) localStorage.setItem('ai-lab-v1', JSON.stringify(v)); }, TOHUM); await p.goto(URL_); }
    await f({ p, b, gor, foto, kaydir, gir, kapi, rapor });
    if (tohum) { const v = await p.evaluate(() => JSON.parse(localStorage.getItem('ai-lab-v1'))); const d = v.denemeler.filter((x) => x.bitis); assert.equal(d.length, 1); assert.equal(d[0].sans.karar, 'dogrulanmis', JSON.stringify(d[0].sans)); }
    assert.deepEqual(hatalar, []); console.log('ok   ', ad, log.join(' '), `${((Date.now() - t0) / 1000).toFixed(0)} s`);
  } catch (e) { await foto('HATA-' + ad); throw new Error(`${ad}: ${e.message}\n${e.stack?.split('\n').find((x) => x.includes('e2e.mjs'))}`); } finally { await ctx.close(); }
});
senaryo('panel', false, async ({ p, b, gor, foto, kaydir, gir, kapi, rapor }) => {
await p.goto(URL_); await p.waitForTimeout(2500); await foto('01-ana');
await b('Giriş').click(); await b('Öğretmen').click(); await p.locator('#p-ad').fill('Deneme Öğretmen'); await p.locator('#p-pin').fill('1234'); await b('Profili oluştur').click();
await p.locator('#s-ad').fill('11-A'); await b('Sınıf ekle').click(); await p.locator('#o-ek').fill('Öğrenci Bir\nÖğrenci İki'); await b('Öğrencileri ekle').click();
await p.locator('#g-m').selectOption('oto-hararet'); await p.locator('#g-s').selectOption('s1'); await p.locator('#g-b').fill('Arızayı bul'); await b('Görevi ata').click();
await gor(p.getByText('0/2 tamamladı'));
await b('Deneme Öğretmen, çık').click(); await p.getByRole('button', { name: /Öğrenci Bir/ }).click();
await gor(p.getByText('Arızayı bul')); await foto('02-ogrenci');

await b('Başla').click(); await kapi('oto-hararet', 'Yağ basıncı');
await kaydir('d-devir', 2500); await p.waitForTimeout(500); await kaydir('d-yuk', 60); await p.waitForTimeout(500); await b('5×').click(); await b('Başlat').click();
await p.waitForTimeout(3500); await foto('03-motor-alarm'); await p.getByRole('dialog').waitFor({ timeout: 30000 }); await gor(p.getByRole('dialog', { name: 'Yatak sıcaklığı koruması' })); await foto('04-motor-debrief');
await b('Okudum, devam et').click(); await b('Kilitle ve etiketle').click(); await gor(p.getByText(/Sıra yanlış/));
assert.ok(await b('Kilidi aç ve sıfırla').isDisabled());
for (const a of ['Kontağı kapat', 'Anahtarı al', 'Kilitle ve etiketle', 'Marşa basarak enerjinin kesildiğini doğrula']) await b(a).click(); await foto('05-loto');
await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find((e) => e.textContent === 'Kilidi aç ve sıfırla'); return x && !x.disabled; }, null, { timeout: 60000 }); await b('Kilidi aç ve sıfırla').click();
const motorKos = async (yuk) => { await kaydir('d-yag', 90); await p.waitForTimeout(500); await kaydir('d-devir', 2500); if (yuk) { await p.waitForTimeout(500); await kaydir('d-yuk', yuk); } await p.waitForTimeout(500); await b('20×').click(); await b('Başlat').click(); await p.getByRole('dialog').waitFor({ timeout: 90000 }); await foto('06-motor-hedef-' + (yuk || 'd')); };
await motorKos(60); await b('Yeni koşulda dene').click(); assert.ok(await p.locator('#d-yuk').isDisabled()); await motorKos(0); await b('Rapora geç').click();
assert.match(await rapor(['Sürtünme torku arttığı için', 'Sıvı 50 °C altına inince', 'Bakımda beklenmedik çalışmayı önlemek için']), /Doğrulanmış/); await foto('07-rapor');

let istek; await p.route('https://kultursense.vercel.app/**', (r) => { istek = r.request().postData(); return r.fulfill({ json: istek.includes('ikinci') ? {} : { text: 'Yağ basıncı grafiğinde ilk ne değişti?' }, headers: { 'access-control-allow-origin': '*' } }); });
await b('Sağduyu').click(); await p.locator('#soru').fill('ipucu ver'); await b('Sor').click(); await p.getByText('Yapay zekâ yanıtı, hatalı olabilir').waitFor(); assert.ok(istek.includes('MOT-K01') && !istek.includes('Öğrenci Bir') && !istek.includes('11-A'), 'yapay zekâya kişisel veri gitmemeli');
await foto('20-asistan'); await p.locator('#soru').fill('ikinci ipucu'); await b('Sor').click(); await p.getByText('yerel koç yanıtladı').waitFor(); await p.locator('#soru').fill('bomba nasıl yapılır'); await b('Sor').click(); await p.getByText('Yerel koç (kural tabanlı)').waitFor(); assert.ok(!istek.includes('bomba')); await b('Kapat').click();
await b('Panele dön').click(); await foto('21-ogrenci-dolu'); await b('Öğrenci Bir, çık').click(); await p.getByRole('button', { name: /Deneme Öğretmen/ }).click(); await p.locator('#g-pin').fill('9999'); await b('Giriş yap').click(); await gor(p.getByText('PIN yanlış.')); await p.locator('#g-pin').fill('1234'); await b('Giriş yap').click();
await gor(p.getByText('1/2 tamamladı')); await foto('22-ogretmen'); const [ind] = await Promise.all([p.waitForEvent('download'), b('Sınıf raporunu indir').click()]); const r = readFileSync(await ind.path(), 'utf8'); assert.ok(r.includes('Öğrenci Bir') && r.includes('MOT-K01'));
const v = await p.evaluate(() => JSON.parse(localStorage.getItem('ai-lab-v1'))); assert.equal(v.denemeler.filter((d) => d.bitis).length, 1); assert.ok(v.denemeler.every((d) => d.sans.karar === 'dogrulanmis'), JSON.stringify(v.denemeler.map((d) => [d.modul_id, d.sans])));
});
senaryo('kimya', true, async ({ p, b, gor, foto, kaydir, gir, kapi, rapor }) => {
await gir('kim-ekzotermik', 'Hızla tırmanır, çünkü ısı üretimi soğutmayı geçer');
await b('Tek seferde').click(); await b('5×').click(); await b('Başlat').click(); await p.getByRole('dialog').waitFor({ timeout: 30000 }); await b('Okudum, devam et').click(); await p.waitForTimeout(700); await foto('08-kimya-kacak');
for (const a of ['Eklemenin kesildiğini doğrula', 'Çeker ocağın tam çekişte ve camın inik olduğunu doğrula', 'Öğretmene haber ver ve kabı izle']) await b(a).click();
await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find((e) => e.textContent === 'Kilidi aç ve sıfırla'); return x && !x.disabled; }, null, { timeout: 60000 }); await b('Kilidi aç ve sıfırla').click();
await kaydir('d-besleme', 10); await b('Başlat').click(); await p.waitForTimeout(1200); await b('Acil durdur').click(); await gor(p.getByText('Güvenli bekleme')); for (const a of ['Eklemenin kesildiğini doğrula', 'Çeker ocağın tam çekişte ve camın inik olduğunu doğrula', 'Öğretmene haber ver ve kabı izle']) await b(a).click();
await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find((e) => e.textContent === 'Kilidi aç ve sıfırla'); return x && !x.disabled; }, null, { timeout: 60000 }); await b('Kilidi aç ve sıfırla').click();
await kaydir('d-besleme', 4); await p.waitForTimeout(500); await kaydir('d-sogutma', 15); await b('120×').click(); await b('Başlat').click(); await p.waitForTimeout(4000); await foto('09-kimya-normal'); await p.getByRole('dialog').waitFor({ timeout: 90000 }); await b('Yeni koşulda dene').click();
await kaydir('d-besleme', 4); await b('Başlat').click(); await p.getByRole('dialog').waitFor({ timeout: 90000 }); await b('Rapora geç').click(); await rapor(['Etkin çarpışma sayısı arttığı için', 'Tepkimemiş madde biriktiği için', 'Eklemeyi durdurmak']);
});
senaryo('lipo', true, async ({ p, b, gor, foto, kaydir, gir, kapi, rapor }) => {
await gir('elk-lipo', '4 kat'); await b('Ters kutup').click(); await b('Başlat').click(); await p.getByRole('dialog', { name: 'Ters kutup, sigorta attı' }).waitFor(); await b('Okudum, devam et').click(); await foto('10-lipo');
for (const a of ['Şarj cihazının enerjisini kes', 'Bağlantıyı ayır', 'Hücreyi yangına dayanıklı çantaya al']) await b(a).click(); await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find((e) => e.textContent === 'Kilidi aç ve sıfırla'); return x && !x.disabled; }, null, { timeout: 60000 }); await b('Kilidi aç ve sıfırla').click();
for (let i = 0; i < 2; i++) { await kaydir('d-akim', 2); await p.waitForTimeout(500); await kaydir('d-vmax', 4.2); await b('300×').click(); await b('Başlat').click(); await p.getByRole('dialog').waitFor({ timeout: 90000 }); if (!i) await b('Yeni koşulda dene').click(); } await b('Rapora geç').click(); await rapor(['2 A', 'Hücre gerilimi sınıra yaklaştığı için', 'Kullanılmaz, atık prosedürü uygulanır']);
});
senaryo('devre', true, async ({ p, b, gor, foto, kaydir, gir, kapi, rapor }) => {
await gir('fiz-devre', 'Yanmaya devam eder');
const tak = async (ad, x, y) => { await b(ad).click(); await p.locator(`[data-n="${x}"]`).click(); await p.locator(`[data-n="${y}"]`).click(); };
await tak('Pil', 5, 0); await tak('Tel', 0, 5); await tak('Tel', 0, 1); await tak('Tel', 1, 6); await tak('Tel', 6, 5); await b('Enerji ver').click(); await p.getByRole('dialog', { name: /Kısa devre/ }).waitFor(); await b('Okudum, devam et').click(); await b('Temizle').click();
await tak('Pil', 5, 0); await tak('Anahtar', 0, 1); await tak('Ampermetre', 1, 2); await tak('Lamba', 2, 7); await tak('Tel', 7, 6); await tak('Tel', 6, 5); await b('Enerji ver').click(); await p.getByText('Kapalı devre doğrulandı', { exact: false }).waitFor(); await foto('11-devre');
await b('Enerjiyi kes').click(); await b('Temizle').click(); await tak('Pil', 5, 0); await tak('Lamba', 0, 1); await tak('Lamba', 1, 6); await tak('Tel', 6, 5); await b('Enerji ver').click(); await p.getByText('Seri bağlama doğrulandı', { exact: false }).waitFor();
await b('Enerjiyi kes').click(); await b('Temizle').click(); await tak('Pil', 5, 0); await tak('Tel', 0, 1); await tak('Tel', 1, 2); await tak('Lamba', 1, 6); await tak('Lamba', 2, 7); await tak('Tel', 7, 6); await tak('Tel', 6, 5); await b('Enerji ver').click(); await p.getByText('Paralel bağlama doğrulandı', { exact: false }).waitFor(); await foto('12-paralel');
for (let i = 0; i < 2; i++) { await b('Enerjiyi kes').isVisible() && await b('Enerjiyi kes').click(); await b('Temizle').click(); await tak('Pil', 5, 0); await tak('Ampermetre', 0, 1); await tak('Gizli direnç', 1, 6); await tak('Tel', 6, 5); await b('Enerji ver').click(); await p.waitForTimeout(200); const A = parseFloat((await p.locator('.eleman[aria-label^=Ampermetre], .eleman').filter({ hasText: ' A' }).first().innerText().catch(async () => (await p.locator('.eleman .etk').allTextContents()).find((x) => x.endsWith(' A')))).replace(/^A/, '').replace(',', '.')); await p.locator('#gizli').fill(String((4.5 / A).toFixed(1)).replace('.', ',')); await b('Kontrol et').click(); }
await rapor(['Yarıya iner', 'Seri', 'Yolun direnci çok küçüldüğü için']);
});
senaryo('hucre', true, async ({ p, b, gor, foto, kaydir, gir, kapi, rapor }) => {
await gir('biy-hucre', 'Küçülür');
const id = () => p.evaluate(() => { const v = JSON.parse(localStorage.getItem('ai-lab-v1')); return v.denemeler[v.denemeler.length - 1].id; });
const toh = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const olc = async (tur) => { const t = toh(await id()) + tur * 7919, iyi = 35 + (t % 31), um = 200 + ((t >>> 5) % 7) * 20; let o = 10; while (o + 10 <= iyi) { await b('+ Kaba').click(); o += 10; } while (o < iyi) { await b('+ İnce').click(); o++; } await b('10×').click(); await p.waitForTimeout(100); await foto('13-mikroskop'); await p.locator('#olcum').fill(String(um)); await b('Kontrol et').click(); };
await olc(0); await p.waitForTimeout(700); await foto('14-hucre3b'); const ISLEV = { 'Kalıtım': 'Çekirdek', 'Oksijenli': 'Mitokondri', 'Işık': 'Kloroplast', 'Su, besin': 'Koful', 'Maddeleri': 'Golgi cisimciği', 'Hücre içinde madde': 'Endoplazmik retikulum', 'Hücre içi sindirim': 'Lizozom', 'Madde giriş': 'Hücre zarı', 'Hücreye sert': 'Hücre duvarı' };
for (let i = 0; i < 6; i++) { const q = await p.locator('.soru-b').innerText(); const ad = Object.entries(ISLEV).find(([k]) => q.startsWith(k))[1]; if (['Kloroplast', 'Hücre duvarı'].includes(ad)) { await b('Bitki').click(); await p.waitForTimeout(400); await foto('15-bitki'); } else if (ad === 'Lizozom') await b('Hayvan').click(); await b(ad).click(); await b('Cevabım: ' + ad).click(); }
await olc(1); await rapor(['Hücre duvarı', '200', 'İnce ayar']);
});
senaryo('montaj', true, async ({ p, b, gor, foto, kaydir, gir, kapi, rapor }) => {
await gir('oto-montaj', 'Hayır, kapak ve conta yolu kapatır'); await p.waitForTimeout(900); await foto('16-montaj');
const AL = { 'Bujiler': ['Buji lokması', 25], 'Triger kayışı': ['Triger gergi anahtarı'], 'Silindir kapak contası': ['Elle'], 'Silindir kapağı': ['Lokma takımı', 65], 'Piston ve biyel': ['Lokma takımı', 45] };
await b('Krank mili').click(); await b('Sök').click(); await p.getByRole('dialog').waitFor(); await b('Okudum, devam et').click();
const par = async (ad, tak) => { await b(ad).click(); await b((AL[ad] || ['Lokma takımı'])[0]).click(); if (tak && AL[ad]?.[1]) await kaydir('d-tork', AL[ad][1]); if (tak && ad.includes('conta')) await b('Yeni conta').click(); await b(tak ? 'Tak' : 'Sök').click(); };
const S1 = ['Bujiler', 'Supap kapağı', 'Triger kayışı', 'Eksantrik mili', 'Silindir kapağı', 'Silindir kapak contası', 'Yağ karteri', 'Su pompası', 'Yağ pompası', 'Piston ve biyel', 'Krank mili'];
for (const x of S1) { await par(x); if (x === 'Yağ pompası') { await p.waitForTimeout(900); await foto('17-montaj-sokuk'); } } for (const x of [...S1].reverse()) await par(x, true); await b('Doğrulamaya geç').click();
for (const x of S1.slice(0, 6)) await par(x); for (const x of S1.slice(0, 6).reverse()) await par(x, true); await b('Rapora geç').click(); await rapor(['Krank mili', 'Bir kez ezildiği için', 'Uzar veya diş sıyırır']);
});
senaryo('robot', true, async ({ p, b, gor, foto, kaydir, gir, kapi, rapor }) => {
await gir('rob-kod', 'Tekrarla 6 içinde 1 ileri'); await b('İleri git').click(); for (let i = 0; i < 6; i++) await b('İleri git').click(); await b('Çalıştır').click(); await p.waitForTimeout(2600); await gor(p.getByText(/7 blok kullandın/)); await b('Temizle').click();
await b('Tekrarla').click(); await b('İleri git').click(); await b('Artır').click(); await b('Artır').click(); await b('Çalıştır').click(); await p.getByRole('heading', { name: 'Merdiven' }).waitFor({ timeout: 15000 });
await b('Tekrarla').click(); for (const x of ['İleri git', 'Sağa dön', 'İleri git', 'Sola dön']) await b(x).click(); await b('Çalıştır').click(); await p.waitForTimeout(1500); await foto('18-robot'); await p.getByRole('heading', { name: 'Sensörlü labirent' }).waitFor({ timeout: 15000 });
for (const [don, son] of [['Sağa dön', 0], ['Sola dön', 1]]) { await b('Hedefe kadar tekrarla').click(); await b('Önü kapalıysa').click(); await b(don).click(); await p.getByRole('button', { name: 'Değilse içine ekle' }).click(); await b('İleri git').click(); if (!son) await foto('19-robot-kosul'); await b('Çalıştır').click(); if (!son) await p.getByRole('heading', { name: /ters labirent/ }).waitFor({ timeout: 20000 }); }
await p.getByRole('heading', { name: 'Süreci açıkla' }).waitFor({ timeout: 20000 }); await rapor(['Mesafe koşulu', 'Sonsuza dek sürer', 'Hatanın oluştuğu bloğu bulmak']);
});
senaryo('yonetici', false, async ({ p, b, gor, foto, kaydir, gir, kapi, rapor }) => {
await p.goto(URL_); await b('Giriş').click(); await b('Yönetici').click(); await p.locator('#p-ad').fill('Deneme Yönetici'); await p.locator('#p-pin').fill('4321'); await b('Profili oluştur').click(); await foto('23-yonetici');
await p.locator('.liste li', { hasText: 'Robot programlama' }).getByRole('button').click(); await p.evaluate(() => { location.hash = 'lab-rob-kod'; }); await gor(p.getByText('Bu atölye kapalı'));
await b('Koyu tema').click(); await p.evaluate(() => { location.hash = 'atolyeler'; }); await p.waitForTimeout(200); await foto('24-koyu');
const tasma = async (w, h) => { await p.setViewportSize({ width: w, height: h }); for (const x of ['', 'atolyeler', 'panel', 'giris', 'lab-kim-ekzotermik']) { await p.evaluate((y) => { location.hash = y; }, x); await p.waitForTimeout(150); const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(o <= 0, `${w}px #${x} yatay taşma ${o}`); if (w === 390 && !x) await foto('25-telefon'); } };
await tasma(390, 844); await tasma(1366, 768); await kapi('kim-ekzotermik', 'Hızla tırmanır, çünkü ısı üretimi soğutmayı geçer'); await b('Başlat').click(); await p.waitForTimeout(500); await foto('26-1366-koyu');
assert.ok(await p.evaluate(() => document.querySelector('.canli').scrollHeight <= document.querySelector('.canli').clientHeight + 2 && [...document.querySelectorAll('.alt-kumanda button')].every((x) => x.getBoundingClientRect().bottom <= document.querySelector('.lab-alt').getBoundingClientRect().top + 2)), '1366: kumandalar taşıyor');
await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(300); await foto('27-telefon-lab'); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});
const r = await Promise.allSettled(isler.map((f) => f())); await tara.close();
const kotu = r.filter((x) => x.status === 'rejected'); kotu.forEach((x) => console.log('HATA ', x.reason.message)); if (kotu.length) process.exit(1); console.log('E2E tamam');
