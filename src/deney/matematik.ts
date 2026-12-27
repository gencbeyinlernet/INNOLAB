import { dn, S, Sc, sinir, uretec, yakin, type D, type Kayit } from './tip';
import { R, type Kalem, type Nokta } from './kalem';
import { mat, orgu, THREE } from '../ui/sahne3b';
const vir = (x: number, b = 2) => x.toFixed(b).replace('.', ',');
/** Kareli koordinat düzlemi */
const duzlem = (k: Kalem, x: [number, number], y: [number, number], ad = 1) => { k.zemin(R.bey); const X = (a: number) => ((a - x[0]) / (x[1] - x[0])) * 1000, Y = (b: number) => 600 - ((b - y[0]) / (y[1] - y[0])) * 600; for (let i = Math.ceil(x[0] / ad) * ad; i <= x[1]; i += ad) { k.cizgi(X(i), 0, X(i), 600, i ? '#dfe5e9' : R.ink, i ? 1.5 : 4); if (i) k.yaz(String(+i.toFixed(1)), X(i), sinir(Y(0) + 20, 14, 588), 18, R.gri); } for (let i = Math.ceil(y[0] / ad) * ad; i <= y[1]; i += ad) { k.cizgi(0, Y(i), 1000, Y(i), i ? '#dfe5e9' : R.ink, i ? 1.5 : 4); if (i) k.yaz(String(+i.toFixed(1)), sinir(X(0) - 20, 20, 980), Y(i), 18, R.gri); } return (a: number, b: number): Nokta => [X(a), Y(b)]; };
const egri = (k: Kalem, P: (a: number, b: number) => Nokta, f: (x: number) => number, a: number, b: number, r: string, kal = 5, kesik?: number[]) => { let l: Nokta[] = []; const bas = () => { k.yol(l, r, kal, undefined, kesik); l = []; }; for (let i = 0; i <= 240; i++) { const x = a + ((b - a) * i) / 240, y = f(x); if (!isFinite(y) || Math.abs(y) > 60) { bas(); continue; } l.push(P(x, y)); } bas(); };

const REF = [(x: number) => x * x, (x: number) => Math.abs(x), (x: number) => (x < 0 ? NaN : Math.sqrt(x))];
const HD = [[1, 2, -3], [-1, -1, 4], [2, -2, -5]];
const fonksiyon = dn({
  id: 'mat-fonksiyon', ad: 'Fonksiyon grafikleri', ozet: 'Grafiği uzat, çevir, ötele; kesikli hedef eğriyle üst üste getir.', dersler: ['matematik'], alan: 'matematik', sinif: [8, 9, 10], konu: 'Fonksiyonlar', kaz: ['MAT.10.4.2', 'MAT.9.2.2', 'MAT.10.4.3'], kkd: 'ekran',
  p: [Sc('f', 'Temel fonksiyon', ['x²', '|x|', '√x']), S('a', 'a (uzatma)', '', -3, 3, .5, 1), S('r', 'r (yatay öteleme)', '', -5, 5, 1, 0), S('c', 'k (dikey öteleme)', '', -6, 6, 1, 0), S('h', 'Hedef', '', 0, 2, 1, 0)],
  hesap: (g) => { const [a, r, c] = HD[g.h], f = REF[g.f]; let fark = 0; for (let x = r; x <= r + 3; x += .5) fark = Math.max(fark, Math.abs(a * f(x - r) + c - (Number.isFinite(f(x - g.r)) ? g.a * f(x - g.r) + g.c : 99))); return { fark: Math.min(99, Math.max(fark, Math.abs(r - g.r))), tx: g.r, ty: g.c, yon: g.a > 0 ? 0 : g.a < 0 ? 1 : 2 }; },
  olcum: [['fark', 'Hedefe en büyük uzaklık', 'birim', 1], ['tx', 'Köşe x', '', 0], ['ty', 'Köşe y', '', 0], ['yon', 'Kollar', ['Yukarı', 'Aşağı', 'Doğru']]],
  ciz: ({ k, g, o }) => { const P = duzlem(k, [-10, 10], [-6, 6]), f = REF[g.f], [a, r, c] = HD[g.h]; egri(k, P, (x) => a * f(x - r) + c, -10, 10, R.kir, 7, [16, 14]); egri(k, P, (x) => g.a * f(x - g.r) + g.c, -10, 10, R.mavi, 6); k.daire(...P(g.r, g.c), 10, R.sari, R.ink, 3); const is = (x: number) => (x < 0 ? `+ ${-x}` : `− ${x}`), ic = g.r ? `(x ${is(g.r)})` : '(x)', ad = [`${ic}²`, `|${ic.slice(1, -1)}|`, `√${ic}`][g.f]; k.kutu(20, 20, 420, 60, R.bey, R.ink, 8); k.yaz(`y = ${vir(g.a, 1)} · ${ad} ${g.c < 0 ? '−' : '+'} ${Math.abs(g.c)}`, 230, 50, 28, R.mavi); void o; },
  gorev: [
    { m: 'Parabolü kesikli kırmızı eğriyle üst üste getir.', ip: 'Önce köşe noktasını yerleştir (r ve k), sonra a’yı ayarla.', kur: { g: { f: 0, h: 0, a: 1, r: 0, c: 0 }, kilit: ['f', 'h'] }, ok: (o) => o.fark < .01, coz: { g: { a: 1, r: 2, c: -3 } } },
    { m: 'Mutlak değer grafiğini hedefle eşleştir.', ip: 'Kollar aşağı bakıyorsa a negatiftir.', kur: { g: { f: 1, h: 1, a: 1, r: 0, c: 0 }, kilit: ['f', 'h'] }, ok: (o) => o.fark < .01, coz: { g: { a: -1, r: -1, c: 4 } } },
    { m: 'Karekök grafiğini hedefle eşleştir.', ip: 'Başlangıç noktası (r, k). Uzatma 1’den büyük.', kur: { g: { f: 2, h: 2, a: 1, r: 0, c: 0 }, kilit: ['f', 'h'] }, ok: (o) => o.fark < .01, coz: { g: { a: 2, r: -2, c: -5 } } }],
  hip: ['y = (x − 3)² grafiği y = x² grafiğine göre nereye kayar?', '3 birim sağa', '3 birim sola', '3 birim yukarı', 'x = 3 noktasında sıfır olur.'],
  soru: [['a negatif olursa parabole ne olur?', 'Kolları aşağı bakar', 'Sola kayar', 'Kaybolur', 'Bütün y değerleri işaret değiştirir.'], ['|a| büyüdükçe parabol nasıl görünür?', 'Daralır', 'Genişler', 'Yalnız kayar', 'y değerleri daha hızlı büyür.']],
  fark: 'Matematik modelidir. Ekran çizimi noktaların birleştirilmesiyle oluşur.',
});

