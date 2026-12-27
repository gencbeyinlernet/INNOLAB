import { useEffect, useMemo, useRef, useState } from 'react';
import type { LabModule, FailureEvent } from '../types';
import { bulaniklik, gorusAlani_mm, objektifler, olcumDogru, organeller, preparat } from '../engine/mikroskop';
import { mat, orgu, sahneKur, THREE, type Sahne3B } from './sahne3b';
import { Debrief, olayYap, Pencere, sayi, type LabApi } from './ortak';

function hucreKur(kok: THREE.Group, bitki: boolean) {
  kok.clear();
  const ek = (id: string, ...x: THREE.Object3D[]) => { const g = new THREE.Group(); g.add(...x); g.userData.id = id; kok.add(g); };
  const y = (c: number, o = {}) => mat(c, { metalness: 0, roughness: .6, ...o });
  if (bitki) {
    ek('duvar', ...[[0, -1.95, 0, 5, .16, 3], [0, 1.95, 0, 5, .16, 3], [-2.5, 0, 0, .16, 4, 3], [2.5, 0, 0, .16, 4, 3], [0, 0, -1.5, 5, 4, .16]].map(([a, b, c, w, h, d]) => orgu(new THREE.BoxGeometry(w, h, d), y(0x4f9a4b), [a, b, c])));
    ek('zar', orgu(new THREE.BoxGeometry(4.7, 3.65, .1), y(0xcfe8b8), [0, 0, -1.36]), ...[-1, 1].map((s) => orgu(new THREE.BoxGeometry(4.7, .09, 2.6), y(0xcfe8b8), [0, s * 1.8, 0])));
    const k = orgu(new THREE.SphereGeometry(1, 40, 28), y(0x8cc7ea, { transparent: true, opacity: .8 }), [.55, -.25, -.1]); k.scale.set(1.35, 1.05, .9); ek('koful', k);
    ek('kloroplast', ...[[-1.9, -1.2, .4], [-.9, -1.4, .7], [1.7, 1.3, .5], [2, -1.25, .5]].map(([a, b, c]) => { const x = orgu(new THREE.SphereGeometry(.32, 24, 16), y(0x1f7a35), [a, b, c]); x.scale.set(1.35, .8, .8); return x; }));
  } else {
    ek('zar', orgu(new THREE.SphereGeometry(2.35, 48, 32, 0, Math.PI, 0, Math.PI), y(0xf2b9a4, { side: THREE.DoubleSide }), [0, 0, 0], [0, Math.PI, 0]), orgu(new THREE.TorusGeometry(2.35, .08, 12, 64), y(0xd98872)));
    ek('koful', orgu(new THREE.SphereGeometry(.26, 24, 16), y(0x8cc7ea), [1.35, -1.1, .3]), orgu(new THREE.SphereGeometry(.2, 24, 16), y(0x8cc7ea), [1.6, -.65, .2]));
    ek('lizozom', ...[[.5, -1.65, .3], [-1.75, .55, .3], [.2, 1.8, .3]].map(([a, b, c]) => orgu(new THREE.SphereGeometry(.19, 20, 14), y(0xe0952a), [a, b, c])));
  }
  const cx = bitki ? -1.35 : -.25, cy = bitki ? .55 : .15;
  ek('cekirdek', orgu(new THREE.SphereGeometry(bitki ? .62 : .78, 36, 24), y(0x7d55b5), [cx, cy, .1]), orgu(new THREE.SphereGeometry(.24, 20, 14), y(0x4b2b80), [cx + .1, cy + .1, bitki ? .6 : .75]));
  ek('er', ...[0, 1, 2].map((i) => orgu(new THREE.TorusGeometry((bitki ? .8 : .98) + i * .15, .045, 8, 40, 2), y(0xd1477a), [cx, cy, .1], [0, 0, 2.2])));
  const gx = bitki ? .6 : 1.25, gy = bitki ? 1.35 : 1;
  ek('golgi', ...[0, 1, 2, 3].map((i) => orgu(new THREE.TorusGeometry(.36 + i * .09, .05, 8, 28, 2.1), y(0x1c8f9a), [gx, gy - .5, .5], [0, 0, .5])));
  ek('mitokondri', ...(bitki ? [[-.6, 1.4, .6, .4], [-2, -.35, .6, 1.2], [1.95, .5, .6, 1]] : [[-1.45, -1, .4, .6], [-.2, -1.35, .5, 1.5], [1.75, .3, .3, 1]]).map(([a, b, c, r]) => orgu(new THREE.CapsuleGeometry(.17, .42, 8, 18), y(0xdb5a3c), [a, b, c], [0, 0, r])));
}

