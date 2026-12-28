import { useEffect, useRef } from 'react';
import type { LabModule } from '../types';
import { cumleler, deneyler, diyaloglar } from '../deney';
import { trenCiz } from '../deney/cumle';
import { baslangic } from '../deney/tip';
import { Kalem, R } from '../deney/kalem';
import { THREE } from './sahne3b';

/** İlk yedi atölyenin kart çizimleri; diğer kartlar kendi simülasyonunu çizer */
const cizimler: Record<string, (k: Kalem) => void> = {
  'kim-ekzotermik': (k) => { k.zemin('#e6ebee'); k.kutu(340, 130, 320, 400, '#cfe5f6', R.ink, 60, 12); k.kutu(362, 300, 276, 210, R.tur, undefined, 46); k.kutu(480, 60, 40, 330, R.gri, R.ink, 6, 6); k.elips(500, 430, 110, 22, R.gri, R.ink, 6); for (const [x, y, r] of [[420, 260, 18], [560, 240, 24], [600, 340, 14], [410, 380, 12]]) k.daire(x, y, r, R.sari, R.ink, 5); k.kutu(740, 150, 50, 320, R.bey, R.ink, 25, 8); k.kutu(752, 260, 26, 200, R.kir, undefined, 12); k.daire(765, 480, 42, R.kir, R.ink, 8); },
  'fiz-devre': (k) => { k.zemin('#e6ebee'); k.yol([[220, 460], [220, 140], [780, 140], [780, 460], [220, 460]], R.ink, 14); k.kutu(400, 415, 200, 90, R.sari, R.ink, 10, 8); k.kutu(600, 440, 24, 40, R.ink); k.daire(500, 140, 120, 'rgba(255,210,31,.4)'); k.daire(500, 140, 70, '#fff3b0', R.ink, 10); k.cizgi(455, 95, 545, 185, R.ink, 9); k.cizgi(545, 95, 455, 185, R.ink, 9); for (const [x, y] of [[220, 300], [780, 300], [330, 140], [670, 140]]) k.daire(x, y, 17, R.mavi); },
  'biy-hucre': (k) => { k.zemin('#e6ebee'); k.elips(500, 300, 400, 230, '#bfe0b0', R.yes, 16); k.daire(400, 290, 105, '#c9a6e6', R.ink, 7); k.daire(415, 280, 42, R.mor); k.elips(680, 230, 88, 42, R.tur, R.ink, 6, .3); k.yol([[620, 212], [650, 240], [680, 215], [710, 248], [738, 235]], R.ink, 6); k.elips(660, 400, 76, 36, R.yes, R.ink, 6, -.3); for (const [x, y] of [[250, 200], [270, 410], [560, 130], [520, 450], [790, 330]]) k.daire(x, y, 20, R.gok, R.ink, 5); },
  'oto-hararet': (k) => { k.zemin('#22272d'); for (const [x, u, r] of [[320, .8, R.kir], [690, .3, R.yes]] as [number, number, string][]) { k.daire(x, 320, 170, R.bey, '#8d989f', 12); for (let i = 0; i <= 8; i++) { const a = Math.PI * (.8 + i * .175); k.cizgi(x + Math.cos(a) * 140, 320 + Math.sin(a) * 140, x + Math.cos(a) * 116, 320 + Math.sin(a) * 116, i > 6 ? R.kir : R.ink, 9); } const a = Math.PI * (.8 + u * 1.4); k.cizgi(x, 320, x + Math.cos(a) * 118, 320 + Math.sin(a) * 118, r, 13); k.daire(x, 320, 18, R.ink); } k.yaz('°C', 320, 420, 46); k.yaz('bar', 690, 420, 46); },
  'oto-montaj': (k) => { k.zemin('#e6ebee'); k.kutu(280, 40, 440, 350, R.acik, R.ink, 12, 9); for (const x of [390, 610]) { k.kutu(x - 74, 60, 148, 310, '#eef2f4', R.ink, 0, 6); const y = x < 500 ? 130 : 230; k.cizgi(x, y + 50, x + (x < 500 ? 30 : -30), 470, R.gri, 26); k.kutu(x - 68, y, 136, 90, R.sari, R.ink, 6, 7); k.cizgi(x - 68, y + 24, x + 68, y + 24, R.ink, 6); } k.cizgi(220, 480, 780, 480, R.ink, 34); for (const x of [420, 580]) k.daire(x, 480, 52, R.gri, R.ink, 8); },
  'elk-lipo': (k) => { k.zemin('#e6ebee'); k.kutu(220, 170, 480, 280, R.mavi, R.ink, 26, 11); k.kutu(250, 200, 300, 220, R.sari, undefined, 14); k.yol([[520, 215], [430, 325], [495, 325], [455, 415], [590, 290], [520, 290], [560, 215]], R.ink, 5, R.bey); k.yol([[700, 230], [800, 230], [800, 120]], R.kir, 15); k.yol([[700, 390], [860, 390], [860, 120]], R.ink, 15); },
  'rob-kod': (k) => { k.zemin('#e6ebee'); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) k.kutu(140 + i * 122, 60 + j * 122, 116, 116, (i + j) % 2 ? '#d3dade' : R.bey); k.yol([[198, 484], [198, 240], [442, 240], [442, 118], [686, 118]], R.mavi, 12, undefined, [22, 18]); k.kutu(150, 430, 96, 96, R.sari, R.ink, 16, 8); k.daire(180, 465, 11, R.ink); k.daire(216, 465, 11, R.ink); k.kutu(134, 450, 16, 56, R.ink); k.kutu(246, 450, 16, 56, R.ink); k.yol([[670, 160], [670, 76], [740, 98], [670, 122]], R.ink, 9, R.kir); k.kutu(506, 304, 116, 116, R.gri, R.ink, 4, 6); },
};
let r3: THREE.WebGLRenderer | null | undefined;
const ucCiz = (c: CanvasRenderingContext2D, w: number, h: number, id: string) => {
  const d = deneyler.get(id)!; if (r3 === undefined) { try { r3 = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch { r3 = null; } } if (!r3) return;
  const g = { ...baslangic(d), ...d.gorev[0].kur?.g }, s = (d.gorev[0].kur?.s ?? d.ilk)?.(), kok = new THREE.Group(), sc = new THREE.Scene(), kam = new THREE.PerspectiveCamera(38, w / h, .1, 100), u = d.uzak ?? 9, l = new THREE.DirectionalLight(0xffffff, 2.4);
  d.uc!(kok, g, d.hesap(g, s), s); l.position.set(4, 7, 6); sc.add(kok, new THREE.HemisphereLight(0xffffff, 0x8a939c, 2.1), l); kam.position.set(Math.sin(.6) * Math.cos(.35) * u, Math.sin(.35) * u, Math.cos(.6) * Math.cos(.35) * u); kam.lookAt(0, 0, 0);
  r3.setSize(w, h, false); r3.render(sc, kam); c.fillStyle = '#e6ebee'; c.fillRect(0, 0, w, h); c.drawImage(r3.domElement, 0, 0, w, h); kok.traverse((n: any) => { n.geometry?.dispose(); n.material?.dispose?.(); });
};
export function Resim({ m }: { m: LabModule }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current!; const gz = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return; gz.disconnect(); const x = c.getContext('2d')!, w = c.width = 640, h = c.height = 384;
      try { const d = deneyler.get(m.id), y = diyaloglar.get(m.id), z = cumleler.get(m.id)?.tur[0].s[0]; if (d?.uc) return ucCiz(x, w, h, m.id); x.setTransform(w / 1000, 0, 0, h / 600, 0, 0); const k = new Kalem(x, .64);
        if (d) { x.fillStyle = '#eef1f3'; x.fillRect(0, 0, 1000, 600); const g = { ...baslangic(d), ...d.gorev[0].kur?.g, ...d.gorev[0].coz.g }, s = (d.gorev[0].kur?.s ?? d.ilk)?.(); d.ciz!({ k, g, s, o: d.hesap(g, s), t: 2.3 }); } else if (y) y.simge({ k, i: 1, n: 4, t: .4, tamam: false }); else if (z) trenCiz(k, z, z.soz.map((s) => s[0]), true, 0, m.id === 'dil-ar-cumle'); else cizimler[m.id]?.(k);
      } catch { /* resim süstür, kart çalışmaya devam eder */ }
    }, { rootMargin: '300px' }); gz.observe(c); return () => gz.disconnect();
  }, [m]);
  return <canvas ref={cv} className="resim" aria-hidden="true" />;
}