const F = [{ ad: 'x²', f: (x: number) => x * x, d: (x: number) => 2 * x, F: (x: number) => x ** 3 / 3 }, { ad: 'x³/3 − x', f: (x: number) => x ** 3 / 3 - x, d: (x: number) => x * x - 1, F: (x: number) => x ** 4 / 12 - (x * x) / 2 }, { ad: 'sin x', f: Math.sin, d: Math.cos, F: (x: number) => -Math.cos(x) }];
const turev = dn({
  id: 'mat-turev', ad: 'Limit ve türev', ozet: 'İkinci noktayı birinciye yaklaştır; kirişin teğete dönüşmesini izle.', dersler: ['matematik'], alan: 'matematik', sinif: [12], konu: 'Limit ve türev', kaz: ['MAT.12.4.5', 'MAT.12.4.8', 'MAT.12.4.2'], kkd: 'ekran',
  p: [Sc('f', 'Fonksiyon', F.map((x) => x.ad)), S('x', 'x noktası', '', -3, 3, .1, 1), S('h', 'h (iki nokta arası)', '', .01, 2, .01, 1.5)],
  hesap: (g) => { const q = F[g.f], kir = (q.f(g.x + g.h) - q.f(g.x)) / g.h; return { kir, teg: q.d(g.x), hata: Math.abs(kir - q.d(g.x)) }; },
  olcum: [['kir', 'Kirişin eğimi', '', 3], ['teg', 'Teğetin eğimi', '', 3], ['hata', 'Fark', '', 3]],
  ciz: ({ k, g, o }) => { const P = duzlem(k, [-5, 5], [-2.5, 3.5]), q = F[g.f], y = q.f(g.x), y2 = q.f(g.x + g.h); egri(k, P, q.f, -5, 5, R.mavi, 6); egri(k, P, (x) => y + o.teg * (x - g.x), -5, 5, R.yes, 4, [12, 10]); egri(k, P, (x) => y + o.kir * (x - g.x), -5, 5, R.kir, 5); k.yol([P(g.x, y), P(g.x + g.h, y), P(g.x + g.h, y2)], R.tur, 4); k.daire(...P(g.x, y), 11, R.sari, R.ink, 3); k.daire(...P(g.x + g.h, y2), 11, R.kir, R.ink, 3); k.kutu(20, 20, 290, 110, R.bey, R.ink, 8); k.yaz('Kiriş', 90, 52, 24, R.kir, 'left'); k.cizgi(40, 52, 78, 52, R.kir, 6); k.yaz('Teğet', 90, 98, 24, R.yes, 'left'); k.cizgi(40, 98, 78, 98, R.yes, 5, [8, 8]); },
  egri: { x: 'h', y: 'Kirişin eğimi', ond: 1, d: (g) => Array.from({ length: 80 }, (_, i) => { const h = .01 + i * .025, q = F[g.f]; return [h, (q.f(g.x + h) - q.f(g.x)) / h]; }), n: (g, _s, o) => [g.h, o.kir] },
  gorev: [
    { m: 'x² için x = 1’de kiriş ile teğet eğimi farkını 0,05’in altına indir.', ip: 'h değerini sıfıra yaklaştır.', kur: { g: { f: 0, x: 1, h: 1.5 }, kilit: ['f', 'x'] }, ok: (o) => o.hata < .05, coz: { g: { h: .04 } } },
    { m: 'x² fonksiyonunun x = 2,5’teki türevi kaçtır?', ip: 'h’yi küçült, kirişin eğiminin yaklaştığı sayıyı yaz.', kur: { g: { f: 0, x: 2.5, h: 1.5 }, kilit: ['f', 'x'] }, gizle: ['teg', 'hata'], cevap: { b: '', v: () => 5, tol: .05 }, coz: { g: { h: .01 } } },
    { m: 'x³/3 − x eğrisinde teğetin yatay olduğu pozitif x değerini bul.', ip: 'Teğetin eğimi 0 olmalı.', kur: { g: { f: 1, x: 2, h: .01 }, kilit: ['f'] }, ok: (o, g) => g.x > 0 && Math.abs(o.teg) < .02, coz: { g: { x: 1 } } }],
  hip: ['h sıfıra yaklaşınca kirişin eğimi neye yaklaşır?', 'Teğetin eğimine', 'Sıfıra', 'Sonsuza', 'Bu limit değeri türevdir.'],
  soru: [['Türevin sıfır olduğu nokta ne olabilir?', 'Yerel en büyük veya en küçük', 'Yalnız başlangıç noktası', 'Fonksiyonun tanımsız olduğu yer', 'Teğet yataydır.'], ['Konum-zaman grafiğinin türevi neyi verir?', 'Hızı', 'İvmeyi', 'Yolu', 'Hız konumun değişim oranıdır.']],
  fark: 'h gerçekte sıfır olmaz; limit bu yaklaşmanın sonucudur.',
});

