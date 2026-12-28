import { useEffect, useMemo, useRef, useState } from 'react';
import type { LabModule } from '../types';
import { diyaloglar } from '../deney';
import { cir, uretec, type Secim } from '../deney/tip';
import { benzerlik, dinle, oku, tanimaVar } from './ses';
import { Tuval } from './Deney';
import type { LabApi } from './ortak';

export function Diyalog({ m, api }: { m: LabModule; api: LabApi }) {
  const d = diyaloglar.get(m.id)!, dil = m.alan === 'dil';
  const [tr, setTr] = useState(0), [ad, setAd] = useState(0), [kez, setKez] = useState(0), [hata, setHata] = useState(0), [yan, setYan] = useState<number[]>([]), [sec, setSec] = useState<Secim | null>(null), [gb, setGb] = useState<string | null>(null), [cev, setCev] = useState(false), [ses, setSes] = useState(''), [din, setDin] = useState(false);
  const t0 = useRef(performance.now()), tur = d.tur[tr], a = tur.adim[ad], bitti = ad === tur.adim.length - 1 && !!sec, hareketsiz = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const sira = useMemo(() => { const r = uretec(cir(`${m.id}${tr}${ad}${kez}${api.tohum}`)); return a.sec.map((_, i) => [r(), i] as const).sort((x, y) => x[0] - y[0]).map((x) => x[1]); }, [tr, ad, kez]);
  useEffect(() => { api.anlik(`${tur.ad}. ${a.kim}: "${a.de}"${sec ? ` Öğrencinin cevabı: "${sec[0]}"` : ''}`); }, [tr, ad, sec]);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  const seslendir = async (x: string) => { setSes((await oku(x, d.dil)) ? '' : 'Bu cihazda bu dilin sesi yüklü değil.'); };
  const sectim = (i: number) => { const x = a.sec[i]; if (x[2]) { api.kayit('adim_dogru', x[0]); setSec(x); setGb(x[1]); if (ad === tur.adim.length - 1 && hata <= 1) api.basari(); } else { api.kayit('adim_yanlis', x[0]); setYan([...yan, i]); setGb(x[1]); setHata(hata + 1); } };
  const temiz = () => { setYan([]); setSec(null); setGb(null); setCev(false); setSes(''); };
  const ileri = () => { temiz(); if (!bitti) return setAd(ad + 1); setAd(0); setHata(0); if (hata > 1) { setKez(kez + 1); api.kayit('tekrar', `${tur.ad} yeniden başladı`); } else setTr(tr + 1); };
  const soyle = async () => { setDin(true); setSes('Dinliyorum…'); try { const x = await dinle(d.dil), b = benzerlik(sec![0], x); setSes(`Anlaşılan: "${x}". Benzerlik %${b}. ${b >= 80 ? 'Telaffuzun anlaşılır.' : 'Dinleyip bir kez daha dene.'}`); } catch (e) { setSes((e as Error).message === 'not-allowed' ? 'Mikrofon izni verilmedi.' : 'Ses anlaşılamadı. Yeniden dene.'); } setDin(false); };
  return <div className="atolye diyalog"><section className="sahne acik"><Tuval ad={`${d.ortam}: ${tur.ad}`} anim={!hareketsiz} ciz={(k) => d.simge({ k, i: ad, n: tur.adim.length, t: hareketsiz ? 0 : (performance.now() - t0.current) / 1000, tamam: bitti })} />
    <div className="konusma" lang={d.dil}><b dir="auto">{a.kim}</b><p id="soz" dir="auto">{a.de}</p>{cev && a.cev && <p className="cev" lang="tr">{a.cev}</p>}<div className="satir"><button onClick={() => seslendir(a.de)}>Dinle</button>{a.cev && <button aria-pressed={cev} onClick={() => setCev(!cev)}>Türkçesi</button>}</div></div></section>
    <section className="kumanda"><div className="gorev-k"><p className="gorev-no">{d.ortam}, durum {tr + 1} / {d.tur.length}{tr ? ', doğrulama' : ''}</p><p className="soru-b">{tur.ad}</p><p className="kosul">Adım {ad + 1} / {tur.adim.length}, hata {hata}. En çok 1 hatayla tamamla.</p></div>
      <h3>Ne dersin?</h3><div className="secenekler">{sira.map((i) => <button key={i} dir="auto" lang={d.dil} disabled={yan.includes(i) || !!sec} className={sec === a.sec[i] ? 'secildi' : ''} onClick={() => sectim(i)}>{a.sec[i][0]}</button>)}</div>
      {gb && <p className={sec ? 'dogru' : 'yanlis'} role="status">{gb}</p>}
      {bitti && hata > 1 && <p className="bilgi">Bu durumda {hata} hata yaptın. Seçenekler karıştırılıp yeniden sorulacak.</p>}
      {sec && (bitti && hata <= 1 && tr === d.tur.length - 1 ? <button className="ana buyuk" onClick={api.bitir}>Rapora geç</button> : <button className="ana buyuk" onClick={ileri}>{!bitti ? 'Devam et' : hata > 1 ? 'Yeniden başla' : 'Sonraki duruma geç'}</button>)}
      {dil && sec && <div className="telaffuz"><div className="satir"><button onClick={() => seslendir(sec[0])}>Cevabını dinle</button>{tanimaVar() && <button disabled={din} onClick={soyle}>Sen söyle</button>}</div><p className="kucuk">{tanimaVar() ? 'Mikrofona konuşursan ses, tarayıcının konuşma tanıma hizmetine gider. Zorunlu değildir.' : 'Bu tarayıcı konuşma tanımayı desteklemiyor. Dinleyip yüksek sesle tekrar et.'}</p></div>}
      {ses && <p className="kosul" role="status">{ses}</p>}</section></div>;
}
