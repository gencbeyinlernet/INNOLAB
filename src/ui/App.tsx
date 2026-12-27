import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Kademe, LabModule, StudentAttemptLog } from '../types';
import { kademeAdi, modul, moduller, riskAdi } from '../data/moduller';
import { kayitSorunu, yaz } from '../data/depo';
import { kimyaModeli } from '../engine/kimya';
import { aktifMi, eStop, ilerle, yeniDurum } from '../engine/core';
import { EStop, git, sayi, useBen, useVeri } from './ortak';
import { KimyaCizim } from './Cizim';
import { Lab } from './Lab';
import { Resim } from './Resim';
import { dersAdi, dersler, grupAdi, okullar, type DersGrubu } from '../data/dersler';
import { Asistan, Baykus } from './Asistan';
import { Giris, modulAc, Ogrenci, Ogretmen, Yonetici } from './Paneller';

function Kahraman() {
  const g0 = { besleme: 14, sogutma: 15, karistirma: 400, ekleme: 0 };
  const st = useRef({ ...yeniDurum(kimyaModeli, g0), durum: 'calisiyor' as const } as ReturnType<typeof yeniDurum>);
  const [b, setB] = useState(14), a = useRef(0); const [, c] = useState(0);
  useEffect(() => { let id = 0, son = performance.now(), bir = 0, cz = 0; const dn = (t: number) => { const dt = Math.min(.1, (t - son) / 1000); son = t; bir += dt * 18; while (bir > .5) { bir -= .5; st.current = ilerle(kimyaModeli, st.current); const s = st.current; if ((!aktifMi(s.durum) && s.ic.T < 24) || s.t_s > 2400) st.current = { ...yeniDurum(kimyaModeli, s.girdiler), durum: 'calisiyor' }; } a.current += dt * 5; if (t - cz > 70) { cz = t; c((x) => (x + 1) % 1e6); } id = requestAnimationFrame(dn); }; id = requestAnimationFrame(dn); return () => cancelAnimationFrame(id); }, []);
  const s = st.current, k = kimyaModeli.kanallar(s.ic as any, s.girdiler), ak = aktifMi(s.durum);
  return <div className="kahraman-sim"><KimyaCizim T={k.sicaklik} donusum={k.donusum} besl={k.besleme_top / 100} hiz={ak ? b : 0} karis={400} cekis={k.cekis} a={a.current} />
    <div className="kahraman-k"><label className="surgu-alan"><span>Ekleme hızı<output>{b} %/dk</output></span><input id="kahraman" type="range" min={0} max={40} value={b} onChange={(e) => { setB(+e.target.value); st.current = { ...st.current, girdiler: { ...st.current.girdiler, besleme: +e.target.value } }; }} /></label>
      <p><b>{sayi(k.basinc, 2)} bar</b> {ak ? (k.sicaklik >= 60 ? 'Isı birikiyor, eklemeyi yavaşlat' : 'Denge korunuyor') : 'Çeker ocak tam çekişte, kap soğuyor'}</p><EStop kapali={!ak} bas={() => { st.current = eStop(st.current); }} /></div></div>;
}
const uygunKademe = (m: LabModule, k: 'ortaokul' | 'lise') => m.siniflar.some((x) => (k === 'ortaokul' ? x < 9 : x > 8));
function Kart({ m }: { m: LabModule }) {
  const v = useVeri(), ben = useBen(); const fav = ben?.favoriler.includes(m.id), kapali = v.ayar.kapali_moduller.includes(m.id);
  return <article className="kart"><Resim m={m} /><div className="kart-g"><header><span>{m.dersler.slice(0, 2).map(dersAdi).join(', ')}</span><span className={'risk r-' + m.risk_seviyesi}>{riskAdi[m.risk_seviyesi]}</span></header><h3>{m.ad}</h3><p>{m.ozet}</p><p className="kucuk">{[...new Set([Math.min(...m.siniflar), Math.max(...m.siniflar)])].join('-')}. sınıf, {m.sure_dk} dk</p>
    <div className="satir"><button className="ana" disabled={kapali} onClick={() => modulAc(m.id)}>{kapali ? 'Yönetici kapattı' : 'Atölyeye gir'}</button>{ben && <button aria-pressed={fav} onClick={() => yaz((x) => ({ ...x, kullanicilar: x.kullanicilar.map((u) => (u.id === ben.id ? { ...u, favoriler: fav ? u.favoriler.filter((f) => f !== m.id) : [...u.favoriler, m.id] } : u)) }))}>{fav ? 'Favoride' : 'Favorile'}</button>}</div></div></article>;
}
function Katalog({ ilk }: { ilk: string }) {
  const [q, setQ] = useState(''), [kd, setKd] = useState<Kademe | ''>(''), [ok, setOk] = useState('');
  const n = (s: string) => s.toLocaleLowerCase('tr'), okul = okullar.find((x) => x.id === ok), ders = dersler.find((x) => x.id === ilk);
  const sz = moduller.filter((m) => (!kd || m.kademe.includes(kd)) && (!okul || (uygunKademe(m, okul.kademe) && m.dersler.some((x) => okul.dersler.includes(x)))) && (!q || n([m.ad, m.konu, ...m.dersler.map(dersAdi), m.ozet, ...m.araclar].join(' ')).includes(n(q))));
  const l = ders ? sz.filter((m) => m.dersler.includes(ders.id)) : sz;
  const sira = [...(okul?.once ?? []), ...dersler.map((x) => x.id)].filter((x, i, a) => a.indexOf(x) === i);
  const kalan = new Set(l), gruplar = ders ? [] : sira.map((id) => { const x = [...kalan].filter((m) => (okul?.once.includes(id) ? m.dersler.includes(id) : m.dersler[0] === id)); x.forEach((m) => kalan.delete(m)); return { id, x }; }).filter((x) => x.x.length);
  if (kalan.size && !ders) gruplar.push({ id: '', x: [...kalan] });
  return <><div className="filtre"><input id="ara" type="search" placeholder="Deney, ders veya konu ara" aria-label="Ara" value={q} onChange={(e) => setQ(e.target.value)} />
    <select id="f-ders" aria-label="Ders" value={ilk} onChange={(e) => git(e.target.value ? 'ders-' + e.target.value : 'atolyeler')}><option value="">Bütün dersler</option>{(Object.keys(grupAdi) as DersGrubu[]).map((g) => <optgroup key={g} label={grupAdi[g]}>{dersler.filter((x) => x.grup[0] === g).map((x) => <option key={x.id} value={x.id}>{x.ad}</option>)}</optgroup>)}</select>
    <select id="f-okul" aria-label="Okul türü" value={ok} onChange={(e) => setOk(e.target.value)}><option value="">Bütün okul türleri</option>{okullar.map((x) => <option key={x.id} value={x.id}>{x.ad}</option>)}</select>
    <fieldset className="ikili"><legend className="gizli">Kademe</legend><button aria-pressed={!kd} onClick={() => setKd('')}>Tümü</button>{(Object.keys(kademeAdi) as Kademe[]).map((k) => <button key={k} aria-pressed={kd === k} onClick={() => setKd(k)}>{kademeAdi[k]}</button>)}</fieldset></div>
    <p className="sonuc" role="status">{l.length} atölye{okul ? `. ${okul.ad}: ${okul.not}` : ''}</p>
    {!l.length && <p>Bu filtreyle eşleşen atölye yok. Aramayı kısalt veya filtreyi kaldır.</p>}
    {ders ? <div className="kartlar">{l.map((m) => <Kart key={m.id} m={m} />)}</div> : gruplar.map((x) => <section key={x.id} className="ders-b"><h2>{x.id ? dersAdi(x.id) : 'Diğer'}</h2><div className="kartlar">{(q || !x.id ? x.x : x.x.slice(0, 4)).map((m) => <Kart key={m.id} m={m} />)}</div>{!q && x.id && sayilan(x.id) > Math.min(4, x.x.length) && <button className="hepsi" onClick={() => git('ders-' + x.id)}>{dersAdi(x.id)}: {sayilan(x.id)} atölyenin hepsi</button>}</section>)}</>;
}
function sayilan(id: string) { return moduller.filter((m) => m.dersler.includes(id)).length; }
function DersListesi() {
  return <div className="ders-l">{(Object.keys(grupAdi) as DersGrubu[]).map((g) => <section key={g}><h2>{grupAdi[g]}</h2><ul>{dersler.filter((x) => x.grup.includes(g)).map((x) => <li key={x.id}><button onClick={() => git('ders-' + x.id)}><span>{x.ad}</span><b>{sayilan(x.id)}</b></button></li>)}</ul></section>)}</div>;
}
function Harita() {
  return <main className="sayfa"><h1>Ders haritası</h1><p>Hangi derste gerçek laboratuvar, hangisinde simülasyon gerekir? Simülasyon gerçek deneyi tamamlar, yerine geçmez.</p>
    {(Object.keys(grupAdi) as DersGrubu[]).map((g) => <section key={g} className="ders-b"><h2>{grupAdi[g]}</h2><div className="tablo harita"><table><thead><tr><th>Ders</th><th>Gerçek laboratuvar veya atölye</th><th>Simülasyon konuları</th><th>INNOLAB atölyeleri</th></tr></thead><tbody>{dersler.filter((x) => x.grup.includes(g)).map((x) => <tr key={x.id}><th scope="row">{x.ad}</th><td>{x.lab}</td><td>{x.sim}</td><td><button onClick={() => git('ders-' + x.id)}>{sayilan(x.id)} atölye<span className="gizli">, {x.ad}</span></button></td></tr>)}</tbody></table></div></section>)}
    <section className="ders-b"><h2>Okul türüne göre öne çıkanlar</h2><div className="tablo harita"><table><thead><tr><th>Okul türü</th><th>Öne çıkan ihtiyaç</th><th>Dersler</th></tr></thead><tbody>{okullar.map((x) => <tr key={x.id}><th scope="row">{x.ad}</th><td>{x.not}</td><td>{x.once.slice(0, 5).map(dersAdi).join(', ')}{x.once.length > 5 ? ` ve ${x.once.length - 5} alan daha` : ''}</td></tr>)}</tbody></table></div></section>
    <p className="kucuk">Bu tablo pedagojik bir değerlendirmedir, MEB’in resmî zorunluluk listesi değildir.</p></main>;
}
const GECERLI = ['', 'atolyeler', 'harita', 'panel', 'giris', ...dersler.map((x) => 'ders-' + x.id)];
export function App() {
  const v = useVeri(), ben = useBen(); const [yol, setYol] = useState(location.hash.slice(1)), [as, setAs] = useState(false);
  const bag = useRef<{ d: StudentAttemptLog | null; a: string }>({ d: null, a: '' });
  useEffect(() => { const f = () => { setYol(location.hash.slice(1)); setAs(false); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useEffect(() => { const r = document.documentElement; if (v.ayar.tema === 'sistem') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', v.ayar.tema === 'koyu' ? 'dark' : 'light'); }, [v.ayar.tema]);
  const m = yol.startsWith('lab-') ? modul(yol.slice(4)) : undefined;
  const gorev = useMemo(() => v.gorevler.find((g) => g.id === (window as any).__gorev && g.modul_id === m?.id && g.sinif_id === ben?.sinif_id) ?? null, [yol, ben?.id]);
  useEffect(() => { if (!m) bag.current = { d: null, a: '' }; }, [m]);
  const setBag = useCallback((d: StudentAttemptLog, a: string) => { bag.current = { d, a }; }, []);
  const kapali = m && v.ayar.kapali_moduller.includes(m.id);
  let govde: JSX.Element;
  if (m && kapali) govde = <main className="sayfa"><h1>Bu atölye kapalı</h1><p>Yönetici açtığında kullanabilirsin.</p><button className="ana" onClick={() => git('atolyeler')}>Diğer atölyeler</button></main>;
  else if ((m || yol === 'panel') && !ben) govde = <Giris />;
  else if (m) govde = <Lab key={m.id + ben!.id} m={m} gorev={gorev} baglam={setBag} />;
  else if (yol === 'giris') govde = <Giris />;
  else if (yol === 'panel') govde = ben!.rol === 'ogrenci' ? <Ogrenci /> : ben!.rol === 'ogretmen' ? <Ogretmen /> : <Yonetici />;
  else if (yol === 'atolyeler') govde = <main className="sayfa"><h1>Atölyeler</h1><Katalog ilk="" /></main>;
  else if (yol.startsWith('ders-')) govde = <main className="sayfa"><h1>{dersAdi(yol.slice(5))}</h1><Katalog ilk={yol.slice(5)} /></main>;
  else if (yol === 'harita') govde = <Harita />;
  else govde = <main><section className="kahraman"><div><h1>Her ders için çalışan bir atölye</h1><p>Ortaokul, lise ve meslek lisesi için {moduller.length} simülasyon, {dersler.length} ders. Değişkeni değiştir, ölçümü izle, hatanın nedenini öğren.</p><div className="satir"><button className="koyu-d" onClick={() => git('atolyeler')}>Atölyelere git</button>{!ben && <button onClick={() => git('giris')}>Profil oluştur</button>}</div></div><Kahraman /></section>
    <section className="sayfa"><DersListesi /></section>
    <section className="akis-b"><div className="sayfa"><h2>Her deney dört aşamadan geçer</h2><ol><li><b>İSG kapısı</b>Doğru koruyucu donanım seçilmeden deney açılmaz.</li><li><b>Hipotez</b>Öğrenci sonucu önceden tahmin eder.</li><li><b>Simülasyon</b>Yanlış hamle engellenmez, telemetride görünür ve güvenle söner.</li><li><b>Rapor</b>Süreç puanlanır, şans eseri başarı ayrılır.</li></ol></div></section></main>;
  return <><a className="atla" href="#icerik" onClick={(e) => { e.preventDefault(); document.querySelector<HTMLElement>('main')?.focus(); }}>İçeriğe geç</a><nav className="ust" aria-label="Ana menü"><button className="logo" onClick={() => git('')}>INNOLAB</button><button aria-current={yol === 'atolyeler' || yol.startsWith('ders-') ? 'page' : undefined} onClick={() => git('atolyeler')}>Atölyeler</button><button aria-current={yol === 'harita' ? 'page' : undefined} onClick={() => git('harita')}>Ders haritası</button><button aria-current={yol === 'panel' ? 'page' : undefined} onClick={() => git('panel')}>Panelim</button><span />
    <button onClick={() => setAs(!as)} aria-expanded={as} className="baykus-d"><Baykus boy={28} />Sağduyu</button><button onClick={() => yaz((x) => ({ ...x, ayar: { ...x.ayar, tema: x.ayar.tema === 'koyu' ? 'acik' : 'koyu' } }))}>{v.ayar.tema === 'koyu' ? 'Açık tema' : 'Koyu tema'}</button><button onClick={() => { yaz((x) => ({ ...x, aktif: null })); git('giris'); }}>{ben ? `${ben.ad}, çık` : 'Giriş'}</button></nav>
    {kayitSorunu() && <p className="uyari-serit" role="alert">Tarayıcı kayda izin vermiyor. Sayfa kapanınca ilerleme kaybolur; yönetici panelinden yedek al.</p>}
    {!m && !GECERLI.includes(yol) ? <main className="sayfa"><h1>Sayfa bulunamadı</h1><button className="ana" onClick={() => git('')}>Ana sayfaya dön</button></main> : govde}
    {as && <Asistan kapat={() => setAs(false)} baglam={() => ({ modul: m ?? null, deneme: bag.current.d, duzey: ben?.duzey ?? null, ogretmen: ben?.rol === 'ogretmen', anlik: bag.current.a })} />}</>;
}