const integral = dn({
  id: 'mat-integral', ad: 'İntegral: eğri altındaki alan', ozet: 'Alanı dikdörtgenlerle doldur; sayı arttıkça hatanın nasıl küçüldüğünü ölç.', dersler: ['matematik'], alan: 'matematik', sinif: [12], konu: 'İntegral', kaz: [['Matematik', 'Riemann toplamı ile alan. Güncel lise matematik programında integral yer almaz; ek çalışma olarak verildi']], kkd: 'ekran',
  p: [Sc('f', 'Fonksiyon', ['x²', 'sin x']), S('b', 'Üst sınır', '', .5, 3, .1, 2), S('n', 'Dikdörtgen sayısı', '', 1, 100, 1, 4), Sc('yer', 'Yükseklik alınan yer', ['Sol', 'Orta', 'Sağ'])],
  hesap: (g) => { const q = g.f ? F[2] : F[0], w = g.b / g.n; let t = 0; for (let i = 0; i < g.n; i++) t += q.f((i + g.yer / 2) * w) * w; const G = q.F(g.b) - q.F(0); return { t, G, hata: Math.abs(t - G) }; },
  olcum: [['t', 'Dikdörtgenlerin toplamı', 'br²', 4], ['G', 'Kesin alan', 'br²', 4], ['hata', 'Hata', 'br²', 4]],
  ciz: ({ k, g }) => { const P = duzlem(k, [-.5, 3.5], g.f ? [-.3, 1.3] : [-1, 9.5], g.f ? .5 : 1), q = g.f ? F[2] : F[0], w = g.b / g.n; for (let i = 0; i < g.n; i++) { const [x, y] = P(i * w, q.f((i + g.yer / 2) * w)), [x2, y0] = P((i + 1) * w, 0); k.kutu(x, y, x2 - x, y0 - y, 'rgba(255,210,31,.65)', R.ink, 0, g.n > 40 ? 1 : 2.5); } egri(k, P, q.f, -.5, 3.5, R.mavi, 6); },
  egri: { x: 'Dikdörtgen sayısı', y: 'Toplam', b: 'br²', ond: 2, d: (g, s) => Array.from({ length: 50 }, (_, i) => { const n = 1 + i * 2; return [n, integral.deney!.hesap({ ...g, n }, s).t]; }), n: (g, _s, o) => [g.n, o.t] },
  gorev: [
    { m: 'x² altında, 0-2 aralığında sol yöntemle hatayı 0,05’in altına indir.', ip: 'Dikdörtgen sayısını artır.', kur: { g: { f: 0, b: 2, n: 4, yer: 0 }, kilit: ['f', 'b', 'yer'] }, ok: (o) => o.hata < .05, coz: { g: { n: 90 } } },
    { m: 'Aynı alanı en çok 10 dikdörtgenle, hata 0,05’in altında kalacak şekilde bul.', ip: 'Yüksekliği başka yerden almayı dene.', kur: { g: { f: 0, b: 2, n: 10, yer: 0 }, kilit: ['f', 'b'] }, ok: (o, g) => o.hata < .05 && g.n <= 10, coz: { g: { yer: 1 } } },
    { m: 'sin x altında 0’dan 3’e kadar alan yaklaşık kaç br²?', ip: 'Orta yöntemi ve çok dikdörtgen kullan.', kur: { g: { f: 1, b: 3, n: 2, yer: 0 }, kilit: ['f', 'b'] }, gizle: ['G', 'hata'], cevap: { b: 'br²', v: () => 1.99, tol: .02 }, coz: { g: { n: 100, yer: 1 } } }],
  hip: ['Dikdörtgen sayısı artınca toplam neye yaklaşır?', 'Kesin alana', 'Sıfıra', 'Sonsuza', 'Boşluklar ve taşmalar küçülür.'],
  soru: [['Artan fonksiyonda sol toplam nasıldır?', 'Gerçek alandan küçüktür', 'Gerçek alandan büyüktür', 'Hep eşittir', 'Her dikdörtgen eğrinin altında kalır.'], ['Hız-zaman grafiğinin altındaki alan neyi verir?', 'Yer değiştirmeyi', 'İvmeyi', 'Kuvveti', 'Hız × süre toplamıdır.']],
  fark: 'Bilgisayar da çoğu integrali bu tür toplamlarla sayısal hesaplar.',
});

