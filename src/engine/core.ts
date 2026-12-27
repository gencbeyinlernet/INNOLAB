import type { FailureEvent, SafetyRule, SimulationState, TelemetryFrame, Durum } from '../types';

/** Bir canlı modülün saf (yan etkisiz, rastgelelik içermeyen) hesap modeli. */
export interface LiveModel<S = any> {
  modul_id: string;
  /** Sabit entegrasyon adımı, simülasyon saniyesi */
  dt: number;
  baslat(g: Record<string, number>): S;
  /** aktif=false: E-Stop / koruma sonrası güvenli durum */
  adim(s: S, g: Record<string, number>, dt: number, aktif: boolean): S;
  kanallar(s: S, g: Record<string, number>): Record<string, number>;
  kurallar: SafetyRule[];
  hedef(k: Record<string, number>, olaylar: FailureEvent[]): boolean;
  /** Hedef koşulu bu süre (sim. sn) kesintisiz tutulmalı */
  hedef_sure_s: number;
  /** Kilidi açmak için gereken ölçülebilir koşul */
  kilit: { aciklama: string; en_az_s: number; saglandi(k: Record<string, number>): boolean };
}

const kars = (v: number, op: '>=' | '<=', e: number) => (op === '>=' ? v >= e : v <= e);

export function yeniDurum(m: LiveModel, g: Record<string, number>): SimulationState {
  return { modul_id: m.modul_id, durum: 'hazir', t_s: 0, girdiler: { ...g }, ic: m.baslat(g), olaylar: [], kural_sayaclari: {}, kilitli_kurallar: [], kilit_baslangic_s: null };
}

export const aktifMi = (d: Durum) => d === 'calisiyor' || d === 'telemetry_spike';

/** Tek sabit adım: fizik -> kural değerlendirme -> durum geçişi. */
export function ilerle(m: LiveModel, st: SimulationState): SimulationState {
  if (st.durum === 'hazir' || st.durum === 'tamamlandi') return st;
  const aktif = aktifMi(st.durum);
  const ic = m.adim(st.ic, st.girdiler, m.dt, aktif);
  const t = st.t_s + m.dt;
  const k = m.kanallar(ic, st.girdiler);
  const say = { ...st.kural_sayaclari };
  let kilitli = st.kilitli_kurallar;
  const yeni: FailureEvent[] = [];
  let durum: Durum = st.durum;
  let kilitT = st.kilit_baslangic_s;

  for (const r of m.kurallar) {
    const v = k[r.kanal];
    const kosulOk = !r.kosul || kars(k[r.kosul.kanal], r.kosul.op, r.kosul.esik);
    const asildi = kosulOk && kars(v, r.op, r.esik);
    if (kilitli.includes(r.id)) {
      const dondu = r.op === '>=' ? v <= r.geri_donus : v >= r.geri_donus;
      if (dondu) kilitli = kilitli.filter((x) => x !== r.id);
      continue;
    }
    // Güvenli duruma geçtikten sonra yalnızca hasar kayıtları izlenir; düşen değerler yeni alarm üretmez.
    if (!aktif && r.aksiyon !== 'hasar_kaydi') { say[r.id] = 0; continue; }
    say[r.id] = asildi ? (say[r.id] || 0) + m.dt : 0;
    if (asildi && say[r.id] >= r.sure_s) {
      yeni.push({ id: `${r.id}@${t.toFixed(1)}`, t_s: t, kural_id: r.id, kod: r.kod, ad: r.ad, siddet: r.siddet, aksiyon: r.aksiyon, kanal: r.kanal, deger: v, esik: r.esik, birim: r.birim, debrief: r.debrief });
      kilitli = [...kilitli, r.id];
      say[r.id] = 0;
    }
  }
  if (aktif) {
    if (yeni.some((e) => e.aksiyon !== 'uyar')) { durum = 'safe_containment'; kilitT = t; }
    else {
      const surenAlarm = m.kurallar.some((r) => kilitli.includes(r.id));
      durum = surenAlarm ? 'telemetry_spike' : 'calisiyor';
    }
  } else if (durum === 'safe_containment' && kilitT !== null && t - kilitT >= 5) durum = 'soguma_kilidi';
  return { ...st, ic, t_s: t, durum, olaylar: yeni.length ? [...st.olaylar, ...yeni] : st.olaylar, kural_sayaclari: say, kilitli_kurallar: kilitli, kilit_baslangic_s: kilitT };
}

export function eStop(st: SimulationState): SimulationState {
  return aktifMi(st.durum) ? { ...st, durum: 'safe_containment', kilit_baslangic_s: st.t_s } : st;
}

export function kilitDurumu(m: LiveModel, st: SimulationState) {
  const gecen = st.kilit_baslangic_s === null ? 0 : st.t_s - st.kilit_baslangic_s;
  const kosul = m.kilit.saglandi(m.kanallar(st.ic, st.girdiler));
  return { gecen, kalan: Math.max(0, m.kilit.en_az_s - gecen), kosul, acilabilir: kosul && gecen >= m.kilit.en_az_s };
}

export function kare(m: LiveModel, st: SimulationState): TelemetryFrame {
  return { t_s: st.t_s, durum: st.durum, kanallar: m.kanallar(st.ic, st.girdiler), girdiler: { ...st.girdiler } };
}
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
