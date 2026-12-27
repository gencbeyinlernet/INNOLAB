import { useEffect, useMemo, useRef, useState } from 'react';
import type { LabModule, FailureEvent } from '../types';
import { blokSay, calistir, haritalar, PIL, pythonKodu, type Blok, type Sonuc } from '../engine/robot';
import { Debrief, EStop, olayYap, Pencere, type LabApi } from './ortak';
type Yol = string; // kap kimliği: 'kok' | `${blokId}.ic` | `${blokId}.degilse`
const AD: Record<Blok['tip'], string> = { ileri: 'İleri git', sol: 'Sola dön', sag: 'Sağa dön', tekrar: 'Tekrarla', hedefe_kadar: 'Hedefe kadar tekrarla', eger_engel: 'Önü kapalıysa' };
const ekle = (p: Blok[], yol: Yol, b: Blok, kok = 'kok'): Blok[] => (yol === kok ? [...p, b] : p.map((x) => ({ ...x, ...('ic' in x ? { ic: ekle(x.ic, yol, b, x.id + '.ic') } : {}), ...(x.tip === 'eger_engel' ? { degilse: ekle(x.degilse, yol, b, x.id + '.degilse') } : {}) } as Blok)));
const esle = (p: Blok[], f: (b: Blok) => Blok | null): Blok[] => p.flatMap((x) => { const y = f(x); if (!y) return []; return [{ ...y, ...('ic' in y ? { ic: esle(y.ic, f) } : {}), ...(y.tip === 'eger_engel' ? { degilse: esle(y.degilse, f) } : {}) } as Blok]; });
const varMi = (p: Blok[], yol: Yol): boolean => yol === 'kok' || p.some((x) => ('ic' in x && (x.id + '.ic' === yol || varMi(x.ic, yol))) || (x.tip === 'eger_engel' && (x.id + '.degilse' === yol || varMi(x.degilse, yol))));

