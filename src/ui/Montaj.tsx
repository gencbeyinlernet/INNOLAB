import { useEffect, useRef, useState } from 'react';
import type { LabModule, FailureEvent } from '../types';
import { aletler, islem, parcalar, type MontajDurum } from '../engine/montaj';
import { mat, orgu, sahneKur, THREE, type Sahne3B } from './sahne3b';
import { Debrief, olayYap, Pencere, type LabApi } from './ortak';

const X4 = [-1.35, -0.45, 0.45, 1.35], CEP = Math.PI / 2;
/** Parça geometrileri ve sökülünce gidecekleri ofset */
function parcaKur(id: string): [THREE.Group, [number, number, number]] {
  const g = new THREE.Group(), cel = () => mat(0xaab3bb, { metalness: .7, roughness: .3 }), ek = (...x: THREE.Object3D[]) => g.add(...x);
  const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d), C = (r: number, h: number, r2 = r) => new THREE.CylinderGeometry(r2, r, h, 28);
  let o: [number, number, number] = [0, 0, 0];
  switch (id) {
    case 'buji': X4.forEach((x) => ek(orgu(C(.07, .34), mat(0xf4f4f0), [x, 1.62, .42], [.5, 0, 0]), orgu(C(.11, .12), cel(), [x, 1.48, .36], [.5, 0, 0]))); o = [0, 1.5, 2.4]; break;
    case 'supap_kapagi': ek(orgu(B(3.7, .34, 1.05), mat(0xd81f26, { roughness: .35 }), [0, 2.06, -.1]), orgu(C(.16, .14), mat(0x22272d), [.9, 2.3, -.1])); o = [0, 2.1, 0]; break;
    case 'triger': { const e = new THREE.Shape(); e.absarc(0, 1.75, .42, 0, Math.PI, false); e.absarc(0, -.95, .3, Math.PI, 2 * Math.PI, false); const h = new THREE.Path(); h.absarc(0, 1.75, .35, 0, Math.PI, false); h.absarc(0, -.95, .23, Math.PI, 2 * Math.PI, false); e.holes.push(h); ek(orgu(new THREE.ExtrudeGeometry(e, { depth: .2, bevelEnabled: false }), mat(0x22272d, { metalness: 0, roughness: .9 }), [-2.1, 0, -.1], [0, CEP, 0])); o = [-2, 0, 0]; break; }
    case 'karter': ek(orgu(B(3.7, .5, 1.3), mat(0x3f4a56), [0, -1.55, 0]), orgu(B(2, .3, 1), mat(0x3f4a56), [.6, -1.9, 0])); o = [0, -2.2, 0]; break;
    case 'eksantrik': ek(orgu(C(.09, 3.9), cel(), [0, 1.75, -.1], [0, 0, CEP]), orgu(C(.38, .14), cel(), [-1.98, 1.75, -.1], [0, 0, CEP])); X4.forEach((x, i) => [-.16, .16].forEach((k) => { const l = orgu(C(.17, .1), cel(), [x + k, 1.75, -.1], [i * 1.57, 0, CEP]); l.scale.x = 1.5; ek(l); })); o = [0, 2.9, -1.6]; break;
    case 'su_pompasi': ek(orgu(C(.33, .22), mat(0x2f77b8), [-1.98, .25, .55], [0, 0, CEP]), orgu(C(.14, .5), mat(0x2f77b8), [-1.98, .25, .9], [CEP, 0, 0])); o = [-.9, -.6, 3]; break;
    case 'silindir_kapagi': ek(orgu(B(3.7, .5, 1.3), mat(0xc4cad0, { metalness: .6 }), [0, 1.42, 0])); X4.forEach((x) => ek(orgu(C(.15, .3), mat(0x8b949d), [x, 1.42, .74], [CEP, 0, 0]))); o = [0, 1.6, 0]; break;
    case 'conta': { const s = new THREE.Shape(); s.moveTo(-1.85, -.65); s.lineTo(1.85, -.65); s.lineTo(1.85, .65); s.lineTo(-1.85, .65); X4.forEach((x) => { const h = new THREE.Path(); h.absarc(x, 0, .37, 0, Math.PI * 2, true); s.holes.push(h); }); ek(orgu(new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: false }), mat(0xe39a16, { metalness: .1 }), [0, 1.14, 0], [CEP, 0, 0])); o = [0, 1.15, 0]; break; }
    case 'yag_pompasi': ek(orgu(C(.28, .3), mat(0xb9811d), [-1.45, -1.12, 0], [0, 0, CEP]), orgu(C(.07, .5), mat(0xb9811d), [-1.2, -1.35, 0])); o = [-1.7, -1, 1.3]; break;
    case 'piston': X4.forEach((x, i) => { const y = i === 0 || i === 3 ? .75 : .15; ek(orgu(C(.34, .42), mat(0xdfe4e8, { metalness: .6 }), [x, y, 0]), orgu(C(.35, .03), mat(0x4a525b), [x, y + .1, 0]), orgu(B(.13, 1.05, .2), cel(), [x, y - .7, 0])); }); o = [0, 0, 2.6]; break;
    case 'krank': ek(orgu(C(.13, 4.1), cel(), [0, -.95, 0], [0, 0, CEP]), orgu(C(.3, .16), cel(), [-2, -.95, 0], [0, 0, CEP]), orgu(C(.62, .14), cel(), [2.02, -.95, 0], [0, 0, CEP])); X4.forEach((x, i) => { const y = i === 0 || i === 3 ? .16 : -.16; [-.2, .2].forEach((k) => ek(orgu(B(.1, .62, .34), cel(), [x + k, -.95 + y / 2, 0]))); ek(orgu(C(.12, .36), cel(), [x, -.95 + y, 0], [0, 0, CEP])); }); o = [0, -1.2, 2]; break;
  }
  g.userData.id = id; return [g, o];
}
function blokKur() { const g = new THREE.Group(), m = mat(0x7b8792, { transparent: true, opacity: .32, depthWrite: false }); g.add(orgu(new THREE.BoxGeometry(3.7, 2.35, 1.3), m, [0, -.06, 0])); X4.forEach((x) => g.add(orgu(new THREE.CylinderGeometry(.37, .37, 1.35, 28, 1, true), mat(0x5d6873, { transparent: true, opacity: .4, side: THREE.DoubleSide, depthWrite: false }), [x, .45, 0]))); g.userData = { id: 'blok', gec: true }; return g; }