type Z = { say: number[]; n: number };
const zarAt = (s: Z, g: D, adet: number): Z => { const y = [...s.say]; for (let i = 0; i < adet; i++) { const r = uretec(77 + g.z * 1000 + (s.n + i) * 31); let t = 1 + Math.floor(r() * 6); if (g.z) t += 1 + Math.floor(r() * 6); y[t]++; } return { say: y, n: s.n + adet }; };
const bos = (): Z => ({ say: Array(13).fill(0), n: 0 });
const kur2 = (z: number, x: number) => (z ? (6 - Math.abs(x - 7)) / 36 : 1 / 6);
const olasilik = dn({
  id: 'mat-olasilik', ad: 'Olasılık: zar deneyi', ozet: 'Zarları at, deneysel oranın kuramsal olasılığa yaklaşmasını izle.', dersler: ['matematik'], alan: 'matematik', sinif: [5, 6, 7, 8, 9, 10], konu: 'Olasılık', kaz: ['MAT.6.6.1', 'MAT.7.7.2', 'MAT.9.7.1', 'MAT.9.7.2'], kkd: 'ekran',
  p: [Sc('z', 'Zar', ['1 zar', '2 zarın toplamı'])], ilk: bos,
  dugme: [...[1, 10, 100].map((n) => ({ ad: `${n} kez at`, f: (s: Z, g: D) => zarAt(s, g, n) })), { ad: 'Sayımı sıfırla', f: bos }],
  hesap: (g, s: Z) => { const l = g.z ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [1, 2, 3, 4, 5, 6]; const top = l.reduce((a, x) => a + s.say[x], 0); return { n: top, yedi: top ? (s.say[7] / top) * 100 : 0, alti: top ? (s.say[6] / top) * 100 : 0, sapma: top ? Math.max(...l.map((x) => Math.abs(s.say[x] / top - kur2(g.z, x)))) * 100 : 100 }; },
  olcum: [['n', 'Atış sayısı', '', 0], ['alti', '6 gelme oranı', '%', 1], ['yedi', 'Toplam 7 oranı', '%', 1], ['sapma', 'Kuramdan en büyük sapma', 'puan', 1]],
  ciz: ({ k, g, s, o }) => { const l = g.z ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [1, 2, 3, 4, 5, 6], w = 860 / l.length, mx = Math.max(.25, ...l.map((x) => (o.n ? s.say[x] / o.n : 0))) * 1.1; k.cizgi(70, 500, 950, 500, R.ink, 5); l.forEach((x, i) => { const X = 80 + i * w, h = o.n ? (s.say[x] / o.n / mx) * 420 : 0, t = (kur2(g.z, x) / mx) * 420; k.kutu(X + 6, 500 - h, w - 12, h, R.mavi, undefined, 6); k.cizgi(X, 500 - t, X + w, 500 - t, R.kir, 6); k.yaz(String(x), X + w / 2, 530, 30); if (o.n) k.yaz(`${vir((s.say[x] / o.n) * 100, 0)}%`, X + w / 2, 500 - h - 20, 20); }); k.cizgi(330, 575, 375, 575, R.kir, 6); k.yaz('Kuramsal olasılık', 390, 575, 22, R.ink, 'left', false); k.kutu(610, 564, 24, 22, R.mavi); k.yaz('Deney sonucu', 645, 575, 22, R.ink, 'left', false); },
  gorev: [
    { m: 'Bir zarı en az 500 kez at. En büyük sapma 5 puanın altına insin.', ip: '100’lük atışları kullan.', kur: { g: { z: 0 }, s: bos, kilit: ['z'] }, ok: (o) => o.n >= 500 && o.sapma < 5, coz: { dug: [['100 kez at', 8]] } },
    { m: 'İki zarın toplamının 7 gelme olasılığı yüzde kaçtır?', ip: '36 eşit olası sonuçtan 6’sı 7 verir.', kur: { g: { z: 1 }, s: bos, kilit: ['z'] }, cevap: { b: '%', v: () => 16.67, tol: .7 }, coz: { dug: [['100 kez at', 3]] } },
    { m: 'İki zarla en az 1000 atış yap; en büyük sapma 3 puanın altında kalsın.', ip: 'Atış arttıkça deney kurama yaklaşır.', kur: { g: { z: 1 }, s: bos, kilit: ['z'] }, ok: (o) => o.n >= 1000 && o.sapma < 3, coz: { dug: [['100 kez at', 12]] } }],
  hip: ['Üst üste 3 kez 6 geldiyse sıradaki atışta 6 gelme olasılığı ne olur?', 'Yine 1/6', 'Daha az', 'Daha çok', 'Zarın belleği yoktur; atışlar bağımsızdır.'],
  soru: [['İki zarda en olası toplam kaçtır?', '7', '12', '2', '7’yi veren çift sayısı en fazladır.'], ['Deney sayısı artınca göreli sıklık ne yapar?', 'Kuramsal değere yaklaşır', 'Sıfıra iner', 'Rastgele büyür', 'Büyük sayılar yasası.']],
  fark: 'Bilgisayar zarı, tohumlu sayı üretecidir; aynı deneme aynı sırayı verir.',
});

