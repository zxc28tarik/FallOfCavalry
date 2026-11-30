# 54 — Ordu sistemi
2026-11-30 · IN_PROGRESS · başlangıç 99166dd1ddd155166a11535ca2dedfc50170ba7e. MASTER, önceki 16/30/34/44/50 aşamaları, encounter-defs, AccountingUI, EconomyManager, faction-wars, world-hud-model ve mevcut fixture kaynakları esas. Kök web; Unity/3D ve nihai coğrafya değişmez. Öneriler kullanıcı onayı veya gerçek uygulama değildir.

## İlk geçiş 01–16
01 yanlış roster sayısı; 02 primitive/array/invalid HP/dead; 03 mevcut world HUD ve roster; 04 getWorldHudModel; 05 salt okunur gösterim düzeltmesi; 06 truthy primitive ve NaN HP yaşayan sayılıyor; 07 geçerli kayıtlar ve eksik eski HP korunur; 08 deneyim açık; 09 gerçek bilgi; 10 mevcut HUD; 11 yeni panel yok; 12 yeni ordu/komuta/strateji yok; 13 küçük filter; 14 no mutation; 15 fixture; 16 ayrı ordu sicili açık.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 54.01 | Ordu kimliği | Mevcut playerParty/world party kimliği; ayrı ordu sicili yok. |
| 54.02 | Ordu adı | Mevcut party label; ayrı ordu adı kaydı yok. |
| 54.03 | Ordu sahibi | Mevcut factionId, gerçek kişi sahipliği değil. |
| 54.04 | Ordu kontrol yetkisi | 44 görev/yetki sicili açık. |
| 54.05 | Ordu komutanı | 55 komutan kaydı açık. |
| 54.06 | Ordu üyeleri | Mevcut party.roster. |
| 54.07 | Ordu büyüklüğü | HUD yalnız geçerli nesne ve yaşayan roster kayıtlarını sayar. |
| 54.08 | Ordu kapasitesi | Mevcut taşıma kapasitesi, ordu kapasitesi değildir. |
| 54.09 | Ordu içerisindeki birlik grupları | Mevcut oyun grupları; 59 ayrı. |
| 54.10 | Ordu konumu | Mevcut party x/y; ayrı ordu sicili yok. |
| 54.11 | Ordu hareket hızı | Mevcut party hareketi; değiştirilmedi. |
| 54.12 | Ordu hedefleri | Mevcut party destination; değiştirilmedi. |
| 54.13 | Orduların birleşmesi | Gerçek ordu birleşme sistemi yok. |
| 54.14 | Orduların ayrılması | Gerçek ordu ayrılma sistemi yok. |
| 54.15 | Ordunun dağıtılması | Gerçek ordu dağıtma sistemi yok. |
| 54.16 | Ordunun dünya üzerindeki görsel temsili | Mevcut world renderer, final art açık. |
| 54.17 | Ordu geçmişi | Kalıcı ordu geçmişi yok. |

## Uygulama ve kabul
world-hud-model.js geçerli nesne, dead olmayan kayıt, mevcut HP varsa sonlu pozitif değer. Eksik HP eski roster kaydı sayılmaya devam eder; duplicate kimlik, gerçek kişi/ordu sicili ve save onarımı açık. HUD kaydı salt okunur; savaş motoru ve birlik dengesi değişmedi.

Rollback: ilgili kaynak ve tests/unit/campaign-report-records.test.js değişiklikleri revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact 12b4f12109ef30b67edbd2c1e39c7f485e6dcc37: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46430063542), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46430063555) completed/success. Mevcut teknik kayıt kontrolleri kabul; gerçek rapor, devlet/ordu sicili ve doğal özel UI akışları açık. DONE yalnız mevcut teknik kapsam.