export function Robot({ m, api }: { m: LabModule; api: LabApi }) {
  const [h, setH] = useState(0), [p, setP] = useState<Blok[]>([]), [yol, setYol] = useState<Yol>('kok');
  const gecmis = useRef<Blok[][]>([]), no = useRef(0), t0 = useRef(Date.now());
  const [son, setSon] = useState<Sonuc | null>(null), [k, setK] = useState(0), [olay, setOlay] = useState<FailureEvent | null>(null), [mesaj, setMesaj] = useState('');
  const H = haritalar[h], n = blokSay(p), kod = useMemo(() => pythonKodu(p), [p]);
  const f = son?.izler[k] ?? calistir(H, []).izler[0];
  const kur = (y: Blok[], ne: string) => { gecmis.current.push(p); setP(y); setSon(null); setK(0); if (!varMi(y, yol)) setYol('kok'); api.kayit('degisken', ne); };
  const yeni = (tip: Blok['tip']) => { const id = 'b' + ++no.current; const b = (tip === 'tekrar' ? { id, tip, n: 4, ic: [] } : tip === 'hedefe_kadar' ? { id, tip, ic: [] } : tip === 'eger_engel' ? { id, tip, ic: [], degilse: [] } : { id, tip }) as Blok; kur(ekle(p, yol, b), `${AD[tip]} eklendi`); if ('ic' in b) setYol(id + '.ic'); };
  useEffect(() => { if (!son) return; if (k < son.izler.length - 1) { const z = setTimeout(() => setK(k + 1), son.izler.length > 40 ? 110 : 300); return () => clearTimeout(z); }
    const t = (Date.now() - t0.current) / 1000;
    api.telemetri({ t_s: t, durum: son.son === 'hedef' ? 'tamamlandi' : 'safe_containment', kanallar: { adim: son.izler.length, mesafe: f.mesafe_cm }, girdiler: { blok: n } });
    const hata = (kod: string, ad: string, s: FailureEvent['siddet'], a: string, b: string, c: string[]) => { const e = olayYap(kod, ad, s, a, b, c, t); api.olay(e); setOlay(e); };
    if (son.son === 'carpma') hata('ROB-A01', 'Robot engele çarptı', 'alarm', 'Robot önündeki kareyi kontrol etmeden ilerledi. Gerçek robot parçalanabilir veya birine çarpar.', `Sensör ${f.mesafe_cm} cm okurken ileri komutu çalıştı.`, ['Durdur ve son çalışan bloğu bul.', 'Çarpmadan önceki dönüşü kontrol et.', 'Gerekirse mesafe koşulu ekle.']);
    else if (son.son === 'pil_bitti') hata('ROB-K01', 'Pil bitti', 'kritik', 'Program hedefe varmadan bütün enerjiyi tüketti.', `Döngü bitiş koşuluna hiç ulaşmadı, ${PIL} işlem sınırı doldu.`, ['Döngünün içinde ilerleme olup olmadığına bak.', 'Bitiş koşulunun gerçekleşebildiğini doğrula.', 'Küçük tekrar sayısıyla sına.']);
    else if (son.son === 'program_bitti') { api.kayit('adim_yanlis', 'Program hedefe varmadan bitti'); setMesaj('Program bitti ama robot hedefte değil. Eksik adımı bul.'); }
    else if (n > H.blokSiniri) setMesaj(`Hedefe vardın ama ${n} blok kullandın. Sınır ${H.blokSiniri}. Tekrar eden kısmı döngüye al.`);
    else { api.kayit('adim_dogru', `${H.ad} çözüldü (${n} blok)`); if (h === 2) { api.basari(); } if (h === 3) { api.basari(); api.bitir(); return; } setMesaj(''); setH(h + 1); setP([]); setYol('kok'); setSon(null); setK(0); gecmis.current = []; }
  }, [son, k]);
  useEffect(() => { api.anlik(`Harita ${H.ad}, ${n} blok (sınır ${H.blokSiniri}), sensör ${f.mesafe_cm} cm. Program: ${kod.replace(/\n/g, ' | ').slice(0, 300)}`); });
  const calisiyor = !!son && k < son.izler.length - 1;
  const kap = (icerik: Blok[], y: Yol, ad: string): JSX.Element => <div className={'kap' + (yol === y ? ' sec' : '')} onClick={(e) => { e.stopPropagation(); setYol(y); }}>
    {icerik.map(blok)}<button className="kap-sec" aria-pressed={yol === y} onClick={(e) => { e.stopPropagation(); setYol(y); }}>{yol === y ? `Buraya eklenecek: ${ad}` : `${ad} içine ekle`}</button></div>;
  const blok = (b: Blok): JSX.Element => <div key={b.id} className={`blok b-${b.tip}` + (f.blok === b.id && son ? ' calisan' : '')}><div className="blok-b"><span>{AD[b.tip]}</span>
    {b.tip === 'tekrar' && <><button aria-label="Azalt" onClick={(e) => { e.stopPropagation(); kur(esle(p, (x) => (x.id === b.id ? { ...b, n: Math.max(2, b.n - 1) } : x)), `Tekrar ${b.n - 1}`); }}>−</button><b>{b.n} kez</b><button aria-label="Artır" onClick={(e) => { e.stopPropagation(); kur(esle(p, (x) => (x.id === b.id ? { ...b, n: Math.min(20, b.n + 1) } : x)), `Tekrar ${b.n + 1}`); }}>+</button></>}
    <button aria-label={`${AD[b.tip]} bloğunu sil`} onClick={(e) => { e.stopPropagation(); kur(esle(p, (x) => (x.id === b.id ? null : x)), `${AD[b.tip]} silindi`); }}>Sil</button></div>
    {'ic' in b && kap(b.ic, b.id + '.ic', AD[b.tip])}{b.tip === 'eger_engel' && <><p>Değilse</p>{kap(b.degilse, b.id + '.degilse', 'Değilse')}</>}</div>;
  const S = 60;
  return <div className="atolye robot"><section className="sahne"><h3>{H.ad}</h3><p>{H.aciklama}</p><svg viewBox={`-4 -4 ${H.w * S + 8} ${H.h * S + 8}`} className="cizim" role="img" aria-label={`Robot ${f.x + 1}. sütun ${f.y + 1}. satırda`}>
    {Array.from({ length: H.w * H.h }, (_, i) => { const x = i % H.w, y = Math.floor(i / H.w), d = H.duvar.includes(`${x},${y}`); return <rect key={i} x={x * S + 2} y={y * S + 2} width={S - 4} height={S - 4} rx="4" className={d ? 'duvar' : 'kare'} />; })}
    <path d={`M${H.hedef[0] * S + 20} ${H.hedef[1] * S + 50}v-38l24 10l-24 10`} className="bayrak" />
    {son && <path d={son.izler.slice(0, k + 1).map((a, i) => `${i ? 'L' : 'M'}${a.x * S + S / 2} ${a.y * S + S / 2}`).join('')} className="iz" />}
    <g style={{ transform: `translate(${f.x * S + S / 2}px, ${f.y * S + S / 2}px)`, transition: 'transform .2s' }}><g transform={`rotate(${f.yon * 90})`}><path d="M-22 -14h7v28h-7zM15 -14h7v28h-7z" fill="#22272d" /><rect x="-16" y="-18" width="32" height="36" rx="6" fill="#1f5fd0" /><circle cx="-7" cy="-14" r="5" fill="#fff" /><circle cx="7" cy="-14" r="5" fill="#fff" /><path d="M0 -4l8 12h-16z" fill="#ffd21f" /></g></g></svg>
    <p className="mesaj" role="status">{mesaj || `Mesafe sensörü: ${f.mesafe_cm} cm`}</p></section>
    <section className="program"><h3>Program: {n}/{H.blokSiniri} blok</h3>{kap(p, 'kok', 'Program')}<details open><summary>Python karşılığı</summary><pre>{kod}</pre></details></section>
    <section className="kumanda"><div className="palet">{(Object.keys(AD) as Blok['tip'][]).filter((t) => h >= 2 || (t !== 'hedefe_kadar' && t !== 'eger_engel')).map((t) => <button key={t} className={'b-' + t} disabled={calisiyor} onClick={() => yeni(t)}>{AD[t]}</button>)}</div>
      <div className="satir"><button className="ana" disabled={!p.length || calisiyor} onClick={() => { api.kayit('baslat', 'Program çalıştırıldı'); setMesaj(''); setK(0); setSon(calistir(H, p)); }}>Çalıştır</button><button disabled={!gecmis.current.length || calisiyor} onClick={() => { setP(gecmis.current.pop()!); setYol('kok'); setSon(null); setK(0); api.kayit('geri_al', 'Son blok değişikliği geri alındı'); }}>Geri al</button><button disabled={!p.length || calisiyor} onClick={() => kur([], 'Program temizlendi')}>Temizle</button></div>
      <div className="alt-kumanda"><EStop kapali={!calisiyor} bas={() => { setSon(null); setK(0); api.kayit('e_stop', 'Robot durduruldu'); setMesaj('Robot durduruldu ve başa alındı.'); }} /></div></section>
    {olay && <Pencere baslik={olay.ad} kapat={() => { api.kayit('debrief_okundu', olay.kod); setOlay(null); setSon(null); setK(0); }}><Debrief olay={olay} /><button className="ana" onClick={() => { api.kayit('debrief_okundu', olay.kod); setOlay(null); setSon(null); setK(0); }}>Okudum, düzelt</button></Pencere>}<span hidden>{m.id}</span></div>;
}
