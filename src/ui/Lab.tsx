import { useEffect, useMemo, useRef, useState } from 'react';
import type { Eylem, FailureEvent, Faz, LabModule, StudentAttemptLog } from '../types';
import { degerlendir } from '../engine/degerlendirme';
import { tohum } from '../engine/mikroskop';
import { kimlik, yaz, type Gorev } from '../data/depo';
import { indir, kararAdi, ogrenciRaporu } from '../data/rapor';
import { riskAdi } from '../data/moduller';
import { git, useBen, type LabApi } from './ortak';
import { Canli } from './Canli';
import { Devre } from './Devre';
import { Hucre } from './Hucre';
import { Montaj } from './Montaj';
import { Robot } from './Robot';
import { Deney } from './Deney';
import { Diyalog } from './Diyalog';
import { Cumle } from './Cumle';

const FAZ: [Faz, string][] = [['isg', 'İSG ve KKD'], ['hipotez', 'Hipotez'], ['simulasyon', 'Simülasyon'], ['rapor', 'Rapor']];
const Gorunum = { canli: Canli, devre: Devre, hucre: Hucre, montaj: Montaj, robot: Robot, deney: Deney, diyalog: Diyalog, cumle: Cumle } as const;

export function Lab({ m, gorev, baglam }: { m: LabModule; gorev: Gorev | null; baglam: (d: StudentAttemptLog, anlik: string) => void }) {
  const ben = useBen();
  const [faz, setFaz] = useState<Faz>('isg');
  const [senaryo, setSenaryo] = useState<string | null>(gorev?.senaryo_id ?? null);
  const t0 = useRef(Date.now());
  const yeni = (): StudentAttemptLog => ({ id: kimlik(), ogrenci_id: ben!.id, modul_id: m.id, modul_surum: m.surum, gorev_id: gorev?.id ?? null, senaryo_id: senaryo, baslangic: new Date().toISOString(), bitis: null, sure_s: 0, hipotez: null, hamleler: [], olaylar: [], telemetri: [], hedef_basarildi: false, basarili_tekrar: 0, kavram: { dogru: 0, toplam: 0 }, puan: 0, puan_kalemleri: [], sans: { indeks: 0, karar: 'basarisiz', nedenler: [] }, telafi: [] });
  const [d, setD] = useState(yeni);
  const dR = useRef(d); const anlik = useRef('');
  const gun = (f: (x: StudentAttemptLog) => StudentAttemptLog) => { dR.current = f(dR.current); setD(dR.current); baglam(dR.current, anlik.current); };
  const sakla = (x: StudentAttemptLog) => { if (ben?.rol === 'ogrenci') yaz((v) => ({ ...v, denemeler: [...v.denemeler.filter((y) => y.id !== x.id), x] })); };
  const kayit = (eylem: Eylem, ayrinti: string) => gun((x) => ({ ...x, hamleler: [...x.hamleler, { t_ms: Date.now() - t0.current, eylem, ayrinti }].slice(-400) }));
  const fazGec = (f: Faz) => { kayit('faz', FAZ.find((x) => x[0] === f)![1] + ' aşaması'); setFaz(f); sakla({ ...dR.current, telemetri: [], sure_s: Math.round((Date.now() - t0.current) / 1000) }); scrollTo(0, 0); };
  const sDeg = useMemo(() => m.senaryolar.find((s) => s.id === senaryo)?.degerler ?? {}, [m, senaryo]);
  const api: LabApi = {
    kayit, olay: (e: FailureEvent) => gun((x) => ({ ...x, olaylar: [...x.olaylar, e].slice(-60) })),
    telemetri: (f) => { const x = dR.current; let t = [...x.telemetri, f]; if (t.length > 240) t = t.filter((_, i) => i % 2 === 0); dR.current = { ...x, telemetri: t }; },
    basari: () => gun((x) => ({ ...x, hedef_basarildi: true, basarili_tekrar: x.basarili_tekrar + 1 })),
    anlik: (s) => { if (s !== anlik.current) { anlik.current = s; baglam(dR.current, s); } },
    tohum: tohum(d.id), basarili: d.basarili_tekrar, senaryo: sDeg, bitir: () => fazGec('rapor'),
  };
  useEffect(() => { baglam(dR.current, ''); }, []);
  const G = Gorunum[m.gorunum];
  const i = FAZ.findIndex((x) => x[0] === faz);
  return <main className={'lab faz-' + faz}>
    <header className="lab-bas"><div><h1>{m.ad}</h1><p>{gorev ? <><b>Görev:</b> {gorev.baslik}. {gorev.yonerge}</> : <>Hedef: {m.hedef}</>}</p></div>
      <ol className="fazlar">{FAZ.map(([f, ad], j) => <li key={f} className={j < i ? 'gecti' : j === i ? 'simdi' : ''} aria-current={j === i ? 'step' : undefined}>{ad}</li>)}</ol></header>
    {faz === 'isg' && <Isg m={m} senaryo={senaryo} setSenaryo={gorev ? undefined : (s) => { setSenaryo(s); gun((x) => ({ ...x, senaryo_id: s })); }} kayit={kayit} gec={() => fazGec('hipotez')} />}
    {faz === 'hipotez' && <Hipotez m={m} gec={(secim, gerekce) => { gun((x) => ({ ...x, hipotez: { secim, gerekce, dogru: secim === m.hipotez.dogru } })); fazGec('simulasyon'); }} />}
    {faz === 'simulasyon' && <><G m={m} api={api} /><div className="lab-alt"><details><summary>Görevler ve güvenlik notu</summary><ul>{m.gorevler.map((g) => <li key={g}>{g}</li>)}</ul><p>{m.gercek_fark}</p></details><button onClick={() => fazGec('rapor')}>Bitir ve rapora geç</button></div></>}
    {faz === 'rapor' && <Rapor m={m} d={d} ad={ben!.ad} ogrenci={ben!.rol === 'ogrenci'} bitir={(kavram) => {
      const son = degerlendir(m, { ...dR.current, kavram, bitis: new Date().toISOString(), sure_s: Math.round((Date.now() - t0.current) / 1000) });
      gun(() => son); sakla(son);
    }} yeniden={() => { t0.current = Date.now(); const x = yeni(); dR.current = x; setD(x); setFaz('isg'); }} />}
  </main>;
}

