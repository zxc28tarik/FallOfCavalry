# 15 — Zaman ve dünya simülasyonu
2026-11-30 · IN_PROGRESS. Başlangıç 2952b49ee5b6fc8c4e02017ebf10dae315e2089f. Önceki 11–14 exact Web validation + Chromium PASS. 15+16 ikişerli paket, geçici kampanya web kapsamı. 3D/Unity/nihai atlas değişmez.

## İlk geçiş 01–16
01 gün sınırı süre kaybı; 02 map / pause / city / battle / encounter ve invalid dt; 03 mevcut day/timeSec ayrımı; 04 GameLoop.updateDayTimer tek yer; 05 yeni takvim yerine remainder; 06 state.advanceDay timer sıfırlar ve UIManager günlük eventler ayrı; 07 zaman doğruluğu vs event semantiği, sıra korunur; 08 gerçek oyuncu deneyimi ölçülmedi; 09 hız/kalender yeni onay gerektirir; 10 HUD mevcut progress; 11 süre drift azalması; 12 yeni zaman hızlandırma/karakter/diplomasi yok; 13 küçük fonksiyon düzeltmesi; 14 finite/nonnegative guard, event bir kez; 15 sınır, pause ve mode testleri; 16 save/dayTimer persistence ve uzun kampanya açık. 17 Reflection ve tekrar actual CI sonrası.

| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 15.01 | Oyun takvimi | Mevcut state.day; tarihsel takvim D00 ve 135, yeni tarih icat edilmez. |
| 15.02 | Saat sistemi | Mevcut dayTimer ve HUD ilerleme; ayrı saat yok. |
| 15.03 | Gün döngüsü | GameLoop yalnız map, sınırda remainder korunur; günlük event sırası aynı. |
| 15.04 | Gece döngüsü | Mevcut görsel timeSec/atmosphere; fiziksel gece döngüsü doğrulanmadı. |
| 15.05 | Aylar | Takvim ayı yok; D00/135. |
| 15.06 | Yıllar | Takvim yılı yok; D00/135. |
| 15.07 | Mevsimler | Mevsim simülasyonu doğrulanmadı; D00/117. |
| 15.08 | Hava koşulları | weather state ve render toggle mevcut; aktif renderer weather kapalı, yeni efekt yok. |
| 15.09 | Günlük dünya güncellemeleri | UIManager day:advanced ve day:tick mevcut; sıra ve bir tetik korunur. |
| 15.10 | Periyodik ekonomi güncellemeleri | processDailyEconomy mevcut; ekonomi formülleri değişmedi. |
| 15.11 | Karakter güncellemeleri | Karakter yaşam güncellemesi ayrı altyapı 37. |
| 15.12 | Diplomatik gelişmelerin zamanlaması | Mevcut daily event hooks; gerçek gecikmeli diplomasi 50/51. |
| 15.13 | Olayların zamanlaması | events roll/refresh mevcut; tarihsel dönem üretme yok. |
| 15.14 | Dünya duraklatma davranışı | Global loop stop ve state.paused, invalid dt guard; accounting davranışı korunur. |
| 15.15 | Savaş sırasında dünya zamanının durumu | dayTimer map dışında ilerlemez; timeSec görsel zaman farklı, 3D savaş ayrı. |
| 15.16 | Uzun süreli kampanya ilerleyişi | Uzun kampanya ve kayıt sürekliliği 113/128; bu tur simülasyon politikası yok. |

## 15A
881adf8d01096210fc29a1714f93197dfc3400d3: js/core/game-loop.js negatif/invalid frame elapsed no-op, cap korunur; gün geçişinde advanceDay önceki event'leri aynı sırada tetikler, kalan süre yeniden dayTimer'a yazılır, onDayTick mevcut. Tek gün/tick korunur (normal tick cap 0.05, hidden 0.25); büyük sentetik dt ile çok gün toplu işlem yeni mekanik değil. Unit test gerçek GameLoop API ve day boundary/pause/mode/invalid. Kayıt formatı, ekonomi, olaylar, 3D savaş motoru değiştirilmedi; timeSec görsel saat, takvim değil. Yeni CI beklenir.

## 30 Kasım — ilk doğrulama
Exact 2b7ed6947b593db216ad0b18c468a726569c35b3: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46387242811) PASS, [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46387242723) FAIL job 141740557157. start-preview matches, worldHud wait görünür, ardından #worldHudPause click timeout hidden. Yeni world-overview-knowledge aşamasına ulaşmadı. Kesin neden bilinmiyor; doğal rastlantısal geçiş olası fakat kanıt yok. 39656baa0c9fe5e8d631601f9f3cf88b05d24610 smoke catch'e mode/gameMode/encounter/day/hudHidden ve failure screenshot eklendi. Eski assertion, oyun davranışı ve yeni overview pixel testi değiştirilmedi, encounter kapatılmadı. Tekrar CI ile doğrula; 15/16 IN_PROGRESS.

## İkinci geçiş / kabul
Exact 563a570baa3a8ccedf88570e538cf0d1fff7d083: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46388524500) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46388524583) completed/success. Overview hidden 447541, leaked 0, visible 70, full runtime completed PASS_BOOT_WORLD_SAVELOAD. Önceki HUD timeout tekrarlanmadı, kesin nedeni belirlenmedi. Reflection ve 01–16: önceki problem ve kaynak kapsamı, mevcut küçük düzeltmeler, gerçek test, korunmuş değerler ve açık doğal/nihai görsel kapsam yeniden değerlendirildi. DONE mevcut teknik kapsamla sınırlı; tarihsel takvim, gerçek bilgi snapshot, final şehir art ve yeni türler açık.
