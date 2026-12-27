import type { StudentAttemptLog } from '../types';
import type { Veri, Sinif } from './depo';
import { modul } from './moduller';

export const kararAdi = { dogrulanmis: 'Doğrulanmış', tekrar_gerekli: 'Tekrar gerekli', sans_suphesi: 'Şans şüphesi', basarisiz: 'Hedefe ulaşmadı' } as const;
const kac = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ort = (x: number[]) => (x.length ? Math.round(x.reduce((a, b) => a + b, 0) / x.length) : null);

export interface SinifOzet {
  satirlar: { ad: string; deneme: number; dogrulanmis: number; ort: number | null; kritik: number; sure_dk: number; supheli: number }[];
  hatalar: { kod: string; ad: string; ogrenci: number; adet: number }[];
  moduller: { id: string; ad: string; deneme: number; ort: number | null; dogrulanmis: number }[];
}
export function sinifOzeti(v: Veri, s: Sinif): SinifOzet {
  const og = v.kullanicilar.filter((u) => u.sinif_id === s.id && u.rol === 'ogrenci');
  const d = v.denemeler.filter((a) => a.bitis && og.some((o) => o.id === a.ogrenci_id));
  const h = new Map<string, { ad: string; o: Set<string>; n: number }>();
  d.forEach((a) => a.olaylar.forEach((e) => { const x = h.get(e.kod) ?? { ad: e.ad, o: new Set(), n: 0 }; x.o.add(a.ogrenci_id); x.n++; h.set(e.kod, x); }));
  const kaz = (a: StudentAttemptLog[]) => new Set(a.filter((x) => x.sans.karar === 'dogrulanmis').map((x) => x.modul_id)).size;
  return {
    satirlar: og.map((o) => { const a = d.filter((x) => x.ogrenci_id === o.id); return { ad: o.ad, deneme: a.length, dogrulanmis: kaz(a), ort: ort(a.map((x) => x.puan)), kritik: a.reduce((t, x) => t + x.olaylar.filter((e) => e.siddet === 'kritik').length, 0), sure_dk: Math.round(a.reduce((t, x) => t + x.sure_s, 0) / 60), supheli: a.filter((x) => x.sans.karar === 'sans_suphesi').length }; }),
    hatalar: [...h].map(([kod, x]) => ({ kod, ad: x.ad, ogrenci: x.o.size, adet: x.n })).sort((a, b) => b.ogrenci - a.ogrenci || b.adet - a.adet),
    moduller: [...new Set(d.map((a) => a.modul_id))].map((id) => { const a = d.filter((x) => x.modul_id === id); return { id, ad: modul(id)?.ad ?? id, deneme: a.length, ort: ort(a.map((x) => x.puan)), dogrulanmis: new Set(a.filter((x) => x.sans.karar === 'dogrulanmis').map((x) => x.ogrenci_id)).size }; }),
  };
}
const tablo = (b: string[], s: (string | number | null)[][]) => `<table><thead><tr>${b.map((x) => `<th>${kac(x)}</th>`).join('')}</tr></thead><tbody>${s.map((r) => `<tr>${r.map((x) => `<td>${kac(x ?? '–')}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const sayfa = (baslik: string, govde: string) => `<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><title>${kac(baslik)}</title><style>body{font:15px/1.5 system-ui,sans-serif;margin:32px auto;max-width:960px;padding:0 20px;color:#14181d}h1{font-size:26px;margin:0}h2{font-size:18px;margin:28px 0 8px}table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:7px 9px;border-bottom:1px solid #ccd2d8;vertical-align:top}th{background:#ffd21f}@media print{body{margin:0}}</style><h1>${kac(baslik)}</h1>${govde}</html>`;

export function sinifRaporu(v: Veri, s: Sinif): string {
  const o = sinifOzeti(v, s);
  return sayfa(`${s.ad} sınıf raporu`, `<p>${kac(v.ayar.okul || 'INNOLAB')} · ${new Date().toLocaleString('tr-TR')}</p>
<h2>Öğrenciler</h2>${tablo(['Öğrenci', 'Deneme', 'Doğrulanmış modül', 'Ortalama puan', 'Kritik olay', 'Şans şüphesi', 'Süre (dk)'], o.satirlar.map((x) => [x.ad, x.deneme, x.dogrulanmis, x.ort, x.kritik, x.supheli, x.sure_dk]))}
<h2>Modüller</h2>${o.moduller.length ? tablo(['Modül', 'Deneme', 'Ortalama puan', 'Doğrulanmış öğrenci'], o.moduller.map((x) => [x.ad, x.deneme, x.ort, x.dogrulanmis])) : '<p>Tamamlanan deneme yok.</p>'}
<h2>Sık görülen hatalar</h2>${o.hatalar.length ? tablo(['Kod', 'Olay', 'Öğrenci', 'Tekrar'], o.hatalar.map((x) => [x.kod, x.ad, x.ogrenci, x.adet])) : '<p>Kayıtlı olay yok.</p>'}
<p>Doğrulanmış: hedefe iki kez ulaşıldı ve şans indeksi 50’nin altında.</p>`);
}
/** Elektronik tabloda formül olarak çalışabilecek hücreler etkisizleştirilir. */
const csvHucre = (x: unknown) => { let s = String(x ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
export function sinifCsv(v: Veri, s: Sinif): string {
  const og = new Map(v.kullanicilar.filter((u) => u.sinif_id === s.id).map((u) => [u.id, u.ad]));
  const sat = v.denemeler.filter((a) => a.bitis && og.has(a.ogrenci_id)).map((a) => [og.get(a.ogrenci_id), modul(a.modul_id)?.ad, a.bitis, a.puan, a.hedef_basarildi ? 'evet' : 'hayır', a.basarili_tekrar, a.sans.indeks, kararAdi[a.sans.karar], a.sure_s, a.olaylar.map((e) => e.kod).join(' ')]);
  return '\ufeff' + [['Öğrenci', 'Modül', 'Bitiş', 'Puan', 'Hedef', 'Başarılı tekrar', 'Şans indeksi', 'Karar', 'Süre (s)', 'Olay kodları'], ...sat].map((r) => r.map(csvHucre).join(';')).join('\r\n');
}
export function ogrenciRaporu(a: StudentAttemptLog, ad: string): string {
  const m = modul(a.modul_id)!;
  return sayfa(`Lab raporu: ${m.ad}`, `<p>${kac(ad)} · ${new Date(a.bitis ?? a.baslangic).toLocaleString('tr-TR')} · ${Math.round(a.sure_s / 60)} dk</p><h2>Puan: ${a.puan}/100 (${kararAdi[a.sans.karar]})</h2>${tablo(['Ölçüt', 'Puan', 'Gerekçe'], a.puan_kalemleri.map((k) => [k.olcut, `${k.puan}/${k.tavan}`, k.gerekce]))}
<h2>Kazanımlar</h2><ul>${m.kazanimlar.map((k) => `<li>${kac(k.kod ?? 'Kod doğrulanmalı')}: ${kac(k.metin)}</li>`).join('')}</ul><h2>Olaylar</h2>${a.olaylar.length ? tablo(['Süre (s)', 'Kod', 'Olay', 'Neden'], a.olaylar.map((e) => [e.t_s.toFixed(0), e.kod, e.ad, e.debrief.neden])) : '<p>Olay oluşmadı.</p>'}
<h2>Hamleler</h2>${tablo(['Süre (s)', 'İşlem'], a.hamleler.map((h) => [(h.t_ms / 1000).toFixed(0), h.ayrinti]))}<h2>Öneri</h2><ul>${a.telafi.map((t) => `<li>${kac(t)}</li>`).join('')}</ul><p>${kac(m.gercek_fark)}</p>`);
}
export async function indir(ad: string, icerik: string, tur: string): Promise<boolean> {
  const c = (window as any).claude;
  if (c?.use) { const d = await c.use('downloads'); if (!d) return false; await d.save({ filename: ad, data: new Blob([icerik], { type: tur }) }); return true; }
  const u = URL.createObjectURL(new Blob([icerik], { type: tur }));
  const a = document.createElement('a'); a.href = u; a.download = ad; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000);
  return true;
}