function Isg({ m, senaryo, setSenaryo, kayit, gec }: { m: LabModule; senaryo: string | null; setSenaryo?: (s: string | null) => void; kayit: LabApi['kayit']; gec: () => void }) {
  const [sec, setSec] = useState<string[]>([]);
  const [geri, setGeri] = useState<{ ad: string; neden: string; ok: boolean }[] | null>(null);
  // Sıra sabit fakat doğru seçenekler ardışık değil
  const liste = useMemo(() => [...m.kkd].sort((a, b) => (tohum(m.id + a.id) % 97) - (tohum(m.id + b.id) % 97)), [m]);
  const kontrol = () => {
    const y = m.kkd.filter((x) => x.gerekli !== sec.includes(x.id));
    if (!y.length) return gec();
    kayit('kkd_yanlis', y.map((x) => `${x.gerekli ? 'Eksik' : 'Tehlikeli seçim'}: ${x.ad}`).join(', '));
    setGeri(y.map((x) => ({ ad: x.gerekli ? `Eksik: ${x.ad}` : `Çıkar: ${x.ad}`, neden: x.neden, ok: x.gerekli })));
  };
  return <section className="faz-govde iki"><div><h2>Başlamadan önce hangileri gerekli?</h2><p>Gerekenleri seç. Listede tehlikeli seçenekler de var.</p>
    <div className="kkd">{liste.map((x) => <label key={x.id} className={sec.includes(x.id) ? 'secili' : ''}><input type="checkbox" id={'kkd-' + x.id} checked={sec.includes(x.id)} onChange={() => { setGeri(null); setSec(sec.includes(x.id) ? sec.filter((y) => y !== x.id) : [...sec, x.id]); }} />{x.ad}</label>)}</div>
    {geri && <div className="geri" role="alert">{geri.map((g) => <p key={g.ad}><b>{g.ad}.</b> {g.neden}</p>)}</div>}
    <button className="ana buyuk" onClick={kontrol}>Kontrol et ve kapıyı aç</button></div>
    <aside><p className={'risk r-' + m.risk_seviyesi}>{riskAdi[m.risk_seviyesi]}</p><h3>Gerçekten farkı</h3><p>{m.gercek_fark}</p>
      <h3>Kazanımlar</h3><ul>{m.kazanimlar.map((k) => <li key={k.metin}>{k.kod && <b>{k.kod} </b>}{k.metin}{k.durum === 'dogrulanmali' && <em> (resmî kod doğrulanmalı)</em>}</li>)}</ul>
      {setSenaryo && m.senaryolar.length > 0 && <><h3>Senaryo</h3><div className="senaryolar"><button aria-pressed={!senaryo} onClick={() => setSenaryo(null)}>Standart</button>{m.senaryolar.map((s) => <button key={s.id} aria-pressed={senaryo === s.id} onClick={() => setSenaryo(s.id)}>{s.ad}</button>)}</div>{senaryo && <p>{m.senaryolar.find((s) => s.id === senaryo)!.aciklama}</p>}</>}
    </aside></section>;
}
function Hipotez({ m, gec }: { m: LabModule; gec: (s: number, g: string) => void }) {
  const [s, setS] = useState<number | null>(null); const [g, setG] = useState('');
  return <section className="faz-govde dar"><h2>{m.hipotez.soru}</h2><p>Tahminin doğru olmak zorunda değil. Birazdan sınayacaksın.</p>
    <div className="secenekler">{m.hipotez.secenekler.map((x, i) => <button key={x} aria-pressed={s === i} onClick={() => setS(i)}>{x}</button>)}</div>
    <label className="alan">Neden böyle düşünüyorsun?<textarea id="gerekce" rows={3} maxLength={400} value={g} onChange={(e) => setG(e.target.value)} placeholder="Bir cümle yeter" /></label>
    <button className="ana buyuk" disabled={s === null} onClick={() => gec(s!, g)}>Simülasyona geç</button></section>;
}
function Rapor({ m, d, ad, ogrenci, bitir, yeniden }: { m: LabModule; d: StudentAttemptLog; ad: string; ogrenci: boolean; bitir: (k: { dogru: number; toplam: number }) => void; yeniden: () => void }) {
  const [c, setC] = useState<Record<string, number>>({}); const [not, setNot] = useState('');
  if (!d.bitis) return <section className="faz-govde dar"><h2>Süreci açıkla</h2><p>Bu cevaplar, sonucun bilgiye mi şansa mı dayandığını gösterir.</p>
    {m.kavram_sorulari.map((q) => <fieldset key={q.id} className="soru"><legend>{q.soru}</legend><div className="secenekler">{q.secenekler.map((x, i) => <button key={x} aria-pressed={c[q.id] === i} onClick={() => setC({ ...c, [q.id]: i })}>{x}</button>)}</div></fieldset>)}
    <button className="ana buyuk" disabled={m.kavram_sorulari.some((q) => c[q.id] === undefined)} onClick={() => bitir({ dogru: m.kavram_sorulari.filter((q) => c[q.id] === q.dogru).length, toplam: m.kavram_sorulari.length })}>Raporu oluştur</button></section>;
  return <section className="faz-govde iki rapor"><div>
    <p className="puan"><strong>{d.puan}</strong><span>/ 100 puan<br /><b>{kararAdi[d.sans.karar]}</b></span></p>
    <ul className="kalemler">{d.puan_kalemleri.map((k) => <li key={k.olcut}><span>{k.olcut}<small>{k.gerekce}</small></span><i><b style={{ width: `${(k.puan / k.tavan) * 100}%` }} /></i><span>{k.puan}/{k.tavan}</span></li>)}</ul>
    {d.sans.nedenler.length > 0 && <><h3>Şans indeksi: {d.sans.indeks}/100</h3><ul>{d.sans.nedenler.map((x) => <li key={x}>{x}</li>)}</ul></>}
  </div><aside><h3>Sıradaki adım</h3><ul>{d.telafi.map((t) => <li key={t}>{t}</li>)}</ul>
    <h3>Cevaplar</h3>{[{ q: m.hipotez, v: d.hipotez?.secim }, ...m.kavram_sorulari.map((q) => ({ q, v: c[q.id] }))].map(({ q, v }) => <p key={q.id} className={v === q.dogru ? 'dogru' : 'yanlis'}><b>{v === q.dogru ? 'Doğru.' : `Yanlış. Doğrusu: ${q.secenekler[q.dogru]}.`}</b> {q.aciklama}</p>)}
    <details><summary>Hamle günlüğü ({d.hamleler.length})</summary><ol className="gunluk">{d.hamleler.map((h, i) => <li key={i}>{(h.t_ms / 1000).toFixed(0)} s: {h.ayrinti}</li>)}</ol></details>
    <div className="satir"><button className="ana" onClick={yeniden}>Yeniden dene</button><button onClick={async () => { try { if (!(await indir(`lab-raporu-${m.id}.html`, ogrenciRaporu(d, ad), 'text/html'))) setNot('Bu görünümde indirme kapalı.'); } catch { setNot('İndirme tamamlanmadı.'); } }}>Raporu indir</button><button onClick={() => git('panel')}>Panele dön</button></div>{not && <p role="alert">{not}</p>}
    {!ogrenci && <p>Öğrenci profili olmadığı için bu deneme kaydedilmedi.</p>}</aside></section>;
}