export function Hucre({ m, api }: { m: LabModule; api: LabApi }) {
  const [asama, setAsama] = useState<'mikroskop' | 'hucre'>('mikroskop');
  const [tur, setTur] = useState(0);
  const pr = useMemo(() => preparat(api.tohum + tur * 7919), [api.tohum, tur]);
  const [obj, setObj] = useState<number>(4), [odak, setOdak] = useState(10);
  const [kirik, setKirik] = useState(false), [olay, setOlay] = useState<FailureEvent | null>(null);
  const [tah, setTah] = useState(''), [mesaj, setMesaj] = useState('Kaba ayarla görüntüyü bul, ince ayarla netle.');
  const bl = bulaniklik(obj, odak, pr.enIyi), fov = gorusAlani_mm(obj);
  const cap = 360, boy = (pr.hucre_um / 1000 / fov) * cap, en = boy * .42;
  const oynat = (dx: number, kaba: boolean) => {
    const y = Math.max(0, Math.min(100, odak + dx)); setOdak(y); api.kayit('degisken', `${kaba ? 'Kaba' : 'İnce'} ayar: ${y}`);
    if (kaba && obj === 40) { const e = olayYap('BIY-A01', 'Lam kırıldı', 'alarm', 'Objektif preparata çarptı. Kırık cam eli keser, merceği çizer.', '40× objektifte çalışma mesafesi 1 mm’den azdır; kaba ayar bu mesafeyi bir turda aşar.', ['Tablayı indir.', 'Kırık camı maşayla topla, çıplak elle dokunma.', '4× ile yeniden başla, 40×’te yalnız ince ayar kullan.'], y); api.olay(e); setOlay(e); setKirik(true); }
  };
  const olc = () => { const v = parseFloat(tah.replace(',', '.')); if (!isFinite(v)) return; if (bl > 1.5) return setMesaj('Görüntü net değil. Önce netle.');
    if (olcumDogru(v, pr.hucre_um)) { api.kayit('adim_dogru', `Hücre boyu ${v} µm`); setTah(''); if (tur) { api.basari(); api.bitir(); } else { setMesaj(''); setAsama('hucre'); } } else { api.kayit('adim_yanlis', `Ölçüm ${v} µm`); api.olay(olayYap('BIY-U01', 'Hatalı ölçüm', 'uyari', 'Tahmin gerçek değerden %20’den fazla saptı.', 'Görüş alanı çapı objektife göre değişir.', ['Görüş alanını µm’ye çevir.', 'Yan yana hücreleri say.', 'Çapı hücre sayısına böl.'], 0)); setMesaj(`Uyuşmuyor. Görüş alanı ${sayi(fov, 2)} mm = ${sayi(fov * 1000)} µm. Bunu çapa sığan hücre sayısına böl.`); } };
  useEffect(() => { api.anlik(asama === 'mikroskop' ? `Mikroskop ${obj}×, görüş alanı ${sayi(fov, 2)} mm, ${bl > 1.5 ? 'bulanık' : 'net'}` : 'Organel soruları'); });

  if (asama === 'hucre') return <Organel api={api} bitti={() => { api.basari(); setTur(1); setObj(4); setOdak(10); setAsama('mikroskop'); setMesaj('Doğrulama: yeni preparatta hücre boyunu bir kez daha ölç.'); }} />;
  const hucreler: JSX.Element[] = [];
  if (!kirik) for (let s = -1; s * en < cap + en; s++) for (let k = -2; k * boy < cap + boy; k++) { const x = k * boy + (s % 2 ? boy / 2 : 0), y = s * en; if (hucreler.length > 1500) break; hucreler.push(<g key={s + '_' + k}><rect x={x + .5} y={y + .5} width={boy - 1} height={en - 1} rx={en * .16} fill="#f3e3a8" stroke="#a8842c" strokeWidth={Math.max(.8, boy * .02)} /><circle cx={x + boy * (.3 + ((s * 7 + k * 13) & 3) * .1)} cy={y + en * .5} r={en * .17} fill="#8a5a1d" /></g>); }
  return <div className="atolye"><section className="sahne koyu"><svg viewBox="0 0 400 400" className="cizim" role="img" aria-label={`Mikroskop görüntüsü ${obj}×, ${bl > 1.5 ? 'bulanık' : 'net'}`}>
    <defs><clipPath id="daire"><circle cx="200" cy="200" r="180" /></clipPath></defs><circle cx="200" cy="200" r="190" fill="#000" /><g clipPath="url(#daire)"><rect width="400" height="400" fill="#fdf6da" /><g transform="translate(20 20)" style={{ filter: bl ? `blur(${bl}px)` : undefined }}>{hucreler}</g>{kirik && <path d="M20 200L160 180L210 60M160 180L240 260L380 230M240 260L200 390" stroke="#334" strokeWidth="4" fill="none" />}</g>
    <path d="M20 200H380" stroke="#d81f26" strokeWidth="1.5" /><path d="M20 192v16M380 192v16" stroke="#d81f26" strokeWidth="3" /></svg>
    <p className="mesaj" role="status">{mesaj}</p></section>
    <section className="kumanda"><fieldset className="ikili"><legend>Objektif</legend>{objektifler.map((o) => <button key={o} aria-pressed={obj === o} onClick={() => { setObj(o); api.kayit('degisken', `Objektif ${o}×`); }}>{o}×</button>)}</fieldset>
      <p className="kosul">Oküler alan sayısı 18 mm. Kırmızı çizgi görüş alanının çapıdır: <b>18 / {obj} = {sayi(fov, 2)} mm</b></p>
      <fieldset className="ikili"><legend>Kaba ayar</legend><button disabled={kirik} onClick={() => oynat(-10, true)}>− Kaba</button><button disabled={kirik} onClick={() => oynat(10, true)}>+ Kaba</button></fieldset>
      <fieldset className="ikili"><legend>İnce ayar</legend><button disabled={kirik} onClick={() => oynat(-1, false)}>− İnce</button><button disabled={kirik} onClick={() => oynat(1, false)}>+ İnce</button></fieldset>
      {kirik ? <button className="ana buyuk" onClick={() => { setKirik(false); setObj(4); setOdak(10); api.kayit('sifirla', 'Yeni lam takıldı'); }}>Yeni lam tak, 4× ile başla</button> :
        <label className="alan">Bir hücrenin uzunluğu kaç µm?<span className="satir"><input id="olcum" inputMode="decimal" value={tah} onChange={(e) => setTah(e.target.value)} placeholder="µm" /><button className="ana" onClick={olc}>Kontrol et</button></span></label>}
    </section>{olay && <Pencere baslik={olay.ad} kapat={() => { api.kayit('debrief_okundu', olay.kod); setOlay(null); }}><Debrief olay={olay} /><button className="ana" onClick={() => { api.kayit('debrief_okundu', olay.kod); setOlay(null); }}>Okudum, devam et</button></Pencere>}<span hidden>{m.id}</span></div>;
}
function Organel({ api, bitti }: { api: LabApi; bitti: () => void }) {
  const cv = useRef<HTMLCanvasElement>(null), sh = useRef<Sahne3B | null>(null);
  const [bitki, setBitki] = useState(false), [i, setI] = useState(0), [sec, setSec] = useState<string | null>(null), [mesaj, setMesaj] = useState('Modeli sürükleyerek döndür, organele dokun.'), [yok, setYok] = useState(false);
  const sorular = useMemo(() => [...organeller].sort((a, b) => ((api.tohum >>> 3) ^ a.id.length * 7919 * a.id.charCodeAt(0)) % 101 - ((api.tohum >>> 3) ^ b.id.length * 7919 * b.id.charCodeAt(0)) % 101).slice(0, 6), []);
  useEffect(() => { try { sh.current = sahneKur(cv.current!, setSec, 8.5); } catch { setYok(true); } return () => { sh.current?.kapat(); sh.current = null; }; }, []);
  useEffect(() => { if (sh.current) { hucreKur(sh.current.kok, bitki); sh.current.ciz(); } setSec(null); }, [bitki]);
  useEffect(() => { sh.current?.sec(sec); }, [sec]);
  const q = sorular[i], liste = organeller.filter((o) => (bitki ? o.bitki : o.hayvan)), s = organeller.find((o) => o.id === sec);
  const cevap = () => { if (!sec) return; if (sec === q.id) { api.kayit('adim_dogru', `${q.ad} bulundu`); if (i === 5) return bitti(); setI(i + 1); setSec(null); setMesaj(`Doğru: ${q.ad}.`); } else { api.kayit('adim_yanlis', `${s!.ad} seçildi`); setMesaj(`${s!.ad} değil. Onun görevi: ${s!.islev.toLocaleLowerCase('tr')}.${!(bitki ? q.bitki : q.hayvan) ? ' Aradığın yapı diğer hücre tipinde.' : ''}`); } };
  return <div className="atolye"><section className="sahne">{yok ? <p className="mesaj">Bu cihazda 3B görüntü açılamadı. Listeyle devam edebilirsin.</p> : <canvas ref={cv} className="uc-b" aria-label="Döndürülebilir 3B hücre" />}<div className="zoom"><button aria-label="Yakınlaştır" onClick={() => sh.current?.yakinlas(.85)}>+</button><button aria-label="Uzaklaştır" onClick={() => sh.current?.yakinlas(1.18)}>−</button></div><p className="mesaj" role="status">{mesaj}</p></section>
    <section className="kumanda"><fieldset className="ikili"><legend>Hücre tipi</legend><button aria-pressed={!bitki} onClick={() => setBitki(false)}>Hayvan</button><button aria-pressed={bitki} onClick={() => setBitki(true)}>Bitki</button></fieldset>
      <h3>Soru {i + 1}/6</h3><p className="soru-b">{q.islev}.</p><div className="parca-l">{liste.map((o) => <button key={o.id} aria-pressed={sec === o.id} onClick={() => setSec(o.id)}>{o.ad}</button>)}</div><button className="ana buyuk" disabled={!sec} onClick={cevap}>{s ? `Cevabım: ${s.ad}` : 'Bir organel seç'}</button></section></div>;
}