export function Montaj({ m, api }: { m: LabModule; api: LabApi }) {
  const cv = useRef<HTMLCanvasElement>(null), sh = useRef<Sahne3B | null>(null);
  const gr = useRef(new Map<string, { g: THREE.Group; o: THREE.Vector3; h: number }>());
  const dogrulama = api.basarili === 1;
  const [d, setD] = useState<MontajDurum>({ sokulen: [], yon: 'sok' });
  const [sec, setSec] = useState<string | null>(null), [alet, setAlet] = useState<string>(aletler[1]);
  const [tork, setTork] = useState(20), [yeni, setYeni] = useState(false);
  const [mesaj, setMesaj] = useState('Bir parçaya dokun, aletini seç ve sök.'), [olay, setOlay] = useState<FailureEvent | null>(null), [yok3b, setYok] = useState(false), [son, setSon] = useState(false);
  const hata = useRef(0), t0 = useRef(Date.now());
  useEffect(() => {
    try { const s = sahneKur(cv.current!, setSec, 10.5); sh.current = s; s.kok.add(blokKur()); for (const p of parcalar) { const [g, o] = parcaKur(p.id); s.kok.add(g); gr.current.set(p.id, { g, o: new THREE.Vector3(...o), h: 0 }); } s.ciz(); } catch { setYok(true); }
    return () => { sh.current?.kapat(); sh.current = null; gr.current.clear(); };
  }, []);
  useEffect(() => { sh.current?.sec(sec); }, [sec]);
  useEffect(() => { sh.current?.canlandir((dt) => { let dv = false; gr.current.forEach((x, id) => { const h = d.sokulen.includes(id) ? 1 : 0; if (Math.abs(x.h - h) > .002) { x.h += (h - x.h) * Math.min(1, dt * 7); dv = true; } else x.h = h; x.g.position.copy(x.o).multiplyScalar(x.h); }); return dv; }); }, [d]);
  useEffect(() => { api.anlik(`${d.yon === 'sok' ? 'Sökme' : 'Takma'} aşaması, sökülü ${d.sokulen.length}/11, seçili ${sec ?? 'yok'}, hata ${hata.current}`); });
  const p = parcalar.find((x) => x.id === sec);
  const uygula = () => {
    if (!p) return;
    const r = islem(d, p.id, alet, p.tork ? tork : undefined, yeni);
    if (r.ok) {
      api.kayit('adim_dogru', `${p.ad} ${d.yon === 'sok' ? 'söküldü' : 'takıldı'}`);
      setMesaj(r.durum.yon !== d.yon ? 'Sökme tamam. Şimdi ters sırayla tak.' : `${p.ad} ${d.yon === 'sok' ? 'söküldü' : 'takıldı'}.`); setD(r.durum); setSec(null);
      if (r.bitti) { if (hata.current <= (dogrulama ? 1 : 3)) setSon(true); else { setMesaj(`Montaj bitti fakat ${hata.current} hata var. Hedef en çok ${dogrulama ? 1 : 3}. Yeniden dene.`); hata.current = 0; setD({ sokulen: [], yon: 'sok', hedef: d.hedef }); } }
    } else {
      hata.current++; api.kayit('adim_yanlis', `${p.ad}: ${r.kod}`); setMesaj(r.neden);
      const f = m.failure_modes.find((x) => x.kod === r.kod);
      if (f) { const e = olayYap(f.kod, f.ad, 'alarm', r.neden, f.mekanizma, ['Dur, zorlamayı bırak.', 'Parçanın bağlı olduğu elemanları kontrol et.', 'Kılavuzdaki sıra, alet ve torkla devam et.'], (Date.now() - t0.current) / 1000); api.olay(e); setOlay(e); }
    }
  };
  return <div className="atolye">
    <section className="sahne">{yok3b ? <p className="mesaj">Bu cihazda 3B görüntü açılamadı. Parça listesiyle devam edebilirsin.</p> : <canvas ref={cv} className="uc-b" aria-label="Döndürülebilir 3B motor modeli" />}
      <div className="zoom"><button aria-label="Yakınlaştır" onClick={() => sh.current?.yakinlas(.85)}>+</button><button aria-label="Uzaklaştır" onClick={() => sh.current?.yakinlas(1.18)}>−</button></div><p className="mesaj" role="status">{mesaj}</p></section>
    <section className="kumanda">
      <h3>{dogrulama ? 'Doğrulama: yalnız kapak contasını değiştir' : d.yon === 'sok' ? `Sökme: ${d.sokulen.length}/11` : `Takma: ${11 - d.sokulen.length}/11`}</h3>
      <div className="parca-l">{parcalar.map((x) => <button key={x.id} aria-pressed={sec === x.id} className={d.sokulen.includes(x.id) ? 'sokuk' : ''} onClick={() => setSec(x.id)}>{x.ad}</button>)}</div>
      {p ? <><p><b>{p.ad}.</b> {p.islev}</p><fieldset className="ikili"><legend>Alet</legend>{aletler.map((a) => <button key={a} aria-pressed={alet === a} onClick={() => setAlet(a)}>{a}</button>)}</fieldset>
        {d.yon === 'tak' && p.tork && <label className="surgu-alan"><span>Tork (kılavuz: {p.tork.hedef} ± {p.tork.tol} Nm)<output>{tork} Nm</output></span><input id="d-tork" type="range" min={5} max={100} step={5} value={tork} onChange={(e) => setTork(+e.target.value)} /></label>}
        {d.yon === 'tak' && p.conta && <fieldset className="ikili"><legend>Conta</legend><button aria-pressed={!yeni} onClick={() => setYeni(false)}>Eski conta</button><button aria-pressed={yeni} onClick={() => setYeni(true)}>Yeni conta</button></fieldset>}
        <button className="ana buyuk" onClick={uygula}>{d.yon === 'sok' ? 'Sök' : 'Tak'}</button></> : <p>Modelden veya listeden bir parça seç.</p>}
    </section>
    {olay && <Pencere baslik={olay.ad} kapat={() => { api.kayit('debrief_okundu', olay.kod); setOlay(null); }}><Debrief olay={olay} /><button className="ana" onClick={() => { api.kayit('debrief_okundu', olay.kod); setOlay(null); }}>Okudum, devam et</button></Pencere>}
    {son && <Pencere baslik={dogrulama ? 'Başarı doğrulandı' : 'Motor tamamlandı'}><p>{dogrulama ? 'Gereken en az parçayla bakımı tamamladın.' : 'Şimdi yalnız kapak contasını değiştir. Hangi parçaların sökülmesi gerektiğine sen karar ver.'}</p><div className="satir">{dogrulama ? <button className="ana" onClick={() => { api.basari(); api.bitir(); }}>Rapora geç</button> : <><button className="ana" onClick={() => { api.basari(); hata.current = 0; setYeni(false); setD({ sokulen: [], yon: 'sok', hedef: 'conta' }); setSon(false); }}>Doğrulamaya geç</button><button onClick={() => { api.basari(); api.bitir(); }}>Doğrulamadan bitir</button></>}</div></Pencere>}
  </div>;
}
