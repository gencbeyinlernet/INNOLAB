import { useEffect, useMemo, useRef, useState } from 'react';
import type { LabModule } from '../types';
import { cumleler } from '../deney';
import { cir, uretec, type CumleS } from '../deney/tip';
import type { Kalem } from '../deney/kalem';
import { cumleKontrol, cumleMetni, GOREV, trenCiz } from '../deney/cumle';
import { benzerlik, dinle, oku, tanimaVar } from './ses';
import { Tuval } from './Deney';
import type { LabApi } from './ortak';

export function Cumle({ m, api }: { m: LabModule; api: LabApi }) {
  const d = cumleler.get(m.id)!, sag = d.dil.startsWith('ar');
  const [tr, setTr] = useState(0), [no, setNo] = useState(0), [kez, setKez] = useState(0), [hata, setHata] = useState(0), [diz, setDiz] = useState<string[]>([]), [ok, setOk] = useState(false), [gb, setGb] = useState<string | null>(null), [ses, setSes] = useState(''), [din, setDin] = useState(false);
  const t0 = useRef(performance.now()), hareketsiz = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const tur = d.tur[tr], q: CumleS = tur.s[no], son = no === tur.s.length - 1, metin = cumleMetni(q, diz, d.dil);
  const havuz = useMemo(() => { const r = uretec(cir(`${m.id}${tr}${no}${kez}${api.tohum}`)); return [...q.soz.map((x) => x[0]), q.fazla].map((x) => [r(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]); }, [tr, no, kez]);
  useEffect(() => { api.anlik(`Cümle kurma. İstenen: "${q.tr}" Öğrencinin dizilişi: "${diz.join(' ')}"${ok ? ' (doğru)' : ''}`); }, [tr, no, diz, ok]);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  const kur = (x: string[]) => { setDiz(x); setGb(null); };
  const kontrol = () => { const s = cumleKontrol(q, diz); setGb(s.neden); if (s.dogru) { t0.current = performance.now(); setOk(true); api.kayit('adim_dogru', metin); if (son && hata <= 1) api.basari(); } else { setHata(hata + 1); api.kayit('adim_yanlis', diz.join(' ')); } };
  const ileri = () => { setDiz([]); setOk(false); setGb(null); setSes(''); if (!son) return setNo(no + 1); setNo(0); setHata(0); if (hata > 1) { setKez(kez + 1); api.kayit('tekrar', `${tur.ad} yeniden başladı`); } else setTr(tr + 1); };
  const seslendir = async () => setSes((await oku(metin, d.dil)) ? '' : 'Bu cihazda bu dilin sesi yüklü değil.');
  const soyle = async () => { setDin(true); setSes('Dinliyorum…'); try { const x = await dinle(d.dil), b = benzerlik(metin, x); setSes(`Anlaşılan: "${x}". Benzerlik %${b}.`); } catch (e) { setSes((e as Error).message === 'not-allowed' ? 'Mikrofon izni verilmedi.' : 'Ses anlaşılamadı. Yeniden dene.'); } setDin(false); };
  return <div className="atolye diyalog cumle"><section className="sahne acik"><Tuval ad={`Cümle treni: ${diz.join(' ') || 'boş'}`} anim={ok && !hareketsiz} ciz={(k: Kalem) => trenCiz(k, q, diz, ok, ok && !hareketsiz ? (performance.now() - t0.current) / 1000 : 0, sag)} />
    <div className="konusma"><b>Bu cümleyi kur</b><p id="soz">{q.tr}</p>{ok && <p className="cev" id="kurulan" lang={d.dil} dir="auto">{metin}</p>}</div>
    <ul className="gorevler-r">{[...new Set(q.soz.map((x) => x[1]))].map((g) => <li key={g}><i style={{ background: GOREV[g][1] }} />{GOREV[g][0]}</li>)}</ul></section>
    <section className="kumanda"><div className="gorev-k"><p className="gorev-no">Bölüm {tr + 1} / {d.tur.length}{tr ? ', doğrulama' : ''}</p><p className="soru-b">{tur.ad}</p><p className="kosul">Cümle {no + 1} / {tur.s.length}, hata {hata}. En çok 1 hatayla tamamla.</p></div>
      <p className="kucuk">{d.dizilis}</p>
      <h3>Cümlen</h3><div className="dizi" id="dizi" dir={sag ? 'rtl' : 'ltr'} lang={d.dil}>{diz.length ? diz.map((x, i) => <button key={x} disabled={ok} aria-label={`${x}, ${i + 1}. sırada, çıkar`} onClick={() => kur(diz.filter((y) => y !== x))}>{x}</button>) : <span lang="tr" dir="ltr">Aşağıdan sırayla sözcük seç.</span>}</div>
      {!ok && <><h3>Sözcükler</h3><div className="dizi havuz" id="havuz" dir={sag ? 'rtl' : 'ltr'} lang={d.dil}>{havuz.map((x) => <button key={x} disabled={ok || diz.includes(x)} onClick={() => kur([...diz, x])}>{x}</button>)}</div><p className="kucuk">Bir sözcük fazladır. Yerleştirdiğin sözcüğe basarsan geri alınır.</p></>}
      {gb && <p className={ok ? 'dogru' : 'yanlis'} role="status">{gb}</p>}
      {ok && son && hata > 1 && <p className="bilgi">Bu bölümde {hata} hata yaptın. Sözcükler karıştırılıp yeniden sorulacak.</p>}
      {!ok ? <div className="satir"><button className="ana buyuk" disabled={!diz.length} onClick={kontrol}>Kontrol et</button><button disabled={!diz.length} onClick={() => kur([])}>Temizle</button></div>
        : son && hata <= 1 && tr === d.tur.length - 1 ? <button className="ana buyuk" onClick={api.bitir}>Rapora geç</button> : <button className="ana buyuk" onClick={ileri}>{!son ? 'Sonraki cümle' : hata > 1 ? 'Yeniden başla' : 'Sonraki bölüme geç'}</button>}
      {ok && <div className="telaffuz"><div className="satir"><button onClick={seslendir}>Cümleyi dinle</button>{tanimaVar() && <button disabled={din} onClick={soyle}>Sen söyle</button>}</div><p className="kucuk">{tanimaVar() ? 'Mikrofona konuşursan ses, tarayıcının konuşma tanıma hizmetine gider. Zorunlu değildir.' : 'Bu tarayıcı konuşma tanımayı desteklemiyor. Dinleyip yüksek sesle tekrar et.'}</p></div>}
      {ses && <p className="kosul" role="status">{ses}</p>}</section></div>;
}
