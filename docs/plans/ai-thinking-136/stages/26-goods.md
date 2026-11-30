# 26 — Mal sistemi
2026-11-30 · IN_PROGRESS · başlangıç 0028bbc11d1225f790df8524bdb53e8e803e74f6. 23/24 exact Web/Chromium PASS. Kök web kaynakları js/systems/city-state.js, faction-wars.js, trade.js, constants/trade-goods.js, EconomyManager ve Settlement legacy sınıfı incelendi. Unity/3D değiştirilmedi.

## İlk geçiş 01–16
01 mal kimliği ve geçersiz işlem girdisi; 02 known/unknown/alias/qty/value; 03 34 mevcut mal ve 5 kategori; 04 mevcut katalog ve trade API; 05 yeni mal/kalite yerine guard; 06 normalizeTradeGoodId inherited key döndürebiliyor, buy/sell unknown ve qty 0/NaN fallback; 07 uyumluluk ve güvenli ret; 08 insan ölçümü yok; 09 gerçek stok ve miktar; 10 açık ret mesajı; 11 yanlış işlem önleme; 12 fiyat/üretim/kalite/ownership ekonomisi yeniden yazılmaz; 13 mevcut katalog lookup; 14 positive safe integer, finite gold/total; 15 invalid no mutation ve alias regression; 16 tüm bozuk legacy stok, duplicate alias ve atomiklik testleri ayrı açık. Reflection exact CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 26.01 | Mal kimliği | 34 mevcut kimlik, grain/tools alias; inherited key düzeltildi. |
| 26.02 | Mal kategorileri | Beş mevcut kategori aynen korunur. |
| 26.03 | Hammadde | 7 raw kayıt mevcut. |
| 26.04 | Ara ürünler | Ara ürün ayrı kategori değil; flour/timber vb mevcut. |
| 26.05 | İşlenmiş ürünler | 9 crafted kayıt mevcut. |
| 26.06 | Gıda ürünleri | 8 food kayıt mevcut. |
| 26.07 | Tarımsal ürünler | Wheat/cotton vb mevcut; ayrı tarım sınıfı yok. |
| 26.08 | Maden ürünleri | Iron/stone/lead mevcut; maden üretim mekanizması 27. |
| 26.09 | Tekstil ürünleri | Wool/cotton/cloth/dyed_cloth/silk mevcut. |
| 26.10 | Askerî ürünler | 5 military kategorisi mevcut oyun malı; gerçek üretim veya silah tasarımı değişmez. |
| 26.11 | Ticari ürünler | Luxury 5 ve diğer trade goods; kategori korunur. |
| 26.12 | Hayvanlar | Hayvan mal kategorisi doğrulanmadı; 70. |
| 26.13 | Ürün miktarı | Pozitif güvenli tam sayı trade miktarı; mevcut partial fulfillment korunur. |
| 26.14 | Ürün ağırlığı | Katalog weight, jewelry 0 geçerli; capacity formülü değişmedi. |
| 26.15 | Ürün kalitesi | Kalite alanı doğrulanmadı; yeni kalite katsayısı yok. |
| 26.16 | Referans ürün değeri | Mevcut basePrice pozitif ve korunur; 29 gerçek fiyat. |
| 26.17 | Mal sahipliği | Party inventory ve market stocks mevcut; kişisel/hane mülk kimliği değildir. |
| 26.18 | Mal aktarımı | Buy/sell kimlik/miktar/değer guard; gerçek işlem atomiklik kapsamı 31. |
| 26.19 | Mal tüketimi | Mevcut supplies tüketimi ayrı; 61. |
| 26.20 | Malın ekonomik dolaşımdan çıkması | Mevcut market drift ve inventory qty sıfır kaldırma; üretim/tüketim/muhasebe ayrı 27–31. |

## 26A
normalizeTradeGoodId yalnız own alias; getTradeGoodDefinition yalnız own catalogue ID. buy/sell unknown ID ve nonpositive/noninteger/unsafe qty ve invalid party gold/market'i başta reddeder; mevcut partial amount, fiyat ve momentum kuralları korunur. Geçersiz total kontrolü eklenir; normalizeMarket alias migration daha önce çalışabilir, bütün legacy malformed stock/alias ve atomic rollback garanti edilmez. getPrice unknown fallback ve EconomyManager legacy item add/remove değiştirilmedi, 28/29/31 açık. Test 34 kimlik, 2 alias, 0 weight, prototype keys, invalid qty no mutation ve normal alış/satış. Yeni mal, fiyat, kalite, üretim, tüketim veya gerçek mülk mekanizması yok.

## İkinci geçiş / kabul
Exact 0084dbe829e4bb910f8c0ab7cfbba9daab886edb: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46391763138), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46391763157) completed/success. Reflection ve 01–16 tekrar: kayıtlı sahiplik ve katalog guard kapsamı testle doğrulandı, gerçek estate, kalite, tam stok migration ve işlem atomikliği açık. DONE yalnız mevcut teknik kapsam.
