# 52 — Raporlar ve bilgi sistemi
2026-11-30 · IN_PROGRESS · başlangıç 99166dd1ddd155166a11535ca2dedfc50170ba7e. MASTER, önceki 16/30/34/44/50 aşamaları, encounter-defs, AccountingUI, EconomyManager, faction-wars, world-hud-model ve mevcut fixture kaynakları esas. Kök web; Unity/3D ve nihai coğrafya değişmez. Öneriler kullanıcı onayı veya gerçek uygulama değildir.

## İlk geçiş 01–16
01 snapshot ve bilinmeyen veri ayrımı; 02 day/false/null/delta; 03 mevcut muhasebe; 04 AccountingUI; 05 yeni rapor motoru yerine doğru etiket; 06 eksik boolean false ve eksik delta 0 gösteriliyordu; 07 gerçek kayıt korunur; 08 deneyim ölçülmedi; 09 doğru kaynak; 10 rapor günü; 11 kısa mevcut ekran; 12 yeni gözlem/teslim yok; 13 küçük gösterim değişikliği; 14 false/zero/null; 15 fixture; 16 rapor ağı açık.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 52.01 | Rapor kaynağı | Mevcut günlük oyuncu muhasebesi kaynak etiketi. |
| 52.02 | Rapor konusu | Mevcut ekonomi raporu, genel dünya bilgisi değil. |
| 52.03 | Gözlem türü | Gözlem türü sicili yok. |
| 52.04 | Bilginin kesinliği | Eksik rapor değerleri bilinmiyor, sahte kesinlik yok. |
| 52.05 | Raporun ayrıntı düzeyi | Mevcut muhasebe satırları korunur. |
| 52.06 | Rapor kalitesi | Gerçek rapor kalite sistemi yok. |
| 52.07 | Gözlem zamanı | Rapor günü mevcut; ayrı gözlem tarihi yok. |
| 52.08 | Gönderilme zamanı | 51 gerçek gönderim kaydı yok. |
| 52.09 | Ulaşma zamanı | 51 gerçek ulaşma kaydı yok. |
| 52.10 | Bilginin eskimesi | Snapshot gün etiketi; eskime modeli yok. |
| 52.11 | Şehir raporları | Mevcut city overview, tarihli şehir raporu değil. |
| 52.12 | Ekonomi raporları | Mevcut lastAccounting, rapor kaynağı ve gün açık. |
| 52.13 | Üretim raporları | 27 gerçek üretim raporu yok. |
| 52.14 | Ticaret raporları | Mevcut net nakit akışı, tam ticari kayıt yok. |
| 52.15 | Askerî raporlar | Mevcut roster/HUD, ayrı askerî rapor sicili yok. |
| 52.16 | Diplomatik raporlar | Mevcut faction state, ayrı diplomatik rapor yok. |
| 52.17 | Karakterlerin bildikleri | 34/39/51 kişi bilgi sicili gerekli. |
| 52.18 | Oyuncunun bildikleri | 16 fog ve mevcut HUD, tam bilgi sicili yok. |
| 52.19 | Gerçek oyun durumunun raporlardan ayrılması | Mevcut muhasebe snapshot açıkça canlı dünya durumundan ayrılır. |

## Uygulama ve kabul
AccountingUI mevcut source/day ve snapshot açıklaması; eksik starvation/raid/camp/morale delta ve hız çarpanı varsayılmaz. Gerçek false/zero korunur; save schema ve hesaplama değişmez. Test DOM-benzeri body fixture, gerçek browser rapor akışı ayrıca açık.

Rollback: ilgili kaynak ve tests/unit/campaign-report-records.test.js değişiklikleri revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact 12b4f12109ef30b67edbd2c1e39c7f485e6dcc37: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46430063542), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46430063555) completed/success. Mevcut teknik kayıt kontrolleri kabul; gerçek rapor, devlet/ordu sicili ve doğal özel UI akışları açık. DONE yalnız mevcut teknik kapsam.