const CIS = ['Dikdörtgenler prizması', 'Silindir', 'Koni', 'Kare piramit', 'Küre'];
const cisim = dn({
  id: 'mat-cisim', ad: 'Geometrik cisimler (3B)', ozet: 'Cismi döndür, boyutlarını değiştir; hacim ve yüzey alanını karşılaştır.', dersler: ['matematik', 'geometri'], alan: 'matematik', sinif: [7, 8, 10, 11], konu: 'Üç boyutlu cisimler', kaz: ['MAT.8.4.1', 'MAT.8.4.3', 'MAT.7.4.4'], kkd: 'ekran', uzak: 11,
  p: [Sc('c', 'Cisim', CIS), S('r', 'Taban yarıçapı / yarım kenar', 'cm', 1, 6, .5, 3), S('h', 'Yükseklik', 'cm', 1, 12, .5, 6)],
  hesap: (g) => { const r = g.r, h = g.h, a = 2 * r, P = Math.PI; const V = [a * a * h, P * r * r * h, (P * r * r * h) / 3, (a * a * h) / 3, (4 / 3) * P * r ** 3][g.c], A = [2 * a * a + 4 * a * h, 2 * P * r * (r + h), P * r * (r + Math.hypot(r, h)), a * a + 2 * a * Math.hypot(r, h), 4 * P * r * r][g.c]; return { V, A, or: A / V }; },
  olcum: [['V', 'Hacim', 'cm³', 1], ['A', 'Yüzey alanı', 'cm²', 1], ['or', 'Alan / hacim', '1/cm', 2]],
  uc: (kok, g) => { const o = .36, r = g.r * o, h = g.h * o, m = mat(0xffd21f, { metalness: 0, roughness: .55, transparent: true, opacity: .88, side: THREE.DoubleSide }); const geo = [() => new THREE.BoxGeometry(2 * r, h, 2 * r), () => new THREE.CylinderGeometry(r, r, h, 64), () => new THREE.ConeGeometry(r, h, 64), () => new THREE.ConeGeometry(r * Math.SQRT2, h, 4).rotateY(Math.PI / 4), () => new THREE.SphereGeometry(r, 48, 32)][g.c](); kok.add(orgu(geo, m)); const kn = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), new THREE.LineBasicMaterial({ color: 0x14181d })); kok.add(kn); const iz = new THREE.GridHelper(6, 12, 0x5b6670, 0xb7c1c8); iz.position.y = g.c === 4 ? -r : -h / 2; kok.add(iz); if (g.c === 1 || g.c === 2 || g.c === 4) kok.add(orgu(new THREE.CylinderGeometry(.035, .035, r, 8), mat(0xd81f26), [r / 2, g.c === 4 ? 0 : -h / 2 + .03, 0], [0, 0, Math.PI / 2])); },
  egri: { x: 'Yarıçap / yarım kenar (cm)', y: 'Hacim', b: 'cm³', ond: 0, d: (g, s) => Array.from({ length: 40 }, (_, i) => { const r = 1 + i * .128; return [r, cisim.deney!.hesap({ ...g, r }, s).V]; }), n: (g, _s, o) => [g.r, o.V] },
  gorev: [
    { m: 'Hacmi 160-170 cm³ olan bir silindir yap.', ip: 'V = π r² h. r = 3 ile h = 6 iyi başlangıçtır.', kur: { g: { c: 1, r: 2, h: 4 }, kilit: ['c'] }, ok: (o) => o.V >= 160 && o.V <= 170, coz: { g: { r: 3, h: 6 } } },
    { m: 'Aynı taban ve yükseklikte silindirin hacmi koninin kaç katıdır?', ip: 'Cismi silindir ve koni arasında değiştir, hacimleri böl.', kur: { g: { c: 1, r: 3, h: 6 }, kilit: ['r', 'h'] }, cevap: { b: 'kat', v: () => 3, tol: .02 }, coz: { g: { c: 2 } } },
    { m: 'Yarıçap 3 cm’de kilitli. Hacmi aynı yarıçaplı kürenin hacmine eşit bir silindir yap.', ip: 'Önce küreyi seçip hacmini oku (113,1 cm³). Sonra silindirin yüksekliğini ayarla.', kur: { g: { r: 3, h: 9, c: 4 }, kilit: ['r'] }, ok: (_o, g) => g.c === 1 && g.h === 4, coz: { g: { c: 1, h: 4 } } }],
  hip: ['Kürenin yarıçapı 2 katına çıkarsa hacmi kaç katına çıkar?', '8', '2', '4', 'Hacim yarıçapın küpüyle orantılıdır.'],
  soru: [['Hacim birimi hangisidir?', 'cm³', 'cm²', 'cm', 'Üç boyutun çarpımıdır.'], ['Koninin hacim formülü hangisidir?', 'πr²h / 3', 'πr²h', '2πrh', 'Aynı tabanlı silindirin üçte biridir.']],
  fark: 'Ekrandaki cisim perspektifli görünür; ölçüyü çizimden değil değerlerden al.',
});

