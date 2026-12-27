import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Alan, Kademe, LabModule, StudentAttemptLog } from '../types';
import { alanAdi, kademeAdi, modul, moduller, planlanan, riskAdi } from '../data/moduller';
import { kayitSorunu, yaz } from '../data/depo';
import { kimyaModeli } from '../engine/kimya';
import { aktifMi, eStop, ilerle, yeniDurum } from '../engine/core';
import { EStop, git, sayi, useBen, useVeri } from './ortak';
import { KimyaCizim } from './Cizim';
import { Lab } from './Lab';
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
function Kart({ m }: { m: LabModule }) {
  const v = useVeri(), ben = useBen(); const fav = ben?.favoriler.includes(m.id), kapali = v.ayar.kapali_moduller.includes(m.id);
  return <article className={'kart a-' + m.alan}><header><span>{alanAdi[m.alan]}</span><span className={'risk r-' + m.risk_seviyesi}>{riskAdi[m.risk_seviyesi]}</span></header><h3>{m.ad}</h3><p>{m.ozet}</p><p className="kucuk">{Math.min(...m.siniflar)}-{Math.max(...m.siniflar)}. sınıf, {m.sure_dk} dk</p>
    <div className="satir"><button className="ana" disabled={kapali} onClick={() => modulAc(m.id)}>{kapali ? 'Yönetici kapattı' : 'Atölyeye gir'}</button>{ben && <button aria-pressed={fav} onClick={() => yaz((x) => ({ ...x, kullanicilar: x.kullanicilar.map((u) => (u.id === ben.id ? { ...u, favoriler: fav ? u.favoriler.filter((f) => f !== m.id) : [...u.favoriler, m.id] } : u)) }))}>{fav ? 'Favoride' : 'Favorile'}</button>}</div></article>;
}
function Katalog({ tam }: { tam?: boolean }) {
  const [q, setQ] = useState(''), [kd, setKd] = useState<Kademe | ''>(''), [al, setAl] = useState<Alan | ''>('');
  const n = (s: string) => s.toLocaleLowerCase('tr');
  const l = moduller.filter((m) => (!kd || m.kademe.includes(kd)) && (!al || m.alan === al) && (!q || n([m.ad, m.konu, m.ders, m.ozet, ...m.araclar].join(' ')).includes(n(q))));
  return <><div className="filtre"><input id="ara" type="search" placeholder="Deney, ders veya araç ara" aria-label="Ara" value={q} onChange={(e) => setQ(e.target.value)} />
    <fieldset className="ikili"><legend className="gizli">Kademe</legend><button aria-pressed={!kd} onClick={() => setKd('')}>Tümü</button>{(Object.keys(kademeAdi) as Kademe[]).map((k) => <button key={k} aria-pressed={kd === k} onClick={() => setKd(k)}>{kademeAdi[k]}</button>)}</fieldset>
    <select id="f-alan" aria-label="Alan" value={al} onChange={(e) => setAl(e.target.value as Alan)}><option value="">Bütün alanlar</option>{[...new Set(moduller.map((m) => m.alan))].map((a) => <option key={a} value={a}>{alanAdi[a]}</option>)}</select></div>
    {l.length ? <div className="kartlar">{l.map((m) => <Kart key={m.id} m={m} />)}</div> : <p>Bu filtreyle eşleşen atölye yok. Aramayı kısalt veya filtreyi kaldır.</p>}
    {tam && <section className="plan"><h2>Sıradaki atölyeler</h2><p>Bunlar henüz hazır değil. Çalışan simülasyonu olmadan açılmaz.</p><ul>{planlanan.map((p) => <li key={p.ad}><b>{p.ad}</b><span>{p.konular.join(', ')}</span></li>)}</ul></section>}</>;
}
const GECERLI = ['', 'atolyeler', 'panel', 'giris'];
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
  else if (yol === 'atolyeler') govde = <main className="sayfa"><h1>Atölyeler</h1><Katalog tam /></main>;
  else govde = <main><section className="kahraman"><div><h1>Tehlikeli deneyler için güvenli atölye</h1><p>Ortaokul, lise ve meslek lisesi için sanal laboratuvar. Değişkeni değiştir, telemetriyi izle, hatanın nedenini öğren.</p><div className="satir"><button className="koyu-d" onClick={() => git('atolyeler')}>Atölyelere git</button>{!ben && <button onClick={() => git('giris')}>Profil oluştur</button>}</div></div><Kahraman /></section>
    <section className="sayfa"><h2>{moduller.length} çalışan atölye</h2><Katalog /></section>
    <section className="akis-b"><div className="sayfa"><h2>Her deney dört aşamadan geçer</h2><ol><li><b>İSG kapısı</b>Doğru koruyucu donanım seçilmeden deney açılmaz.</li><li><b>Hipotez</b>Öğrenci sonucu önceden tahmin eder.</li><li><b>Simülasyon</b>Yanlış hamle engellenmez, telemetride görünür ve güvenle söner.</li><li><b>Rapor</b>Süreç puanlanır, şans eseri başarı ayrılır.</li></ol></div></section></main>;
  return <><a className="atla" href="#icerik" onClick={(e) => { e.preventDefault(); document.querySelector<HTMLElement>('main')?.focus(); }}>İçeriğe geç</a><nav className="ust" aria-label="Ana menü"><button className="logo" onClick={() => git('')}>INNOLAB</button><button aria-current={yol === 'atolyeler' ? 'page' : undefined} onClick={() => git('atolyeler')}>Atölyeler</button><button aria-current={yol === 'panel' ? 'page' : undefined} onClick={() => git('panel')}>Panelim</button><span />
    <button onClick={() => setAs(!as)} aria-expanded={as} className="baykus-d"><Baykus boy={28} />Sağduyu</button><button onClick={() => yaz((x) => ({ ...x, ayar: { ...x.ayar, tema: x.ayar.tema === 'koyu' ? 'acik' : 'koyu' } }))}>{v.ayar.tema === 'koyu' ? 'Açık tema' : 'Koyu tema'}</button><button onClick={() => { yaz((x) => ({ ...x, aktif: null })); git('giris'); }}>{ben ? `${ben.ad}, çık` : 'Giriş'}</button></nav>
    {kayitSorunu() && <p className="uyari-serit" role="alert">Tarayıcı kayda izin vermiyor. Sayfa kapanınca ilerleme kaybolur; yönetici panelinden yedek al.</p>}
    {!m && !GECERLI.includes(yol) ? <main className="sayfa"><h1>Sayfa bulunamadı</h1><button className="ana" onClick={() => git('')}>Ana sayfaya dön</button></main> : govde}
    {as && <Asistan kapat={() => setAs(false)} baglam={() => ({ modul: m ?? null, deneme: bag.current.d, duzey: ben?.duzey ?? null, ogretmen: ben?.rol === 'ogretmen', anlik: bag.current.a })} />}</>;
}
