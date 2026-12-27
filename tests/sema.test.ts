import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import Ajv from 'ajv';
import { moduller } from '../src/data/moduller';
import { ilerle, kare, yeniDurum } from '../src/engine/core';
import { kimyaModeli } from '../src/engine/kimya';
import { motorModeli } from '../src/engine/motor';
import { lipoModeli } from '../src/engine/lipo';
import { degerlendir } from '../src/engine/degerlendirme';

const sema = JSON.parse(readFileSync(new URL('../schemas/ai-lab.schema.json', import.meta.url), 'utf8'));
const ajv = new Ajv({ allErrors: true, strict: false }); ajv.addSchema(sema);
const uygun = (tip: string, veri: unknown) => { const f = ajv.getSchema(`ai-lab#/definitions/${tip}`)!; assert.ok(f, `${tip} şeması yok`); assert.ok(f(JSON.parse(JSON.stringify(veri))), `${tip}: ${ajv.errorsText(f.errors)}`); };

test('şema: bütün modüller LabModule ile uyumlu', () => moduller.forEach((m) => uygun('LabModule', m)));
test('şema: bütün güvenlik kuralları SafetyRule ile uyumlu', () => [kimyaModeli, motorModeli, lipoModeli].flatMap((m) => m.kurallar).forEach((r) => uygun('SafetyRule', r)));
test('şema: gerçek kaçak koşusunun durumu, olayı, karesi ve günlüğü uyumlu', () => {
  const g = { besleme: 20, sogutma: 30, karistirma: 0, ekleme: 1 };
  let s = { ...yeniDurum(kimyaModeli, g), durum: 'calisiyor' as any };
  while (s.t_s < 900) s = ilerle(kimyaModeli, s);
  assert.ok(s.olaylar.length); uygun('SimulationState', s); s.olaylar.forEach((o: unknown) => uygun('FailureEvent', o)); uygun('TelemetryFrame', kare(kimyaModeli, s));
  uygun('StudentAttemptLog', degerlendir(moduller[0], { id: 'd', ogrenci_id: 'o', modul_id: moduller[0].id, modul_surum: '1', gorev_id: null, senaryo_id: null, baslangic: '', bitis: null, sure_s: 0, hipotez: null, hamleler: [], olaylar: s.olaylar, telemetri: [kare(kimyaModeli, s)], hedef_basarildi: false, basarili_tekrar: 0, kavram: { dogru: 0, toplam: 3 }, puan: 0, puan_kalemleri: [], sans: { indeks: 0, karar: 'basarisiz', nedenler: [] }, telafi: [] }));
});
test('şema: yanlış birim tipi ve bilinmeyen alan reddedilir', () => { const f = ajv.getSchema('ai-lab#/definitions/LabModule')!; assert.equal(f({ ...moduller[0], sure_dk: '20' }), false); assert.equal(f({ ...moduller[0], uydurma: 1 }), false); });
