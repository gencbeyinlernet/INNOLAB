/** INNOLAB veri sözleşmesi. JSON karşılığı: schemas/ai-lab.schema.json */
export type Kademe = 'ortaokul' | 'anadolu_lisesi' | 'mtal';
export type Alan = 'kimya' | 'fizik' | 'biyoloji' | 'motor_otomotiv' | 'elektrik_elektronik' | 'robotik_mcu' | 'yazilim_ag' | 'isg_ortak'
  | 'matematik' | 'astronomi' | 'cografya' | 'tarih' | 'felsefe' | 'dil' | 'deger' | 'sanat' | 'muzik' | 'spor' | 'tasarim' | 'uretim' | 'gida_tarim' | 'saglik' | 'ulasim';
export type RiskSeviyesi = 'dusuk' | 'orta' | 'yuksek' | 'kritik_can_guvenligi';
export type SimulasyonTipi = 'deterministik_model' | 'hibrit_ai_senaryo' | 'durum_makinesi_prosedur';
export type OlcmeModu = 'parametrik_hedef' | 'ariza_izolasyonu' | 'isg_uyum';
export type Faz = 'isg' | 'hipotez' | 'simulasyon' | 'rapor';
export type Durum = 'hazir' | 'calisiyor' | 'telemetry_spike' | 'safe_containment' | 'soguma_kilidi' | 'tamamlandi';
export type Siddet = 'bilgi' | 'uyari' | 'alarm' | 'kritik';
export type Aksiyon = 'uyar' | 'e_stop' | 'ceker_ocak_maks' | 'koruma_durdurma' | 'hasar_kaydi';

export interface Degisken {
  id: string; ad: string; birim: string; min: number; max: number; adim: number; varsayilan: number;
  /** Seçmeli değişkende 0, 1, 2… değerlerinin etiketleri */
  secenekler?: string[];
}
export interface Kazanim {
  program: string; kod: string | null; metin: string;
  /** dogrulanmali: resmî metinle henüz eşleştirilmedi. */
  durum: 'resmi_dogrulandi' | 'dogrulanmali'; kaynak?: string;
}
export interface FailureMode { kod: string; ad: string; tetik: string; mekanizma: string }
export interface KkdSecenek { id: string; ad: string; gerekli: boolean; neden: string }
export interface Soru { id: string; soru: string; secenekler: string[]; dogru: number; aciklama: string }
export interface Senaryo { id: string; ad: string; aciklama: string; degerler: Record<string, number> }

export interface LabModule {
  id: string; surum: string; ad: string; ozet: string;
  kademe: Kademe[]; siniflar: number[]; ders: string; /** src/data/dersler.ts kimlikleri; ilki ana derstir */ dersler: string[]; unite: string; konu: string;
  alan: Alan; risk_seviyesi: RiskSeviyesi; simulasyon_tipi: SimulasyonTipi; olcme_modu: OlcmeModu;
  gorunum: 'canli' | 'devre' | 'hucre' | 'montaj' | 'robot' | 'deney' | 'diyalog' | 'cumle';
  sure_dk: number; araclar: string[]; kaynak_dosya_kalemleri: string[];
  kazanimlar: Kazanim[]; degiskenler: Degisken[]; failure_modes: FailureMode[];
  kkd: KkdSecenek[]; gorevler: string[]; hedef: string;
  hipotez: Soru; kavram_sorulari: Soru[]; senaryolar: Senaryo[];
  gercek_fark: string; varsayimlar: string[];
}

export interface Debrief { neden: string; mekanizma: string; dogru_sira: string[] }
export interface SafetyRule {
  id: string; modul_id: string; kanal: string; op: '>=' | '<='; esik: number; birim: string;
  /** Eşik bu süre (simülasyon saniyesi) kesintisiz aşılırsa tetiklenir */
  sure_s: number;
  /** Kanal bu değere dönünce kural yeniden kurulur (histerezis) */
  geri_donus: number;
  siddet: Siddet; aksiyon: Aksiyon; kod: string; ad: string; debrief: Debrief;
  /** Kuralın değerlendirilmesi için gereken ek kanal koşulu */
  kosul?: { kanal: string; op: '>=' | '<='; esik: number };
}
export interface TelemetryFrame { t_s: number; durum: Durum; kanallar: Record<string, number>; girdiler: Record<string, number> }
export interface FailureEvent {
  id: string; t_s: number; kural_id: string; kod: string; ad: string; siddet: Siddet; aksiyon: Aksiyon;
  kanal: string; deger: number; esik: number; birim: string; debrief: Debrief;
}
export interface SimulationState {
  modul_id: string; durum: Durum; t_s: number; girdiler: Record<string, number>; ic: Record<string, number>;
  olaylar: FailureEvent[]; kural_sayaclari: Record<string, number>; kilitli_kurallar: string[]; kilit_baslangic_s: number | null;
}

export type Eylem = 'faz' | 'kkd_yanlis' | 'degisken' | 'baslat' | 'e_stop' | 'sifirla' | 'geri_al' | 'debrief_okundu' | 'adim_dogru' | 'adim_yanlis' | 'ipucu' | 'tekrar';
export interface AttemptAction { t_ms: number; eylem: Eylem; ayrinti: string }
export interface PuanKalemi { olcut: string; puan: number; tavan: number; gerekce: string }
export interface StudentAttemptLog {
  id: string; ogrenci_id: string; modul_id: string; modul_surum: string; gorev_id: string | null; senaryo_id: string | null;
  baslangic: string; bitis: string | null; sure_s: number;
  hipotez: { secim: number; dogru: boolean; gerekce: string } | null;
  hamleler: AttemptAction[]; olaylar: FailureEvent[]; telemetri: TelemetryFrame[];
  hedef_basarildi: boolean; basarili_tekrar: number;
  kavram: { dogru: number; toplam: number };
  puan: number; puan_kalemleri: PuanKalemi[];
  sans: { indeks: number; karar: 'dogrulanmis' | 'tekrar_gerekli' | 'sans_suphesi' | 'basarisiz'; nedenler: string[] };
  telafi: string[];
}
