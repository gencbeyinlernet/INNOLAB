import { useEffect, useMemo, useRef, useState } from 'react';
import type { LabModule, FailureEvent } from '../types';
import { coz, devreGorevleri, LAMBA_MAKS_W, SIGORTA_A, type Eleman, type ElemanTip } from '../engine/devre';
import { Debrief, EStop, olayYap, Pencere, sayi, type LabApi } from './ortak';
const W = 5, H = 4, N = W * H, X = (n: number) => 60 + (n % W) * 120, Y = (n: number) => 40 + Math.floor(n / W) * 120;
const AD: Record<ElemanTip, string> = { tel: 'Tel', pil: 'Pil', direnc: 'Direnç', lamba: 'Lamba', anahtar: 'Anahtar', ampermetre: 'Ampermetre', bilinmeyen: 'Gizli direnç' };
const TIPLER: ElemanTip[] = ['pil', 'lamba', 'anahtar', 'ampermetre', 'direnc', 'tel'];

export function Devre({ m, api }: { m: LabModule; api: LabApi }) {
  const [el, setEl] = useState<Eleman[]>([]);
  const gecmis = useRef<Eleman[][]>([]);
  const [tip, setTip] = useState<ElemanTip | 'sil'>('pil');
  const [ilk, setIlk] = useState<number | null>(null);
  const [volt, setVolt] = useState(4.5), [ohm, setOhm] = useState(20);
  const [enerji, setEnerji] = useState(false);
  const [bitti, setBitti] = useState<string[]>([]);
  const [olay, setOlay] = useState<FailureEvent | null>(null);
  const [mesaj, setMesaj] = useState('Önce bir eleman seç, sonra iki komşu noktaya dokun.');
  const [tahmin, setTahmin] = useState('');
  const t0 = useRef(Date.now()), no = useRef(0);
  const gizli = [15, 25, 35, 45, 55, 65][(api.tohum + api.basarili * 3) % 6];
  const olcum = devreGorevleri.every((g) => bitti.includes(g.id));
  const c = useMemo(() => (enerji ? coz(el, N) : null), [el, enerji]);
  const gunc = (y: Eleman[], ne: string) => { gecmis.current.push(el); setEl(y); api.kayit('degisken', ne); };
  const zaman = () => (Date.now() - t0.current) / 1000;

  useEffect(() => {
    if (!c) return;
    const t = zaman();
    api.telemetri({ t_s: t, durum: 'calisiyor', kanallar: { pil_akimi: c.pilAkimi }, girdiler: { gerilim: volt, direnc: ohm } });
    let e: FailureEvent | null = null;
    if (c.pilAkimi >= SIGORTA_A) e = olayYap('FIZ-K01', 'Kısa devre, sigorta attı', 'kritik', 'Akım lambadan geçmeden pilin iki ucu arasında dolaştı. Teller ısınır, yangın çıkabilir.', 'Yol direnci sıfıra yaklaştı. I = V / R olduğundan akımı yalnız pilin iç direnci sınırladı.', ['Enerjiyi kes.', 'Pilden çıkan yolu parmağınla izle: arada lamba veya direnç olmalı.', 'Kısa yolu oluşturan teli sök, sonra enerji ver.'], t, { deger: c.pilAkimi, esik: SIGORTA_A, birim: 'A', aksiyon: 'e_stop' });
    else { const L = el.find((x) => x.tip === 'lamba' && c.I[x.id] ** 2 * x.deger >= LAMBA_MAKS_W); if (L) e = olayYap('FIZ-A01', 'Lamba yandı', 'alarm', 'Lamba taşıyabileceğinden fazla güç aldı.', 'Güç akımın karesiyle büyür: P = I²·R.', ['Enerjiyi kes.', 'Gerilimi düşür veya seri direnç ekle.', 'Lambayı değiştirip yeniden dene.'], t, { deger: c.I[L.id] ** 2 * L.deger, esik: LAMBA_MAKS_W, birim: 'W' }); }
    if (e) { api.olay(e); setOlay(e); setEnerji(false); return; }
    const g = devreGorevleri.find((x) => !bitti.includes(x.id));
    if (g?.kontrol(el, N)) { setBitti([...bitti, g.id]); api.kayit('adim_dogru', `${g.ad} tamamlandı`); setMesaj(`${g.ad} doğrulandı. Program elemanları tek tek sökerek sınadı.`); }
  }, [c, bitti]);
  useEffect(() => { api.anlik(`${el.length} eleman, enerji ${enerji ? 'açık' : 'kapalı'}, pil akımı ${c ? sayi(c.pilAkimi, 2) : 0} A, tamamlanan görev ${bitti.length}/4`); });

  const nokta = (n: number) => {
    if (tip === 'sil') return;
    if (enerji) { setMesaj('Enerji açıkken eleman takılmaz. Önce enerjiyi kes.'); api.kayit('adim_yanlis', 'Enerjili devreye müdahale'); return; }
    if (ilk === null) return setIlk(n);
    const dx = Math.abs((ilk % W) - (n % W)), dy = Math.abs(Math.floor(ilk / W) - Math.floor(n / W));
    setIlk(null);
    if (dx + dy !== 1) { if (n !== ilk) setMesaj('Yalnız komşu iki nokta birleşir.'); return; }
    if (el.some((e) => (e.a === ilk && e.b === n) || (e.a === n && e.b === ilk))) return setMesaj('Bu aralık dolu. Önce Sil ile boşalt.');
    const deger = { pil: volt, direnc: ohm, lamba: 10, bilinmeyen: gizli, tel: 0, anahtar: 0, ampermetre: 0 }[tip];
    gunc([...el, { id: 'e' + ++no.current, a: ilk, b: n, tip, deger, kapali: tip === 'anahtar' ? true : undefined }], `${AD[tip]} eklendi`); setMesaj(`${AD[tip]} eklendi.`);
  };
  const eleman = (e: Eleman) => {
    if (tip === 'sil') { if (enerji) { setMesaj('Önce enerjiyi kes.'); api.kayit('adim_yanlis', 'Enerjili devreye müdahale'); return; } gunc(el.filter((x) => x.id !== e.id), `${AD[e.tip]} söküldü`); }
    else if (e.tip === 'anahtar') gunc(el.map((x) => (x.id === e.id ? { ...x, kapali: !x.kapali } : x)), 'Anahtar değiştirildi');
  };
  const olcKontrol = () => {
    const v = parseFloat(tahmin.replace(',', '.')); if (!isFinite(v)) return;
    const olctu = c && el.some((e) => e.tip === 'bilinmeyen' && Math.abs(c.I[e.id]) > 0.01) && el.some((e) => e.tip === 'ampermetre' && Math.abs(c.I[e.id]) > 0.01);
    if (!olctu) return setMesaj('Önce gizli direnci pil ve ampermetreyle ölç, enerji açık olsun.');
    if (Math.abs(v - gizli) / gizli <= 0.1) { api.kayit('adim_dogru', `Gizli direnç bulundu: ${v} Ω`); const ikinci = api.basarili >= 1; api.basari(); setTahmin(''); setEnerji(false); if (ikinci) api.bitir(); else setMesaj('Doğru! Gizli direnç değişti. Şans olmadığını göstermek için bir kez daha ölç.'); }
    else { api.kayit('adim_yanlis', `Gizli direnç tahmini ${v} Ω`); setMesaj('Uyuşmuyor. R = V / I hesabını yinele, 0,3 Ω iç direnci unutma.'); }
  };
  const ciz = (e: Eleman) => {
    const x1 = X(e.a), y1 = Y(e.a), x2 = X(e.b), y2 = Y(e.b), cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, yat = y1 === y2, I = c?.I[e.id] ?? 0;
    const ters = yat ? x2 < x1 : y2 < y1, dus = (yat ? 0 : 90) + (ters ? 180 : 0), P = I * I * e.deger;
    const s: Record<ElemanTip, JSX.Element> = {
      tel: <path d="M-60 0H60" className="tel" />, pil: <><path d="M-60 0H-9M9 0H60" className="tel" /><path d="M-9 -12V12" className="tel kalin" /><path d="M9 -23V23" className="tel" /><text x="22" y="-10" className="etk">+</text></>,
      direnc: <><path d="M-60 0H-30M30 0H60" className="tel" /><rect x="-30" y="-12" width="60" height="24" rx="3" fill="#e2c391" className="gv" /><path d="M-14 -12v24M0 -12v24M14 -12v24" className="ince" /></>,
      bilinmeyen: <><path d="M-60 0H-30M30 0H60" className="tel" /><rect x="-30" y="-14" width="60" height="28" rx="3" fill="#22272d" /></>,
      lamba: <>{P > 0.05 && <circle r={24 + Math.min(22, P * 14)} fill="#ffd21f" opacity={Math.min(.65, .15 + P * .3)} />}<path d="M-60 0H-18M18 0H60" className="tel" /><circle r="18" fill={P > 0.05 ? '#ffd21f' : '#fff'} className="gv" /><path d="M-12 -12L12 12M12 -12L-12 12" className="tel" /></>,
      anahtar: <><path d="M-60 0H-22M22 0H60" className="tel" /><circle cx="-22" r="5" className="uc" /><circle cx="22" r="5" className="uc" /><path d={e.kapali ? 'M-22 0H22' : 'M-22 0L16 -24'} className="tel kalin" /></>,
      ampermetre: <><path d="M-60 0H-18M18 0H60" className="tel" /><circle r="18" fill="#fff" className="gv" /></>,
    };
    const et = e.tip === 'ampermetre' ? `${sayi(Math.abs(I), 2)} A` : e.tip === 'direnc' ? `${e.deger} Ω` : e.tip === 'pil' ? `${sayi(e.deger, 1)} V` : e.tip === 'lamba' && I ? `${sayi(Math.abs(I), 2)} A` : '';
    const tikla = tip === 'sil' || e.tip === 'anahtar';
    return <g key={e.id} onClick={() => eleman(e)} className={'eleman' + (tikla ? ' tik' : '')} role={tikla ? 'button' : undefined} tabIndex={tikla ? 0 : undefined} aria-label={`${AD[e.tip]} ${et}`} onKeyDown={(k) => k.key === 'Enter' && eleman(e)}>
      <g transform={`translate(${cx} ${cy}) rotate(${dus})`}><rect x="-44" y="-26" width="88" height="52" fill="transparent" />{s[e.tip]}</g>
      {e.tip === 'ampermetre' && <text x={cx} y={cy + 6} textAnchor="middle" className="harf">A</text>}{e.tip === 'bilinmeyen' && <text x={cx} y={cy + 6} textAnchor="middle" fill="#fff" fontWeight="700">?</text>}
      {et && <text x={yat ? cx : cx + 28} y={yat ? cy + 38 : cy + 5} textAnchor={yat ? 'middle' : 'start'} className="etk">{et}</text>}</g>;
  };
  return <div className="atolye">
    <section className="sahne"><svg viewBox="0 0 600 440" className="cizim devre-t" role="group" aria-label="Devre tahtası">{el.map(ciz)}
      {Array.from({ length: N }, (_, n) => <g key={n} onClick={() => nokta(n)} role="button" tabIndex={0} aria-label={`Nokta ${n % W + 1}. sütun ${Math.floor(n / W) + 1}. satır`} data-n={n} onKeyDown={(e) => e.key === 'Enter' && nokta(n)} className="tik"><circle cx={X(n)} cy={Y(n)} r="24" fill="transparent" /><circle cx={X(n)} cy={Y(n)} r={ilk === n ? 13 : 8} className={ilk === n ? 'uc sec' : 'uc'} /></g>)}</svg>
      <p className="mesaj" role="status">{mesaj}</p></section>
    <section className="kumanda">
      <div className="palet">{[...TIPLER, ...(olcum ? ['bilinmeyen' as const] : [])].map((t) => <button key={t} aria-pressed={tip === t} onClick={() => { setTip(t); setIlk(null); }}>{AD[t]}</button>)}<button aria-pressed={tip === 'sil'} onClick={() => { setTip('sil'); setIlk(null); setMesaj('Sökmek istediğin elemana dokun.'); }}>Sil</button></div>
      <label className="surgu-alan"><span>Pil gerilimi<output>{sayi(volt, 1)} V</output></span><input id="d-volt" type="range" min={1.5} max={9} step={1.5} value={volt} onChange={(e) => { setVolt(+e.target.value); setEl(el.map((x) => (x.tip === 'pil' ? { ...x, deger: +e.target.value } : x))); }} /></label>
      <label className="surgu-alan"><span>Yeni direnç<output>{ohm} Ω</output></span><input id="d-ohm" type="range" min={5} max={100} step={5} value={ohm} onChange={(e) => setOhm(+e.target.value)} /></label>
      <div className="satir"><button className="ana" onClick={() => { setEnerji(!enerji); api.kayit('baslat', enerji ? 'Enerji kesildi' : 'Enerji verildi'); }} disabled={!el.length}>{enerji ? 'Enerjiyi kes' : 'Enerji ver'}</button><button disabled={!gecmis.current.length || enerji} onClick={() => { setEl(gecmis.current.pop()!); api.kayit('geri_al', 'Son devre adımı geri alındı'); }}>Geri al</button><button disabled={!el.length || enerji} onClick={() => gunc([], 'Tahta temizlendi')}>Temizle</button></div>
      <ol className="gorev-l">{devreGorevleri.map((g) => <li key={g.id} className={bitti.includes(g.id) ? 'tamam' : ''}><b>{g.ad}</b> {g.aciklama}</li>)}
        <li className={api.basarili ? 'tamam' : ''}><b>Gizli direnç</b> {olcum ? 'Akımı ölç, R = V / I ile hesapla.' : 'İlk üç görev bitince açılır.'}{olcum && <span className="satir"><input id="gizli" inputMode="decimal" aria-label="Gizli direnç tahmini, ohm" value={tahmin} onChange={(e) => setTahmin(e.target.value)} placeholder="Ω" /><button onClick={olcKontrol}>Kontrol et</button></span>}</li></ol>
      <div className="alt-kumanda"><EStop kapali={!enerji} bas={() => { setEnerji(false); api.kayit('e_stop', 'Devre enerjisi kesildi'); }} /></div>
    </section>
    {olay && <Pencere baslik={olay.ad} kapat={() => { api.kayit('debrief_okundu', olay.kod); setOlay(null); }}><Debrief olay={olay} /><button className="ana" onClick={() => { api.kayit('debrief_okundu', olay.kod); setOlay(null); }}>Okudum, devam et</button></Pencere>}
    <span hidden>{m.id}</span></div>;
}
