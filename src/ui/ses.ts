let ac: AudioContext | null = null, calan: AudioNode[] = [];
/** Kısık (en çok 0,2) ses üretir. kirp > 1 ise dalga tepesi kesilir. */
export function cal({ hz, ardil, kazanc = 1, kirp = 1 }: { hz: number[]; ardil?: boolean; kazanc?: number; kirp?: number }) {
  try { ac ??= new AudioContext(); } catch { return; }
  void ac.resume(); calan.forEach((x) => { try { (x as OscillatorNode).stop(); } catch { /* bitmiş */ } }); calan = [];
  const t = ac.currentTime + .03, cik = ac.createGain(); cik.gain.value = .2 * Math.min(1, Math.max(0, kazanc)); cik.connect(ac.destination);
  const w = ac.createWaveShaper(); w.curve = Float32Array.from({ length: 2049 }, (_, i) => { const x = (i / 1024 - 1) * kirp; return Math.max(-1, Math.min(1, x)); }); w.connect(cik);
  hz.forEach((f, i) => { if (f < 20 || f > 20000) return; const o = ac!.createOscillator(), z = ac!.createGain(), b = t + (ardil ? i * .6 : 0), s = ardil ? .55 : 1.4; o.frequency.value = f; z.gain.setValueAtTime(0, b); z.gain.linearRampToValueAtTime(1 / (ardil ? 1 : hz.length), b + .02); z.gain.setValueAtTime(1 / (ardil ? 1 : hz.length), b + s - .08); z.gain.linearRampToValueAtTime(0, b + s); o.connect(z).connect(w); o.start(b); o.stop(b + s + .02); calan.push(o); });
}
export function oku(metin: string, dil: string): Promise<boolean> {
  const s = window.speechSynthesis; if (!s) return Promise.resolve(false);
  s.cancel(); const u = new SpeechSynthesisUtterance(metin.replace(/[«»]/g, '')); u.lang = dil; u.rate = .92; const v = s.getVoices().find((x) => x.lang.replace('_', '-').toLowerCase().startsWith(dil.slice(0, 2))); if (v) u.voice = v;
  if (s.getVoices().length && !v) return Promise.resolve(false);
  s.speak(u); return Promise.resolve(true);
}
const Tanima = () => (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;
export const tanimaVar = () => !!Tanima();
export function dinle(dil: string): Promise<string> { return new Promise((tamam, hata) => { const r = new (Tanima())(); r.lang = dil; r.maxAlternatives = 1; let s = ''; r.onresult = (e: any) => { s = e.results[0][0].transcript; }; r.onerror = (e: any) => hata(new Error(e.error)); r.onend = () => (s ? tamam(s) : hata(new Error('no-speech'))); r.start(); }); }
/** Harf düzeyinde benzerlik, 0-100 (Levenshtein) */
export function benzerlik(a: string, b: string) { const n = (s: string) => [...s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim()]; const x = n(a), y = n(b); let p = y.map((_, i) => i + 1); p.unshift(0); for (let i = 1; i <= x.length; i++) { const c = [i]; for (let j = 1; j <= y.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); p = c; } return Math.round(100 * (1 - p[y.length] / Math.max(1, x.length, y.length))); }
