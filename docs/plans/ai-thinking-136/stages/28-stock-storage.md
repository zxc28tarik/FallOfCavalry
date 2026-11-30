# 28 — Stok ve depolama
2026-11-30 · IN_PROGRESS · başlangıç 0084dbe829e4bb910f8c0ab7cfbba9daab886edb. Kaynaklar: MASTER, city-overhaul/05-city-gameplay-mechanics.md üretim ilişkileri, js/constants/economy.js, trade.js, EconomyManager.js, capacity.js. 25/26 exact Web/Chromium PASS. Mevcut kampanya web; 3D/Unity değişmez.

## İlk geçiş 01–16
01 stok hareketinde miktar bütünlüğü; 02 negatif/fractional/nonfinite/overflow ve legacy duplicate; 03 market-party ayrımı ve eski alias; 04 mevcut trade ve add/remove; 05 yeni depo sistemi yerine transfer guard; 06 sell tüm aynı ID stack'leri kaldırıyordu; 07 geçersiz kayıt ret ile mevcut malı koru; 08 doğal oyuncu testi açık; 09 gerçek stok; 10 ret mesajı; 11 sade mevcut işlem; 12 save migration, yeni depo/kapasite yok; 13 mevcut API; 14 safe integer ve yalnız satılan stack kaldırma; 15 stock/alias fixture; 16 normalizeMarket önceki mutation ve duplicate toplamı açık. Reflection actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 28.01 | Şehir stokları | Mevcut state.markets, gerçek birleşik şehir deposu değil. |
| 28.02 | Ticari stoklar | Market stocks ve ayrı legacy marketStock; numeric key günlük güncelleme düzeltildi. |
| 28.03 | Üretim stokları | Bağımsız üretim stokları yok. |
| 28.04 | Askerî stoklar | Bağımsız askerî depo yok. |
| 28.05 | Kervan yükleri | Gerçek kervan yükü 33; doğrulanmadı. |
| 28.06 | Ordu erzak stokları | Supplies food ayrı kayıt; 61. |
| 28.07 | Kişisel envanter | Party inventory; integer giriş/çıkış kontrolü. |
| 28.08 | Depo kapasitesi | Carry capacity ve günlük market stock ceil ayrı, fiziksel depo değil. |
| 28.09 | Depoya mal girişi | Buy/sell mevcut transfer, stok doğrulaması. |
| 28.10 | Depodan mal çıkışı | Sell/buy ve removeItem; geçersiz miktar reddi. |
| 28.11 | Stok aktarımı | Mevcut market-party transfer; duplicate stack kaybı engellendi. |
| 28.12 | Stok yetersizliği | Mevcut stock/have yokluğu; invalid kayıt ayrı reddedilir. |
| 28.13 | Aşırı stok | Market günlük clamp ve carry overcap mevcut, değiştirilmedi. |
| 28.14 | Stok kayıtları | Mevcut markets key/party items; eski stack koruması, tam migration yok. |
| 28.15 | Stokların sahiplik ve erişim kuralları | Market ve party ayrı kaynaklar; mülk erişimi 25, tam yetkilendirme 31. |

## Uygulama 28A
Trade buy/sell mevcut stock/entry miktarına safe integer kontrolü, buy alias stack bulup canonical id, sell yalnız tüketilen entry kaldırır, stock overflow guard. EconomyManager add/remove geçersiz kesirli/overflow miktarları reddeder. Mevcut fiyat, partial fill, momentum ve stok ceil politikası değişmedi. Tüm duplicate stack birleştirme, market alias normalize öncesi atomiklik, malformed save repair, legacy trade path ve carryWeight invalid data davranışı ayrı açık; bu paket veri migrasyonu değildir. Unit fixture invalid stock/entry unchanged, legacy stack korunur. Gerçek depolar, stok transfer yetkileri, kervan/ordu lojistiği açık.

## İkinci geçiş / kabul
Exact 65448966b03ed0be59bfc43540ae584b6be4e44b: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46392452138) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46392452143) completed/success. Reflection ve 01–16 tekrar: mevcut günlük market kimliği ve miktar bütünlüğü düzeltmeleri testle doğrulandı; önceki ekonomi politikası korunur. Gerçek üretim zinciri, bağımsız depolar, tam legacy migration ve doğal transfer senaryoları açık. DONE yalnız mevcut teknik kapsam.
