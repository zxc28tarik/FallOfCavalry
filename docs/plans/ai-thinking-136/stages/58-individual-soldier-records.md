# 58 — Bireysel asker yapısı
2026-11-30 · IN_PROGRESS · başlangıç 12b4f12109ef30b67edbd2c1e39c7f485e6dcc37. AI THINKING CORE çalışma anayasası/iki geçiş; MASTER, PRIOR-STAGE-INDEX, PRIOR-247-CROSSWALK, recruitment.js, constants/world.js, city-services, CityManager, EconomyManager, SaveManager. Kök web; Unity, 3D dalı, nihai atlas, savaş davranışları ve sanat değişmez. Öneri onaylı yeni karar değildir.

## İlk geçiş 01–16
01 bireysel roster normalizasyonu; 02 null/primitive/dead/zero; 03 mevcut sağlık ve identity; 04 ensureRosterModel; 05 tüm save migration yerine mevcut normalizer; 06 dead/zero HP pozitif yapılıyor; 07 geçerli kayıt ve metadata korunur; 08 doğal deneyim açık; 09 gerçek durum; 10 mevcut gösterim; 11 yeni panel yok; 12 savaş ve save schema değiştirilmez; 13 filter/guard; 14 zero/dead fixture; 15 no mutation; 16 kapsamlı kişi/asker sicili açık.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 58.01 | Asker kimliği | Mevcut roster ID; duplicate string uyumu. |
| 58.02 | Bağlı olduğu birlik | Mevcut roster üyeliği; kalıcı grup sicili yok. |
| 58.03 | Asker sınıfı | Mevcut class kayıtları. |
| 58.04 | Asker temin kaynağı | Mevcut offer kimliği; bağımsız kaynak alanı yok. |
| 58.05 | Asker deneyimi | Kişisel deneyim sicili yok. |
| 58.06 | Asker eğitimi | 60 eğitim ayrı. |
| 58.07 | Asker ekipmanları | 71 ekipman ayrı. |
| 58.08 | Asker sağlık durumu | Mevcut HP/maxHP; normalizasyon dead/zero HP korur. |
| 58.09 | Asker yaşam durumu | Mevcut status; ölü kayıt pozitif HP yapılmaz. |
| 58.10 | Asker yaralanması | Mevcut wounded ve healing 37. |
| 58.11 | Asker ölümü | Mevcut ölüm ve roster çıkışı; değişmedi. |
| 58.12 | Askerin esir düşmesi | Kalıcı esaret sicili yok. |
| 58.13 | Askerin birlikten ayrılması | Mevcut roster değişimleri; kapsamlı ayrılma geçmişi yok. |
| 58.14 | Asker geçmişinin korunması | SaveManager whitelist; yeni schema ve geçmiş yok. |
| 58.15 | Kampanyadaki asker ile savaştaki asker arasındaki bağlantı | Mevcut sourceId/rosterId köprüleri; savaş kodu değişmedi. |

## Uygulama ve kabul
58A: recruitment.ensureRosterModel null/primitive/array kayıtlarını sonuç listesinden dışlar, status dead veya hp 0 için hp 0 korunur. Diğer mevcut alanlar ve geçerli sağlık normalizasyonu korunur. Gerçek save/load whitelist ve dead kayıt filtreleme ayrı; bu tur save migration yok. Eski malformed roster onarımı kapsamlı değil; normalizasyon sonucu yeniden atandığında geçersiz kayıtlar düşer. Test kayıt bütünlüğü ve ID karşılaştırması.

Rollback: ilgili kaynak, tests/unit/recruit-record-presentation.test.js ve sunum helper değişikliklerini revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact a6e54170b37710a8972b91a9e4dc9e1b2fb82f72: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46431272916), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46431272806) completed/success. Reflection ve 01–16 yeniden taramada mevcut kayıt/sunum kontrolleri kabul; doğal işe alım akışı, kalıcı kişi ve sınıf sicili açık. DONE yalnız mevcut teknik kapsam.
