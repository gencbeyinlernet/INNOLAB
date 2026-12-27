import { useEffect, useRef, useState } from 'react';
import { al } from '../data/depo';
import { sor, type Baglam, type Kaynak, type Mesaj } from '../data/asistan';
interface M { k: 'ben' | 'koc'; t: string; kaynak?: Kaynak; not?: string }
const KAY: Record<Kaynak, string> = { claude: 'Yapay zekâ yanıtı, hatalı olabilir', kopru: 'Yapay zekâ yanıtı, hatalı olabilir', kural: 'Yerel koç (kural tabanlı)' };

/** KültürSense maskotu Sağduyu */
export const Baykus = ({ boy = 32 }: { boy?: number }) => <svg width={boy} height={boy} viewBox="6 6 52 56" aria-hidden="true"><path d="M12 22 8 8l14 8M52 22l4-14-14 8" fill="#2a0f63" stroke="#9a6af2" /><ellipse cx="32" cy="38" rx="22" ry="22" fill="#9a6af2" /><ellipse cx="32" cy="45" rx="13" ry="13" fill="#e6dbff" /><circle cx="23" cy="30" r="9.5" fill="#fff" /><circle cx="41" cy="30" r="9.5" fill="#fff" /><circle cx="24.5" cy="31" r="4.6" fill="#1d1230" /><circle cx="39.5" cy="31" r="4.6" fill="#1d1230" /><path d="M29 36h6l-3 5z" fill="#ffcd3c" /></svg>;

const sesVar = typeof speechSynthesis !== 'undefined';
const Tanima = (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;

export function Asistan({ baglam, kapat }: { baglam: () => Baglam; kapat: () => void }) {
  const [ms, setMs] = useState<M[]>([]), [s, setS] = useState(''), [bekle, setBekle] = useState(false), [okunan, setOkunan] = useState(-1), [dinliyor, setDinliyor] = useState(false), [uyari, setUyari] = useState('');
  const alt = useRef<HTMLDivElement>(null), tan = useRef<any>(null);
  useEffect(() => { alt.current?.scrollIntoView({ block: 'end' }); }, [ms]);
  useEffect(() => () => { if (sesVar) speechSynthesis.cancel(); tan.current?.abort(); }, []);
  const gonder = async (q: string) => {
    if (!q.trim() || bekle) return;
    const gecmis: Mesaj[] = ms.slice(-6).map((m) => ({ role: m.k === 'ben' ? 'user' : 'assistant', content: m.t }));
    setS(''); setBekle(true); setMs((x) => [...x, { k: 'ben', t: q }, { k: 'koc', t: 'Düşünüyorum' }]);
    const son = (m: M) => setMs((x) => [...x.slice(0, -1), m]);
    const y = await sor(q, baglam(), gecmis, (t) => son({ k: 'koc', t }));
    son({ k: 'koc', t: y.metin, kaynak: y.kaynak, not: y.not }); setBekle(false);
  };
  const oku = (i: number, t: string) => {
    speechSynthesis.cancel(); if (okunan === i) return setOkunan(-1);
    const u = new SpeechSynthesisUtterance(t); u.lang = 'tr-TR'; const v = speechSynthesis.getVoices().find((x) => x.lang.startsWith('tr')); if (v) u.voice = v;
    u.onend = u.onerror = () => setOkunan(-1); setOkunan(i); speechSynthesis.speak(u);
  };
  const dinle = () => {
    if (dinliyor) return tan.current?.stop();
    const r = new Tanima(); tan.current = r; r.lang = 'tr-TR'; r.onresult = (e: any) => setS(e.results[0][0].transcript);
    r.onerror = (e: any) => setUyari(e.error === 'not-allowed' ? 'Mikrofon izni verilmedi.' : 'Ses anlaşılamadı, yeniden dene.'); r.onend = () => setDinliyor(false);
    setUyari(''); setDinliyor(true); r.start();
  };
  const b = baglam();
  const cip = b.ogretmen ? ['20 dakikalık etkinlik planla', 'Kazanımlar neler?'] : b.modul ? ['İpucu ver', 'Neden alarm oldu?', 'Hangi KKD gerekli?'] : ['Nereden başlamalıyım?'];
  return <aside className="asistan" aria-label="Sağduyu asistanı"><header><Baykus boy={48} /><h2>Sağduyu</h2><button className="sade" onClick={kapat}>Kapat</button></header>
    <div className="akis" aria-live="polite">{!ms.length && <p>{b.modul ? `"${b.modul.ad}" modülündeki telemetrini görüyorum. Cevabı söylemem, ipucu veririm.` : 'Bir modül açarsan telemetrine göre yardım ederim.'}</p>}
      {ms.map((m, i) => <div key={i} className={'balon ' + m.k}>{m.t}{m.kaynak && <small>{m.not ?? KAY[m.kaynak]}</small>}{m.kaynak && sesVar && <button className="oku" onClick={() => oku(i, m.t)}>{okunan === i ? 'Sesi durdur' : 'Sesli oku'}</button>}</div>)}<div ref={alt} /></div>
    <div className="cipler">{cip.map((c) => <button key={c} disabled={bekle} onClick={() => gonder(c)}>{c}</button>)}{Tanima && <button aria-pressed={dinliyor} onClick={dinle}>{dinliyor ? 'Dinliyorum' : 'Sesle sor'}</button>}</div>
    {uyari && <p role="alert" className="hata">{uyari}</p>}
    <form onSubmit={(e) => { e.preventDefault(); gonder(s); }}><input id="soru" value={s} maxLength={500} onChange={(e) => setS(e.target.value)} placeholder="Sorunu yaz" aria-label="Soru" /><button className="ana" disabled={bekle || !s.trim()}>Sor</button></form>
    <p className="kucuk">{al().ayar.kopru_acik ? 'Sorun yapay zekâ sunucusuna gider. ' : ''}Adını veya özel bilgini yazma.</p></aside>;
}
