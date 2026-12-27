import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { LabModule, FailureEvent } from '../types';
import { kimyaModeli } from '../engine/kimya';
import { motorModeli } from '../engine/motor';
import { lipoModeli } from '../engine/lipo';
import { aktifMi, eStop, ilerle, kare, kilitDurumu, yeniDurum, type LiveModel } from '../engine/core';
import { Grafik, type Kanal } from './Grafik';
import { KimyaCizim, LipoCizim, MotorCizim } from './Cizim';
import { Debrief, EStop, Pencere, sayi, type LabApi } from './ortak';

interface Tanim { model: LiveModel; hizlar: number[]; kanallar: Kanal[]; adimlar: string[]; dogrulama: { degerler: Record<string, number>; metin: string } }
const T: Record<string, Tanim> = {
  'kim-ekzotermik': { model: kimyaModeli, hizlar: [5, 20, 120],
    kanallar: [
      { id: 'sicaklik', ad: 'Sıcaklık', birim: '°C', min: 10, max: 90, esikler: [{ v: 60, ad: 'Uyarı' }, { v: 75, ad: 'Kaçak', kritik: true }] },
      { id: 'basinc', ad: 'Basınç (mutlak)', birim: 'bar', min: 0.9, max: 1.8, ondalik: 2, esikler: [{ v: 1.35, ad: 'Alarm' }, { v: 1.6, ad: 'Tahliye', kritik: true }] },
      { id: 'birikme', ad: 'Tepkimemiş madde', birim: '%', min: 0, max: 45, esikler: [{ v: 25, ad: 'Birikiyor' }] },
      { id: 'donusum', ad: 'Dönüşüm', birim: '%', min: 0, max: 100, bant: [95, 100] }],
    adimlar: ['Eklemenin kesildiğini doğrula', 'Çeker ocağın tam çekişte ve camın inik olduğunu doğrula', 'Öğretmene haber ver ve kabı izle'],
    dogrulama: { degerler: { sogutma: 26 }, metin: 'Soğutma suyu 26 °C’ye sabitlendi. Aynı hedefe ulaş.' } },
  'oto-hararet': { model: motorModeli, hizlar: [1, 5, 20],
    kanallar: [
      { id: 'rpm', ad: 'Devir', birim: 'RPM', min: 0, max: 5000 },
      { id: 'sogutma_sicakligi', ad: 'Soğutma sıvısı', birim: '°C', min: 20, max: 130, bant: [82, 100], esikler: [{ v: 105, ad: 'Hararet' }, { v: 115, ad: 'Aşırı ısınma', kritik: true }] },
      { id: 'yag_basinci', ad: 'Yağ basıncı', birim: 'bar', min: 0, max: 5, ondalik: 1, esikler: [{ v: 0.8, ad: 'Çok düşük', kritik: true }] },
      { id: 'yatak_sicakligi', ad: 'Krank yatağı', birim: '°C', min: 20, max: 180, esikler: [{ v: 135, ad: 'Sarma riski', kritik: true }] }],
    adimlar: ['Kontağı kapat', 'Anahtarı al', 'Kilitle ve etiketle', 'Marşa basarak enerjinin kesildiğini doğrula'],
    dogrulama: { degerler: { yuk: 80 }, metin: 'Yük 80 Nm’ye sabitlendi. Aynı bandı 60 s koru.' } },
  'elk-lipo': { model: lipoModeli, hizlar: [30, 120, 300],
    kanallar: [
      { id: 'hucre_sicakligi', ad: 'Hücre sıcaklığı', birim: '°C', min: 10, max: 70, esikler: [{ v: 45, ad: 'Isınıyor' }, { v: 60, ad: 'Kesme', kritik: true }] },
      { id: 'gerilim', ad: 'Hücre gerilimi', birim: 'V', min: 3.2, max: 4.4, ondalik: 2, esikler: [{ v: 4.23, ad: 'Aşırı gerilim', kritik: true }] },
      { id: 'akim', ad: 'Şarj akımı', birim: 'A', min: 0, max: 6, ondalik: 1, esikler: [{ v: 3, ad: '1,5C üstü' }] },
      { id: 'doluluk', ad: 'Doluluk', birim: '%', min: 0, max: 100, bant: [95, 100] }],
    adimlar: ['Şarj cihazının enerjisini kes', 'Bağlantıyı ayır', 'Hücreyi yangına dayanıklı çantaya al'],
    dogrulama: { degerler: { ortam: 34 }, metin: 'Ortam 34 °C’ye sabitlendi. Uyarı almadan doldur.' } },
};
const zaman = (s: number) => (s < 120 ? `${s.toFixed(0)} s` : `${(s / 60).toFixed(0)} dk`);
const KARISIK = [2, 0, 3, 1];