const U: Nokta[] = [[1, 1], [4, 1], [1, 3]];
const don = (g: { y: number; r: number; dx: number; dy: number }) => U.map(([x, y]) => { if (g.y === 1) y = -y; if (g.y === 2) x = -x; for (let i = 0; i < g.r; i++) [x, y] = [-y, x]; return [x + g.dx, y + g.dy] as Nokta; });
const HED = [{ y: 0, r: 0, dx: -6, dy: 2 }, { y: 1, r: 0, dx: 2, dy: -1 }, { y: 2, r: 1, dx: 3, dy: 1 }];
const donusum = dn({
  id: 'mat-donusum', ad: 'Geometrik dönüşümler', ozet: 'Üçgeni yansıt, döndür, ötele; hedefin üstüne tam oturt.', dersler: ['matematik', 'geometri', 'gorsel'], alan: 'matematik', sinif: [7, 8, 9], konu: 'Dönüşümler', kaz: ['MAT.8.5.3', 'MAT.9.4.1', 'MAT.8.5.2'], kkd: 'ekran',
  p: [Sc('y', 'Yansıma', ['Yok', 'x ekseni', 'y ekseni']), Sc('r', 'Döndürme (saat yönü tersi)', ['0°', '90°', '180°', '270°']), S('dx', 'Yatay öteleme', 'birim', -8, 8, 1, 0), S('dy', 'Dikey öteleme', 'birim', -5, 5, 1, 0), S('h', 'Hedef', '', 0, 2, 1, 0)],
  hesap: (g) => { const a = don(g as any), b = don(HED[g.h]); return { uz: Math.max(...a.map((p, i) => Math.hypot(p[0] - b[i][0], p[1] - b[i][1]))), ax: a[0][0], ay: a[0][1] }; },
  olcum: [['uz', 'Hedefe uzaklık', 'birim', 1], ['ax', 'A köşesi x', '', 0], ['ay', 'A köşesi y', '', 0]],
  ciz: ({ k, g }) => { const P = duzlem(k, [-10, 10], [-6, 6]), c = (l: Nokta[], r: string | null, d: string | undefined, kes?: number[], ad?: string) => { const q = l.map(([x, y]) => P(x, y)); k.yol([...q, q[0]], r, 5, d, kes); if (ad) q.forEach(([x, y], i) => k.yaz('ABC'[i] + ad, x + (i === 1 ? 24 : -20), y + (i === 2 ? -18 : 16), 24, r ?? R.ink)); }; c(U, R.gri, 'rgba(91,102,112,.15)', undefined, ''); U.forEach(([x, y], i) => { const [a, b] = P(x, y); k.yaz('ABC'[i], a - 18, b - 14, 22, R.gri); }); c(don(HED[g.h]), R.kir, 'rgba(216,31,38,.12)', [14, 12]); c(don(g as any), R.mavi, 'rgba(31,95,208,.3)', undefined, '′'); },
  gorev: [
    { m: 'Yalnız öteleme ile üçgeni hedefe taşı.', ip: 'A köşesi (1, 1)’den nereye gidiyor?', kur: { g: { h: 0, y: 0, r: 0, dx: 0, dy: 0 }, kilit: ['h'] }, ok: (o) => o.uz < .01, coz: { g: { dx: -6, dy: 2 } } },
    { m: 'Yansıma ve öteleme ile hedefe ulaş.', ip: 'Hedef baş aşağı; x eksenine göre yansıt.', kur: { g: { h: 1, y: 0, r: 0, dx: 0, dy: 0 }, kilit: ['h'] }, ok: (o) => o.uz < .01, coz: { g: { y: 1, dx: 2, dy: -1 } } },
    { m: 'Üç dönüşümü birden kullanarak hedefle çakıştır.', ip: 'Sıra: yansıma, döndürme, öteleme. y eksenini dene.', kur: { g: { h: 2, y: 0, r: 0, dx: 0, dy: 0 }, kilit: ['h'] }, ok: (o) => o.uz < .01, coz: { g: { y: 2, r: 1, dx: 3, dy: 1 } } }],
  hip: ['Yansıma sonunda şeklin alanı değişir mi?', 'Hayır', 'Evet, büyür', 'Evet, küçülür', 'Yansıma, öteleme ve döndürme uzunlukları korur.'],
  soru: [['(3, 2) noktasının x eksenine göre yansıması nedir?', '(3, −2)', '(−3, 2)', '(2, 3)', 'Yalnız y işaret değiştirir.'], ['İki kez aynı eksene göre yansıtınca ne olur?', 'Şekil ilk yerine döner', 'Şekil iki kat büyür', '90° döner', 'İkinci yansıma birinciyi geri alır.']],
  fark: 'Aynı sonuca birden çok dönüşüm sırasıyla ulaşılabilir.',
});

