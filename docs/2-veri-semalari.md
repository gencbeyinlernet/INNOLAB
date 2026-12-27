# Veri şemaları

- TypeScript: [`src/types.ts`](../src/types.ts)
- JSON Schema: [`schemas/ai-lab.schema.json`](../schemas/ai-lab.schema.json), `npm run build:schema` ile TypeScript'ten üretilir
- Veritabanı: [`supabase/migrations/0001_ai_lab.sql`](../supabase/migrations/0001_ai_lab.sql)

| Tip | İşi |
| --- | --- |
| `LabModule` | Kademe, kazanım, değişken, arıza türü, KKD, sorular, senaryolar |
| `SafetyRule` | Eşik, birim, bekleme süresi, geri dönüş değeri, tepki, açıklama |
| `SimulationState` | Durum, süre, girdiler, model iç değerleri, olaylar, kilit |
| `FailureEvent` | Olayın kodu, anı, ölçülen değer, eşik, açıklama |
| `TelemetryFrame` | Bir andaki bütün kanallar ve girdiler |
| `StudentAttemptLog` | Hipotez, hamleler, olaylar, telemetri, puan, şans indeksi |

`tests/sema.test.ts` bütün modülleri, kuralları ve gerçek bir kaçak koşusunu bu şemayla doğrular.