export function Canli({ m, api }: { m: LabModule; api: LabApi }) {
  const tn = T[m.id], md = tn.model;
  const dogrulama = api.basarili === 1;
  const bas = useMemo(() => ({ ...Object.fromEntries(m.degiskenler.map((d) => [d.id, d.varsayilan])), ...api.senaryo, ...(dogrulama ? tn.dogrulama.degerler : {}) }), [m, api.senaryo, dogrulama]);
  const st = useRef(yeniDurum(md, bas));
  const gec = useRef<{ t: number[]; k: Record<string, number>[]; ara: number }>({ t: [], k: [], ara: md.dt });
  const aci = useRef(0), tut = useRef(0);
  const gA = useRef<{ id: string; v: number }[]>([]);
  const [, ciz] = useState(0);
  const [hiz, setHiz] = useState(1);
  const [bekle, setBekle] = useState(false);
  const [acik, setAcik] = useState<FailureEvent | null>(null);
  const [adim, setAdim] = useState(0);
  const [mesaj, setMesaj] = useState('');
  const [hedefte, setHedefte] = useState(false);
  const apiR = useRef(api); apiR.current = api;
  const hizR = useRef(1); hizR.current = tn.hizlar[hiz];
  const bekR = useRef(false); bekR.current = bekle || !!acik || hedefte;

  const kaydet = (zorla = false) => {
    const g = gec.current, s = st.current;
    if (!zorla && g.t.length && s.t_s - g.t[g.t.length - 1] < g.ara) return;
    const f = kare(md, s);
    g.t.push(s.t_s); g.k.push(f.kanallar); apiR.current.telemetri(f);
    if (g.t.length > 400) { g.t = g.t.filter((_, i) => i % 2 === 0); g.k = g.k.filter((_, i) => i % 2 === 0); g.ara *= 2; }
  };
  const sifirla = () => { st.current = yeniDurum(md, bas); gec.current = { t: [], k: [], ara: md.dt }; gA.current = []; tut.current = 0; setAdim(0); setMesaj(''); kaydet(true); ciz((x) => x + 1); };
  useLayoutEffect(sifirla, [bas]);

  useEffect(() => {
    let id = 0, son = performance.now(), birikim = 0, sonCiz = 0;
    const don = (simdi: number) => {
      const gercek = Math.min(0.1, (simdi - son) / 1000); son = simdi;
      const s0 = st.current;
      if (!bekR.current && s0.durum !== 'hazir') {
        const kilitte = !aktifMi(s0.durum);
        birikim += gercek * (s0.durum === 'soguma_kilidi' ? Math.max(120, hizR.current * 2) : hizR.current);
        let n = 0;
        while (birikim >= md.dt && n++ < 5000) {
          birikim -= md.dt;
          const once = st.current.olaylar.length;
          st.current = ilerle(md, st.current);
          kaydet();
          const s = st.current;
          if (s.olaylar.length > once) {
            const yeni = s.olaylar.slice(once);
            yeni.forEach((e) => apiR.current.olay(e));
            const kr = yeni.find((e) => e.siddet === 'kritik');
            if (kr) { kaydet(true); setAcik(kr); birikim = 0; break; }
          }
          if (!kilitte && md.hedef(md.kanallar(s.ic, s.girdiler), s.olaylar)) {
            tut.current += md.dt;
            if (tut.current >= md.hedef_sure_s) { st.current = { ...s, durum: 'tamamlandi' }; kaydet(true); apiR.current.kayit('tekrar', `Hedefe ulaşıldı (${zaman(s.t_s)})`); setHedefte(true); break; }
          } else tut.current = 0;
        }
        aci.current += gercek * (md === motorModeli ? Math.min(14, (st.current.ic.rpm / 1000) * 3.2) : 3);
      }
      if (simdi - sonCiz > 60) { sonCiz = simdi; ciz((x) => (x + 1) % 1e6); }
      id = requestAnimationFrame(don);
    };
    id = requestAnimationFrame(don);
    return () => cancelAnimationFrame(id);
  }, [md, bas]);

  const s = st.current, k = md.kanallar(s.ic, s.girdiler), g = s.girdiler;
  const aktif = aktifMi(s.durum), kilitli = s.durum === 'safe_containment' || s.durum === 'soguma_kilidi';
  const kd = kilitDurumu(md, s);
  useEffect(() => { apiR.current.anlik(`${tn.kanallar.map((c) => `${c.ad} ${sayi(k[c.id], c.ondalik ?? 0)} ${c.birim}`).join(', ')}; durum ${s.durum}`); });

  const bekleyen = useRef<{ id: string; ilk: number; z: number } | null>(null);
  const yazBekleyen = () => { const b = bekleyen.current; if (!b) return; clearTimeout(b.z); bekleyen.current = null; const d = m.degiskenler.find((x) => x.id === b.id)!; const v = st.current.girdiler[b.id]; if (v === b.ilk) return; gA.current.push({ id: b.id, v: b.ilk }); apiR.current.kayit('degisken', `${d.ad}: ${d.secenekler ? d.secenekler[v] : `${sayi(v, d.adim < 1 ? 2 : 0)} ${d.birim}`}`); };
  const degis = (id: string, v: number) => {
    if (bekleyen.current && bekleyen.current.id !== id) yazBekleyen();
    const ilk = bekleyen.current?.ilk ?? st.current.girdiler[id];
    if (bekleyen.current) clearTimeout(bekleyen.current.z);
    st.current = { ...st.current, girdiler: { ...st.current.girdiler, [id]: v } };
    if (id === 'ortam' && st.current.durum === 'hazir') st.current = yeniDurum(md, st.current.girdiler);
    bekleyen.current = { id, ilk, z: window.setTimeout(yazBekleyen, 450) };
    ciz((x) => x + 1);
  };
  const geriAl = () => { yazBekleyen(); const x = gA.current.pop(); if (!x) return; st.current = { ...st.current, girdiler: { ...st.current.girdiler, [x.id]: x.v } }; api.kayit('geri_al', `${m.degiskenler.find((d) => d.id === x.id)!.ad} geri alındı`); };
  const dur = () => { st.current = eStop(st.current); api.kayit('e_stop', `Acil durdurma (${zaman(s.t_s)})`); setMesaj('Acil durdurma çalıştı. Güvenli duruma geçiliyor.'); };
  const adimSec = (i: number) => { if (i === adim) { setAdim(adim + 1); setMesaj(''); api.kayit('adim_dogru', tn.adimlar[i]); } else if (i > adim) { setMesaj(`Sıra yanlış. "${tn.adimlar[i]}" öncesinde yapılması gereken bir adım var.`); api.kayit('adim_yanlis', `Sıra dışı: ${tn.adimlar[i]}`); } };
  const uyari = [...s.olaylar].reverse().find((e) => e.siddet !== 'kritik' && s.kilitli_kurallar.includes(e.kural_id));
  const kilitId = dogrulama ? Object.keys(tn.dogrulama.degerler) : [];

  return <div className="canli">
    <section className="sahne">
      {m.id === 'kim-ekzotermik' && <KimyaCizim T={k.sicaklik} donusum={k.donusum} besl={k.besleme_top / 100} hiz={aktif ? (g.ekleme ? 40 : g.besleme) : 0} karis={aktif ? g.karistirma : 300} cekis={k.cekis} a={g.karistirma || !aktif ? aci.current * (g.karistirma / 200 || 1) : 0} />}
      {m.id === 'oto-hararet' && <MotorCizim rpm={k.rpm} Ts={k.sogutma_sicakligi} yag={g.yag} su={g.sogutma_sivisi} fan={g.fan === 1} Tb={k.yatak_sicakligi} yatak={k.yatak_hasari} conta={k.conta_hasari} a={aci.current} />}
      {m.id === 'elk-lipo' && <LipoCizim T={k.hucre_sicakligi} V={k.gerilim} I={k.akim} soc={k.doluluk} ters={g.kutup === 1} a={aci.current} />}
      <div className={'durum d-' + s.durum} role="status">{{ hazir: 'Hazır', calisiyor: 'Çalışıyor', telemetry_spike: 'Telemetri sapması', safe_containment: 'Güvenli duruma geçiş', soguma_kilidi: 'Soğuma kilidi', tamamlandi: 'Hedef sağlandı' }[s.durum]}<span>{zaman(s.t_s)}</span></div>
      {uyari && !kilitli && <div className="olay-serit"><b>{uyari.kod}</b> {uyari.ad}<button onClick={() => setAcik(uyari)}>Neden?</button></div>}
    </section>
    <section className="grafikler" aria-label="Canlı telemetri">{tn.kanallar.map((c) => <Grafik key={c.id} k={c} t={gec.current.t} y={gec.current.k.map((x) => x[c.id])} zaman={zaman} />)}</section>
    <section className="kumanda" aria-label="Kontroller">
      {kilitli ? <div className="kilit"><h3>{m.id === 'oto-hararet' ? 'LOTO ve soğuma' : 'Güvenli bekleme'}</h3>
        <p>Adımları doğru sırada işaretle.</p>
        <div className="adimlar">{KARISIK.filter((i) => i < tn.adimlar.length).map((i) => <button key={i} className={i < adim ? 'tamam' : ''} aria-pressed={i < adim} onClick={() => adimSec(i)}>{tn.adimlar[i]}</button>)}</div>
        <p className="kosul">{md.kilit.aciklama}. {kd.acilabilir ? 'Koşul sağlandı.' : `Kalan bekleme: ${kd.kalan > 0 ? zaman(kd.kalan) : 'sıcaklık bekleniyor'}`}</p>
        {mesaj && <p className="mesaj" role="alert">{mesaj}</p>}
        <button className="ana" disabled={!kd.acilabilir || adim < tn.adimlar.length} onClick={() => { api.kayit('sifirla', 'Kilit açıldı, düzenek sıfırlandı'); sifirla(); }}>Kilidi aç ve sıfırla</button></div>
      : <>
        {dogrulama && <p className="bilgi">{tn.dogrulama.metin}</p>}
        <div className="degiskenler">{m.degiskenler.map((d) => { const kap = kilitId.includes(d.id) || s.durum === 'tamamlandi'; return d.secenekler
          ? <fieldset key={d.id} className="ikili"><legend>{d.ad}</legend>{d.secenekler.map((x, i) => <button key={x} aria-pressed={g[d.id] === i} disabled={kap} onClick={() => degis(d.id, i)}>{x}</button>)}</fieldset>
          : <label key={d.id} className="surgu-alan"><span>{d.ad}<output>{sayi(g[d.id], d.adim < 1 ? 2 : 0)} {d.birim}</output></span><input id={'d-' + d.id} type="range" min={d.min} max={d.max} step={d.adim} value={g[d.id]} disabled={kap} onChange={(e) => degis(d.id, +e.target.value)} /></label>; })}</div>
        <div className="satir">
          {s.durum === 'hazir' ? <button className="ana" onClick={() => { st.current = { ...st.current, durum: 'calisiyor' }; api.kayit('baslat', 'Simülasyon başlatıldı'); }}>Başlat</button> : <button className="ana" onClick={() => setBekle(!bekle)}>{bekle ? 'Devam et' : 'Duraklat'}</button>}
          <button onClick={geriAl} disabled={!gA.current.length}>Geri al</button>
          {s.durum !== 'hazir' && <button onClick={() => { api.kayit('sifirla', 'Yeniden başlatıldı'); sifirla(); }} disabled={aktif && s.durum === 'telemetry_spike'} title="Alarm sürerken sıfırlanamaz">Sıfırla</button>}
        </div></>}
      <div className="alt-kumanda"><EStop bas={dur} kapali={!aktif} />
        <fieldset className="ikili hiz"><legend>Zaman hızı</legend>{tn.hizlar.map((h, i) => <button key={h} aria-pressed={hiz === i} onClick={() => setHiz(i)}>{h}×</button>)}</fieldset></div>
    </section>
    {acik && <Pencere baslik={acik.ad} kapat={() => { api.kayit('debrief_okundu', acik.kod); setAcik(null); }}><Debrief olay={acik} /><button className="ana" onClick={() => { api.kayit('debrief_okundu', acik.kod); setAcik(null); }}>Okudum, devam et</button></Pencere>}
    {hedefte && <Pencere baslik={api.basarili ? 'Başarı doğrulandı' : 'Hedefe ulaştın'}>
      <p>{api.basarili ? 'Aynı hedefi değişen koşulda ikinci kez sağladın. Bu sonuç şans değil.' : 'Sonucun şans olmadığını göstermek için koşul değişecek. Hedefi bir kez daha sağla.'}</p>
      <div className="satir">{api.basarili ? <button className="ana" onClick={() => { api.basari(); api.bitir(); }}>Rapora geç</button> : <><button className="ana" onClick={() => { api.basari(); setHedefte(false); }}>Yeni koşulda dene</button><button onClick={() => { api.basari(); api.bitir(); }}>Doğrulamadan bitir</button></>}</div></Pencere>}
  </div>;
}