const istatistik = dn({
  id: 'mat-istatistik', ad: 'Ortalama, ortanca ve yayılım', ozet: 'Beş veriyi kaydır; tek bir uç değerin ortalamayı nasıl çektiğini gör.', dersler: ['matematik', 'bilgisayar', 'sosyal'], alan: 'matematik', sinif: [6, 7, 8, 9, 11], konu: 'Veri ve istatistik', kaz: [['Matematik', 'Merkezî eğilim ve yayılım ölçülerini karşılaştırma']], kkd: 'ekran',
  p: [1, 2, 3, 4, 5].map((i) => S('x' + i, `${i}. veri`, '', 0, 100, 5, 20 + i * 5)),
  hesap: (g) => { const l = [g.x1, g.x2, g.x3, g.x4, g.x5].sort((a, b) => a - b), o = l.reduce((a, b) => a + b) / 5; return { ort: o, med: l[2], ss: Math.sqrt(l.reduce((a, x) => a + (x - o) ** 2, 0) / 5), ac: l[4] - l[0] }; },
  olcum: [['ort', 'Ortalama', '', 1], ['med', 'Ortanca', '', 0], ['ss', 'Standart sapma', '', 1], ['ac', 'Açıklık', '', 0]],
  ciz: ({ k, g, o }) => { const X = (v: number) => 80 + v * 8.4; k.yol([[80, 392], [920, 392]], R.ink, 14); for (let i = 0; i <= 10; i++) { k.cizgi(X(i * 10), 392, X(i * 10), 412, R.ink, 3); k.yaz(String(i * 10), X(i * 10), 434, 22, R.gri); } const st: D = {}; [1, 2, 3, 4, 5].forEach((i) => { const v = g['x' + i]; st[v] = (st[v] ?? 0) + 1; const y = 385 - st[v] * 52 + 24; k.daire(X(v), y, 25, [R.mavi, R.tur, R.yes, R.mor, R.kir][i - 1], R.ink, 3); k.yaz(String(i), X(v), y, 24, R.bey); }); k.yol([[X(o.ort), 400], [X(o.ort) - 34, 480], [X(o.ort) + 34, 480]], R.ink, 4, R.sari); k.yaz('Ortalama (denge noktası)', X(sinir(o.ort, 18, 82)), 510, 24); k.cizgi(X(o.med), 80, X(o.med), 130, R.kir, 4, [10, 8]); k.yol([[X(o.med) - 12, 130], [X(o.med) + 12, 130], [X(o.med), 150]], null, 0, R.kir); k.yaz('Ortanca', X(sinir(o.med, 8, 92)), 60, 24, R.kir); k.kutu(X(Math.max(0, o.ort - o.ss)), 545, X(Math.min(100, o.ort + o.ss)) - X(Math.max(0, o.ort - o.ss)), 18, R.gok, R.ink, 9, 2); k.yaz('± 1 standart sapma', 500, 584, 20, R.gri); },
  gorev: [
    { m: 'Ortalama 50, ortanca 40 olsun.', ip: 'Dört veriyi 40 yap, birini uç değere taşı.', ok: (o) => yakin(o.ort, 50, .01) && o.med === 40, coz: { g: { x1: 40, x2: 40, x3: 40, x4: 40, x5: 90 } } },
    { m: 'Ortalama 60 iken standart sapmayı 0 yap.', ip: 'Yayılım yoksa bütün veriler aynıdır.', ok: (o) => yakin(o.ort, 60, .01) && o.ss < .01, coz: { g: { x1: 60, x2: 60, x3: 60, x4: 60, x5: 60 } } },
    { m: 'Bir veri 100’de kilitli. Ortalamayı 60, ortancayı 50 yap.', ip: 'Toplam 300 olmalı; kalan dördü 200 eder.', kur: { g: { x1: 100, x2: 20, x3: 30, x4: 40, x5: 50 }, kilit: ['x1'] }, ok: (o) => yakin(o.ort, 60, .01) && o.med === 50, coz: { g: { x2: 50, x3: 50, x4: 50, x5: 50 } } }],
  hip: ['Bir sınıfa çok yüksek tek bir not eklenirse en çok hangisi değişir?', 'Ortalama', 'Ortanca', 'İkisi de hiç değişmez', 'Ortanca sıraya, ortalama büyüklüğe bakar.'],
  soru: [['Gelir dağılımını anlatırken neden ortanca kullanılır?', 'Uç değerlerden az etkilenir', 'Hesabı zordur', 'Her zaman büyüktür', 'Çok yüksek birkaç gelir ortalamayı yukarı çeker.'], ['Standart sapma neyi ölçer?', 'Verilerin ortalamadan uzaklığını', 'Veri sayısını', 'En büyük değeri', 'Yayılımın ölçüsüdür.']],
  fark: 'Örnek veriler sana aittir; gerçek bir araştırma sonucu değildir.',
});

