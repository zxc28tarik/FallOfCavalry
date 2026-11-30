# 29 — Arz, talep ve fiyatlandırma
2026-11-30 · IN_PROGRESS · başlangıç 65448966b03ed0be59bfc43540ae584b6be4e44b. 27/28 exact Web/Chromium PASS. Kaynaklar MASTER, trade.js, EconomyManager, CityManager, UIManager, accounting-ui ve events.js. Mevcut kampanya web; Unity/3D değişmez.

## İlk geçiş 01–16
01 fiyat güvenilirliği; 02 valid/invalid fiyat, id0 fırsat/expiry; 03 mevcut ekonomi katsayıları; 04 mevcut getPrice; 05 yeni fiyat modeli yerine doğrulama; 06 opportunity key truthy fallback ve geçersiz bonus; 07 mevcut fiyat dengesi ile hatalı işlem ayrımı; 08 gerçek oyuncu ölçümü yok; 09 geçerli bilgi; 10 geçersiz fiyat — ve disabled; 11 sade mevcut panel; 12 yeni arz/talep/war modifier entegrasyonu yok; 13 küçük guard; 14 finite positive price/expiry; 15 unit; 16 gerçek tedarik ve maliyet temelli fiyat yok. Reflection exact CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 29.01 | Şehir arzı | Mevcut market stocks ve bölgesel drift. |
| 29.02 | Nüfus talebi | Nüfusa bağlı gerçek demand yok; 23/27 açık. |
| 29.03 | Üretim talebi | Üretim girdi talebi yok; 27. |
| 29.04 | Askerî talep | Mevcut military malları var, gerçek talep döngüsü yok. |
| 29.05 | Ticari talep | Mevcut demand shift ve momentum korunur. |
| 29.06 | Gıda tüketimi | Supplies ayrı, şehir gıda tüketim zinciri yok. |
| 29.07 | Hammadde tüketimi | Gerçek hammadde tüketimi yok. |
| 29.08 | Ürün eksikliği | Mevcut scarcity formülü korunur. |
| 29.09 | Fiyat hesaplama | Geçersiz/nonpositive/overflow fiyat reddi; normal katsayılar aynı. |
| 29.10 | Fiyat değişimleri | Daily drift ve momentum mevcut; değişmedi. |
| 29.11 | Şehirler arası fiyat farklılıkları | Tier/biome farkı mevcut; değişmedi. |
| 29.12 | Satış fiyatları | Sell factor ve geçerli fırsat korunur; id 0/expiry guard. |
| 29.13 | Alış fiyatları | Buy formülü mevcut; invalid price gösterimi düzeltildi. |
| 29.14 | Savaş kaynaklı ekonomik etkiler | Mevcut event tariff helper var; CityManager context worldEvents eksik, yeni denge kararı verilmedi. |
| 29.15 | Tedarik kesintilerinin etkileri | Mevcut bölgesel modifier, gerçek tedarik akışı yok. |
| 29.16 | Fiyat bilgisinin güncelliği | Mevcut ortak price context; expiry ve invalid quote guard, kalıcı tarihli fiyat raporu yok. |

## Uygulama
trade.getActiveOpportunity nullish key id0, finite positive bonus ve finite expiry, geçerli dönem; getPrice bozuk nonpositive/nonfinite/unsafe sonuç NaN, mevcut 1 alt sınırı geçerli pozitif fiyat için korunur. CityServicesUI geçersiz quote — ve ilgili buton disabled; mevcut buy/sell total guard. Normal fiyat katsayıları ve UI/işlem ortak context değişmedi. CityManager context'te worldEvents eksik, bu tur savaş etkilerini aktive ederek denge değiştirme yapılmadı. Unknown getPrice fallback 1 ayrı açık; trade unknown guard mevcut. Unit opportunity ve invalid quote.

## İkinci geçiş / kabul
Exact d064b9b935a6f17ffb16ba93fa91a0b46553e727: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46417506064), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46417505900) completed/success. Reflection ve 01–16 tekrar: mevcut fiyat ve dönemsel nakit akışı düzeltmeleri testle doğrulandı; önceki ekonomi politikaları korunur. Gerçek arz/talep/üretim ve finans sistemi açık. DONE yalnız mevcut teknik kapsam.
