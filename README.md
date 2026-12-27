# INNOLAB

Ortaokul, lise ve meslek lisesi için sanal laboratuvar. Tek dosyadır: `index.html`.

## GitHub Pages'te aç

1. Depoda **Settings → Pages** sayfasını aç.
2. **Source** için *Deploy from a branch* seç.
3. Dalı ve `/ (root)` klasörünü seç, **Save** düğmesine bas.
4. Birkaç dakika sonra adres: `https://gencbeyinlernet.github.io/INNOLAB/`

## Modüller

Ekzotermik tepkime, elektrik devresi, mikroskop ve 3B hücre, motor yağlama ve soğutma testi, 3B motor sökme-takma, LiPo şarj, robot programlama.

## Belgeler

- [Mimari ve kararlar](docs/0-mimari-kararlar.md)
- [Müfredat ve risk matrisi](docs/1-mufredat-risk-matrisi.md)
- [Veri şemaları](docs/2-veri-semalari.md)
- [Güvenlik ve telemetri kuralları](docs/3-guvenlik-telemetri.md)
- [Öğretmen paneli ölçütleri](docs/4-ogretmen-metrikleri.md)

## Geliştirme

`index.html` elle değiştirilmez, `src/` klasöründen üretilir.

```bash
npm install
```

```bash
npm test
```

```bash
npm run test:db
```

## Güvenlik

- Simülasyon değerleri gerçek laboratuvar talimatı değildir.
- API anahtarını bu depoya yazma. Depo herkese açıktır.
- Kayıtlar kullanılan cihazda kalır; ortak bilgisayarda gerçek ad yerine rumuz kullan.
