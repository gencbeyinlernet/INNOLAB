import type { LabModule, StudentAttemptLog } from '../types';
import { al } from './depo';
export interface Baglam { modul: LabModule | null; deneme: StudentAttemptLog | null; duzey: number | null; ogretmen: boolean; anlik: string }
export type Kaynak = 'claude' | 'kopru' | 'kural';
const TEHLIKE = /(patlay[ıi]c|bomba|el yap[ıi]m[ıi]|zehirli gaz|mühimmat|silah yap|nitro|sinir gaz)/i;

/** YZ'ye yalnız modül bağlamı ve telemetri özeti gider; ad, sınıf adı ve okul gönderilmez. */
export function sistemMetni(b: Baglam): string {
  const m = b.modul;
  return `Sen INNOLAB sanal laboratuvarının koçu Sağduyu'sun. Bu sohbette konu deney, simülasyon ve güvenliktir. Türkçe, kısa (en çok 5 cümle) ve net konuş. ${b.ogretmen ? 'Muhatabın öğretmen: etkinlik ve değerlendirme önerebilirsin.' : `Muhatabın ${b.duzey ?? 'ortaokul-lise'}. sınıf öğrencisi. Cevabı doğrudan verme; ipucu ver ve bir yönlendirici soru sor.`}
Asla gerçek tehlikeli madde, oran, tarif veya gerçek ortamda uygulanacak riskli işlem yazma. Sayı uydurma: yalnız aşağıdaki verileri kullan.
${m ? `Modül: ${m.ad}. Konu: ${m.konu}. Hedef: ${m.hedef}. Kazanım: ${m.kazanimlar.map((k) => `${k.kod} ${k.metin}`).join('; ')}. Arıza türleri: ${m.failure_modes.map((f) => `${f.kod} ${f.ad} (${f.tetik})`).join('; ')}.` : 'Şu an açık modül yok.'}
Anlık durum: ${b.anlik || 'yok'}. Son olaylar: ${b.deneme?.olaylar.slice(-4).map((o) => `${o.kod} ${o.ad}`).join(', ') || 'yok'}.`;
}
/** Çevrimdışı koç: son olaya, adıma ve modül içeriğine bakan deterministik kurallar. */
export function kuralKocu(soru: string, b: Baglam): string {
  if (TEHLIKE.test(soru)) return 'Bu konuda gerçek tarif veremem. Tepkimelerin neden tehlikeli olduğunu sanal modülde güvenle inceleyebilirsin.';
  const m = b.modul;
  if (!m) return 'Bir modül aç, telemetrine bakarak yardım edeyim. Lise için "Ekzotermik tepkime", ortaokul için "Robot programlama" iyi başlangıçtır.';
  const s = soru.toLocaleLowerCase('tr');
  const son = b.deneme?.olaylar[b.deneme.olaylar.length - 1];
  if (/g[üu]venlik|isg|kkd|eldiven|gözlük/.test(s)) return m.kkd.filter((x) => x.gerekli).map((x) => `• ${x.ad}: ${x.neden}`).join('\n');
  if (/hedef|görev|ne yap/.test(s)) return `Hedef: ${m.hedef}.\nSıradaki adımlar:\n${m.gorevler.map((g) => '• ' + g).join('\n')}`;
  if (son && /neden|niye|hata|alarm|oldu|düzelt|yard[ıi]m|ipucu|nas[ıi]l/.test(s)) return `Son olay ${son.kod}: ${son.ad}.\n${son.debrief.mekanizma}\nSence bunu en çok hangi değişken etkiledi? Yalnız onu değiştirip grafiği izle.`;
  const f = m.failure_modes.find((x) => s.includes(x.kod.toLocaleLowerCase('tr')) || x.ad.toLocaleLowerCase('tr').split(' ').some((w) => w.length > 4 && s.includes(w)));
  if (f) return `${f.ad} (${f.kod}): ${f.tetik}. Mekanizma: ${f.mekanizma}. Bunu önlemek için hangi değeri izlemelisin?`;
  if (/kazan[ıi]m|müfredat|sınıf/.test(s)) return m.kazanimlar.map((k) => `${k.kod ?? 'Kod doğrulanmalı'}: ${k.metin}`).join('\n');
  return `${m.ozet}\nİpucu: tek seferde tek değişken değiştir. ${m.hipotez.soru} Bu soruyu grafikle sınayabilir misin?`;
}
export interface Mesaj { role: 'user' | 'assistant'; content: string }
/** ".php" adresi Gemini vekili biçimini, diğerleri Sağduyu biçimini ({messages} -> {text}) kullanır. */
async function kopru(url: string, soru: string, b: Baglam, gecmis: Mesaj[], signal?: AbortSignal): Promise<string> {
  const gemini = /\.php(\?|$)/.test(url);
  const mesajlar = [...gecmis, { role: 'user' as const, content: soru }];
  const govde = gemini
    ? { model: 'gemini-3.5-flash-lite', body: { contents: mesajlar.map((m) => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] })), systemInstruction: { parts: [{ text: sistemMetni(b) }] }, generationConfig: { temperature: 0.4, maxOutputTokens: 800 } } }
    : { messages: mesajlar.map((m, i) => (i ? m : { ...m, content: `${sistemMetni(b)}\n\nSoru: ${m.content}` })), age: '1014' };
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal, body: JSON.stringify(govde) });
  const d = await r.json();
  const t = gemini ? (d?.result?.candidates?.[0]?.content?.parts ?? []).filter((p: any) => !p.thought && typeof p.text === 'string').map((p: any) => p.text).join('').trim() : typeof d?.text === 'string' ? d.text.trim() : '';
  if (!r.ok || !t) throw new Error(`Yapay zekâ sunucusu yanıt vermedi (${r.status})`);
  return t;
}
export async function sor(soru: string, b: Baglam, gecmis: Mesaj[] = [], ilerleme?: (t: string) => void): Promise<{ metin: string; kaynak: Kaynak; not?: string }> {
  if (TEHLIKE.test(soru)) return { metin: kuralKocu(soru, b), kaynak: 'kural' };
  const a = al().ayar;
  let not: string | undefined;
  if (a.kopru_acik && a.kopru) {
    const c = new AbortController(); const z = setTimeout(() => c.abort(), 25000);
    try { return { metin: await kopru(a.kopru, soru, b, gecmis, c.signal), kaynak: 'kopru' }; } catch { not = 'Yapay zekâ sunucusuna ulaşılamadı, yerel koç yanıtladı.'; } finally { clearTimeout(z); }
  }
  const cl = (window as any).claude;
  if (cl?.use) {
    try { const s = await Promise.race([cl.use('sample'), new Promise((r) => setTimeout(() => r(null), 5000))]) as any;
      if (s) { const y = await s(`${sistemMetni(b)}\n\nSoru: ${soru}`, { cache: false, onText: (x: { text: string }) => ilerleme?.(x.text) }); return { metin: y.text, kaynak: 'claude' }; }
    } catch { not = 'Yapay zekâ şu an yanıt vermedi, yerel koç yanıtladı.'; }
  }
  return { metin: kuralKocu(soru, b), kaynak: 'kural', not };
}
export const kopruDene = (url: string) => kopru(url, 'Yalnızca "hazır" yaz.', { modul: null, deneme: null, duzey: null, ogretmen: true, anlik: '' }, []);
