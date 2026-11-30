# 30 — Para ve finans
2026-11-30 · IN_PROGRESS · başlangıç 65448966b03ed0be59bfc43540ae584b6be4e44b. 27/28 exact Web/Chromium PASS. Kaynaklar MASTER, trade.js, EconomyManager, CityManager, UIManager, accounting-ui ve events.js. Mevcut kampanya web; Unity/3D değişmez.

## İlk geçiş 01–16
01 günlük cash flow kaybı ve borçta satış; 02 day:advanced/day:tick sırası, signed gold, missing report; 03 mevcut gold ve save tradePL sözleşmesi; 04 mevcut dailyLedger ve sell; 05 yeni defter yerine mevcut tutarın doğru kapanması; 06 UIManager erken reset, sell Math.max(0); 07 gerçek nakit akışı ve kâr ayrı; 08 oyuncu deneyimi ölçülmedi; 09 gerçek bakiye; 10 açık nakit akışı etiketi; 11 bilinmeyen —; 12 yeni döviz/borç/kurum kasası yok; 13 küçük düzeltme; 14 actual signed sale delta ve period reset; 15 unit regression; 16 maliyet bazlı kâr ve tam muhasebe açık. Reflection exact CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 30.01 | Para birimleri | Mevcut gold tek birim; tarihsel döviz yok. |
| 30.02 | Oyuncunun kişisel serveti | Player party gold, gerçek kişisel/hane ayrımı yok. |
| 30.03 | Karakterlerin kişisel serveti | Karakter servet kaydı doğrulanmadı. |
| 30.04 | Hanedan veya hane serveti | Hane serveti 41; açık. |
| 30.05 | Devlet hazinesi | Devlet hazinesi ayrı doğrulanmadı. |
| 30.06 | Şehir pazar kasası | Market stocks var, gerçek kasa yok. |
| 30.07 | Kervan işletme sermayesi | Kervan sermayesi 33; açık. |
| 30.08 | Gelir kaynakları | Mevcut satış/kontrat/ödül ve legacy gelir; kaynaklar değişmedi. |
| 30.09 | Gider kaynakları | Mevcut alış/inşa/maaş vb; maliyet değişmedi. |
| 30.10 | Vergiler | Tax rate ve event mevcut; tam vergi simülasyonu yok. |
| 30.11 | Harçlar | Mevcut tariff helper; context eksikliği 29. |
| 30.12 | Maaşlar | Günlük wages mevcut. |
| 30.13 | Asker ödemeleri | Mevcut wage kesimi korunur. |
| 30.14 | Ödenmemiş borçlar | Negatif gold borç göstergesi; satış geliri bakiyeyi haksız yere sıfırlamaz; gerçek borç sözleşmesi yok. |
| 30.15 | Ticaret kârı | tradePL nakit akışı, maliyet bazlı kâr değil; dönem kapama düzeltildi. |
| 30.16 | Ticaret zararı | Negatif cash flow zarar değildir; ayrı realized profit yok. |
| 30.17 | Para transferleri | Mevcut buy/sell; tam bankacılık/transfer defteri yok. |
| 30.18 | Mali işlem kayıtları | lastAccounting snapshot ve günlük nakit akışı; dönem sıfırlama doğru yerde, tam işlem geçmişi yok. |

## Uygulama
UIManager day:advanced erken ledger reset kaldırıldı; EconomyManager.processDailyEconomy summary/lastAccounting capture sonrası reset; legacy tradePL key/save şeması korunur. AccountingUI net nakit akışı (kapanan dönem), missing değer —, gold delta yalnız iki finite sayı ile. Sell negatif bakiye clamp kaldırıldı, gerçek proceeds kadar artış; mevcut satış fiyatı korunur. Unit iki gün ve negatif gold. Eski save normalizasyonu, ledger birikim guard, gerçek maliyet bazlı realized profit, tüm legacy işlem yolları, tam finans defteri ve doğal UI günlük kapanış testi açık. Borç sistemi icat edilmedi.

## İkinci geçiş / kabul
Exact d064b9b935a6f17ffb16ba93fa91a0b46553e727: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46417506064), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46417505900) completed/success. Reflection ve 01–16 tekrar: mevcut fiyat ve dönemsel nakit akışı düzeltmeleri testle doğrulandı; önceki ekonomi politikaları korunur. Gerçek arz/talep/üretim ve finans sistemi açık. DONE yalnız mevcut teknik kapsam.
