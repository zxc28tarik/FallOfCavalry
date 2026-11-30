# 53 — Devletler arası savaş ve strateji
2026-11-30 · IN_PROGRESS · başlangıç 99166dd1ddd155166a11535ca2dedfc50170ba7e. MASTER, önceki 16/30/34/44/50 aşamaları, encounter-defs, AccountingUI, EconomyManager, faction-wars, world-hud-model ve mevcut fixture kaynakları esas. Kök web; Unity/3D ve nihai coğrafya değişmez. Öneriler kullanıcı onayı veya gerçek uygulama değildir.

## İlk geçiş 01–16
01 mevcut kayıt bütünlüğü; 02 taraf/day/nonfinite değer; 03 mevcut faction modeli; 04 findWar/ensureWar; 05 yeni mekanik yerine veri doğrulama; 06 malformed pair ve null kayıt; 07 normal davranış korunur; 08 doğal deneyim açık; 09 geçerli kayıt; 10 mevcut UI; 11 küçük kontrol; 12 yeni strateji/kurallar yok; 13 ortak pair guard; 14 invalid no mutation; 15 fixture; 16 gerçek devlet sistemi açık.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 53.01 | Savaş nedenleri | Mevcut kayıt kapsamı, gerekçe sicili yok. |
| 53.02 | Savaş ilanı | 50 mevcut diplomatik işlem. |
| 53.03 | Savaş hedefleri | Hedef sicili yok; değiştirilmedi. |
| 53.04 | Savaşa katılan taraflar | Mevcut iki taraf kimliği; geçersiz kayıt guard. |
| 53.05 | Müttefiklerin katılımı | Müttefik katılım sicili yok. |
| 53.06 | Ordu seferberliği | Mevcut ordu sistemi sınırlı; yeni seferberlik yok. |
| 53.07 | Sefer hedefleri | Yeni hedef sistemi yok. |
| 53.08 | Şehirlerin askerî önemi | Mevcut yerleşim kayıtları; yeni önem skoru yok. |
| 53.09 | Bölgelerin askerî önemi | Mevcut bölge kayıtları; yeni önem skoru yok. |
| 53.10 | Toprak savunması | Mevcut oyun mekanikleri korunur. |
| 53.11 | Şehir kuşatmaları | Mevcut oyun kapsamı; 84 ayrı, değiştirilmedi. |
| 53.12 | Toprak işgali | Mevcut şehir sahipliği; değişmedi. |
| 53.13 | Savaşın ekonomik etkileri | Mevcut event/tariff kayıtları; değişmedi. |
| 53.14 | Savaşın siyasi etkileri | Gerçek siyasi sonuç sicili yok. |
| 53.15 | Savaşın diplomatik etkileri | Mevcut faction relation, değişmedi. |
| 53.16 | Savaşın sona ermesi | Mevcut markPeace, değiştirilmedi. |
| 53.17 | Barış şartları | Şartlı anlaşma 50 açık. |
| 53.18 | Savaş sonrası dünya değişimleri | Mevcut kayıtlar ve sahiplik; yeni dünya değişim sistemi yok. |

## Uygulama ve kabul
faction-wars.js geçersiz taraf çifti/gün ve nonfinite kayıt güncellemesi reddi, null/geçersiz çiftler kriz sayımına girmez. Mevcut geçerli oyun kuralları, skor katsayıları, savaş/harita davranışları değişmez. Eski asimetrik veya duplicate kayıt onarımı yok; gerçek devlet strateji motoru açık.

Rollback: ilgili kaynak ve tests/unit/campaign-report-records.test.js değişiklikleri revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact 12b4f12109ef30b67edbd2c1e39c7f485e6dcc37: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46430063542), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46430063555) completed/success. Mevcut teknik kayıt kontrolleri kabul; gerçek rapor, devlet/ordu sicili ve doğal özel UI akışları açık. DONE yalnız mevcut teknik kapsam.
