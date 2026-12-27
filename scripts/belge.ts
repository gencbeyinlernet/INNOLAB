/** Matris ve kural tablolarını kodun kullandığı veriden üretir; belge ile yazılım ayrışmaz. */
import { writeFileSync } from 'node:fs';
import { moduller } from '../src/data/moduller';
import { kimyaModeli } from '../src/engine/kimya';
import { motorModeli } from '../src/engine/motor';
import { lipoModeli } from '../src/engine/lipo';
const tab = (b: string[], s: string[][]) => [b, b.map(() => '---'), ...s].map((x) => `| ${x.map((y) => y.replace(/\|/g, '/')).join(' | ')} |`).join('\n');
const RISK: Record<string, string> = { dusuk: 'Düşük', orta: 'Orta', yuksek: 'Yüksek', kritik_can_guvenligi: 'Kritik, can güvenliği' };
const KAD: Record<string, string> = { ortaokul: 'Ortaokul', anadolu_lisesi: 'Lise', mtal: 'MTAL' };
writeFileSync('docs/1-mufredat-risk-matrisi.md', `# Müfredat ve risk matrisi

Bu dosya \`npm run build:docs\` ile \`src/data/moduller.ts\` verisinden üretilir.

[VARSAYIM: Yüklenen atolye.zip bir müfredat değil, donanım kataloğudur. Modüller proje tanımından, kazanımlar resmî MEB programlarından alındı.]

${tab(['Modül', 'Kademe ve sınıf', 'Risk', 'Simülasyon', 'Hedef'], moduller.map((m) => [`${m.ad} (\`${m.id}\`)`, `${m.kademe.map((k) => KAD[k]).join(', ')}; ${m.siniflar.join(', ')}`, RISK[m.risk_seviyesi], `\`${m.simulasyon_tipi}\`, \`${m.olcme_modu}\``, m.hedef]))}

${moduller.map((m) => `## ${m.ad}

**Kazanımlar**

${m.kazanimlar.map((k) => `- ${k.kod ?? '[VARSAYIM: kod doğrulanmalı]'} (${k.program}): ${k.metin}${k.kaynak ? ` [Kaynak](${k.kaynak})` : ''}`).join('\n')}

**Değişkenler**

${m.degiskenler.length ? tab(['Değişken', 'Aralık', 'Adım', 'Birim'], m.degiskenler.map((d) => [d.ad, d.secenekler ? d.secenekler.join(' / ') : `${d.min} – ${d.max}`, d.secenekler ? '-' : String(d.adim), d.birim || '-'])) : 'Öğrencinin yazdığı blok programı.'}

**Arıza türleri**

${tab(['Kod', 'Arıza', 'Tetik', 'Mekanizma'], m.failure_modes.map((f) => [f.kod, f.ad, f.tetik, f.mekanizma]))}

**Gerçekten farkı:** ${m.gercek_fark}
${m.varsayimlar.length ? '\n' + m.varsayimlar.map((v) => `- ${v}`).join('\n') + '\n' : ''}`).join('\n')}`);
const AKS: Record<string, string> = { uyar: 'Uyar, çalışmaya devam et', e_stop: 'E-Stop', ceker_ocak_maks: 'E-Stop, çeker ocak %100, camı indir', koruma_durdurma: 'Koruma durdurması', hasar_kaydi: 'Hasar kaydı ve durdurma' };
writeFileSync('docs/3-guvenlik-telemetri.md', `# Güvenlik ve telemetri motoru

Kural tabloları \`npm run build:docs\` ile koddan üretilir. Eşikler sanal modele özeldir, gerçek laboratuvar talimatı değildir.

## Akış

1. Fizik modeli sabit adımla hesaplar. Rastgele sayı ve yapay zekâ kullanılmaz.
2. Her kural eşik, bekleme süresi, ek koşul ve geri dönüş değeriyle sınanır.
3. Uyarıda durum \`telemetry_spike\` olur, deney sürer ve grafik kırmızı çerçeve alır.
4. Kritik olayda durum \`safe_containment\` olur. 5 s sonra \`soguma_kilidi\` başlar.
5. Öğrenci neden, mekanizma ve doğru sırayı okur. Koşullar sağlanmadan kilit açılmaz.

${[['Kimya: ekzotermik kaçak', kimyaModeli], ['Motor: yağsız çalışma ve soğutma kaybı', motorModeli], ['LiPo batarya', lipoModeli]].map(([ad, m]: any) => `## ${ad}

${tab(['Kod', 'Olay', 'Koşul', 'Süre', 'Yeniden kurulma', 'Tepki'], m.kurallar.map((r: any) => [r.kod, r.ad, `${r.kanal} ${r.op} ${r.esik} ${r.birim}${r.kosul ? ` ve ${r.kosul.kanal} ${r.kosul.op} ${r.kosul.esik}` : ''}`, `${r.sure_s} s`, `${r.geri_donus} ${r.birim}`, AKS[r.aksiyon] ?? r.aksiyon]))}

**Kilit:** ${m.kilit.aciklama}.
`).join('\n')}
## Motorda LOTO sırası

Kontağı kapat, anahtarı al, kilitle ve etiketle, marşa basarak enerjinin kesildiğini doğrula. Sıra yanlışsa adım kabul edilmez ve günlüğe yazılır.
`);