const HB = [[2, 1, 1, 1], [3, 1, 2, 0], [1, 2, 0, 3]];
const gor = (h: number[]) => ({ ust: h.map((x) => (x > 0 ? 1 : 0)), on: [Math.max(h[0], h[2]), Math.max(h[1], h[3])], yan: [Math.max(h[2], h[3]), Math.max(h[0], h[1])] });
const uzamsal = dn({
  id: 'geo-gorunus', ad: 'Uzamsal görünüşler', ozet: 'Küplerden yapı kur; üst, ön ve sağ görünüşleri plana uydur.', dersler: ['geometri', 'matematik', 'tekno', 'makine'], alan: 'matematik', sinif: [7, 8, 9, 10], konu: 'Uzamsal ilişkiler ve teknik resim', kaz: [['Makine ve Tasarım, Teknik Resim 9', 'Parçanın görünüşlerini çıkarma']], kkd: 'ekran',
  p: [...['Arka sol', 'Arka sağ', 'Ön sol', 'Ön sağ'].map((a, i) => S('h' + i, `${a} küp sayısı`, '', 0, 3, 1, 1)), S('h', 'Plan', '', 0, 2, 1, 0)],
  hesap: (g) => { const a = gor([g.h0, g.h1, g.h2, g.h3]), b = gor(HB[g.h]); const f = (x: number[], y: number[]) => (x.every((v, i) => v === y[i]) ? 1 : 0); return { ust: f(a.ust, b.ust), on: f(a.on, b.on), yan: f(a.yan, b.yan), kup: g.h0 + g.h1 + g.h2 + g.h3 }; },
  olcum: [['ust', 'Üst görünüş', ['Farklı', 'Uygun']], ['on', 'Ön görünüş', ['Farklı', 'Uygun']], ['yan', 'Sağ görünüş', ['Farklı', 'Uygun']], ['kup', 'Küp', 'adet', 0]],
  ciz: ({ k, g, o }) => { const a = 78, iso = (x: number, y: number, z: number): Nokta => [270 + (x - y) * a * .87, 330 + (x + y) * a * .5 - z * a]; const H = [g.h0, g.h1, g.h2, g.h3]; k.yol([iso(0, 0, 0), iso(2, 0, 0), iso(2, 2, 0), iso(0, 2, 0), iso(0, 0, 0)], R.gri, 3, R.soluk); for (const [i, x, y] of [[0, 0, 0], [1, 1, 0], [2, 0, 1], [3, 1, 1]]) for (let z = 0; z < H[i]; z++) { k.yol([iso(x, y, z + 1), iso(x + 1, y, z + 1), iso(x + 1, y + 1, z + 1), iso(x, y + 1, z + 1), iso(x, y, z + 1)], R.ink, 3, '#ffe27a'); k.yol([iso(x, y + 1, z), iso(x + 1, y + 1, z), iso(x + 1, y + 1, z + 1), iso(x, y + 1, z + 1), iso(x, y + 1, z)], R.ink, 3, '#e8b400'); k.yol([iso(x + 1, y, z), iso(x + 1, y + 1, z), iso(x + 1, y + 1, z + 1), iso(x + 1, y, z + 1), iso(x + 1, y, z)], R.ink, 3, '#b98e00'); } k.yaz('Ön', ...iso(.6, 2.7, 0), 24, R.gri); k.yaz('Sağ', ...iso(2.6, .8, 0), 24, R.gri); const pl = gor(HB[g.h]), be = gor(H), q = 44, kare = (X: number, Y: number, l: number[], ust: boolean, r: string) => { for (let c = 0; c < 2; c++) for (let s = 0; s < (ust ? 2 : 3); s++) { const dolu = ust ? l[s * 2 + c] : s < l[c]; k.kutu(X + c * q, ust ? Y + 44 + s * q : Y + 2 * q - s * q, q, q, dolu ? r : R.bey, R.ink, 0, 2.5); } }; [['Üst', 'ust', true], ['Ön', 'on', false], ['Sağ', 'yan', false]].forEach(([ad, id, u], i) => { const Y = 60 + i * 178; k.yaz(ad as string, 630, Y + 66, 26); kare(680, Y, (pl as any)[id as string], u as boolean, R.mavi); kare(840, Y, (be as any)[id as string], u as boolean, o[id as string] ? R.yes : R.kir); }); k.yaz('Plan', 724, 30, 26, R.mavi); k.yaz('Senin yapın', 884, 30, 26); },
  gorev: [0, 1, 2].map((i) => ({ m: ['Birinci planı kur.', 'İkinci planı kur. Bir köşe boş kalabilir.', 'Üçüncü planı kur.'][i], ip: 'Önce üst görünüşe bak: hangi hücreler dolu? Sonra ön ve sağ yükseklikleri uydur.', kur: { g: { h: i, h0: 1, h1: 1, h2: 1, h3: 1 }, kilit: ['h'] }, ok: (o: D) => o.ust + o.on + o.yan === 3, coz: { g: { h0: HB[i][0], h1: HB[i][1], h2: HB[i][2], h3: HB[i][3] } } })),
  hip: ['Üç görünüş verilince yapı her zaman tek midir?', 'Hayır, bazen farklı yapılar aynı görünüşü verir', 'Evet, her zaman tektir', 'Görünüşten yapı kurulamaz', 'Arkada gizlenen küpler görünüşü değiştirmeyebilir.'],
  soru: [['Üst görünüş neyi göstermez?', 'Yüksekliği', 'Genişliği', 'Derinliği', 'Yükseklik ön ve yan görünüşten okunur.'], ['Teknik resimde görünmeyen kenar nasıl çizilir?', 'Kesikli çizgiyle', 'Kalın çizgiyle', 'Hiç çizilmez', 'Kesikli çizgi gizli kenarı gösterir.']],
  fark: 'Gerçek teknik resimde ölçü, ölçek ve tolerans da yazılır.',
});
export const matematik: Kayit[] = [fonksiyon, turev, integral, olasilik, cisim, donusum, istatistik, uzamsal];
