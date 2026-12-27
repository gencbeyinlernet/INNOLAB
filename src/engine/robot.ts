/** Blok program yorumlayıcısı ve 2B ızgara robotu. */
export type Blok =
  | { id: string; tip: 'ileri' | 'sol' | 'sag' }
  | { id: string; tip: 'tekrar'; n: number; ic: Blok[] }
  | { id: string; tip: 'hedefe_kadar'; ic: Blok[] }
  | { id: string; tip: 'eger_engel'; ic: Blok[]; degilse: Blok[] };
export interface Harita { id: string; ad: string; aciklama: string; w: number; h: number; duvar: string[]; bas: [number, number, number]; hedef: [number, number]; blokSiniri: number }
export interface Kare { x: number; y: number; yon: number; blok: string; mesafe_cm: number }
export interface Sonuc { izler: Kare[]; son: 'hedef' | 'carpma' | 'pil_bitti' | 'program_bitti' }
export const PIL = 120;
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];

export const haritalar: Harita[] = [
  { id: 'h1', ad: 'Düz koridor', aciklama: 'Hedefe en çok 3 blokla ulaş. İpucu: tekrarla bloğu.', w: 7, h: 5, duvar: ['0,1', '1,1', '2,1', '3,1', '4,1', '5,1', '0,3', '1,3', '2,3', '3,3', '4,3', '5,3'], bas: [0, 2, 1], hedef: [6, 2], blokSiniri: 3 },
  { id: 'h2', ad: 'Merdiven', aciklama: 'Tekrarlanan deseni bul. En çok 5 blok kullan.', w: 7, h: 6, duvar: ['0,3', '1,2', '2,1', '3,0', '1,5', '2,4', '3,3', '4,2'], bas: [0, 5, 0], hedef: [4, 1], blokSiniri: 5 },
  { id: 'h3', ad: 'Sensörlü labirent', aciklama: 'Uzaklık sensörünü kullan: önü kapalıysa dön, değilse ilerle.', w: 7, h: 6, duvar: ['1,1', '2,1', '3,1', '4,1', '5,1', '1,2', '5,2', '1,3', '5,3', '1,4', '2,4', '3,4', '4,4', '5,4'], bas: [0, 5, 0], hedef: [6, 5], blokSiniri: 5 },
  { id: 'h4', ad: 'Doğrulama: ters labirent', aciklama: 'Aynı fikir, farklı yön. Programını yeni haritaya uyarla.', w: 7, h: 6, duvar: ['1,1', '2,1', '3,1', '4,1', '5,1', '1,2', '5,2', '1,3', '5,3', '1,4', '2,4', '3,4', '4,4', '5,4'], bas: [6, 5, 0], hedef: [0, 5], blokSiniri: 5 },
];

const kapali = (h: Harita, x: number, y: number) => x < 0 || y < 0 || x >= h.w || y >= h.h || h.duvar.includes(`${x},${y}`);
/** Ultrasonik sensör: önündeki engele uzaklık (her kare 20 cm) */
export function sensor(h: Harita, x: number, y: number, yon: number): number {
  let d = 0;
  while (!kapali(h, x + DX[yon] * (d + 1), y + DY[yon] * (d + 1))) d++;
  return d * 20 + 5;
}
export function calistir(h: Harita, prog: Blok[]): Sonuc {
  let [x, y, yon] = h.bas;
  let pil = PIL;
  const izler: Kare[] = [{ x, y, yon, blok: '', mesafe_cm: sensor(h, x, y, yon) }];
  const hedefte = () => x === h.hedef[0] && y === h.hedef[1];
  class Dur extends Error { constructor(public s: Sonuc['son']) { super(s); } }
  const kaydet = (blok: string) => izler.push({ x, y, yon, blok, mesafe_cm: sensor(h, x, y, yon) });
  const yurut = (bl: Blok[]) => {
    for (const b of bl) {
      if (--pil < 0) throw new Dur('pil_bitti');
      switch (b.tip) {
        case 'ileri': {
          const nx = x + DX[yon], ny = y + DY[yon];
          if (kapali(h, nx, ny)) { kaydet(b.id); throw new Dur('carpma'); }
          x = nx; y = ny; kaydet(b.id);
          if (hedefte()) throw new Dur('hedef');
          break;
        }
        case 'sol': yon = (yon + 3) % 4; kaydet(b.id); break;
        case 'sag': yon = (yon + 1) % 4; kaydet(b.id); break;
        case 'tekrar': for (let i = 0; i < b.n; i++) yurut(b.ic); break;
        case 'hedefe_kadar': while (!hedefte()) { if (--pil < 0) throw new Dur('pil_bitti'); yurut(b.ic); } break;
        case 'eger_engel': yurut(sensor(h, x, y, yon) < 20 ? b.ic : b.degilse); break;
      }
    }
  };
  try { yurut(prog); } catch (e) { if (e instanceof Dur) return { izler, son: e.s }; throw e; }
  return { izler, son: 'program_bitti' };
}
export const blokSay = (p: Blok[]): number => p.reduce((t, b) => t + 1 + ('ic' in b ? blokSay(b.ic) : 0) + (b.tip === 'eger_engel' ? blokSay(b.degilse) : 0), 0);

export function pythonKodu(p: Blok[], g = 0): string {
  const s = '    '.repeat(g);
  if (!p.length) return s + 'pass';
  return p.map((b) => {
    switch (b.tip) {
      case 'ileri': return s + 'robot.ileri()';
      case 'sol': return s + 'robot.sola_don()';
      case 'sag': return s + 'robot.saga_don()';
      case 'tekrar': return `${s}for i in range(${b.n}):\n${pythonKodu(b.ic, g + 1)}`;
      case 'hedefe_kadar': return `${s}while not robot.hedefte():\n${pythonKodu(b.ic, g + 1)}`;
      case 'eger_engel': return `${s}if robot.mesafe_cm() < 20:\n${pythonKodu(b.ic, g + 1)}` + (b.degilse.length ? `\n${s}else:\n${pythonKodu(b.degilse, g + 1)}` : '');
    }
  }).join('\n');
}
