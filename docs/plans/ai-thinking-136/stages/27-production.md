# 27 — Üretim sistemi
2026-11-30 · IN_PROGRESS · başlangıç 0084dbe829e4bb910f8c0ab7cfbba9daab886edb. Kaynaklar: MASTER, city-overhaul/05-city-gameplay-mechanics.md üretim ilişkileri, js/constants/economy.js, trade.js, EconomyManager.js, capacity.js. 25/26 exact Web/Chromium PASS. Mevcut kampanya web; 3D/Unity değişmez.

## İlk geçiş 01–16
01 mevcut bölgesel stock drift ile gerçek üretimi ayır; 02 günlük tetik, id 0/numeric/string ve day; 03 mevcut ekonomi değerleri; 04 gerçek processDailyEconomy; 05 yeni reçete sistemi yerine mevcut hatayı gider; 06 Object.entries string key ile numeric settlement Map key eşleşmiyor, id 0 ephemeral; 07 simülasyon ve kaynak tutarlılığı; 08 kullanıcı deneyimi ölçülmedi; 09 mevcut pazar değişimleri; 10 gerçek üretim iddiası yok; 11 öngörülebilir günlük güncelleme; 12 yeni reçete, üretim kapasitesi veya maliyet yok; 13 mevcut market path; 14 stable key/actual day; 15 deterministic fixture üç kimlik; 16 mevcut test yalnız teknik. Reflection actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 27.01 | Üretim binaları | Katalog ve GDD üretim alanı mevcut; gerçek iş döngüsü yok. |
| 27.02 | Üretim tarifleri | Tarifler GDD nitel ilişkileri; tüketim/çıktı reçetesi tanımlı değil. |
| 27.03 | Hammadde gereksinimleri | GDD hammadde ilişkileri mevcut; miktarlar doğrulanmadı. |
| 27.04 | Üretim çıktıları | Katalog çıktıları nitel; günlük market drift ayrı. |
| 27.05 | Üretim kapasitesi | Gerçek atölye kapasitesi yok. |
| 27.06 | Üretim süresi | Üretim süresi yok. |
| 27.07 | Üretim sıklığı | Mevcut market daily tick; numeric ID ve day düzeltildi; atölye sıklığı değil. |
| 27.08 | Üretim zincirleri | Gerçek zincir simülasyonu yok. |
| 27.09 | Tarımsal üretim | PLAINS wheat/flour/meat/wool bias; tarım arazisi döngüsü değil. |
| 27.10 | Hayvansal üretim | Meat/wool/fur bias; hayvancılık döngüsü yok. |
| 27.11 | Madencilik | HILLS/MOUNTAIN iron/stone bias; gerçek maden döngüsü yok. |
| 27.12 | Gıda üretimi | Gıda stok drift mevcut; fırın/değirmen dönüşümü yok. |
| 27.13 | Zanaat üretimi | GDD zanaat tanımları; gerçek üretim yok. |
| 27.14 | Silah üretimi | Oyun katalog malı mevcut; üretim döngüsü yok. |
| 27.15 | Zırh üretimi | Oyun katalog malı mevcut; üretim döngüsü yok. |
| 27.16 | Hammadde eksikliği | Tarif/hammadde tüketimi yok; stok yetersizliği ayrı. |
| 27.17 | Üretim kesintileri | Üretim kesinti mekanizması yok. |
| 27.18 | Depo kapasitesinden kaynaklanan engeller | Market stock ceil mevcut; fiziksel depo kapasitesi değil. |
| 27.19 | Üretim sorumluları | Atama 44, gerçek sorumlu yok. |
| 27.20 | Atölye nezaretçileri | Gerçek nezaretçi ataması yok. |
| 27.21 | Üretim sorumlularının raporları | Rapor 52, gerçek atölye raporu yok. |
| 27.22 | Tedarik gereksinimleri | Tedarik GDD tasarım; 31–33. |
| 27.23 | Üretimin şehir ekonomisine etkisi | Mevcut bölgesel stok bias ve günlük drift korunur; yeni atölye etkisi/parametre yok. |

## Uygulama 27A
EconomyManager getOrCreateMarketForSettlement id 0 dahil persistent key, getSettlementOpportunityKey 0 desteği, daily market map String(id) ve processDailyEconomy(day) gerçek gün argümanı. initMarket id 0 seed kimliği korunur; diğer mevcut seed değerleri değişmez. Existing market drift/biome bias ve fiyat katsayıları aynen. Yalnız oluşturulmuş marketler güncellenir; bütün yerleşimleri sürekli simüle etme kararı alınmadı. Numeric/string/id0 exact expected advanceMarketOneDay fixture. Gerçek tarifler, stok girdi-çıktı üretim zincirleri ve atölye etkileri açık; nihai üretim kabulü değil.

## İkinci geçiş / kabul
Exact 65448966b03ed0be59bfc43540ae584b6be4e44b: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46392452138) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46392452143) completed/success. Reflection ve 01–16 tekrar: mevcut günlük market kimliği ve miktar bütünlüğü düzeltmeleri testle doğrulandı; önceki ekonomi politikası korunur. Gerçek üretim zinciri, bağımsız depolar, tam legacy migration ve doğal transfer senaryoları açık. DONE yalnız mevcut teknik kapsam.
