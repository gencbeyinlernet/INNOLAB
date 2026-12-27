import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';
import { al, abone } from '../data/depo';
import type { FailureEvent } from '../types';
export const useVeri = () => useSyncExternalStore(abone, al);
export const useBen = () => { const v = useVeri(); return v.kullanicilar.find((u) => u.id === v.aktif) ?? null; };
export const git = (h: string) => { location.hash = h; };
export const sayi = (x: number, b = 0) => x.toLocaleString('tr-TR', { minimumFractionDigits: b, maximumFractionDigits: b });

export function Pencere({ baslik, kapat, children }: { baslik: string; kapat?: () => void; children: ReactNode }) {
  const r = useRef<HTMLDivElement>(null);
  const kapatR = useRef(kapat); kapatR.current = kapat;
  useEffect(() => {
    const once = document.activeElement as HTMLElement | null;
    r.current?.focus();
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') kapatR.current?.();
      if (e.key === 'Tab' && r.current) {
        const f = [...r.current.querySelectorAll<HTMLElement>('button:not(:disabled),input,select,textarea,a[href]')];
        if (!f.length) return;
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', k);
    return () => { document.removeEventListener('keydown', k); once?.focus?.(); };
  }, []);
  return <div className="ortu"><div className="pencere" role="dialog" aria-modal="true" aria-label={baslik} tabIndex={-1} ref={r}>
    <header><h2>{baslik}</h2>{kapat && <button className="sade" onClick={kapat}>Kapat</button>}</header>{children}</div></div>;
}
export function Debrief({ olay }: { olay: FailureEvent }) {
  return <div className="debrief">
    <p className="olcum"><b>{olay.kod}</b> {olay.deger !== 0 || olay.esik !== 0 ? <>Ölçülen {sayi(olay.deger, 2)} {olay.birim}, eşik {sayi(olay.esik, 2)} {olay.birim}</> : null}</p>
    <h3>Neden tehlikeliydi?</h3><p>{olay.debrief.neden}</p>
    <h3>Hangi mekanizma tetiklendi?</h3><p>{olay.debrief.mekanizma}</p>
    <h3>Doğru İSG ve işlem sırası</h3><ol>{olay.debrief.dogru_sira.map((x) => <li key={x}>{x}</li>)}</ol></div>;
}
export function EStop({ bas, kapali, etiket = 'Acil durdur' }: { bas: () => void; kapali?: boolean; etiket?: string }) {
  return <button className="estop" onClick={bas} disabled={kapali} aria-label={etiket}><span className="mantar" aria-hidden="true">DUR</span><span>{etiket}</span></button>;
}
/** Etkinliklerin laboratuvar kaydına yazdığı arayüz */
export interface LabApi {
  kayit(eylem: import('../types').Eylem, ayrinti: string): void;
  olay(e: FailureEvent): void;
  telemetri(f: import('../types').TelemetryFrame): void;
  basari(): void;
  anlik(s: string): void;
  tohum: number; basarili: number; senaryo: Record<string, number>;
  bitir(): void;
}
export const olayYap = (kod: string, ad: string, siddet: FailureEvent['siddet'], neden: string, mekanizma: string, sira: string[], t = 0, olcum: Partial<FailureEvent> = {}): FailureEvent =>
  ({ id: `${kod}@${t}`, t_s: t, kural_id: kod, kod, ad, siddet, aksiyon: 'uyar', kanal: '', deger: 0, esik: 0, birim: '', debrief: { neden, mekanizma, dogru_sira: sira }, ...olcum });
